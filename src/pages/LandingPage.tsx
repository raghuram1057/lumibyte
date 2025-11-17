import { useNavigate } from 'react-router-dom';
import { MessageSquare, Sparkles } from 'lucide-react';

export default function LandingPage() {
  const navigate = useNavigate();

  const handleNewChat = async () => {
    try {
      const response = await fetch('http://localhost:3004/api/new-chat');
      const data = await response.json();
      navigate(`/chat/${data.sessionId}`);
    } catch (error) {
      console.error('Error creating new chat:', error);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-gray-100 dark:from-gray-900 dark:to-gray-800 flex items-center justify-center p-4">
      <div className="max-w-2xl w-full text-center">
        <div className="mb-8 flex justify-center">
          <div className="w-20 h-20 bg-gradient-to-br from-blue-600 to-blue-800 rounded-2xl flex items-center justify-center shadow-xl">
            <MessageSquare className="w-10 h-10 text-white" />
          </div>
        </div>

        <h1 className="text-5xl font-bold text-gray-900 dark:text-white mb-4">
          Welcome to ChatApp
        </h1>

        <p className="text-xl text-gray-600 dark:text-gray-300 mb-12">
          Your intelligent assistant for data-driven insights and analysis
        </p>

        <button
          onClick={handleNewChat}
          className="inline-flex items-center gap-3 px-8 py-4 bg-blue-600 hover:bg-blue-700 text-white text-lg font-semibold rounded-xl shadow-lg hover:shadow-xl transition-all transform hover:scale-105"
        >
          <Sparkles className="w-6 h-6" />
          Start New Chat
        </button>

        <div className="mt-16 grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="bg-white dark:bg-gray-800 p-6 rounded-xl shadow-md">
            <h3 className="font-semibold text-gray-900 dark:text-white mb-2">
              Structured Data
            </h3>
            <p className="text-sm text-gray-600 dark:text-gray-300">
              Get responses in clean, organized table formats
            </p>
          </div>

          <div className="bg-white dark:bg-gray-800 p-6 rounded-xl shadow-md">
            <h3 className="font-semibold text-gray-900 dark:text-white mb-2">
              Session History
            </h3>
            <p className="text-sm text-gray-600 dark:text-gray-300">
              Access all your past conversations anytime
            </p>
          </div>

          <div className="bg-white dark:bg-gray-800 p-6 rounded-xl shadow-md">
            <h3 className="font-semibold text-gray-900 dark:text-white mb-2">
              Smart Feedback
            </h3>
            <p className="text-sm text-gray-600 dark:text-gray-300">
              Rate responses to improve your experience
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
