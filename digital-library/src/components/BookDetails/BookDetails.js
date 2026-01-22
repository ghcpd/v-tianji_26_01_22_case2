import React from 'react';
import { formatDate } from '../../utils/helpers';
import './BookDetails.css';

const BookDetails = ({ book, onClose, onBorrow, onReturn, isBorrowed, borrowRecord }) => {
  const handleAction = () => {
    if (isBorrowed && borrowRecord) {
      onReturn(borrowRecord.id);
      onClose();
    } else if (book.available) {
      onBorrow(book.id);
      onClose();
    }
  };

  return (
    <div className="modal-overlay" onClick={onClose} data-testid="book-details-modal">
      <div className="modal-content" onClick={(e) => e.stopPropagation()}>
        <button className="modal-close" onClick={onClose} data-testid="close-modal">
          ×
        </button>

        <div className="book-details">
          <div className="book-details-image">
            <img src={book.coverUrl} alt={`${book.title} cover`} />
          </div>

          <div className="book-details-info">
            <h2>{book.title}</h2>
            <p className="book-author">by {book.author}</p>
            
            <div className="book-meta">
              <span className="book-category">{book.category}</span>
              <span className="book-year">Published: {book.publishYear}</span>
              <span className="book-isbn">ISBN: {book.isbn}</span>
            </div>

            <div className="book-description">
              <h3>Description</h3>
              <p>{book.description}</p>
            </div>

            <div className="book-status">
              <h3>Status</h3>
              {isBorrowed && borrowRecord ? (
                <div className="borrowed-info">
                  <p><strong>Currently borrowed by you</strong></p>
                  <p>Borrowed: {formatDate(borrowRecord.borrowDate)}</p>
                  <p>Due: {formatDate(borrowRecord.dueDate)}</p>
                </div>
              ) : (
                <p className={book.available ? 'available' : 'unavailable'}>
                  {book.available ? '✓ Available' : '✗ Currently unavailable'}
                </p>
              )}
            </div>

            <div className="book-details-actions">
              {isBorrowed ? (
                <button
                  className="btn btn-warning btn-large"
                  onClick={handleAction}
                  data-testid="return-book-details"
                >
                  Return Book
                </button>
              ) : (
                <button
                  className="btn btn-primary btn-large"
                  onClick={handleAction}
                  disabled={!book.available}
                  data-testid="borrow-book-details"
                >
                  {book.available ? 'Borrow Book' : 'Not Available'}
                </button>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default BookDetails;
