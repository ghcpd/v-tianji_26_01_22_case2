import React from 'react';
import { render, screen, waitFor, act } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import App from '../App';

describe('App Integration Tests', () => {
  beforeEach(() => {
    localStorage.clear();
  });

  it('should render the application', () => {
    render(<App />);

    expect(screen.getByText('📚 Digital Library')).toBeInTheDocument();
    expect(screen.getByTestId('tab-search')).toBeInTheDocument();
    expect(screen.getByTestId('tab-history')).toBeInTheDocument();
    expect(screen.getByTestId('tab-recommendations')).toBeInTheDocument();
  });

  it('should switch between tabs', async () => {
    const user = userEvent.setup();
    render(<App />);

    // Initially on Browse Books tab
    expect(screen.getByTestId('tab-search')).toHaveClass('active');

    // Switch to My History
    await act(async () => {
      await user.click(screen.getByTestId('tab-history'));
    });

    await waitFor(() => {
      expect(screen.getByTestId('tab-history')).toHaveClass('active');
    });

    // Switch to Recommendations
    await act(async () => {
      await user.click(screen.getByTestId('tab-recommendations'));
    });

    await waitFor(() => {
      expect(screen.getByTestId('tab-recommendations')).toHaveClass('active');
    });
  });

  it('should complete a full borrow and return workflow', async () => {
    const user = userEvent.setup();
    render(<App />);

    // Borrow a book
    await act(async () => {
      const borrowBtn = screen.getByTestId('borrow-1');
      await user.click(borrowBtn);
    });

    await waitFor(() => {
      expect(screen.getByText('Book borrowed successfully!')).toBeInTheDocument();
    });

    // Check borrowing history
    await act(async () => {
      await user.click(screen.getByTestId('tab-history'));
    });

    await waitFor(() => {
      expect(screen.getByText('The Great Gatsby')).toBeInTheDocument();
      const currentlyBorrowedElements = screen.getAllByText(/Currently Borrowed/);
      expect(currentlyBorrowedElements.length).toBeGreaterThan(0);
    });

    // Go back to Browse Books to return the book
    await act(async () => {
      await user.click(screen.getByTestId('tab-search'));
    });

    // Return the book
    await act(async () => {
      const returnBtn = screen.getByTestId('return-1');
      await user.click(returnBtn);
    });

    await waitFor(() => {
      expect(screen.getByText('Book returned successfully!')).toBeInTheDocument();
    });

    // Switch back to Browse Books
    await act(async () => {
      await user.click(screen.getByTestId('tab-search'));
    });

    // Verify book is available again
    const searchInput = screen.getByTestId('search-input');
    await act(async () => {
      await user.type(searchInput, 'gatsby');
    });

    await waitFor(() => {
      expect(screen.getByText(/1 book found/)).toBeInTheDocument();
    });
    expect(screen.getByText('The Great Gatsby')).toBeInTheDocument();

    // Clear search
    await act(async () => {
      await user.clear(searchInput);
    });

    // Filter by category
    const categorySelect = screen.getByTestId('category-select');
    await act(async () => {
      await user.selectOptions(categorySelect, 'Fantasy');
    });

    await waitFor(() => {
      expect(screen.getByText(/4 books found/)).toBeInTheDocument();
    });
  });

  it('should handle search and filter operations', async () => {
    const user = userEvent.setup();
    render(<App />);

    // Search for a book
    const searchInput = screen.getByTestId('search-input');
    await act(async () => {
      await user.type(searchInput, 'gatsby');
    });

    expect(await screen.findByText(/1 book found/)).toBeInTheDocument();
    expect(screen.getByText('The Great Gatsby')).toBeInTheDocument();
  });

  it('should show recommendations based on borrowed books', async () => {
    const user = userEvent.setup();
    render(<App />);

    // Check recommendations initially
    await act(async () => {
      await user.click(screen.getByTestId('tab-recommendations'));
    });

    expect(screen.getByText('Popular books from our collection')).toBeInTheDocument();

    // Go back and borrow a book
    await act(async () => {
      await user.click(screen.getByTestId('tab-search'));
    });

    await act(async () => {
      const borrowBtn = screen.getByTestId('borrow-1');
      await user.click(borrowBtn);
    });

    await waitFor(() => {
      expect(screen.getByText('Book borrowed successfully!')).toBeInTheDocument();
    });

    // Check recommendations again (should be based on history now)
    await act(async () => {
      await user.click(screen.getByTestId('tab-recommendations'));
    });
    
    await waitFor(() => {
      expect(screen.getByText('Based on your reading history')).toBeInTheDocument();
    });
  });
});
