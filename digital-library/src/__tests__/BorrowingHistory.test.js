import React from 'react';
import { render, screen } from '@testing-library/react';
import { LibraryProvider } from '../context/LibraryContext';
import BorrowingHistory from '../components/BorrowingHistory/BorrowingHistory';

describe('BorrowingHistory Component', () => {
  beforeEach(() => {
    localStorage.clear();
  });

  it('should show empty state when no history', () => {
    render(
      <LibraryProvider>
        <BorrowingHistory />
      </LibraryProvider>
    );

    expect(screen.getByTestId('empty-history')).toBeInTheDocument();
    expect(screen.getByText('No borrowing history')).toBeInTheDocument();
  });

  it('should display borrowing history', () => {
    const mockHistory = [
      {
        id: 'borrow-1',
        book: {
          id: '1',
          title: 'The Great Gatsby',
          author: 'F. Scott Fitzgerald',
          category: 'Classic Literature',
          coverUrl: 'https://example.com/cover.jpg'
        },
        borrowDate: '2024-01-01T00:00:00.000Z',
        dueDate: '2024-01-15T00:00:00.000Z',
        returned: false
      }
    ];

    localStorage.setItem('borrowHistory', JSON.stringify(mockHistory));
    localStorage.setItem('currentBorrows', JSON.stringify(mockHistory));

    render(
      <LibraryProvider>
        <BorrowingHistory />
      </LibraryProvider>
    );

    expect(screen.getByText('The Great Gatsby')).toBeInTheDocument();
    expect(screen.getByText('by F. Scott Fitzgerald')).toBeInTheDocument();
    expect(screen.getByText('Currently Borrowed')).toBeInTheDocument();
  });

  it('should separate current and past borrows', () => {
    const mockHistory = [
      {
        id: 'borrow-1',
        book: {
          id: '1',
          title: 'Current Book',
          author: 'Author 1',
          category: 'Category',
          coverUrl: 'url1'
        },
        borrowDate: '2024-01-01T00:00:00.000Z',
        dueDate: '2024-01-15T00:00:00.000Z',
        returned: false
      },
      {
        id: 'borrow-2',
        book: {
          id: '2',
          title: 'Past Book',
          author: 'Author 2',
          category: 'Category',
          coverUrl: 'url2'
        },
        borrowDate: '2023-12-01T00:00:00.000Z',
        dueDate: '2023-12-15T00:00:00.000Z',
        returnDate: '2023-12-14T00:00:00.000Z',
        returned: true
      }
    ];

    localStorage.setItem('borrowHistory', JSON.stringify(mockHistory));
    localStorage.setItem('currentBorrows', JSON.stringify([mockHistory[0]]));

    render(
      <LibraryProvider>
        <BorrowingHistory />
      </LibraryProvider>
    );

    expect(screen.getByText(/Currently Borrowed \(1\)/)).toBeInTheDocument();
    expect(screen.getByText(/Past Borrows \(1\)/)).toBeInTheDocument();
    expect(screen.getByTestId('active-borrows')).toBeInTheDocument();
    expect(screen.getByTestId('past-borrows')).toBeInTheDocument();
  });

  it('should show overdue status for overdue books', () => {
    const overdueDate = new Date();
    overdueDate.setDate(overdueDate.getDate() - 1); // Yesterday

    const mockHistory = [
      {
        id: 'borrow-1',
        book: {
          id: '1',
          title: 'Overdue Book',
          author: 'Author',
          category: 'Category',
          coverUrl: 'url'
        },
        borrowDate: new Date(Date.now() - 20 * 24 * 60 * 60 * 1000).toISOString(),
        dueDate: overdueDate.toISOString(),
        returned: false
      }
    ];

    localStorage.setItem('borrowHistory', JSON.stringify(mockHistory));
    localStorage.setItem('currentBorrows', JSON.stringify(mockHistory));

    render(
      <LibraryProvider>
        <BorrowingHistory />
      </LibraryProvider>
    );

    const overdueElements = screen.getAllByText(/Overdue/);
    expect(overdueElements.length).toBeGreaterThan(0);
  });
});
