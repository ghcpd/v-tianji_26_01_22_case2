import { getRecommendations, searchBooks, filterByCategory, formatDate } from '../utils/helpers';

describe('Helper Functions', () => {
  const mockBooks = [
    {
      id: '1',
      title: 'The Great Gatsby',
      author: 'F. Scott Fitzgerald',
      category: 'Classic Literature',
      description: 'A novel about the Jazz Age',
      available: true
    },
    {
      id: '2',
      title: '1984',
      author: 'George Orwell',
      category: 'Science Fiction',
      description: 'A dystopian novel',
      available: true
    },
    {
      id: '3',
      title: 'Brave New World',
      author: 'Aldous Huxley',
      category: 'Science Fiction',
      description: 'Another dystopian novel',
      available: true
    },
    {
      id: '4',
      title: 'Animal Farm',
      author: 'George Orwell',
      category: 'Classic Literature',
      description: 'A political satire',
      available: false
    }
  ];

  describe('searchBooks', () => {
    it('should return all books when query is empty', () => {
      const result = searchBooks(mockBooks, '');
      expect(result).toEqual(mockBooks);
    });

    it('should filter books by title', () => {
      const result = searchBooks(mockBooks, 'gatsby');
      expect(result).toHaveLength(1);
      expect(result[0].title).toBe('The Great Gatsby');
    });

    it('should filter books by author', () => {
      const result = searchBooks(mockBooks, 'orwell');
      expect(result).toHaveLength(2);
    });

    it('should filter books by category', () => {
      const result = searchBooks(mockBooks, 'science fiction');
      expect(result).toHaveLength(2);
    });

    it('should filter books by description', () => {
      const result = searchBooks(mockBooks, 'dystopian');
      expect(result).toHaveLength(2);
    });

    it('should be case insensitive', () => {
      const result = searchBooks(mockBooks, 'GATSBY');
      expect(result).toHaveLength(1);
    });

    it('should return empty array when no matches found', () => {
      const result = searchBooks(mockBooks, 'nonexistent');
      expect(result).toHaveLength(0);
    });
  });

  describe('filterByCategory', () => {
    it('should return all books when category is "All Categories"', () => {
      const result = filterByCategory(mockBooks, 'All Categories');
      expect(result).toEqual(mockBooks);
    });

    it('should return all books when category is empty', () => {
      const result = filterByCategory(mockBooks, '');
      expect(result).toEqual(mockBooks);
    });

    it('should filter books by category', () => {
      const result = filterByCategory(mockBooks, 'Science Fiction');
      expect(result).toHaveLength(2);
      expect(result.every(book => book.category === 'Science Fiction')).toBe(true);
    });

    it('should return empty array when category not found', () => {
      const result = filterByCategory(mockBooks, 'Romance');
      expect(result).toHaveLength(0);
    });
  });

  describe('getRecommendations', () => {
    it('should return popular books when no history', () => {
      const result = getRecommendations([], mockBooks, 3);
      expect(result).toHaveLength(3);
      expect(result.every(book => book.available)).toBe(true);
    });

    it('should recommend books based on borrowed categories', () => {
      const history = [
        { book: mockBooks[1] }, // Science Fiction
        { book: mockBooks[2] }  // Science Fiction
      ];
      const result = getRecommendations(history, mockBooks, 5);
      expect(result.length).toBeGreaterThan(0);
      expect(result.every(book => book.available)).toBe(true);
    });

    it('should not recommend already borrowed books', () => {
      const history = [
        { book: mockBooks[0] },
        { book: mockBooks[1] }
      ];
      const result = getRecommendations(history, mockBooks, 5);
      expect(result.every(book => book.id !== '1' && book.id !== '2')).toBe(true);
    });

    it('should only recommend available books', () => {
      const history = [{ book: mockBooks[0] }];
      const result = getRecommendations(history, mockBooks, 10);
      expect(result.every(book => book.available)).toBe(true);
    });

    it('should limit results to specified limit', () => {
      const result = getRecommendations([], mockBooks, 2);
      expect(result).toHaveLength(2);
    });
  });

  describe('formatDate', () => {
    it('should format date correctly', () => {
      const date = new Date('2024-01-15');
      const formatted = formatDate(date);
      expect(formatted).toMatch(/Jan 1[45], 2024/); // Account for timezone differences
    });

    it('should handle date strings', () => {
      const formatted = formatDate('2024-06-20');
      expect(formatted).toMatch(/Jun 2[0-9], 2024/);
    });
  });
});
