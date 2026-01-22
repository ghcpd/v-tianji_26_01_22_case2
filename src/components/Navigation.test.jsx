import { describe, it, expect } from 'vitest';
import { screen } from '@testing-library/react';
import { Navigation } from '../components/Navigation';
import { renderWithLibrary, createTestState } from '../test/testUtils';

describe('Navigation Component', () => {
  it('should render navigation with all links', () => {
    renderWithLibrary(<Navigation />, { 
      initialState: createTestState() 
    });

    expect(screen.getByText('Digital Library')).toBeInTheDocument();
    expect(screen.getByText('Browse')).toBeInTheDocument();
    expect(screen.getByText('My Books')).toBeInTheDocument();
    expect(screen.getByText('History')).toBeInTheDocument();
    expect(screen.getByText('For You')).toBeInTheDocument();
  });

  it('should render correct navigation links', () => {
    renderWithLibrary(<Navigation />, { 
      initialState: createTestState() 
    });

    expect(screen.getByRole('link', { name: /browse/i })).toHaveAttribute('href', '/');
    expect(screen.getByRole('link', { name: /my books/i })).toHaveAttribute('href', '/my-books');
    expect(screen.getByRole('link', { name: /history/i })).toHaveAttribute('href', '/history');
    expect(screen.getByRole('link', { name: /for you/i })).toHaveAttribute('href', '/recommendations');
  });

  it('should not show badge when no books borrowed', () => {
    renderWithLibrary(<Navigation />, { 
      initialState: createTestState({ borrowedBooks: [] }) 
    });

    expect(screen.queryByTestId('borrowed-count')).not.toBeInTheDocument();
  });

  it('should show borrowed count badge when books are borrowed', () => {
    const stateWithBorrowed = createTestState({
      borrowedBooks: [
        { bookId: 'test-1', borrowedAt: '2024-01-01', returnedAt: null },
        { bookId: 'test-2', borrowedAt: '2024-01-02', returnedAt: null },
      ]
    });

    renderWithLibrary(<Navigation />, { initialState: stateWithBorrowed });

    const badge = screen.getByTestId('borrowed-count');
    expect(badge).toBeInTheDocument();
    expect(badge).toHaveTextContent('2');
  });

  it('should not count returned books in badge', () => {
    const stateWithMixed = createTestState({
      borrowedBooks: [
        { bookId: 'test-1', borrowedAt: '2024-01-01', returnedAt: null },
        { bookId: 'test-2', borrowedAt: '2024-01-02', returnedAt: '2024-01-03' }, // returned
      ]
    });

    renderWithLibrary(<Navigation />, { initialState: stateWithMixed });

    const badge = screen.getByTestId('borrowed-count');
    expect(badge).toHaveTextContent('1');
  });

  it('should have navigation role', () => {
    renderWithLibrary(<Navigation />, { 
      initialState: createTestState() 
    });

    expect(screen.getByRole('navigation')).toBeInTheDocument();
  });
});
