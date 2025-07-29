import React from 'react';

interface HomePageProps {
  onNavigate: (page: 'home' | 'study' | 'quiz' | 'stats') => void;
  resetWrongCards: () => void;
  wrongCardsCount: number;
}

const HomePage: React.FC<HomePageProps> = ({ onNavigate, resetWrongCards, wrongCardsCount }) => {
  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 flex items-center justify-center p-4">
      <div className="bg-white rounded-lg shadow-xl p-8 max-w-md w-full">
        <div className="text-center mb-8">
          <h1 className="text-4xl font-bold text-gray-800 mb-2">Spanish Flashcards</h1>
          <p className="text-gray-600">Learn Spanish vocabulary with interactive flashcards</p>
        </div>
        
        <div className="space-y-8">
          <button
            onClick={() => onNavigate('study')}
            className="w-full bg-blue-600 hover:bg-blue-700 text-white font-semibold py-3 px-6 rounded-lg transition duration-200 flex items-center justify-center"
          >
            📚 Study Mode
          </button>
          
          <button
            onClick={() => onNavigate('quiz')}
            className="w-full bg-green-600 hover:bg-green-700 text-white font-semibold py-3 px-6 rounded-lg transition duration-200 flex items-center justify-center"
          >
            🧠 Quiz Mode
          </button>
          
          <button
            onClick={() => onNavigate('stats')}
            className="w-full bg-purple-600 hover:bg-purple-700 text-white font-semibold py-3 px-6 rounded-lg transition duration-200 flex items-center justify-center"
          >
            📊 Stats Page
          </button>
        </div>
        
        {wrongCardsCount > 0 && (
          <div className="mt-6 p-4 bg-orange-50 rounded-lg">
            <p className="text-orange-800 mb-3">
              You have {wrongCardsCount} cards marked as incorrect from previous sessions.
            </p>
            <button
              onClick={resetWrongCards}
              className="w-full bg-orange-600 hover:bg-orange-700 text-white font-semibold py-2 px-4 rounded-lg transition duration-200 text-sm"
            >
              🗑️ Clear Wrong Cards List
            </button>
          </div>
        )}
        
        <div className="mt-8 text-center text-sm text-gray-500">
          <p>Choose your learning mode to get started!</p>
        </div>
      </div>
    </div>
  );
};

export default HomePage; 