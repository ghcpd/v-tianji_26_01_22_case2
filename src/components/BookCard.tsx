import { Book } from '../types';

interface Props {
  book: Book;
  borrowedCount: number;
  onBorrow: (book: Book) => void;
  onReturn: (book: Book) => void;
}

export function BookCard({ book, borrowedCount, onBorrow, onReturn }: Props) {
  const isBorrowed = borrowedCount > 0;
  const canBorrow = book.availability > 0;

  return (
    <article className="card" aria-label={book.title}>
      <div className="label-row">
        <span className="badge">{book.category}</span>
        {isBorrowed ? <span className="badge" style={{ background: '#10b98122', color: '#047857' }}>Borrowed</span> : null}
      </div>
      <div>
        <h3>{book.title}</h3>
        <p>{book.author}</p>
      </div>
      <p>{book.description}</p>
      <p className="muted">Available: {book.availability}</p>
      <div className="actions">
        <button
          className="primary"
          onClick={() => onBorrow(book)}
          disabled={!canBorrow}
          aria-label={`Borrow ${book.title}`}
        >
          Borrow
        </button>
        <button
          className="secondary"
          onClick={() => onReturn(book)}
          disabled={!isBorrowed}
          aria-label={`Return ${book.title}`}
        >
          Return
        </button>
      </div>
    </article>
  );
}
