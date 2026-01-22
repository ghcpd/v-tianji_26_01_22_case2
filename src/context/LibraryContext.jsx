import { createContext, useContext, useReducer, useCallback } from 'react';
import { mockBooks } from '../data/books';

// Initial state
const initialState = {
  books: mockBooks,
  borrowedBooks: [], // Array of { bookId, borrowedAt, returnedAt? }
  searchQuery: '',
  selectedCategory: 'All',
  notification: null, // { type: 'success' | 'error', message: string }
};

// Action types
const ActionTypes = {
  BORROW_BOOK: 'BORROW_BOOK',
  RETURN_BOOK: 'RETURN_BOOK',
  SET_SEARCH_QUERY: 'SET_SEARCH_QUERY',
  SET_CATEGORY: 'SET_CATEGORY',
  SET_NOTIFICATION: 'SET_NOTIFICATION',
  CLEAR_NOTIFICATION: 'CLEAR_NOTIFICATION',
};

// Reducer function
function libraryReducer(state, action) {
  switch (action.type) {
    case ActionTypes.BORROW_BOOK: {
      const bookId = action.payload;
      const book = state.books.find((b) => b.id === bookId);
      
      if (!book || !book.available) {
        return state;
      }

      return {
        ...state,
        books: state.books.map((b) =>
          b.id === bookId ? { ...b, available: false } : b
        ),
        borrowedBooks: [
          ...state.borrowedBooks,
          {
            bookId,
            borrowedAt: new Date().toISOString(),
            returnedAt: null,
          },
        ],
        notification: {
          type: 'success',
          message: `Successfully borrowed "${book.title}"`,
        },
      };
    }

    case ActionTypes.RETURN_BOOK: {
      const bookId = action.payload;
      const book = state.books.find((b) => b.id === bookId);

      return {
        ...state,
        books: state.books.map((b) =>
          b.id === bookId ? { ...b, available: true } : b
        ),
        borrowedBooks: state.borrowedBooks.map((record) =>
          record.bookId === bookId && !record.returnedAt
            ? { ...record, returnedAt: new Date().toISOString() }
            : record
        ),
        notification: {
          type: 'success',
          message: `Successfully returned "${book?.title}"`,
        },
      };
    }

    case ActionTypes.SET_SEARCH_QUERY:
      return {
        ...state,
        searchQuery: action.payload,
      };

    case ActionTypes.SET_CATEGORY:
      return {
        ...state,
        selectedCategory: action.payload,
      };

    case ActionTypes.SET_NOTIFICATION:
      return {
        ...state,
        notification: action.payload,
      };

    case ActionTypes.CLEAR_NOTIFICATION:
      return {
        ...state,
        notification: null,
      };

    default:
      return state;
  }
}

// Create context
const LibraryContext = createContext(null);

// Provider component
export function LibraryProvider({ children, initialStateOverride }) {
  const [state, dispatch] = useReducer(
    libraryReducer,
    initialStateOverride || initialState
  );

  // Action creators
  const borrowBook = useCallback((bookId) => {
    dispatch({ type: ActionTypes.BORROW_BOOK, payload: bookId });
  }, []);

  const returnBook = useCallback((bookId) => {
    dispatch({ type: ActionTypes.RETURN_BOOK, payload: bookId });
  }, []);

  const setSearchQuery = useCallback((query) => {
    dispatch({ type: ActionTypes.SET_SEARCH_QUERY, payload: query });
  }, []);

  const setCategory = useCallback((category) => {
    dispatch({ type: ActionTypes.SET_CATEGORY, payload: category });
  }, []);

  const clearNotification = useCallback(() => {
    dispatch({ type: ActionTypes.CLEAR_NOTIFICATION });
  }, []);

  // Derived state - filtered books
  const getFilteredBooks = useCallback(() => {
    let filtered = state.books;

    // Filter by category
    if (state.selectedCategory !== 'All') {
      filtered = filtered.filter(
        (book) => book.category === state.selectedCategory
      );
    }

    // Filter by search query
    if (state.searchQuery.trim()) {
      const query = state.searchQuery.toLowerCase();
      filtered = filtered.filter(
        (book) =>
          book.title.toLowerCase().includes(query) ||
          book.author.toLowerCase().includes(query) ||
          book.category.toLowerCase().includes(query)
      );
    }

    return filtered;
  }, [state.books, state.selectedCategory, state.searchQuery]);

  // Get currently borrowed books (not returned)
  const getCurrentlyBorrowed = useCallback(() => {
    return state.borrowedBooks
      .filter((record) => !record.returnedAt)
      .map((record) => ({
        ...record,
        book: state.books.find((b) => b.id === record.bookId),
      }));
  }, [state.borrowedBooks, state.books]);

  // Get borrowing history (all records)
  const getBorrowingHistory = useCallback(() => {
    return state.borrowedBooks
      .map((record) => ({
        ...record,
        book: state.books.find((b) => b.id === record.bookId),
      }))
      .sort((a, b) => new Date(b.borrowedAt) - new Date(a.borrowedAt));
  }, [state.borrowedBooks, state.books]);

  // Get recommendations based on borrowed categories
  const getRecommendations = useCallback(() => {
    // Get categories from borrowed books
    const borrowedCategories = state.borrowedBooks
      .map((record) => {
        const book = state.books.find((b) => b.id === record.bookId);
        return book?.category;
      })
      .filter(Boolean);

    // Count category frequencies
    const categoryCount = borrowedCategories.reduce((acc, cat) => {
      acc[cat] = (acc[cat] || 0) + 1;
      return acc;
    }, {});

    // Sort categories by frequency
    const topCategories = Object.entries(categoryCount)
      .sort((a, b) => b[1] - a[1])
      .map(([cat]) => cat);

    // Get borrowed book IDs to exclude them
    const borrowedBookIds = new Set(
      state.borrowedBooks
        .filter((r) => !r.returnedAt)
        .map((r) => r.bookId)
    );

    // Get recommendations from top categories
    if (topCategories.length === 0) {
      // No history, return popular books (first few available)
      return state.books
        .filter((b) => b.available && !borrowedBookIds.has(b.id))
        .slice(0, 4);
    }

    // Get books from preferred categories that aren't currently borrowed
    const recommendations = state.books
      .filter((b) => 
        b.available && 
        !borrowedBookIds.has(b.id) &&
        topCategories.includes(b.category)
      )
      .sort((a, b) => {
        // Sort by category preference
        const aIndex = topCategories.indexOf(a.category);
        const bIndex = topCategories.indexOf(b.category);
        return aIndex - bIndex;
      })
      .slice(0, 4);

    // If not enough recommendations, add more available books
    if (recommendations.length < 4) {
      const additional = state.books
        .filter(
          (b) =>
            b.available &&
            !borrowedBookIds.has(b.id) &&
            !recommendations.some((r) => r.id === b.id)
        )
        .slice(0, 4 - recommendations.length);
      
      return [...recommendations, ...additional];
    }

    return recommendations;
  }, [state.borrowedBooks, state.books]);

  // Check if a book is currently borrowed by user
  const isBookBorrowed = useCallback(
    (bookId) => {
      return state.borrowedBooks.some(
        (record) => record.bookId === bookId && !record.returnedAt
      );
    },
    [state.borrowedBooks]
  );

  const value = {
    // State
    books: state.books,
    borrowedBooks: state.borrowedBooks,
    searchQuery: state.searchQuery,
    selectedCategory: state.selectedCategory,
    notification: state.notification,
    
    // Actions
    borrowBook,
    returnBook,
    setSearchQuery,
    setCategory,
    clearNotification,
    
    // Derived state
    getFilteredBooks,
    getCurrentlyBorrowed,
    getBorrowingHistory,
    getRecommendations,
    isBookBorrowed,
  };

  return (
    <LibraryContext.Provider value={value}>{children}</LibraryContext.Provider>
  );
}

// Custom hook to use library context
export function useLibrary() {
  const context = useContext(LibraryContext);
  if (!context) {
    throw new Error('useLibrary must be used within a LibraryProvider');
  }
  return context;
}

export { ActionTypes, libraryReducer, initialState };
