import React from 'react';
import { useLibrary } from '../../context/LibraryContext';
import { getRecommendations } from '../../utils/helpers';
import BookCard from '../BookCard/BookCard';
import './Recommendations.css';

const Recommendations = ({ onBorrow, onReturn, onViewDetails }) => {
  const { books, borrowHistory, isBookBorrowed, getBorrowRecord } = useLibrary();

  const recommendedBooks = getRecommendations(borrowHistory, books, 6);

  if (recommendedBooks.length === 0) {
    return (
      <div className="recommendations">
        <h2>Recommended for You</h2>
        <div className="empty-state" data-testid="empty-recommendations">
          <h3>No recommendations available</h3>
          <p>Start borrowing books to get personalized recommendations!</p>
        </div>
      </div>
    );
  }

  return (
    <div className="recommendations">
      <div className="recommendations-header">
        <h2>Recommended for You</h2>
        <p className="recommendations-subtitle">
          {borrowHistory.length > 0
            ? 'Based on your reading history'
            : 'Popular books from our collection'}
        </p>
      </div>

      <div className="recommendations-grid" data-testid="recommendations-grid">
        {recommendedBooks.map(book => (
          <BookCard
            key={book.id}
            book={book}
            onBorrow={onBorrow}
            onReturn={onReturn}
            onViewDetails={onViewDetails}
            isBorrowed={isBookBorrowed(book.id)}
            borrowRecord={getBorrowRecord(book.id)}
          />
        ))}
      </div>
    </div>
  );
};

export default Recommendations;
