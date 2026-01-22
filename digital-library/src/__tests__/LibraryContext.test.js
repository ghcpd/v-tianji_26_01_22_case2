import React from 'react';
import { render, screen, waitFor, act } from '@testing-library/react';
import { LibraryProvider, useLibrary } from '../context/LibraryContext';

// Test component to access context
const TestComponent = () => {
  const {
    books,
    borrowHistory,
    currentBorrows,
    borrowBook,
    returnBook,
    isBookBorrowed,
    getBorrowRecord
  } = useLibrary();

  return (
    <div>
      <div data-testid="books-count">{books.length}</div>
      <div data-testid="history-count">{borrowHistory.length}</div>
      <div data-testid="current-count">{currentBorrows.length}</div>
      <button onClick={() => borrowBook('1')} data-testid="borrow-btn">
        Borrow
      </button>
      <button onClick={() => {
        const record = currentBorrows[0];
        if (record) returnBook(record.id);
      }} data-testid="return-btn">
        Return
      </button>
      <div data-testid="is-borrowed">{isBookBorrowed('1') ? 'yes' : 'no'}</div>
      <div data-testid="borrow-record">
        {getBorrowRecord('1') ? 'found' : 'not-found'}
      </div>
    </div>
  );
};

describe('LibraryContext', () => {
  beforeEach(() => {
    localStorage.clear();
    jest.clearAllMocks();
  });

  it('should provide initial state', () => {
    render(
      <LibraryProvider>
        <TestComponent />
      </LibraryProvider>
    );

    expect(screen.getByTestId('books-count')).toHaveTextContent('15');
    expect(screen.getByTestId('history-count')).toHaveTextContent('0');
    expect(screen.getByTestId('current-count')).toHaveTextContent('0');
  });

  it('should borrow a book', async () => {
    render(
      <LibraryProvider>
        <TestComponent />
      </LibraryProvider>
    );

    await act(async () => {
      const borrowBtn = screen.getByTestId('borrow-btn');
      borrowBtn.click();
    });

    await waitFor(() => {
      expect(screen.getByTestId('history-count')).toHaveTextContent('1');
      expect(screen.getByTestId('current-count')).toHaveTextContent('1');
      expect(screen.getByTestId('is-borrowed')).toHaveTextContent('yes');
      expect(screen.getByTestId('borrow-record')).toHaveTextContent('found');
    });
  });

  it('should return a book', async () => {
    render(
      <LibraryProvider>
        <TestComponent />
      </LibraryProvider>
    );

    // First borrow
    await act(async () => {
      screen.getByTestId('borrow-btn').click();
    });

    await waitFor(() => {
      expect(screen.getByTestId('current-count')).toHaveTextContent('1');
    });

    // Then return
    await act(async () => {
      screen.getByTestId('return-btn').click();
    });

    await waitFor(() => {
      expect(screen.getByTestId('current-count')).toHaveTextContent('0');
      expect(screen.getByTestId('is-borrowed')).toHaveTextContent('no');
      expect(screen.getByTestId('history-count')).toHaveTextContent('1');
    });
  });

  it('should throw error when borrowing unavailable book', () => {
    const TestErrorComponent = () => {
      const { borrowBook } = useLibrary();
      
      try {
        borrowBook('3'); // Book ID 3 is unavailable
      } catch (error) {
        return <div data-testid="error">{error.message}</div>;
      }
      
      return null;
    };

    render(
      <LibraryProvider>
        <TestErrorComponent />
      </LibraryProvider>
    );

    expect(screen.getByTestId('error')).toHaveTextContent('Book is not available');
  });

  it('should persist state to localStorage', async () => {
    render(
      <LibraryProvider>
        <TestComponent />
      </LibraryProvider>
    );

    await act(async () => {
      screen.getByTestId('borrow-btn').click();
    });

    await waitFor(() => {
      expect(screen.getByTestId('history-count')).toHaveTextContent('1');
      
      // Verify the data was stored in localStorage
      const borrowHistoryData = localStorage.getItem('borrowHistory');
      const currentBorrowsData = localStorage.getItem('currentBorrows');
      
      expect(borrowHistoryData).toBeTruthy();
      expect(currentBorrowsData).toBeTruthy();
      
      // Verify the structure is correct
      const historyArray = JSON.parse(borrowHistoryData);
      const currentArray = JSON.parse(currentBorrowsData);
      
      expect(historyArray).toHaveLength(1);
      expect(currentArray).toHaveLength(1);
    });
  });
});
