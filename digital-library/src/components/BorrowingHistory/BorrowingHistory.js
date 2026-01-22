import React from 'react';
import { useLibrary } from '../../context/LibraryContext';
import { formatDate } from '../../utils/helpers';
import './BorrowingHistory.css';

const BorrowingHistory = () => {
  const { borrowHistory, currentBorrows } = useLibrary();

  // Sort history by borrow date (most recent first)
  const sortedHistory = [...borrowHistory].sort((a, b) => 
    new Date(b.borrowDate) - new Date(a.borrowDate)
  );

  // Separate current and past borrows
  const currentBorrowIds = currentBorrows.map(b => b.id);
  const activeBorrows = sortedHistory.filter(record => currentBorrowIds.includes(record.id));
  const pastBorrows = sortedHistory.filter(record => !currentBorrowIds.includes(record.id));

  if (borrowHistory.length === 0) {
    return (
      <div className="borrowing-history">
        <h2>Borrowing History</h2>
        <div className="empty-state" data-testid="empty-history">
          <h3>No borrowing history</h3>
          <p>You haven't borrowed any books yet. Start exploring our collection!</p>
        </div>
      </div>
    );
  }

  return (
    <div className="borrowing-history">
      <h2>Borrowing History</h2>

      {activeBorrows.length > 0 && (
        <section className="history-section">
          <h3>Currently Borrowed ({activeBorrows.length})</h3>
          <div className="history-list" data-testid="active-borrows">
            {activeBorrows.map(record => (
              <HistoryCard key={record.id} record={record} isActive={true} />
            ))}
          </div>
        </section>
      )}

      {pastBorrows.length > 0 && (
        <section className="history-section">
          <h3>Past Borrows ({pastBorrows.length})</h3>
          <div className="history-list" data-testid="past-borrows">
            {pastBorrows.map(record => (
              <HistoryCard key={record.id} record={record} isActive={false} />
            ))}
          </div>
        </section>
      )}
    </div>
  );
};

const HistoryCard = ({ record, isActive }) => {
  const { book, borrowDate, dueDate, returnDate } = record;
  const isOverdue = isActive && new Date(dueDate) < new Date();

  return (
    <div className={`history-card ${isActive ? 'active' : 'returned'}`} data-testid={`history-card-${record.id}`}>
      <div className="history-card-image">
        <img src={book.coverUrl} alt={`${book.title} cover`} />
      </div>

      <div className="history-card-content">
        <h4>{book.title}</h4>
        <p className="history-card-author">by {book.author}</p>
        <p className="history-card-category">{book.category}</p>

        <div className="history-card-dates">
          <div className="date-item">
            <span className="date-label">Borrowed:</span>
            <span className="date-value">{formatDate(borrowDate)}</span>
          </div>
          
          {isActive ? (
            <div className="date-item">
              <span className="date-label">Due:</span>
              <span className={`date-value ${isOverdue ? 'overdue' : ''}`}>
                {formatDate(dueDate)}
                {isOverdue && ' (Overdue)'}
              </span>
            </div>
          ) : (
            <div className="date-item">
              <span className="date-label">Returned:</span>
              <span className="date-value">{formatDate(returnDate)}</span>
            </div>
          )}
        </div>

        {isActive && (
          <div className="history-card-status">
            <span className="status-badge status-active">Currently Borrowed</span>
          </div>
        )}
      </div>
    </div>
  );
};

export default BorrowingHistory;
