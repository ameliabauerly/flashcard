import React from 'react';

interface StatsPageProps {
  onNavigate: (page: 'home') => void;
}

const StatsPage: React.FC<StatsPageProps> = ({ onNavigate }) => {
  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 flex items-center justify-center p-4">
      <div className="bg-white rounded-lg shadow-xl p-8 max-w-md w-full">
        <div className="text-center mb-8">
          <h1 className="text-3xl font-bold text-gray-800 mb-2">Statistics</h1>
          <p className="text-gray-600">Your learning progress</p>
        </div>
        
        <div className="space-y-6 mb-6">
          <div className="bg-blue-50 p-4 rounded-lg">
            <h3 className="font-semibold text-blue-800">Total Cards Studied</h3>
            <p className="text-2xl font-bold text-blue-600">0</p>
          </div>
          
          <div className="bg-green-50 p-4 rounded-lg">
            <h3 className="font-semibold text-green-800">Correct Answers</h3>
            <p className="text-2xl font-bold text-green-600">0</p>
          </div>
          
          <div className="bg-red-50 p-4 rounded-lg">
            <h3 className="font-semibold text-red-800">Incorrect Answers</h3>
            <p className="text-2xl font-bold text-red-600">0</p>
          </div>
          
          <div className="bg-purple-50 p-4 rounded-lg">
            <h3 className="font-semibold text-purple-800">Accuracy</h3>
            <p className="text-2xl font-bold text-purple-600">0%</p>
          </div>
        </div>
        
        <button
          onClick={() => onNavigate('home')}
          className="w-full bg-blue-600 hover:bg-blue-700 text-white font-semibold py-3 px-6 rounded-lg transition duration-200"
        >
          ← Back to Home
        </button>
      </div>
    </div>
  );
};

export default StatsPage; 