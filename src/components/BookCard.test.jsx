import { describe, it, expect } from 'vitest';
import { screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { BookCard } from '../components/BookCard';
import { renderWithLibrary, mockTestBooks, createTestState } from '../test/testUtils';

describe('BookCard Component', () => {
  const availableBook = mockTestBooks[0];
  const unavailableBook = mockTestBooks[2];

  it('should render book information correctly', () => {
    renderWithLibrary(<BookCard book={availableBook} />, { 
      initialState: createTestState() 
    });

    expect(screen.getByText(availableBook.title)).toBeInTheDocument();
    expect(screen.getByText(`by ${availableBook.author}`)).toBeInTheDocument();
    expect(screen.getByText(availableBook.category)).toBeInTheDocument();
    expect(screen.getByText(availableBook.description)).toBeInTheDocument();
  });

  it('should show "Available" badge for available books', () => {
    renderWithLibrary(<BookCard book={availableBook} />, { 
      initialState: createTestState() 
    });

    expect(screen.getByText('Available')).toBeInTheDocument();
  });

  it('should show "Borrowed" badge for unavailable books', () => {
    renderWithLibrary(<BookCard book={unavailableBook} />, { 
      initialState: createTestState() 
    });

    expect(screen.getByText('Borrowed')).toBeInTheDocument();
  });

  it('should render borrow button for available books', () => {
    renderWithLibrary(<BookCard book={availableBook} />, { 
      initialState: createTestState() 
    });

    expect(screen.getByRole('button', { name: /borrow/i })).toBeInTheDocument();
  });

  it('should disable borrow button for unavailable books', () => {
    renderWithLibrary(<BookCard book={unavailableBook} />, { 
      initialState: createTestState() 
    });

    const borrowButton = screen.getByRole('button', { name: /unavailable/i });
    expect(borrowButton).toBeDisabled();
  });

  it('should borrow book when borrow button is clicked', async () => {
    const user = userEvent.setup();
    renderWithLibrary(<BookCard book={availableBook} />, { 
      initialState: createTestState() 
    });

    const borrowButton = screen.getByRole('button', { name: /borrow/i });
    await user.click(borrowButton);

    // After borrowing, return button should appear
    expect(screen.getByRole('button', { name: /return/i })).toBeInTheDocument();
  });

  it('should show return button when book is borrowed', async () => {
    const user = userEvent.setup();
    renderWithLibrary(<BookCard book={availableBook} />, { 
      initialState: createTestState() 
    });

    // Borrow the book first
    await user.click(screen.getByRole('button', { name: /borrow/i }));

    // Return button should appear
    const returnButton = screen.getByRole('button', { name: /return/i });
    expect(returnButton).toBeInTheDocument();
  });

  it('should return book when return button is clicked', async () => {
    const user = userEvent.setup();
    renderWithLibrary(<BookCard book={availableBook} />, { 
      initialState: createTestState() 
    });

    // Borrow then return
    await user.click(screen.getByRole('button', { name: /borrow/i }));
    await user.click(screen.getByRole('button', { name: /return/i }));

    // Borrow button should reappear
    expect(screen.getByRole('button', { name: /borrow/i })).toBeInTheDocument();
  });

  it('should hide actions when showActions is false', () => {
    renderWithLibrary(<BookCard book={availableBook} showActions={false} />, { 
      initialState: createTestState() 
    });

    expect(screen.queryByRole('button', { name: /borrow/i })).not.toBeInTheDocument();
  });

  it('should render book cover image with correct alt text', () => {
    renderWithLibrary(<BookCard book={availableBook} />, { 
      initialState: createTestState() 
    });

    const image = screen.getByRole('img');
    expect(image).toHaveAttribute('alt', `Cover of ${availableBook.title}`);
    expect(image).toHaveAttribute('src', availableBook.coverUrl);
  });
});
