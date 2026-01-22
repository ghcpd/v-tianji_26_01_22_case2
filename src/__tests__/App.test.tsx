import { act, render, screen, within } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import App from '../App';

const getAvailability = (title: string) => {
  const card = screen.getByLabelText(title).closest('article');
  if (!card) throw new Error('Card not found');
  return within(card).getByText(/Available:/);
};

describe('Digital Library flows', () => {
  it('filters books by search and category', async () => {
    const user = userEvent.setup();
    await act(async () => {
      render(<App />);
    });

    const searchBox = screen.getByLabelText(/search books/i);
    await act(async () => {
      await user.type(searchBox, 'quantum');
    });
    expect(screen.getByText('The Quantum Voyage')).toBeInTheDocument();
    expect(screen.queryByText('Cities of Ink')).not.toBeInTheDocument();

    await act(async () => {
      await user.clear(searchBox);
    });
    const category = screen.getByLabelText(/filter by category/i);
    await act(async () => {
      await user.selectOptions(category, 'Technology');
    });
    expect(screen.getByText('Designing for Humans')).toBeInTheDocument();
    expect(screen.queryByText('Cities of Ink')).not.toBeInTheDocument();
  });

  it('borrows, returns, and records history', async () => {
    const user = userEvent.setup();
    await act(async () => {
      render(<App />);
    });

    const borrowButton = screen.getByLabelText('Borrow The Quantum Voyage');
    const returnButton = screen.getByLabelText('Return The Quantum Voyage');

    expect(getAvailability('The Quantum Voyage')).toHaveTextContent('Available: 3');

    await act(async () => {
      await user.click(borrowButton);
    });
    expect(getAvailability('The Quantum Voyage')).toHaveTextContent('Available: 2');
    expect(returnButton).not.toBeDisabled();
    const historySection = screen.getByText('Borrowing history').closest('.section') as HTMLElement;
    expect(within(historySection).getByText(/Borrowed:/)).toBeInTheDocument();
    expect(within(historySection).getByText(/Returned: Not yet/)).toBeInTheDocument();

    await act(async () => {
      await user.click(returnButton);
    });
    expect(getAvailability('The Quantum Voyage')).toHaveTextContent('Available: 3');
    expect(within(historySection).queryByText(/Not yet/)).not.toBeInTheDocument();
  });

  it('surfaces recommendations after borrowing', async () => {
    const user = userEvent.setup();
    await act(async () => {
      render(<App />);
    });

    await act(async () => {
      await user.click(screen.getByLabelText('Borrow Cities of Ink'));
    });

    const recommendations = screen.getByText('Recommendations').closest('.section');
    expect(recommendations).toBeInTheDocument();
    const suggested = within(recommendations as HTMLElement).getByText('Cities of Ink');
    expect(suggested).toBeInTheDocument();
    expect(within(recommendations as HTMLElement).getAllByText(/Suggested/).length).toBeGreaterThan(0);
  });
});
