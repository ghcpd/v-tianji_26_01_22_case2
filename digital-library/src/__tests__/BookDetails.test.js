import React from 'react';
import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import BookDetails from '../components/BookDetails/BookDetails';

describe('BookDetails Component', () => {
  const mockBook = {
    id: '1',
    title: 'The Great Gatsby',
    author: 'F. Scott Fitzgerald',
    category: 'Classic Literature',
    description: 'A novel set in the Jazz Age',
    coverUrl: 'https://example.com/cover.jpg',
    isbn: '978-0743273565',
    publishYear: 1925,
    available: true
  };

  const mockHandlers = {
    onClose: jest.fn(),
    onBorrow: jest.fn(),
    onReturn: jest.fn()
  };

  beforeEach(() => {
    jest.clearAllMocks();
  });

  it('should render book details correctly', () => {
    render(<BookDetails book={mockBook} {...mockHandlers} isBorrowed={false} />);

    expect(screen.getByText('The Great Gatsby')).toBeInTheDocument();
    expect(screen.getByText('by F. Scott Fitzgerald')).toBeInTheDocument();
    expect(screen.getByText('Classic Literature')).toBeInTheDocument();
    expect(screen.getByText('A novel set in the Jazz Age')).toBeInTheDocument();
    expect(screen.getByText(/ISBN: 978-0743273565/)).toBeInTheDocument();
    expect(screen.getByText(/Published: 1925/)).toBeInTheDocument();
  });

  it('should call onClose when close button is clicked', async () => {
    const user = userEvent.setup();
    render(<BookDetails book={mockBook} {...mockHandlers} isBorrowed={false} />);

    const closeBtn = screen.getByTestId('close-modal');
    await user.click(closeBtn);

    expect(mockHandlers.onClose).toHaveBeenCalled();
  });

  it('should call onClose when overlay is clicked', async () => {
    const user = userEvent.setup();
    render(<BookDetails book={mockBook} {...mockHandlers} isBorrowed={false} />);

    const overlay = screen.getByTestId('book-details-modal');
    await user.click(overlay);

    expect(mockHandlers.onClose).toHaveBeenCalled();
  });

  it('should show borrow button for available book', async () => {
    const user = userEvent.setup();
    render(<BookDetails book={mockBook} {...mockHandlers} isBorrowed={false} />);

    const borrowBtn = screen.getByTestId('borrow-book-details');
    expect(borrowBtn).toHaveTextContent('Borrow Book');
    expect(borrowBtn).not.toBeDisabled();

    await user.click(borrowBtn);
    expect(mockHandlers.onBorrow).toHaveBeenCalledWith('1');
    expect(mockHandlers.onClose).toHaveBeenCalled();
  });

  it('should show return button for borrowed book', async () => {
    const user = userEvent.setup();
    const borrowRecord = {
      id: 'borrow-1',
      book: mockBook,
      borrowDate: '2024-01-01',
      dueDate: '2024-01-15'
    };

    render(
      <BookDetails 
        book={mockBook} 
        {...mockHandlers} 
        isBorrowed={true}
        borrowRecord={borrowRecord}
      />
    );

    const returnBtn = screen.getByTestId('return-book-details');
    expect(returnBtn).toHaveTextContent('Return Book');

    await user.click(returnBtn);
    expect(mockHandlers.onReturn).toHaveBeenCalledWith('borrow-1');
    expect(mockHandlers.onClose).toHaveBeenCalled();
  });

  it('should disable borrow button for unavailable book', () => {
    const unavailableBook = { ...mockBook, available: false };
    render(<BookDetails book={unavailableBook} {...mockHandlers} isBorrowed={false} />);

    const borrowBtn = screen.getByTestId('borrow-book-details');
    expect(borrowBtn).toBeDisabled();
    expect(borrowBtn).toHaveTextContent('Not Available');
  });

  it('should show borrowed info when book is borrowed', () => {
    const borrowRecord = {
      id: 'borrow-1',
      book: mockBook,
      borrowDate: '2024-01-01T00:00:00.000Z',
      dueDate: '2024-01-15T00:00:00.000Z'
    };

    render(
      <BookDetails 
        book={mockBook} 
        {...mockHandlers} 
        isBorrowed={true}
        borrowRecord={borrowRecord}
      />
    );

    expect(screen.getByText('Currently borrowed by you')).toBeInTheDocument();
    expect(screen.getByText(/Borrowed:/)).toBeInTheDocument();
    expect(screen.getByText(/Due:/)).toBeInTheDocument();
  });

  it('should show availability status for non-borrowed book', () => {
    render(<BookDetails book={mockBook} {...mockHandlers} isBorrowed={false} />);

    expect(screen.getByText('✓ Available')).toBeInTheDocument();
  });
});
