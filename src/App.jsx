import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { LibraryProvider } from './context/LibraryContext';
import { Navigation } from './components/Navigation';
import { Notification } from './components/Notification';
import { BrowsePage } from './pages/BrowsePage';
import { MyBooksPage } from './pages/MyBooksPage';
import { HistoryPage } from './pages/HistoryPage';
import { RecommendationsPage } from './pages/RecommendationsPage';
import './App.css';

function App() {
  return (
    <LibraryProvider>
      <BrowserRouter>
        <div className="app">
          <Navigation />
          <main className="main-content">
            <Routes>
              <Route path="/" element={<BrowsePage />} />
              <Route path="/my-books" element={<MyBooksPage />} />
              <Route path="/history" element={<HistoryPage />} />
              <Route path="/recommendations" element={<RecommendationsPage />} />
            </Routes>
          </main>
          <Notification />
        </div>
      </BrowserRouter>
    </LibraryProvider>
  );
}

export default App;
