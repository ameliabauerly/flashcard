import React, { useState, useEffect } from 'react';
import Flashcard from '../components/Flashcard';
import { getCardsByCategory, type Flashcard as FlashcardType } from '../data/flashcards';

interface StudyCardsPageProps {
  category: string;
  onNavigate: (page: 'home', category?: string) => void;
  addWrongCard: (card: FlashcardType) => void;
  wrongCards: FlashcardType[];
}

const StudyCardsPage: React.FC<StudyCardsPageProps> = ({ category, onNavigate, addWrongCard, wrongCards: globalWrongCards }) => {
  const [cards, setCards] = useState<FlashcardType[]>([]);
  const [currentCardIndex, setCurrentCardIndex] = useState(0);
  const [localWrongCards, setLocalWrongCards] = useState<FlashcardType[]>([]);
  const [isComplete, setIsComplete] = useState(false);

  useEffect(() => {
    const categoryCards = getCardsByCategory(category);
    setCards(categoryCards);
  }, [category]);

  const handleAnswer = (isCorrect: boolean) => {
    if (!isCorrect) {
      const wrongCard = cards[currentCardIndex];
      setLocalWrongCards(prev => [...prev, wrongCard]);
      addWrongCard(wrongCard);
    }

    if (currentCardIndex < cards.length - 1) {
      setCurrentCardIndex(prev => prev + 1);
    } else {
      setIsComplete(true);
    }
  };

  const handleRedoWrongCards = () => {
    setCards(localWrongCards);
    setCurrentCardIndex(0);
    setLocalWrongCards([]);
    setIsComplete(false);
  };

  const handleBackToHome = () => {
    onNavigate('home');
  };

  if (cards.length === 0) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 flex items-center justify-center p-4">
        <div className="bg-white rounded-lg shadow-xl p-8 text-center">
          <p className="text-gray-600">Loading cards...</p>
        </div>
      </div>
    );
  }

  if (isComplete) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 flex items-center justify-center p-4">
        <div className="bg-white rounded-lg shadow-xl p-8 max-w-md w-full text-center">
          <h1 className="text-3xl font-bold text-gray-800 mb-4">Study Complete!</h1>
          <p className="text-gray-600 mb-6">
            You've reviewed all {cards.length} cards in the {category} category.
          </p>
          
          {localWrongCards.length > 0 && (
            <div className="mb-6">
              <p className="text-red-600 mb-4">
                You got {localWrongCards.length} cards wrong.
              </p>
              <button
                onClick={handleRedoWrongCards}
                className="w-full bg-orange-600 hover:bg-orange-700 text-white font-semibold py-3 px-6 rounded-lg transition duration-200 mb-8"
              >
                🔄 Redo Wrong Cards
              </button>
            </div>
          )}
          
          <button
            onClick={handleBackToHome}
            className="w-full bg-blue-600 hover:bg-blue-700 text-white font-semibold py-3 px-6 rounded-lg transition duration-200"
          >
            ← Back to Home
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 flex flex-col">
      {/* Progress Bar */}
      <div className="fixed top-0 left-0 right-0 bg-white shadow-sm z-10">
        <div className="max-w-md mx-auto p-4">
          <div className="flex justify-between items-center mb-2">
            <span className="text-sm text-gray-600 capitalize">{category}</span>
            <span className="text-sm text-gray-600">
              {currentCardIndex + 1} / {cards.length}
            </span>
          </div>
          <div className="w-full bg-gray-200 rounded-full h-2">
            <div 
              className="bg-blue-600 h-2 rounded-full transition-all duration-300"
              style={{ width: `${((currentCardIndex + 1) / cards.length) * 100}%` }}
            ></div>
          </div>
        </div>
      </div>

      {/* Flashcard */}
      <div className="flex-1 flex items-center justify-center p-4 pt-20">
        <div className="w-full max-w-md">
          <Flashcard 
            card={cards[currentCardIndex]} 
            onAnswer={handleAnswer}
          />
        </div>
      </div>
    </div>
  );
};

export default StudyCardsPage; 