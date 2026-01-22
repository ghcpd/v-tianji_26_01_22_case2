import { describe, it, expect } from 'vitest';
import { screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { SearchBar } from '../components/SearchBar';
import { renderWithLibrary, createTestState } from '../test/testUtils';

describe('SearchBar Component', () => {
  it('should render search input', () => {
    renderWithLibrary(<SearchBar />, { initialState: createTestState() });

    const searchInput = screen.getByRole('textbox', { name: /search books/i });
    expect(searchInput).toBeInTheDocument();
  });

  it('should render category filter buttons', () => {
    renderWithLibrary(<SearchBar />, { initialState: createTestState() });

    expect(screen.getByRole('button', { name: /all/i })).toBeInTheDocument();
    expect(screen.getByRole('button', { name: /fiction/i })).toBeInTheDocument();
    expect(screen.getByRole('button', { name: /technology/i })).toBeInTheDocument();
    expect(screen.getByRole('button', { name: /science/i })).toBeInTheDocument();
  });

  it('should update search query on typing', async () => {
    const user = userEvent.setup();
    renderWithLibrary(<SearchBar />, { initialState: createTestState() });

    const searchInput = screen.getByRole('textbox', { name: /search books/i });
    await user.type(searchInput, 'test search');

    expect(searchInput).toHaveValue('test search');
  });

  it('should show clear button when there is search query', async () => {
    const user = userEvent.setup();
    renderWithLibrary(<SearchBar />, { initialState: createTestState() });

    const searchInput = screen.getByRole('textbox', { name: /search books/i });
    await user.type(searchInput, 'test');

    expect(screen.getByRole('button', { name: /clear search/i })).toBeInTheDocument();
  });

  it('should clear search when clear button is clicked', async () => {
    const user = userEvent.setup();
    renderWithLibrary(<SearchBar />, { 
      initialState: createTestState({ searchQuery: 'initial query' }) 
    });

    const clearButton = screen.getByRole('button', { name: /clear search/i });
    await user.click(clearButton);

    const searchInput = screen.getByRole('textbox', { name: /search books/i });
    expect(searchInput).toHaveValue('');
  });

  it('should highlight active category', () => {
    renderWithLibrary(<SearchBar />, { 
      initialState: createTestState({ selectedCategory: 'Fiction' }) 
    });

    const fictionButton = screen.getByRole('button', { name: /fiction/i });
    expect(fictionButton).toHaveClass('active');
  });

  it('should change category when category button is clicked', async () => {
    const user = userEvent.setup();
    renderWithLibrary(<SearchBar />, { initialState: createTestState() });

    const fictionButton = screen.getByRole('button', { name: /fiction/i });
    await user.click(fictionButton);

    expect(fictionButton).toHaveClass('active');
  });
});
