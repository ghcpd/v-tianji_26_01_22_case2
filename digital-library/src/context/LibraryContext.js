import React, { createContext, useContext, useState, useEffect } from 'react';
import { mockBooks } from '../data/mockBooks';

const LibraryContext = createContext();

export const useLibrary = () => {
  const context = useContext(LibraryContext);
  if (!context) {
    throw new Error('useLibrary must be used within a LibraryProvider');
  }
  return context;
};

export const LibraryProvider = ({ children }) => {
  // Load initial state from localStorage or use defaults
  const [books, setBooks] = useState(() => {
    const saved = localStorage.getItem('libraryBooks');
    return saved ? JSON.parse(saved) : mockBooks;
  });

  const [borrowHistory, setBorrowHistory] = useState(() => {
    const saved = localStorage.getItem('borrowHistory');
    return saved ? JSON.parse(saved) : [];
  });

  const [currentBorrows, setCurrentBorrows] = useState(() => {
    const saved = localStorage.getItem('currentBorrows');
    return saved ? JSON.parse(saved) : [];
  });

  // Persist state to localStorage
  useEffect(() => {
    localStorage.setItem('libraryBooks', JSON.stringify(books));
  }, [books]);

  useEffect(() => {
    localStorage.setItem('borrowHistory', JSON.stringify(borrowHistory));
  }, [borrowHistory]);

  useEffect(() => {
    localStorage.setItem('currentBorrows', JSON.stringify(currentBorrows));
  }, [currentBorrows]);

  /**
   * Borrow a book
   */
  const borrowBook = (bookId) => {
    const book = books.find(b => b.id === bookId);
    
    if (!book) {
      throw new Error('Book not found');
    }

    if (!book.available) {
      throw new Error('Book is not available');
    }

    const alreadyBorrowed = currentBorrows.some(b => b.book.id === bookId);
    if (alreadyBorrowed) {
      throw new Error('You have already borrowed this book');
    }

    // Update book availability
    setBooks(prevBooks =>
      prevBooks.map(b =>
        b.id === bookId ? { ...b, available: false } : b
      )
    );

    // Add to current borrows
    const borrowRecord = {
      id: `${bookId}-${Date.now()}`,
      book,
      borrowDate: new Date().toISOString(),
      dueDate: new Date(Date.now() + 14 * 24 * 60 * 60 * 1000).toISOString(), // 14 days from now
      returned: false
    };

    setCurrentBorrows(prev => [...prev, borrowRecord]);
    setBorrowHistory(prev => [...prev, borrowRecord]);
  };

  /**
   * Return a book
   */
  const returnBook = (borrowId) => {
    const borrowRecord = currentBorrows.find(b => b.id === borrowId);
    
    if (!borrowRecord) {
      throw new Error('Borrow record not found');
    }

    // Update book availability
    setBooks(prevBooks =>
      prevBooks.map(b =>
        b.id === borrowRecord.book.id ? { ...b, available: true } : b
      )
    );

    // Remove from current borrows
    setCurrentBorrows(prev => prev.filter(b => b.id !== borrowId));

    // Update history with return date
    setBorrowHistory(prev =>
      prev.map(record =>
        record.id === borrowId
          ? { ...record, returned: true, returnDate: new Date().toISOString() }
          : record
      )
    );
  };

  /**
   * Check if a book is currently borrowed by the user
   */
  const isBookBorrowed = (bookId) => {
    return currentBorrows.some(b => b.book.id === bookId);
  };

  /**
   * Get borrow record for a specific book
   */
  const getBorrowRecord = (bookId) => {
    return currentBorrows.find(b => b.book.id === bookId);
  };

  /**
   * Reset library to initial state (for testing)
   */
  const resetLibrary = () => {
    setBooks(mockBooks);
    setBorrowHistory([]);
    setCurrentBorrows([]);
    localStorage.clear();
  };

  const value = {
    books,
    borrowHistory,
    currentBorrows,
    borrowBook,
    returnBook,
    isBookBorrowed,
    getBorrowRecord,
    resetLibrary
  };

  return (
    <LibraryContext.Provider value={value}>
      {children}
    </LibraryContext.Provider>
  );
};
