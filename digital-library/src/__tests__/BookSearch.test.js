import React from 'react';
import { render, screen, waitFor, act } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { LibraryProvider } from '../context/LibraryContext';
import BookSearch from '../components/BookSearch/BookSearch';

describe('BookSearch Component', () => {
  const renderBookSearch = () => {
    return render(
      <LibraryProvider>
        <BookSearch />
      </LibraryProvider>
    );
  };

  beforeEach(() => {
    localStorage.clear();
  });

  it('should render search controls', () => {
    renderBookSearch();

    expect(screen.getByTestId('search-input')).toBeInTheDocument();
    expect(screen.getByTestId('category-select')).toBeInTheDocument();
  });

  it('should display all books initially', () => {
    renderBookSearch();

    expect(screen.getByText(/15 books? found/)).toBeInTheDocument();
    expect(screen.getByTestId('books-grid')).toBeInTheDocument();
  });

  it('should filter books by search query', async () => {
    const user = userEvent.setup();
    renderBookSearch();

    const searchInput = screen.getByTestId('search-input');
    await act(async () => {
      await user.type(searchInput, 'gatsby');
    });

    await waitFor(() => {
      expect(screen.getByText(/1 book found/)).toBeInTheDocument();
      expect(screen.getByText('The Great Gatsby')).toBeInTheDocument();
    });
  });

  it('should filter books by category', async () => {
    const user = userEvent.setup();
    renderBookSearch();

    const categorySelect = screen.getByTestId('category-select');
    await act(async () => {
      await user.selectOptions(categorySelect, 'Fantasy');
    });

    await waitFor(() => {
      expect(screen.getByText(/4 books found/)).toBeInTheDocument();
    });
  });

  it('should show empty state when no books match search', async () => {
    const user = userEvent.setup();
    renderBookSearch();

    const searchInput = screen.getByTestId('search-input');
    await act(async () => {
      await user.type(searchInput, 'nonexistent book title xyz');
    });

    await waitFor(() => {
      expect(screen.getByTestId('empty-state')).toBeInTheDocument();
      expect(screen.getByText('No books found')).toBeInTheDocument();
    });
  });

  it('should borrow a book and show notification', async () => {
    const user = userEvent.setup();
    renderBookSearch();

    await act(async () => {
      const borrowBtn = screen.getByTestId('borrow-1');
      await user.click(borrowBtn);
    });

    await waitFor(() => {
      expect(screen.getByTestId('notification')).toBeInTheDocument();
      expect(screen.getByText('Book borrowed successfully!')).toBeInTheDocument();
    });
  });

  it('should open book details modal when View Details is clicked', async () => {
    const user = userEvent.setup();
    renderBookSearch();

    await act(async () => {
      const viewDetailsBtn = screen.getByTestId('view-details-1');
      await user.click(viewDetailsBtn);
    });

    await waitFor(() => {
      expect(screen.getByTestId('book-details-modal')).toBeInTheDocument();
    });
  });

  it('should combine search and category filters', async () => {
    const user = userEvent.setup();
    renderBookSearch();

    const searchInput = screen.getByTestId('search-input');
    const categorySelect = screen.getByTestId('category-select');

    await act(async () => {
      await user.type(searchInput, 'tolkien');
    });
    await act(async () => {
      await user.selectOptions(categorySelect, 'Fantasy');
    });

    await waitFor(() => {
      expect(screen.getByText(/2 books found/)).toBeInTheDocument();
    });
  });
});
