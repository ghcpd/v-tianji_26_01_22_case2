import { useLibrary } from '../context/LibraryContext';
import './BookCard.css';

export function BookCard({ book, showActions = true }) {
  const { borrowBook, returnBook, isBookBorrowed } = useLibrary();
  
  const isBorrowed = isBookBorrowed(book.id);
  const isAvailable = book.available;

  const handleBorrow = () => {
    if (isAvailable && !isBorrowed) {
      borrowBook(book.id);
    }
  };

  const handleReturn = () => {
    if (isBorrowed) {
      returnBook(book.id);
    }
  };

  return (
    <article className="book-card" data-testid="book-card">
      <div className="book-cover">
        <img 
          src={book.coverUrl} 
          alt={`Cover of ${book.title}`}
          loading="lazy"
        />
        <span className={`availability-badge ${isAvailable ? 'available' : 'borrowed'}`}>
          {isAvailable ? 'Available' : 'Borrowed'}
        </span>
      </div>
      
      <div className="book-info">
        <span className="book-category">{book.category}</span>
        <h3 className="book-title">{book.title}</h3>
        <p className="book-author">by {book.author}</p>
        <p className="book-description">{book.description}</p>
        
        {showActions && (
          <div className="book-actions">
            {isBorrowed ? (
              <button 
                className="btn btn-return" 
                onClick={handleReturn}
                aria-label={`Return ${book.title}`}
              >
                Return Book
              </button>
            ) : (
              <button 
                className="btn btn-borrow" 
                onClick={handleBorrow}
                disabled={!isAvailable}
                aria-label={`Borrow ${book.title}`}
              >
                {isAvailable ? 'Borrow' : 'Unavailable'}
              </button>
            )}
          </div>
        )}
      </div>
    </article>
  );
}
