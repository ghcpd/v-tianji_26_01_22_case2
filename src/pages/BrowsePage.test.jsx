import { describe, it, expect } from 'vitest';
import { screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { BrowsePage } from '../pages/BrowsePage';
import { renderWithLibrary, mockTestBooks, createTestState } from '../test/testUtils';

describe('BrowsePage', () => {
  it('should render page header', () => {
    renderWithLibrary(<BrowsePage />, { 
      initialState: createTestState() 
    });

    expect(screen.getByRole('heading', { name: /browse library/i })).toBeInTheDocument();
  });

  it('should render search bar', () => {
    renderWithLibrary(<BrowsePage />, { 
      initialState: createTestState() 
    });

    expect(screen.getByRole('textbox', { name: /search books/i })).toBeInTheDocument();
  });

  it('should show all books initially', () => {
    renderWithLibrary(<BrowsePage />, { 
      initialState: createTestState() 
    });

    expect(screen.getByText('3 books found')).toBeInTheDocument();
  });

  it('should filter books by search query', async () => {
    const user = userEvent.setup();
    renderWithLibrary(<BrowsePage />, { 
      initialState: createTestState() 
    });

    const searchInput = screen.getByRole('textbox', { name: /search books/i });
    await user.type(searchInput, 'Test Book One');

    expect(screen.getByText('1 book found')).toBeInTheDocument();
    expect(screen.getByText('Test Book One')).toBeInTheDocument();
  });

  it('should filter books by category', async () => {
    const user = userEvent.setup();
    renderWithLibrary(<BrowsePage />, { 
      initialState: createTestState() 
    });

    const fictionButton = screen.getByRole('button', { name: /^fiction$/i });
    await user.click(fictionButton);

    expect(screen.getByText('1 book found')).toBeInTheDocument();
  });

  it('should show empty state when no matches', async () => {
    const user = userEvent.setup();
    renderWithLibrary(<BrowsePage />, { 
      initialState: createTestState() 
    });

    const searchInput = screen.getByRole('textbox', { name: /search books/i });
    await user.type(searchInput, 'nonexistent book xyz');

    expect(screen.getByText('0 books found')).toBeInTheDocument();
    expect(screen.getByTestId('empty-state')).toBeInTheDocument();
  });

  it('should show appropriate empty message for search', async () => {
    const user = userEvent.setup();
    renderWithLibrary(<BrowsePage />, { 
      initialState: createTestState() 
    });

    const searchInput = screen.getByRole('textbox', { name: /search books/i });
    await user.type(searchInput, 'xyz123');

    expect(screen.getByText(/no books found matching "xyz123"/i)).toBeInTheDocument();
  });

  it('should show appropriate empty message for category', async () => {
    const user = userEvent.setup();
    renderWithLibrary(<BrowsePage />, { 
      initialState: createTestState({ books: [] }) 
    });

    const historyButton = screen.getByRole('button', { name: /history/i });
    await user.click(historyButton);

    expect(screen.getByText(/no books found in history/i)).toBeInTheDocument();
  });
});
