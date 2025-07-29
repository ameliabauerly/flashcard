import React, { useState } from 'react';
import type { Flashcard as FlashcardType } from '../data/flashcards';

interface FlashcardProps {
  card: FlashcardType;
  onAnswer: (isCorrect: boolean) => void;
}

const Flashcard: React.FC<FlashcardProps> = ({ card, onAnswer }) => {
  const [isFlipped, setIsFlipped] = useState(false);
  const [showButtons, setShowButtons] = useState(false);

  const handleFlip = () => {
    if (!isFlipped) {
      setIsFlipped(true);
      setShowButtons(true);
    }
  };

  const handleAnswer = (isCorrect: boolean) => {
    onAnswer(isCorrect);
    setIsFlipped(false);
    setShowButtons(false);
  };

  return (
    <div className="w-full flex items-center justify-center">
      <div className="max-w-md w-full">
        {/* Flashcard */}
        <div 
          className={`bg-white rounded-lg shadow-xl p-8 mb-6 cursor-pointer transition-all duration-300 transform ${
            isFlipped ? 'rotate-y-180' : ''
          }`}
          onClick={handleFlip}
        >
          <div className="text-center">
            <h2 className="text-3xl font-bold text-gray-800 mb-4">
              {isFlipped ? card.english : card.spanish}
            </h2>
            {!isFlipped && (
              <p className="text-gray-600 text-sm">Click to flip</p>
            )}
          </div>
        </div>

        {/* Answer Buttons */}
        {showButtons && (
          <div className="space-y-6">
            <button
              onClick={() => handleAnswer(true)}
              className="w-full bg-green-600 hover:bg-green-700 text-white font-semibold py-3 px-6 rounded-lg transition duration-200 flex items-center justify-center"
            >
              ✅ I got it right
            </button>
            <button
              onClick={() => handleAnswer(false)}
              className="w-full bg-red-600 hover:bg-red-700 text-white font-semibold py-3 px-6 rounded-lg transition duration-200 flex items-center justify-center"
            >
              ❌ I got it wrong
            </button>
          </div>
        )}
      </div>
    </div>
  );
};

export default Flashcard; 