import { useMemo, useReducer } from 'react';
import { mockBooks } from '../data/mockBooks';
import { Book, BorrowRecord, LibraryState } from '../types';

interface BorrowAction {
  type: 'BORROW';
  payload: { bookId: string; timestamp: string };
}

interface ReturnAction {
  type: 'RETURN';
  payload: { bookId: string; timestamp: string };
}

type Action = BorrowAction | ReturnAction;

type Dispatchers = {
  borrow: (book: Book) => void;
  returnBook: (book: Book) => void;
};

const initialState: LibraryState = {
  books: mockBooks,
  borrowed: {},
  history: []
};

function reducer(state: LibraryState, action: Action): LibraryState {
  switch (action.type) {
    case 'BORROW': {
      const { bookId, timestamp } = action.payload;
      const books = state.books.map((b) =>
        b.id === bookId && b.availability > 0
          ? { ...b, availability: b.availability - 1 }
          : b
      );

      const alreadyBorrowed = state.borrowed[bookId] ?? 0;
      const historyEntry: BorrowRecord = {
        id: `${bookId}-${timestamp}`,
        bookId,
        title: state.books.find((b) => b.id === bookId)?.title ?? 'Unknown',
        borrowedAt: timestamp
      };

      return {
        books,
        borrowed: { ...state.borrowed, [bookId]: alreadyBorrowed + 1 },
        history: [historyEntry, ...state.history]
      };
    }
    case 'RETURN': {
      const { bookId, timestamp } = action.payload;
      const activeCount = state.borrowed[bookId] ?? 0;
      if (!activeCount) return state;

      const books = state.books.map((b) =>
        b.id === bookId ? { ...b, availability: b.availability + 1 } : b
      );

      const borrowed = { ...state.borrowed, [bookId]: activeCount - 1 };
      if (borrowed[bookId] === 0) delete borrowed[bookId];

      const history = state.history.map((record) => {
        if (record.bookId === bookId && !record.returnedAt) {
          return { ...record, returnedAt: timestamp };
        }
        return record;
      });

      return { books, borrowed, history };
    }
    default:
      return state;
  }
}

export function useLibrary(): [LibraryState, Dispatchers] {
  const [state, dispatch] = useReducer(reducer, initialState);

  const dispatchers: Dispatchers = useMemo(
    () => ({
      borrow: (book: Book) =>
        dispatch({
          type: 'BORROW',
          payload: { bookId: book.id, timestamp: new Date().toISOString() }
        }),
      returnBook: (book: Book) =>
        dispatch({
          type: 'RETURN',
          payload: { bookId: book.id, timestamp: new Date().toISOString() }
        })
    }),
    []
  );

  return [state, dispatchers];
}
