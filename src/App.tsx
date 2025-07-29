import React, { useState } from 'react';
import HomePage from './pages/HomePage';
import CategorySelectionPage from './pages/CategorySelectionPage';
import StudyCardsPage from './pages/StudyCardsPage';
import StatsPage from './pages/StatsPage';
import './App.css';

type Page = 'home' | 'study' | 'quiz' | 'study-cards' | 'quiz-selection' | 'stats';

interface AppState {
  currentPage: Page;
  selectedCategory?: string;
  studyMode?: 'study' | 'quiz';
}

function App() {
  const [appState, setAppState] = useState<AppState>({
    currentPage: 'home'
  });

  const handleNavigate = (page: Page, category?: string) => {
    setAppState({
      currentPage: page,
      selectedCategory: category,
      studyMode: page === 'study' ? 'study' : page === 'quiz' ? 'quiz' : appState.studyMode
    });
  };

  const renderCurrentPage = () => {
    switch (appState.currentPage) {
      case 'home':
        return <HomePage onNavigate={handleNavigate} />;
      
      case 'study':
        return (
          <CategorySelectionPage 
            mode="study" 
            onNavigate={handleNavigate} 
          />
        );
      
      case 'quiz':
        return (
          <CategorySelectionPage 
            mode="quiz" 
            onNavigate={handleNavigate} 
          />
        );
      
      case 'study-cards':
        return appState.selectedCategory ? (
          <StudyCardsPage 
            category={appState.selectedCategory} 
            onNavigate={handleNavigate} 
          />
        ) : (
          <HomePage onNavigate={handleNavigate} />
        );
      
      case 'stats':
        return <StatsPage onNavigate={handleNavigate} />;
      
      default:
        return <HomePage onNavigate={handleNavigate} />;
    }
  };

  return (
    <div className="App">
      {renderCurrentPage()}
    </div>
  );
}

export default App;
