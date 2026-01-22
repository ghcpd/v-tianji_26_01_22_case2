import { useLibrary } from '../context/LibraryContext';
import { BookCard } from '../components/BookCard';
import './MyBooksPage.css';

export function MyBooksPage() {
  const { getCurrentlyBorrowed } = useLibrary();
  const borrowedBooks = getCurrentlyBorrowed();

  const formatDate = (dateString) => {
    return new Date(dateString).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'short',
      day: 'numeric',
    });
  };

  return (
    <div className="my-books-page">
      <header className="page-header">
        <h1>My Books</h1>
        <p>Books you currently have borrowed</p>
      </header>

      {borrowedBooks.length === 0 ? (
        <div className="empty-state" data-testid="empty-state">
          <svg 
            className="empty-icon" 
            viewBox="0 0 24 24" 
            fill="none" 
            stroke="currentColor" 
            strokeWidth="1.5"
          >
            <path d="M12 6.042A8.967 8.967 0 0 0 6 3.75c-1.052 0-2.062.18-3 .512v14.25A8.987 8.987 0 0 1 6 18c2.305 0 4.408.867 6 2.292m0-14.25a8.966 8.966 0 0 1 6-2.292c1.052 0 2.062.18 3 .512v14.25A8.987 8.987 0 0 0 18 18a8.967 8.967 0 0 0-6 2.292m0-14.25v14.25" />
          </svg>
          <h2>No books borrowed</h2>
          <p>Browse the library to find your next read!</p>
        </div>
      ) : (
        <div className="borrowed-books" data-testid="borrowed-books">
          <div className="borrowed-summary">
            <span className="borrowed-count">
              {borrowedBooks.length} {borrowedBooks.length === 1 ? 'book' : 'books'} borrowed
            </span>
          </div>

          <div className="borrowed-list">
            {borrowedBooks.map(({ book, borrowedAt }) => (
              <div key={book.id} className="borrowed-item">
                <BookCard book={book} />
                <div className="borrow-info">
                  <span className="borrow-date">
                    Borrowed on {formatDate(borrowedAt)}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
