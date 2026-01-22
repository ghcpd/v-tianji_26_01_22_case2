import React, { useState } from 'react';
import { useLibrary } from '../../context/LibraryContext';
import { searchBooks, filterByCategory } from '../../utils/helpers';
import { getCategories } from '../../data/mockBooks';
import BookCard from '../BookCard/BookCard';
import BookDetails from '../BookDetails/BookDetails';
import './BookSearch.css';

const BookSearch = () => {
  const { books, borrowBook, returnBook, isBookBorrowed, getBorrowRecord } = useLibrary();
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('All Categories');
  const [selectedBook, setSelectedBook] = useState(null);
  const [notification, setNotification] = useState(null);

  const categories = ['All Categories', ...getCategories()];

  // Filter and search books
  const filteredBooks = filterByCategory(
    searchBooks(books, searchQuery),
    selectedCategory
  );

  const showNotification = (message, type = 'success') => {
    setNotification({ message, type });
    setTimeout(() => setNotification(null), 3000);
  };

  const handleBorrow = (bookId) => {
    try {
      borrowBook(bookId);
      showNotification('Book borrowed successfully!', 'success');
    } catch (error) {
      showNotification(error.message, 'error');
    }
  };

  const handleReturn = (borrowId) => {
    try {
      returnBook(borrowId);
      showNotification('Book returned successfully!', 'success');
    } catch (error) {
      showNotification(error.message, 'error');
    }
  };

  return (
    <div className="book-search">
      <div className="search-controls">
        <div className="search-bar">
          <input
            type="text"
            placeholder="Search by title, author, category, or description..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="search-input"
            data-testid="search-input"
          />
        </div>

        <div className="category-filter">
          <select
            value={selectedCategory}
            onChange={(e) => setSelectedCategory(e.target.value)}
            className="category-select"
            data-testid="category-select"
          >
            {categories.map(category => (
              <option key={category} value={category}>
                {category}
              </option>
            ))}
          </select>
        </div>
      </div>

      {notification && (
        <div className={`notification notification-${notification.type}`} data-testid="notification">
          {notification.message}
        </div>
      )}

      <div className="search-results-info">
        <p>{filteredBooks.length} book{filteredBooks.length !== 1 ? 's' : ''} found</p>
      </div>

      {filteredBooks.length === 0 ? (
        <div className="empty-state" data-testid="empty-state">
          <h3>No books found</h3>
          <p>Try adjusting your search criteria or browse all categories.</p>
        </div>
      ) : (
        <div className="books-grid" data-testid="books-grid">
          {filteredBooks.map(book => (
            <BookCard
              key={book.id}
              book={book}
              onBorrow={handleBorrow}
              onReturn={handleReturn}
              onViewDetails={setSelectedBook}
              isBorrowed={isBookBorrowed(book.id)}
              borrowRecord={getBorrowRecord(book.id)}
            />
          ))}
        </div>
      )}

      {selectedBook && (
        <BookDetails
          book={selectedBook}
          onClose={() => setSelectedBook(null)}
          onBorrow={handleBorrow}
          onReturn={handleReturn}
          isBorrowed={isBookBorrowed(selectedBook.id)}
          borrowRecord={getBorrowRecord(selectedBook.id)}
        />
      )}
    </div>
  );
};

export default BookSearch;
