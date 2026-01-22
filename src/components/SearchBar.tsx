import { ChangeEvent } from 'react';
import { Category } from '../types';

interface Props {
  query: string;
  category: Category | 'All';
  onQueryChange: (value: string) => void;
  onCategoryChange: (value: Category | 'All') => void;
}

export function SearchBar({ query, category, onQueryChange, onCategoryChange }: Props) {
  const handleQuery = (e: ChangeEvent<HTMLInputElement>) => onQueryChange(e.target.value);
  const handleCategory = (e: ChangeEvent<HTMLSelectElement>) =>
    onCategoryChange(e.target.value as Category | 'All');

  return (
    <div className="search-bar">
      <input
        aria-label="Search books"
        placeholder="Search by title, author, or keyword"
        value={query}
        onChange={handleQuery}
      />
      <select aria-label="Filter by category" value={category} onChange={handleCategory}>
        <option value="All">All categories</option>
        <option value="Fiction">Fiction</option>
        <option value="Non-fiction">Non-fiction</option>
        <option value="Science">Science</option>
        <option value="History">History</option>
        <option value="Technology">Technology</option>
        <option value="Art">Art</option>
      </select>
    </div>
  );
}
