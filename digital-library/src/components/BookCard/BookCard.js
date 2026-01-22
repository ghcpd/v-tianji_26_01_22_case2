import React from 'react';
import './BookCard.css';

const BookCard = ({ book, onBorrow, onReturn, onViewDetails, isBorrowed, borrowRecord }) => {
  const handleAction = () => {
    if (isBorrowed && borrowRecord) {
      onReturn(borrowRecord.id);
    } else if (book.available) {
      onBorrow(book.id);
    }
  };

  return (
    <div className="book-card" data-testid={`book-card-${book.id}`}>
      <div className="book-card-image">
        <img src={book.coverUrl} alt={`${book.title} cover`} />
        {!book.available && !isBorrowed && (
          <div className="book-card-unavailable">Unavailable</div>
        )}
      </div>
      
      <div className="book-card-content">
        <h3 className="book-card-title">{book.title}</h3>
        <p className="book-card-author">by {book.author}</p>
        <p className="book-card-category">{book.category}</p>
        
        <div className="book-card-actions">
          <button
            className="btn btn-secondary"
            onClick={() => onViewDetails(book)}
            data-testid={`view-details-${book.id}`}
          >
            View Details
          </button>
          
          {isBorrowed ? (
            <button
              className="btn btn-warning"
              onClick={handleAction}
              data-testid={`return-${book.id}`}
            >
              Return Book
            </button>
          ) : (
            <button
              className="btn btn-primary"
              onClick={handleAction}
              disabled={!book.available}
              data-testid={`borrow-${book.id}`}
            >
              {book.available ? 'Borrow' : 'Not Available'}
            </button>
          )}
        </div>
      </div>
    </div>
  );
};

export default BookCard;
