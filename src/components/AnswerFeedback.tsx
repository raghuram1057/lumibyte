import { useState } from 'react';
import { ThumbsUp, ThumbsDown } from 'lucide-react';

interface AnswerFeedbackProps {
  messageId: string;
  sessionId: string;
  initialFeedback: 'like' | 'dislike' | null;
}

export default function AnswerFeedback({
  messageId,
  sessionId,
  initialFeedback,
}: AnswerFeedbackProps) {
  const [feedback, setFeedback] = useState<'like' | 'dislike' | null>(initialFeedback);

  const handleFeedback = async (type: 'like' | 'dislike') => {
    const newFeedback = feedback === type ? null : type;
    setFeedback(newFeedback);

    try {
      await fetch(`http://localhost:3004/api/feedback/${sessionId}/${messageId}`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ feedback: newFeedback }),
      });
    } catch (error) {
      console.error('Error submitting feedback:', error);
    }
  };

  return (
    <div className="flex items-center gap-2 mt-2">
      <button
        onClick={() => handleFeedback('like')}
        className={`p-1.5 rounded-lg transition-colors ${
          feedback === 'like'
            ? 'bg-green-100 dark:bg-green-900 text-green-700 dark:text-green-300'
            : 'hover:bg-gray-100 dark:hover:bg-gray-800 text-gray-500 dark:text-gray-400'
        }`}
        aria-label="Like"
      >
        <ThumbsUp className="w-4 h-4" />
      </button>
      <button
        onClick={() => handleFeedback('dislike')}
        className={`p-1.5 rounded-lg transition-colors ${
          feedback === 'dislike'
            ? 'bg-red-100 dark:bg-red-900 text-red-700 dark:text-red-300'
            : 'hover:bg-gray-100 dark:hover:bg-gray-800 text-gray-500 dark:text-gray-400'
        }`}
        aria-label="Dislike"
      >
        <ThumbsDown className="w-4 h-4" />
      </button>
    </div>
  );
}
