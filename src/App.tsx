import { useMemo, useState } from 'react';
import { Book, Category } from './types';
import { useLibrary } from './hooks/useLibrary';
import { SearchBar } from './components/SearchBar';
import { BookList } from './components/BookList';
import { BorrowHistory } from './components/BorrowHistory';
import { Recommendations } from './components/Recommendations';
import { Header } from './components/Header';

function filterBooks(books: Book[], query: string, category: Category | 'All') {
  const needle = query.trim().toLowerCase();
  return books.filter((book) => {
    const matchesQuery = !needle
      ? true
      : book.title.toLowerCase().includes(needle) ||
        book.author.toLowerCase().includes(needle) ||
        book.description.toLowerCase().includes(needle);
    const matchesCategory = category === 'All' ? true : book.category === category;
    return matchesQuery && matchesCategory;
  });
}

function buildRecommendations(books: Book[], history: { bookId: string }[]): Book[] {
  if (!history.length) return [];
  const frequency = history.reduce<Record<string, number>>((acc, record) => {
    const book = books.find((b) => b.id === record.bookId);
    if (!book) return acc;
    acc[book.category] = (acc[book.category] ?? 0) + 1;
    return acc;
  }, {});

  const topCategory = Object.entries(frequency).sort((a, b) => b[1] - a[1])[0]?.[0];
  if (!topCategory) return [];

  return books
    .filter((b) => b.category === topCategory)
    .sort((a, b) => b.availability - a.availability)
    .slice(0, 3);
}

export default function App() {
  const [state, actions] = useLibrary();
  const [query, setQuery] = useState('');
  const [category, setCategory] = useState<Category | 'All'>('All');

  const filteredBooks = useMemo(
    () => filterBooks(state.books, query, category),
    [state.books, query, category]
  );

  const recommendations = useMemo(
    () => buildRecommendations(state.books, state.history),
    [state.books, state.history]
  );

  const totalBorrowed = Object.values(state.borrowed).reduce((sum, count) => sum + count, 0);

  return (
    <div className="app-shell">
      <Header />
      <div className="section">
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: 12 }}>
          <div>
            <h2>Search catalog</h2>
            <p className="tagline">Find books by title, author, or theme.</p>
          </div>
          <div className="badge">Borrowed: {totalBorrowed}</div>
        </div>
        <SearchBar
          query={query}
          category={category}
          onQueryChange={setQuery}
          onCategoryChange={setCategory}
        />
        <BookList
          books={filteredBooks}
          borrowed={state.borrowed}
          onBorrow={actions.borrow}
          onReturn={actions.returnBook}
        />
      </div>

      <div className="section">
        <h2>Recommendations</h2>
        <Recommendations books={recommendations} />
      </div>

      <div className="section">
        <h2>Borrowing history</h2>
        <BorrowHistory history={state.history} />
      </div>
    </div>
  );
}
