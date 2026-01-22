import { useLibrary } from '../context/LibraryContext';
import './HistoryPage.css';

export function HistoryPage() {
  const { getBorrowingHistory } = useLibrary();
  const history = getBorrowingHistory();

  const formatDate = (dateString) => {
    return new Date(dateString).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'short',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit',
    });
  };

  return (
    <div className="history-page">
      <header className="page-header">
        <h1>Borrowing History</h1>
        <p>Track all your past and current book borrowings</p>
      </header>

      {history.length === 0 ? (
        <div className="empty-state" data-testid="empty-state">
          <svg 
            className="empty-icon" 
            viewBox="0 0 24 24" 
            fill="none" 
            stroke="currentColor" 
            strokeWidth="1.5"
          >
            <path d="M12 8v4l3 3m6-3a9 9 0 1 1-18 0 9 9 0 0 1 18 0Z" />
          </svg>
          <h2>No borrowing history</h2>
          <p>Your borrowing history will appear here once you borrow a book.</p>
        </div>
      ) : (
        <div className="history-list" data-testid="history-list">
          <div className="history-summary">
            <span className="history-count">
              {history.length} {history.length === 1 ? 'record' : 'records'}
            </span>
          </div>

          <div className="history-table-container">
            <table className="history-table">
              <thead>
                <tr>
                  <th>Book</th>
                  <th>Author</th>
                  <th>Category</th>
                  <th>Borrowed</th>
                  <th>Returned</th>
                  <th>Status</th>
                </tr>
              </thead>
              <tbody>
                {history.map((record, index) => (
                  <tr key={`${record.bookId}-${record.borrowedAt}-${index}`}>
                    <td className="book-title-cell">
                      <img 
                        src={record.book?.coverUrl} 
                        alt="" 
                        className="book-thumbnail"
                      />
                      <span>{record.book?.title}</span>
                    </td>
                    <td>{record.book?.author}</td>
                    <td>
                      <span className="category-tag">{record.book?.category}</span>
                    </td>
                    <td>{formatDate(record.borrowedAt)}</td>
                    <td>{record.returnedAt ? formatDate(record.returnedAt) : '—'}</td>
                    <td>
                      <span className={`status-badge ${record.returnedAt ? 'returned' : 'active'}`}>
                        {record.returnedAt ? 'Returned' : 'Active'}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {/* Mobile-friendly cards view */}
          <div className="history-cards">
            {history.map((record, index) => (
              <div 
                key={`${record.bookId}-${record.borrowedAt}-${index}`} 
                className="history-card"
              >
                <div className="history-card-header">
                  <img 
                    src={record.book?.coverUrl} 
                    alt="" 
                    className="book-thumbnail-mobile"
                  />
                  <div className="history-card-title">
                    <h3>{record.book?.title}</h3>
                    <p>{record.book?.author}</p>
                  </div>
                  <span className={`status-badge ${record.returnedAt ? 'returned' : 'active'}`}>
                    {record.returnedAt ? 'Returned' : 'Active'}
                  </span>
                </div>
                <div className="history-card-details">
                  <div className="detail-row">
                    <span className="detail-label">Category:</span>
                    <span className="category-tag">{record.book?.category}</span>
                  </div>
                  <div className="detail-row">
                    <span className="detail-label">Borrowed:</span>
                    <span>{formatDate(record.borrowedAt)}</span>
                  </div>
                  {record.returnedAt && (
                    <div className="detail-row">
                      <span className="detail-label">Returned:</span>
                      <span>{formatDate(record.returnedAt)}</span>
                    </div>
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
