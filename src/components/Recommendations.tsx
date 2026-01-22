import { Book } from '../types';

interface Props {
  books: Book[];
}

export function Recommendations({ books }: Props) {
  if (!books.length) {
    return <p className="empty">Borrow more to get tailored picks.</p>;
  }

  return (
    <div className="recommendations">
      {books.map((book) => (
        <div key={book.id} className="card">
          <div className="label-row">
            <span className="badge">{book.category}</span>
            <span className="badge" style={{ background: '#f59e0b22', color: '#b45309' }}>Suggested</span>
          </div>
          <h3>{book.title}</h3>
          <p>{book.author}</p>
          <p>{book.description}</p>
        </div>
      ))}
    </div>
  );
}
