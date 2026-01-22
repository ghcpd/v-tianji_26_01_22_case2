import { BorrowRecord } from '../types';

interface Props {
  history: BorrowRecord[];
}

export function BorrowHistory({ history }: Props) {
  if (!history.length) {
    return <p className="empty">No borrowing history yet.</p>;
  }

  return (
    <div className="cards" role="list">
      {history.map((record) => (
        <article key={record.id} className="card" role="listitem">
          <h3>{record.title}</h3>
          <p>Borrowed: {new Date(record.borrowedAt).toLocaleString()}</p>
          <p>
            Returned:{' '}
            {record.returnedAt ? new Date(record.returnedAt).toLocaleString() : 'Not yet'}
          </p>
        </article>
      ))}
    </div>
  );
}
