import { describe, it, expect } from 'vitest';
import { libraryReducer, ActionTypes, initialState } from '../context/LibraryContext';

describe('LibraryContext Reducer', () => {
  const mockBooks = [
    { id: '1', title: 'Book One', author: 'Author', category: 'Fiction', available: true },
    { id: '2', title: 'Book Two', author: 'Author', category: 'Science', available: true },
    { id: '3', title: 'Book Three', author: 'Writer', category: 'Fiction', available: false },
  ];

  const testState = {
    ...initialState,
    books: mockBooks,
  };

  describe('BORROW_BOOK action', () => {
    it('should borrow an available book', () => {
      const action = { type: ActionTypes.BORROW_BOOK, payload: '1' };
      const newState = libraryReducer(testState, action);

      expect(newState.books[0].available).toBe(false);
      expect(newState.borrowedBooks).toHaveLength(1);
      expect(newState.borrowedBooks[0].bookId).toBe('1');
      expect(newState.borrowedBooks[0].returnedAt).toBeNull();
      expect(newState.notification).toBeTruthy();
      expect(newState.notification.type).toBe('success');
    });

    it('should not borrow an unavailable book', () => {
      const action = { type: ActionTypes.BORROW_BOOK, payload: '3' };
      const newState = libraryReducer(testState, action);

      expect(newState.borrowedBooks).toHaveLength(0);
      expect(newState.books[2].available).toBe(false);
    });

    it('should not borrow a non-existent book', () => {
      const action = { type: ActionTypes.BORROW_BOOK, payload: 'non-existent' };
      const newState = libraryReducer(testState, action);

      expect(newState).toEqual(testState);
    });
  });

  describe('RETURN_BOOK action', () => {
    it('should return a borrowed book', () => {
      // First borrow a book
      const stateWithBorrowed = {
        ...testState,
        books: testState.books.map(b => 
          b.id === '1' ? { ...b, available: false } : b
        ),
        borrowedBooks: [
          { bookId: '1', borrowedAt: '2024-01-01T00:00:00Z', returnedAt: null },
        ],
      };

      const action = { type: ActionTypes.RETURN_BOOK, payload: '1' };
      const newState = libraryReducer(stateWithBorrowed, action);

      expect(newState.books[0].available).toBe(true);
      expect(newState.borrowedBooks[0].returnedAt).toBeTruthy();
      expect(newState.notification.type).toBe('success');
    });
  });

  describe('SET_SEARCH_QUERY action', () => {
    it('should update search query', () => {
      const action = { type: ActionTypes.SET_SEARCH_QUERY, payload: 'test query' };
      const newState = libraryReducer(testState, action);

      expect(newState.searchQuery).toBe('test query');
    });

    it('should handle empty search query', () => {
      const action = { type: ActionTypes.SET_SEARCH_QUERY, payload: '' };
      const newState = libraryReducer({ ...testState, searchQuery: 'old' }, action);

      expect(newState.searchQuery).toBe('');
    });
  });

  describe('SET_CATEGORY action', () => {
    it('should update selected category', () => {
      const action = { type: ActionTypes.SET_CATEGORY, payload: 'Fiction' };
      const newState = libraryReducer(testState, action);

      expect(newState.selectedCategory).toBe('Fiction');
    });
  });

  describe('Notification actions', () => {
    it('should set notification', () => {
      const notification = { type: 'error', message: 'Test error' };
      const action = { type: ActionTypes.SET_NOTIFICATION, payload: notification };
      const newState = libraryReducer(testState, action);

      expect(newState.notification).toEqual(notification);
    });

    it('should clear notification', () => {
      const stateWithNotification = {
        ...testState,
        notification: { type: 'success', message: 'Test' },
      };
      const action = { type: ActionTypes.CLEAR_NOTIFICATION };
      const newState = libraryReducer(stateWithNotification, action);

      expect(newState.notification).toBeNull();
    });
  });

  describe('Unknown action', () => {
    it('should return current state for unknown action', () => {
      const action = { type: 'UNKNOWN_ACTION' };
      const newState = libraryReducer(testState, action);

      expect(newState).toEqual(testState);
    });
  });
});
