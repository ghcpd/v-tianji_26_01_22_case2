/**
 * Generate personalized book recommendations based on user's borrowing history
 * @param {Array} borrowHistory - User's borrowing history
 * @param {Array} allBooks - All available books
 * @param {number} limit - Maximum number of recommendations to return
 * @returns {Array} Array of recommended books
 */
export const getRecommendations = (borrowHistory, allBooks, limit = 5) => {
  if (!borrowHistory || borrowHistory.length === 0) {
    // Return popular books if no history
    return allBooks.filter(book => book.available).slice(0, limit);
  }

  // Get categories and authors from borrowed books
  const borrowedCategories = borrowHistory.map(record => record.book.category);
  const borrowedAuthors = borrowHistory.map(record => record.book.author);
  const borrowedBookIds = borrowHistory.map(record => record.book.id);

  // Count occurrences for weighted recommendation
  const categoryCount = {};
  const authorCount = {};

  borrowedCategories.forEach(category => {
    categoryCount[category] = (categoryCount[category] || 0) + 1;
  });

  borrowedAuthors.forEach(author => {
    authorCount[author] = (authorCount[author] || 0) + 1;
  });

  // Score books based on matching categories and authors
  const scoredBooks = allBooks
    .filter(book => !borrowedBookIds.includes(book.id)) // Exclude already borrowed
    .filter(book => book.available) // Only available books
    .map(book => {
      let score = 0;
      
      // Increase score for matching category
      if (categoryCount[book.category]) {
        score += categoryCount[book.category] * 2;
      }
      
      // Increase score for matching author
      if (authorCount[book.author]) {
        score += authorCount[book.author] * 3;
      }

      return { book, score };
    })
    .sort((a, b) => b.score - a.score)
    .slice(0, limit)
    .map(item => item.book);

  return scoredBooks;
};

/**
 * Search books by title, author, or category
 * @param {Array} books - Books to search
 * @param {string} query - Search query
 * @returns {Array} Filtered books
 */
export const searchBooks = (books, query) => {
  if (!query || query.trim() === '') {
    return books;
  }

  const lowerQuery = query.toLowerCase();
  
  return books.filter(book => {
    return (
      book.title.toLowerCase().includes(lowerQuery) ||
      book.author.toLowerCase().includes(lowerQuery) ||
      book.category.toLowerCase().includes(lowerQuery) ||
      book.description.toLowerCase().includes(lowerQuery)
    );
  });
};

/**
 * Filter books by category
 * @param {Array} books - Books to filter
 * @param {string} category - Category to filter by
 * @returns {Array} Filtered books
 */
export const filterByCategory = (books, category) => {
  if (!category || category === 'All Categories') {
    return books;
  }
  
  return books.filter(book => book.category === category);
};

/**
 * Format date for display
 * @param {Date} date - Date to format
 * @returns {string} Formatted date string
 */
export const formatDate = (date) => {
  return new Date(date).toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'short',
    day: 'numeric'
  });
};
