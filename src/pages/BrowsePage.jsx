import { useLibrary } from '../context/LibraryContext';
import { SearchBar } from '../components/SearchBar';
import { BookList } from '../components/BookList';
import './BrowsePage.css';

export function BrowsePage() {
  const { getFilteredBooks, searchQuery, selectedCategory } = useLibrary();
  const filteredBooks = getFilteredBooks();

  const getEmptyMessage = () => {
    if (searchQuery && selectedCategory !== 'All') {
      return `No books found matching "${searchQuery}" in ${selectedCategory}`;
    }
    if (searchQuery) {
      return `No books found matching "${searchQuery}"`;
    }
    if (selectedCategory !== 'All') {
      return `No books found in ${selectedCategory}`;
    }
    return 'No books available';
  };

  return (
    <div className="browse-page">
      <header className="page-header">
        <h1>Browse Library</h1>
        <p>Discover your next favorite book from our collection</p>
      </header>

      <SearchBar />

      <section className="books-section">
        <div className="results-info">
          <span className="results-count">
            {filteredBooks.length} {filteredBooks.length === 1 ? 'book' : 'books'} found
          </span>
        </div>
        <BookList books={filteredBooks} emptyMessage={getEmptyMessage()} />
      </section>
    </div>
  );
}
