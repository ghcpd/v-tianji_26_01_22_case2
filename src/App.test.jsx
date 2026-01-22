import { describe, it, expect } from 'vitest';
import { screen, waitFor, render } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { MemoryRouter, Routes, Route } from 'react-router-dom';
import { LibraryProvider } from './context/LibraryContext';
import { Navigation } from './components/Navigation';
import { Notification } from './components/Notification';
import { BrowsePage } from './pages/BrowsePage';
import { MyBooksPage } from './pages/MyBooksPage';
import { HistoryPage } from './pages/HistoryPage';
import { RecommendationsPage } from './pages/RecommendationsPage';

// Create a test app with MemoryRouter for better test isolation
function TestApp({ initialRoute = '/' }) {
  return (
    <LibraryProvider>
      <MemoryRouter initialEntries={[initialRoute]}>
        <div className="app">
          <Navigation />
          <main className="main-content">
            <Routes>
              <Route path="/" element={<BrowsePage />} />
              <Route path="/my-books" element={<MyBooksPage />} />
              <Route path="/history" element={<HistoryPage />} />
              <Route path="/recommendations" element={<RecommendationsPage />} />
            </Routes>
          </main>
          <Notification />
        </div>
      </MemoryRouter>
    </LibraryProvider>
  );
}

describe('App Integration', () => {
  it('should render the application', () => {
    render(<TestApp />);

    expect(screen.getByText('Digital Library')).toBeInTheDocument();
  });

  it('should navigate to browse page by default', () => {
    render(<TestApp />);

    expect(screen.getByRole('heading', { level: 1, name: /browse library/i })).toBeInTheDocument();
  });

  it('should navigate between pages', async () => {
    const user = userEvent.setup();
    render(<TestApp />);

    // Start at Browse page
    expect(screen.getByRole('heading', { level: 1, name: /browse library/i })).toBeInTheDocument();

    // Navigate to My Books
    await user.click(screen.getByRole('link', { name: /my books/i }));
    await waitFor(() => {
      expect(screen.getByRole('heading', { level: 1, name: /my books/i })).toBeInTheDocument();
    });

    // Navigate to History
    await user.click(screen.getByRole('link', { name: /history/i }));
    await waitFor(() => {
      expect(screen.getByRole('heading', { level: 1, name: /borrowing history/i })).toBeInTheDocument();
    });

    // Navigate to Recommendations
    await user.click(screen.getByRole('link', { name: /for you/i }));
    await waitFor(() => {
      expect(screen.getByRole('heading', { level: 1, name: /recommended for you/i })).toBeInTheDocument();
    });

    // Navigate back to Browse
    await user.click(screen.getByRole('link', { name: /browse/i }));
    await waitFor(() => {
      expect(screen.getByRole('heading', { level: 1, name: /browse library/i })).toBeInTheDocument();
    });
  });

  it('should borrow and return a book through the UI', async () => {
    const user = userEvent.setup();
    render(<TestApp />);

    // Start at browse page
    expect(screen.getByRole('heading', { level: 1, name: /browse library/i })).toBeInTheDocument();

    // Find and borrow a book
    const borrowButtons = screen.getAllByRole('button', { name: /borrow/i });
    const firstBorrowButton = borrowButtons.find(btn => !btn.disabled);
    
    expect(firstBorrowButton).toBeTruthy();
    await user.click(firstBorrowButton);

    // Should show notification
    await waitFor(() => {
      expect(screen.getByRole('alert')).toBeInTheDocument();
    });

    // Badge should appear
    expect(screen.getByTestId('borrowed-count')).toHaveTextContent('1');

    // Navigate to My Books
    await user.click(screen.getByRole('link', { name: /my books/i }));
    await waitFor(() => {
      expect(screen.getByTestId('borrowed-books')).toBeInTheDocument();
    });

    // Return the book
    const returnButton = screen.getByRole('button', { name: /return/i });
    await user.click(returnButton);

    // Should show empty state
    await waitFor(() => {
      expect(screen.getByTestId('empty-state')).toBeInTheDocument();
    });
  });

  it('should search for books', async () => {
    const user = userEvent.setup();
    render(<TestApp />);

    expect(screen.getByRole('heading', { level: 1, name: /browse library/i })).toBeInTheDocument();

    const searchInput = screen.getByRole('textbox', { name: /search/i });
    await user.type(searchInput, 'Gatsby');

    // Should find The Great Gatsby
    await waitFor(() => {
      expect(screen.getByText('The Great Gatsby')).toBeInTheDocument();
    });
  });

  it('should filter by category', async () => {
    const user = userEvent.setup();
    render(<TestApp />);

    expect(screen.getByRole('heading', { level: 1, name: /browse library/i })).toBeInTheDocument();

    // Click on Technology category
    const techButton = screen.getByRole('button', { name: /technology/i });
    await user.click(techButton);

    // Should show technology books
    await waitFor(() => {
      expect(screen.getByText('Clean Code')).toBeInTheDocument();
    });
  });

  it('should update history after borrowing', async () => {
    const user = userEvent.setup();
    render(<TestApp />);

    expect(screen.getByRole('heading', { level: 1, name: /browse library/i })).toBeInTheDocument();

    // Borrow a book
    const borrowButtons = screen.getAllByRole('button', { name: /borrow/i });
    const enabledButton = borrowButtons.find(btn => !btn.disabled);
    
    expect(enabledButton).toBeTruthy();
    await user.click(enabledButton);

    // Navigate to History
    await user.click(screen.getByRole('link', { name: /history/i }));

    // Should show the borrowed book in history
    await waitFor(() => {
      expect(screen.getByTestId('history-list')).toBeInTheDocument();
    });
    expect(screen.getByText('1 record')).toBeInTheDocument();
  });

  it('should show recommendations based on borrowed books', async () => {
    const user = userEvent.setup();
    render(<TestApp />);

    expect(screen.getByRole('heading', { level: 1, name: /browse library/i })).toBeInTheDocument();

    // Navigate to recommendations first to see getting started tip
    await user.click(screen.getByRole('link', { name: /for you/i }));
    await waitFor(() => {
      expect(screen.getByTestId('getting-started-tip')).toBeInTheDocument();
    });

    // Go back and borrow a book
    await user.click(screen.getByRole('link', { name: /browse/i }));
    await waitFor(() => {
      expect(screen.getByRole('heading', { level: 1, name: /browse library/i })).toBeInTheDocument();
    });
    
    const borrowButtons = screen.getAllByRole('button', { name: /borrow/i });
    const enabledButton = borrowButtons.find(btn => !btn.disabled);
    
    expect(enabledButton).toBeTruthy();
    await user.click(enabledButton);

    // Navigate to Recommendations
    await user.click(screen.getByRole('link', { name: /for you/i }));

    // Should show personalized recommendations
    await waitFor(() => {
      expect(screen.getByTestId('recommendation-insight')).toBeInTheDocument();
    });
    expect(screen.queryByTestId('getting-started-tip')).not.toBeInTheDocument();
  });
});
