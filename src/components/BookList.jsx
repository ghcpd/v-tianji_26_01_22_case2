import { BookCard } from './BookCard';
import './BookList.css';

export function BookList({ books, emptyMessage = 'No books found' }) {
  if (!books || books.length === 0) {
    return (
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
        <p className="empty-message">{emptyMessage}</p>
      </div>
    );
  }

  return (
    <div className="book-list" data-testid="book-list">
      {books.map((book) => (
        <BookCard key={book.id} book={book} />
      ))}
    </div>
  );
}
