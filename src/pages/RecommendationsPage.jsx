import { useLibrary } from '../context/LibraryContext';
import { BookList } from '../components/BookList';
import './RecommendationsPage.css';

export function RecommendationsPage() {
  const { getRecommendations, getBorrowingHistory } = useLibrary();
  const recommendations = getRecommendations();
  const history = getBorrowingHistory();

  // Determine recommendation type for messaging
  const hasHistory = history.length > 0;

  return (
    <div className="recommendations-page">
      <header className="page-header">
        <h1>Recommended For You</h1>
        <p>
          {hasHistory
            ? 'Personalized picks based on your reading history'
            : 'Popular books to get you started'}
        </p>
      </header>

      {hasHistory && (
        <div className="recommendation-insight" data-testid="recommendation-insight">
          <svg 
            className="insight-icon" 
            viewBox="0 0 24 24" 
            fill="none" 
            stroke="currentColor" 
            strokeWidth="2"
          >
            <path d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 1 1 7.072 0l-.548.547A3.374 3.374 0 0 0 14 18.469V19a2 2 0 1 1-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547Z" />
          </svg>
          <p>
            Based on your {history.length} borrowed {history.length === 1 ? 'book' : 'books'}, 
            we think you'll love these!
          </p>
        </div>
      )}

      <section className="recommendations-section">
        <BookList 
          books={recommendations} 
          emptyMessage="No recommendations available. Start borrowing books to get personalized suggestions!"
        />
      </section>

      {!hasHistory && (
        <div className="getting-started-tip" data-testid="getting-started-tip">
          <h3>💡 Tip</h3>
          <p>
            Borrow a few books to help us understand your preferences. 
            The more you read, the better our recommendations become!
          </p>
        </div>
      )}
    </div>
  );
}
