import { describe, it, expect } from 'vitest';
import { screen } from '@testing-library/react';
import { RecommendationsPage } from '../pages/RecommendationsPage';
import { renderWithLibrary, mockTestBooks, createTestState } from '../test/testUtils';

describe('RecommendationsPage', () => {
  it('should render page header', () => {
    renderWithLibrary(<RecommendationsPage />, { 
      initialState: createTestState() 
    });

    expect(screen.getByRole('heading', { name: /recommended for you/i })).toBeInTheDocument();
  });

  it('should show getting started tip when no history', () => {
    renderWithLibrary(<RecommendationsPage />, { 
      initialState: createTestState({ borrowedBooks: [] }) 
    });

    expect(screen.getByTestId('getting-started-tip')).toBeInTheDocument();
    expect(screen.getByText(/borrow a few books/i)).toBeInTheDocument();
  });

  it('should show insight when user has history', () => {
    const stateWithHistory = createTestState({
      borrowedBooks: [
        { bookId: 'test-1', borrowedAt: '2024-01-15T10:30:00Z', returnedAt: '2024-01-20T10:30:00Z' },
      ],
    });

    renderWithLibrary(<RecommendationsPage />, { initialState: stateWithHistory });

    expect(screen.getByTestId('recommendation-insight')).toBeInTheDocument();
    expect(screen.getByText(/based on your 1 borrowed book/i)).toBeInTheDocument();
  });

  it('should show correct pluralization for multiple books', () => {
    const stateWithHistory = createTestState({
      borrowedBooks: [
        { bookId: 'test-1', borrowedAt: '2024-01-15T10:30:00Z', returnedAt: null },
        { bookId: 'test-2', borrowedAt: '2024-01-16T10:30:00Z', returnedAt: null },
      ],
    });

    renderWithLibrary(<RecommendationsPage />, { initialState: stateWithHistory });

    expect(screen.getByText(/based on your 2 borrowed books/i)).toBeInTheDocument();
  });

  it('should not show getting started tip when user has history', () => {
    const stateWithHistory = createTestState({
      borrowedBooks: [
        { bookId: 'test-1', borrowedAt: '2024-01-15T10:30:00Z', returnedAt: null },
      ],
    });

    renderWithLibrary(<RecommendationsPage />, { initialState: stateWithHistory });

    expect(screen.queryByTestId('getting-started-tip')).not.toBeInTheDocument();
  });

  it('should show popular books header when no history', () => {
    renderWithLibrary(<RecommendationsPage />, { 
      initialState: createTestState({ borrowedBooks: [] }) 
    });

    expect(screen.getByText(/popular books to get you started/i)).toBeInTheDocument();
  });

  it('should show personalized header when user has history', () => {
    const stateWithHistory = createTestState({
      borrowedBooks: [
        { bookId: 'test-1', borrowedAt: '2024-01-15T10:30:00Z', returnedAt: null },
      ],
    });

    renderWithLibrary(<RecommendationsPage />, { initialState: stateWithHistory });

    expect(screen.getByText(/personalized picks based on your reading history/i)).toBeInTheDocument();
  });

  it('should render book list', () => {
    renderWithLibrary(<RecommendationsPage />, { 
      initialState: createTestState() 
    });

    // Should show some books as recommendations
    expect(screen.getByTestId('book-list')).toBeInTheDocument();
  });
});
