import { Book } from '../types';
import { BookCard } from './BookCard';

interface Props {
  books: Book[];
  borrowed: Record<string, number>;
  onBorrow: (book: Book) => void;
  onReturn: (book: Book) => void;
}

export function BookList({ books, borrowed, onBorrow, onReturn }: Props) {
  if (!books.length) {
    return <p className="empty">No books match your search yet.</p>;
  }

  return (
    <div className="cards" role="list">
      {books.map((book) => (
        <BookCard
          key={book.id}
          book={book}
          borrowedCount={borrowed[book.id] ?? 0}
          onBorrow={onBorrow}
          onReturn={onReturn}
        />
      ))}
    </div>
  );
}
