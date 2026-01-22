import React from 'react';
import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import BookCard from '../components/BookCard/BookCard';

describe('BookCard Component', () => {
  const mockBook = {
    id: '1',
    title: 'The Great Gatsby',
    author: 'F. Scott Fitzgerald',
    category: 'Classic Literature',
    coverUrl: 'https://example.com/cover.jpg',
    available: true
  };

  const mockHandlers = {
    onBorrow: jest.fn(),
    onReturn: jest.fn(),
    onViewDetails: jest.fn()
  };

  beforeEach(() => {
    jest.clearAllMocks();
  });

  it('should render book information correctly', () => {
    render(<BookCard book={mockBook} {...mockHandlers} isBorrowed={false} />);

    expect(screen.getByText('The Great Gatsby')).toBeInTheDocument();
    expect(screen.getByText('by F. Scott Fitzgerald')).toBeInTheDocument();
    expect(screen.getByText('Classic Literature')).toBeInTheDocument();
  });

  it('should call onViewDetails when View Details is clicked', async () => {
    const user = userEvent.setup();
    render(<BookCard book={mockBook} {...mockHandlers} isBorrowed={false} />);

    const viewDetailsBtn = screen.getByTestId('view-details-1');
    await user.click(viewDetailsBtn);

    expect(mockHandlers.onViewDetails).toHaveBeenCalledWith(mockBook);
  });

  it('should call onBorrow when Borrow button is clicked', async () => {
    const user = userEvent.setup();
    render(<BookCard book={mockBook} {...mockHandlers} isBorrowed={false} />);

    const borrowBtn = screen.getByTestId('borrow-1');
    await user.click(borrowBtn);

    expect(mockHandlers.onBorrow).toHaveBeenCalledWith('1');
  });

  it('should show Return button when book is borrowed', async () => {
    const user = userEvent.setup();
    const borrowRecord = { id: 'borrow-1', book: mockBook };
    
    render(
      <BookCard 
        book={mockBook} 
        {...mockHandlers} 
        isBorrowed={true}
        borrowRecord={borrowRecord}
      />
    );

    const returnBtn = screen.getByTestId('return-1');
    expect(returnBtn).toHaveTextContent('Return Book');

    await user.click(returnBtn);
    expect(mockHandlers.onReturn).toHaveBeenCalledWith('borrow-1');
  });

  it('should disable borrow button when book is not available', () => {
    const unavailableBook = { ...mockBook, available: false };
    render(<BookCard book={unavailableBook} {...mockHandlers} isBorrowed={false} />);

    const borrowBtn = screen.getByTestId('borrow-1');
    expect(borrowBtn).toBeDisabled();
    expect(borrowBtn).toHaveTextContent('Not Available');
  });

  it('should show unavailable badge when book is not available', () => {
    const unavailableBook = { ...mockBook, available: false };
    render(<BookCard book={unavailableBook} {...mockHandlers} isBorrowed={false} />);

    expect(screen.getByText('Unavailable')).toBeInTheDocument();
  });
});
