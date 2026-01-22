import { describe, it, expect } from 'vitest';
import { screen } from '@testing-library/react';
import { BookList } from '../components/BookList';
import { renderWithLibrary, mockTestBooks, createTestState } from '../test/testUtils';

describe('BookList Component', () => {
  it('should render list of books', () => {
    renderWithLibrary(<BookList books={mockTestBooks} />, { 
      initialState: createTestState() 
    });

    expect(screen.getByTestId('book-list')).toBeInTheDocument();
    expect(screen.getAllByTestId('book-card')).toHaveLength(mockTestBooks.length);
  });

  it('should render each book title', () => {
    renderWithLibrary(<BookList books={mockTestBooks} />, { 
      initialState: createTestState() 
    });

    mockTestBooks.forEach(book => {
      expect(screen.getByText(book.title)).toBeInTheDocument();
    });
  });

  it('should show empty state when no books', () => {
    renderWithLibrary(<BookList books={[]} />, { 
      initialState: createTestState() 
    });

    expect(screen.getByTestId('empty-state')).toBeInTheDocument();
    expect(screen.getByText('No books found')).toBeInTheDocument();
  });

  it('should show custom empty message', () => {
    const customMessage = 'No results matching your search';
    renderWithLibrary(<BookList books={[]} emptyMessage={customMessage} />, { 
      initialState: createTestState() 
    });

    expect(screen.getByText(customMessage)).toBeInTheDocument();
  });

  it('should handle null books array', () => {
    renderWithLibrary(<BookList books={null} />, { 
      initialState: createTestState() 
    });

    expect(screen.getByTestId('empty-state')).toBeInTheDocument();
  });

  it('should handle undefined books array', () => {
    renderWithLibrary(<BookList books={undefined} />, { 
      initialState: createTestState() 
    });

    expect(screen.getByTestId('empty-state')).toBeInTheDocument();
  });
});
