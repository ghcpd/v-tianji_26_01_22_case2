import React from 'react';
import { render, screen } from '@testing-library/react';
import { LibraryProvider } from '../context/LibraryContext';
import Recommendations from '../components/Recommendations/Recommendations';

describe('Recommendations Component', () => {
  const mockHandlers = {
    onBorrow: jest.fn(),
    onReturn: jest.fn(),
    onViewDetails: jest.fn()
  };

  beforeEach(() => {
    localStorage.clear();
    jest.clearAllMocks();
  });

  it('should show empty state when no recommendations', () => {
    // Mock empty books array
    localStorage.setItem('libraryBooks', JSON.stringify([]));

    render(
      <LibraryProvider>
        <Recommendations {...mockHandlers} />
      </LibraryProvider>
    );

    expect(screen.getByTestId('empty-recommendations')).toBeInTheDocument();
    expect(screen.getByText('No recommendations available')).toBeInTheDocument();
  });

  it('should display popular books when no history', () => {
    render(
      <LibraryProvider>
        <Recommendations {...mockHandlers} />
      </LibraryProvider>
    );

    expect(screen.getByText('Recommended for You')).toBeInTheDocument();
    expect(screen.getByText('Popular books from our collection')).toBeInTheDocument();
    expect(screen.getByTestId('recommendations-grid')).toBeInTheDocument();
  });

  it('should display recommendations based on history', () => {
    const mockHistory = [
      {
        id: 'borrow-1',
        book: {
          id: '3',
          title: '1984',
          author: 'George Orwell',
          category: 'Science Fiction',
          coverUrl: 'url'
        },
        borrowDate: '2024-01-01T00:00:00.000Z',
        returned: true
      }
    ];

    localStorage.setItem('borrowHistory', JSON.stringify(mockHistory));

    render(
      <LibraryProvider>
        <Recommendations {...mockHandlers} />
      </LibraryProvider>
    );

    expect(screen.getByText('Based on your reading history')).toBeInTheDocument();
  });

  it('should limit recommendations to 6 books', () => {
    render(
      <LibraryProvider>
        <Recommendations {...mockHandlers} />
      </LibraryProvider>
    );

    const grid = screen.getByTestId('recommendations-grid');
    const bookCards = grid.querySelectorAll('[data-testid^="book-card-"]');
    
    expect(bookCards.length).toBeLessThanOrEqual(6);
  });

  it('should not recommend already borrowed books', () => {
    const mockHistory = [
      {
        id: 'borrow-1',
        book: {
          id: '1',
          title: 'The Great Gatsby',
          author: 'F. Scott Fitzgerald',
          category: 'Classic Literature',
          coverUrl: 'url'
        },
        borrowDate: '2024-01-01T00:00:00.000Z',
        returned: false
      }
    ];

    localStorage.setItem('borrowHistory', JSON.stringify(mockHistory));
    localStorage.setItem('currentBorrows', JSON.stringify(mockHistory));

    render(
      <LibraryProvider>
        <Recommendations {...mockHandlers} />
      </LibraryProvider>
    );

    // The Great Gatsby should not be in recommendations since it's borrowed
    expect(screen.queryByText('The Great Gatsby')).not.toBeInTheDocument();
  });
});
