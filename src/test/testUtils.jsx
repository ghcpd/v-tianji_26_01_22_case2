import { render } from '@testing-library/react';
import { BrowserRouter, MemoryRouter } from 'react-router-dom';
import { LibraryProvider } from '../context/LibraryContext';

// Wrapper for rendering components with all providers
export function renderWithProviders(ui, { initialState, route = '/', ...options } = {}) {
  function Wrapper({ children }) {
    return (
      <LibraryProvider initialStateOverride={initialState}>
        <MemoryRouter initialEntries={[route]}>
          {children}
        </MemoryRouter>
      </LibraryProvider>
    );
  }

  return {
    ...render(ui, { wrapper: Wrapper, ...options }),
  };
}

// Wrapper for components that don't need routing
export function renderWithLibrary(ui, { initialState, ...options } = {}) {
  function Wrapper({ children }) {
    return (
      <LibraryProvider initialStateOverride={initialState}>
        <BrowserRouter>
          {children}
        </BrowserRouter>
      </LibraryProvider>
    );
  }

  return {
    ...render(ui, { wrapper: Wrapper, ...options }),
  };
}

// Mock book data for tests
export const mockTestBooks = [
  {
    id: 'test-1',
    title: 'Test Book One',
    author: 'Author One',
    category: 'Fiction',
    description: 'A test book description',
    coverUrl: 'https://example.com/cover1.jpg',
    available: true,
    publishedYear: 2020,
  },
  {
    id: 'test-2',
    title: 'Test Book Two',
    author: 'Author Two',
    category: 'Technology',
    description: 'Another test book description',
    coverUrl: 'https://example.com/cover2.jpg',
    available: true,
    publishedYear: 2021,
  },
  {
    id: 'test-3',
    title: 'Unavailable Book',
    author: 'Author Three',
    category: 'Science',
    description: 'This book is not available',
    coverUrl: 'https://example.com/cover3.jpg',
    available: false,
    publishedYear: 2019,
  },
];

// Create initial state for tests
export function createTestState(overrides = {}) {
  return {
    books: mockTestBooks,
    borrowedBooks: [],
    searchQuery: '',
    selectedCategory: 'All',
    notification: null,
    ...overrides,
  };
}
