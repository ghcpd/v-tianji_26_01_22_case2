import { NavLink } from 'react-router-dom';
import { useLibrary } from '../context/LibraryContext';
import './Navigation.css';

export function Navigation() {
  const { getCurrentlyBorrowed } = useLibrary();
  const borrowedCount = getCurrentlyBorrowed().length;

  return (
    <nav className="navigation" aria-label="Main navigation">
      <div className="nav-brand">
        <svg 
          className="nav-logo" 
          viewBox="0 0 24 24" 
          fill="none" 
          stroke="currentColor" 
          strokeWidth="2"
        >
          <path d="M12 6.042A8.967 8.967 0 0 0 6 3.75c-1.052 0-2.062.18-3 .512v14.25A8.987 8.987 0 0 1 6 18c2.305 0 4.408.867 6 2.292m0-14.25a8.966 8.966 0 0 1 6-2.292c1.052 0 2.062.18 3 .512v14.25A8.987 8.987 0 0 0 18 18a8.967 8.967 0 0 0-6 2.292m0-14.25v14.25" />
        </svg>
        <span className="nav-title">Digital Library</span>
      </div>

      <ul className="nav-links">
        <li>
          <NavLink to="/" className={({ isActive }) => isActive ? 'nav-link active' : 'nav-link'}>
            Browse
          </NavLink>
        </li>
        <li>
          <NavLink to="/my-books" className={({ isActive }) => isActive ? 'nav-link active' : 'nav-link'}>
            My Books
            {borrowedCount > 0 && (
              <span className="badge" data-testid="borrowed-count">{borrowedCount}</span>
            )}
          </NavLink>
        </li>
        <li>
          <NavLink to="/history" className={({ isActive }) => isActive ? 'nav-link active' : 'nav-link'}>
            History
          </NavLink>
        </li>
        <li>
          <NavLink to="/recommendations" className={({ isActive }) => isActive ? 'nav-link active' : 'nav-link'}>
            For You
          </NavLink>
        </li>
      </ul>
    </nav>
  );
}
