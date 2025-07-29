import React from 'react';
import { getCategories } from '../data/flashcards';

interface CategorySelectionPageProps {
  mode: 'study' | 'quiz';
  onNavigate: (page: 'home' | 'study-cards' | 'quiz-selection', category?: string) => void;
}

const CategorySelectionPage: React.FC<CategorySelectionPageProps> = ({ mode, onNavigate }) => {
  const categories = getCategories();

  const handleCategorySelect = (category: string) => {
    if (mode === 'study') {
      onNavigate('study-cards', category);
    } else {
      onNavigate('quiz-selection', category);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 flex items-center justify-center p-4">
      <div className="bg-white rounded-lg shadow-xl p-8 max-w-md w-full">
        <div className="text-center mb-8">
          <h1 className="text-3xl font-bold text-gray-800 mb-2">
            {mode === 'study' ? 'Study Mode' : 'Quiz Mode'}
          </h1>
          <p className="text-gray-600">Select a category to get started</p>
        </div>
        
        <div className="space-y-8 mb-6">
          {categories.map((category) => (
            <button
              key={category}
              onClick={() => handleCategorySelect(category)}
              className="w-full bg-gradient-to-r from-blue-500 to-purple-600 hover:from-blue-600 hover:to-purple-700 text-white font-semibold py-4 px-6 rounded-lg transition duration-200 flex items-center justify-center capitalize"
            >
              {category === 'animals' && '🐾 Animals'}
              {category === 'food' && '🍎 Food'}
              {category === 'verbs' && '🏃 Verbs'}
            </button>
          ))}
        </div>
        
        <button
          onClick={() => onNavigate('home')}
          className="w-full bg-gray-500 hover:bg-gray-600 text-white font-semibold py-3 px-6 rounded-lg transition duration-200"
        >
          ← Back to Home
        </button>
      </div>
    </div>
  );
};

export default CategorySelectionPage; 