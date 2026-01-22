import { useEffect } from 'react';
import { useLibrary } from '../context/LibraryContext';
import './Notification.css';

export function Notification() {
  const { notification, clearNotification } = useLibrary();

  useEffect(() => {
    if (notification) {
      const timer = setTimeout(() => {
        clearNotification();
      }, 3000);

      return () => clearTimeout(timer);
    }
  }, [notification, clearNotification]);

  if (!notification) {
    return null;
  }

  return (
    <div 
      className={`notification ${notification.type}`} 
      role="alert"
      data-testid="notification"
    >
      <span className="notification-message">{notification.message}</span>
      <button 
        className="notification-close"
        onClick={clearNotification}
        aria-label="Close notification"
      >
        ×
      </button>
    </div>
  );
}
