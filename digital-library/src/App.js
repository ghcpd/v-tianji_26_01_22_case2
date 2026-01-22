import React, { useState } from 'react';
import { LibraryProvider } from './context/LibraryContext';
import Header from './components/Header/Header';
import BookSearch from './components/BookSearch/BookSearch';
import BorrowingHistory from './components/BorrowingHistory/BorrowingHistory';
import Recommendations from './components/Recommendations/Recommendations';
import './App.css';

function App() {
  const [activeTab, setActiveTab] = useState('search');

  const renderContent = () => {
    switch (activeTab) {
      case 'search':
        return <BookSearch />;
      case 'history':
        return <BorrowingHistory />;
      case 'recommendations':
        return <Recommendations />;
      default:
        return <BookSearch />;
    }
  };

  return (
    <LibraryProvider>
      <div className="app">
        <Header activeTab={activeTab} onTabChange={setActiveTab} />
        <main className="app-content">
          {renderContent()}
        </main>
      </div>
    </LibraryProvider>
  );
}

export default App;
