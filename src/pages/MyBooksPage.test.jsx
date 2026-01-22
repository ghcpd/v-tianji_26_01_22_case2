import { describe, it, expect } from 'vitest';
import { screen } from '@testing-library/react';
import { MyBooksPage } from '../pages/MyBooksPage';
import { renderWithLibrary, mockTestBooks, createTestState } from '../test/testUtils';

describe('MyBooksPage', () => {
  it('should render page header', () => {
    renderWithLibrary(<MyBooksPage />, { 
      initialState: createTestState() 
    });

    expect(screen.getByRole('heading', { name: /my books/i })).toBeInTheDocument();
  });

  it('should show empty state when no books borrowed', () => {
    renderWithLibrary(<MyBooksPage />, { 
      initialState: createTestState({ borrowedBooks: [] }) 
    });

    expect(screen.getByTestId('empty-state')).toBeInTheDocument();
    expect(screen.getByText(/no books borrowed/i)).toBeInTheDocument();
  });

  it('should show borrowed books', () => {
    const stateWithBorrowed = createTestState({
      borrowedBooks: [
        { bookId: 'test-1', borrowedAt: '2024-01-15T10:30:00Z', returnedAt: null },
      ],
      books: mockTestBooks.map(b => 
        b.id === 'test-1' ? { ...b, available: false } : b
      ),
    });

    renderWithLibrary(<MyBooksPage />, { initialState: stateWithBorrowed });

    expect(screen.getByTestId('borrowed-books')).toBeInTheDocument();
    expect(screen.getByText('Test Book One')).toBeInTheDocument();
  });

  it('should show borrowed count', () => {
    const stateWithBorrowed = createTestState({
      borrowedBooks: [
        { bookId: 'test-1', borrowedAt: '2024-01-15T10:30:00Z', returnedAt: null },
        { bookId: 'test-2', borrowedAt: '2024-01-16T10:30:00Z', returnedAt: null },
      ],
      books: mockTestBooks.map(b => 
        ['test-1', 'test-2'].includes(b.id) ? { ...b, available: false } : b
      ),
    });

    renderWithLibrary(<MyBooksPage />, { initialState: stateWithBorrowed });

    expect(screen.getByText('2 books borrowed')).toBeInTheDocument();
  });

  it('should show borrow date', () => {
    const stateWithBorrowed = createTestState({
      borrowedBooks: [
        { bookId: 'test-1', borrowedAt: '2024-01-15T10:30:00Z', returnedAt: null },
      ],
      books: mockTestBooks.map(b => 
        b.id === 'test-1' ? { ...b, available: false } : b
      ),
    });

    renderWithLibrary(<MyBooksPage />, { initialState: stateWithBorrowed });

    expect(screen.getByText(/borrowed on/i)).toBeInTheDocument();
  });

  it('should not show returned books', () => {
    const stateWithReturned = createTestState({
      borrowedBooks: [
        { bookId: 'test-1', borrowedAt: '2024-01-15T10:30:00Z', returnedAt: '2024-01-20T10:30:00Z' },
      ],
    });

    renderWithLibrary(<MyBooksPage />, { initialState: stateWithReturned });

    expect(screen.getByTestId('empty-state')).toBeInTheDocument();
  });

  it('should use singular text for one book', () => {
    const stateWithBorrowed = createTestState({
      borrowedBooks: [
        { bookId: 'test-1', borrowedAt: '2024-01-15T10:30:00Z', returnedAt: null },
      ],
      books: mockTestBooks.map(b => 
        b.id === 'test-1' ? { ...b, available: false } : b
      ),
    });

    renderWithLibrary(<MyBooksPage />, { initialState: stateWithBorrowed });

    expect(screen.getByText('1 book borrowed')).toBeInTheDocument();
  });
});
