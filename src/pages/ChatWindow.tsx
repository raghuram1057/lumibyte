import { useEffect, useState, useRef } from 'react';
import { useParams } from 'react-router-dom';
import { Bot, User as UserIcon } from 'lucide-react';
import ChatInput from '../components/ChatInput';
import TableResponse from '../components/TableResponse';
import AnswerFeedback from '../components/AnswerFeedback';

interface Message {
  id: string;
  role: 'user' | 'assistant';
  content: string;
  timestamp: string;
  tableData?: {
    headers: string[];
    rows: string[][];
  };
  feedback?: 'like' | 'dislike' | null;
}

export default function ChatWindow() {
  const { sessionId } = useParams<{ sessionId: string }>();
  const [messages, setMessages] = useState<Message[]>([]);
  const [loading, setLoading] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (sessionId) loadSession();
  }, [sessionId]);

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  const loadSession = async () => {
    try {
      const response = await fetch(`http://localhost:3004/api/session/${sessionId}`);
      if (!response.ok) {
        console.warn("Session not found");
        setMessages([]);
        return;
      }

      const data = await response.json();
      setMessages(Array.isArray(data.messages) ? data.messages : []);
    } catch (error) {
      console.error('Error loading session:', error);
    }
  };

  const handleSendMessage = async (message: string) => {
    if (!sessionId) return;

    // local user message
    const userMessage: Message = {
      id: `msg_${Date.now()}_user`,
      role: 'user',
      content: message,
      timestamp: new Date().toISOString(),
    };

    setMessages((prev) => [...prev, userMessage]);
    setLoading(true);

    try {
      const response = await fetch(`http://localhost:3004/api/chat/${sessionId}`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },

        // MUST MATCH BACKEND
        body: JSON.stringify({ question: message })
      });

      const data = await response.json();

      const assistantMessage: Message = {
        id: `msg_${Date.now()}_assistant`,
        role: 'assistant',
        content: data.response || "No response",
        timestamp: new Date().toISOString(),
        tableData: data.tableData || undefined,
      };

      setMessages((prev) => [...prev, assistantMessage]);

    } catch (error) {
      console.error('Error sending message:', error);
    } finally {
      setLoading(false);
    }
  };

  if (!sessionId) {
    return (
      <div className="flex-1 flex items-center justify-center">
        <p>Select a chat or start a new one</p>
      </div>
    );
  }

  return (
    <div className="flex-1 flex flex-col">
      <div className="flex-1 overflow-y-auto px-4 py-8">
        <div className="max-w-4xl mx-auto space-y-6">

          {messages.map((message) => (
            <div
              key={message.id}
              className={`flex gap-4 ${message.role === 'user' ? 'justify-end' : 'justify-start'}`}
            >
              {message.role === 'assistant' && (
                <div className="w-8 h-8 bg-blue-600 text-white flex items-center justify-center rounded-full">
                  <Bot className="w-5 h-5" />
                </div>
              )}

              <div className={`max-w-3xl`}>
                <div
                  className={`px-6 py-4 rounded-2xl ${
                    message.role === 'user'
                      ? 'bg-blue-600 text-white'
                      : 'bg-white shadow'
                  }`}
                >
                  <p>{message.content}</p>

                  {message.tableData && <TableResponse tableData={message.tableData} />}

                  {message.role === 'assistant' && (
                    <AnswerFeedback
                      messageId={message.id}
                      sessionId={sessionId}
                      initialFeedback={message.feedback || null}
                    />
                  )}
                </div>
              </div>

              {message.role === 'user' && (
                <div className="w-8 h-8 bg-gray-700 text-white flex items-center justify-center rounded-full">
                  <UserIcon className="w-5 h-5" />
                </div>
              )}
            </div>
          ))}

          {loading && (
            <div className="flex gap-3">
              <div className="w-8 h-8 bg-blue-600 text-white flex items-center justify-center rounded-full">
                <Bot className="w-5 h-5" />
              </div>
              <div className="px-4 py-3 bg-white rounded-2xl shadow">
                Typing...
              </div>
            </div>
          )}

          <div ref={messagesEndRef} />
        </div>
      </div>

      <div className="border-t p-4 bg-white">
        <ChatInput onSendMessage={handleSendMessage} disabled={loading} />
      </div>
    </div>
  );
}
