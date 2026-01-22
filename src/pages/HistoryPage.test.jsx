import { describe, it, expect } from 'vitest';
import { screen } from '@testing-library/react';
import { HistoryPage } from '../pages/HistoryPage';
import { renderWithLibrary, mockTestBooks, createTestState } from '../test/testUtils';

describe('HistoryPage', () => {
  it('should render page header', () => {
    renderWithLibrary(<HistoryPage />, { 
      initialState: createTestState() 
    });

    expect(screen.getByRole('heading', { level: 1, name: /borrowing history/i })).toBeInTheDocument();
  });

  it('should show empty state when no history', () => {
    renderWithLibrary(<HistoryPage />, { 
      initialState: createTestState({ borrowedBooks: [] }) 
    });

    expect(screen.getByTestId('empty-state')).toBeInTheDocument();
    expect(screen.getByText(/no borrowing history/i)).toBeInTheDocument();
  });

  it('should show history list when there are records', () => {
    const stateWithHistory = createTestState({
      borrowedBooks: [
        { bookId: 'test-1', borrowedAt: '2024-01-15T10:30:00Z', returnedAt: null },
      ],
    });

    renderWithLibrary(<HistoryPage />, { initialState: stateWithHistory });

    expect(screen.getByTestId('history-list')).toBeInTheDocument();
  });

  it('should show active status for non-returned books', () => {
    const stateWithActive = createTestState({
      borrowedBooks: [
        { bookId: 'test-1', borrowedAt: '2024-01-15T10:30:00Z', returnedAt: null },
      ],
    });

    renderWithLibrary(<HistoryPage />, { initialState: stateWithActive });

    expect(screen.getAllByText('Active')).toBeTruthy();
  });

  it('should show returned status for returned books', () => {
    const stateWithReturned = createTestState({
      borrowedBooks: [
        { bookId: 'test-1', borrowedAt: '2024-01-15T10:30:00Z', returnedAt: '2024-01-20T10:30:00Z' },
      ],
    });

    renderWithLibrary(<HistoryPage />, { initialState: stateWithReturned });

    expect(screen.getAllByText('Returned')).toBeTruthy();
  });

  it('should show correct record count', () => {
    const stateWithHistory = createTestState({
      borrowedBooks: [
        { bookId: 'test-1', borrowedAt: '2024-01-15T10:30:00Z', returnedAt: null },
        { bookId: 'test-2', borrowedAt: '2024-01-16T10:30:00Z', returnedAt: '2024-01-17T10:30:00Z' },
        { bookId: 'test-1', borrowedAt: '2024-01-18T10:30:00Z', returnedAt: null },
      ],
    });

    renderWithLibrary(<HistoryPage />, { initialState: stateWithHistory });

    expect(screen.getByText('3 records')).toBeInTheDocument();
  });

  it('should use singular text for one record', () => {
    const stateWithHistory = createTestState({
      borrowedBooks: [
        { bookId: 'test-1', borrowedAt: '2024-01-15T10:30:00Z', returnedAt: null },
      ],
    });

    renderWithLibrary(<HistoryPage />, { initialState: stateWithHistory });

    expect(screen.getByText('1 record')).toBeInTheDocument();
  });

  it('should display book titles in history', () => {
    const stateWithHistory = createTestState({
      borrowedBooks: [
        { bookId: 'test-1', borrowedAt: '2024-01-15T10:30:00Z', returnedAt: null },
      ],
    });

    renderWithLibrary(<HistoryPage />, { initialState: stateWithHistory });

    // Should appear in both table and mobile cards
    expect(screen.getAllByText('Test Book One').length).toBeGreaterThan(0);
  });

  it('should display book categories', () => {
    const stateWithHistory = createTestState({
      borrowedBooks: [
        { bookId: 'test-1', borrowedAt: '2024-01-15T10:30:00Z', returnedAt: null },
      ],
    });

    renderWithLibrary(<HistoryPage />, { initialState: stateWithHistory });

    expect(screen.getAllByText('Fiction').length).toBeGreaterThan(0);
  });
});
