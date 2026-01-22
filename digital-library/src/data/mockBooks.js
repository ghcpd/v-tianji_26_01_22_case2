// Mock book database
export const mockBooks = [
  {
    id: '1',
    title: 'The Great Gatsby',
    author: 'F. Scott Fitzgerald',
    category: 'Classic Literature',
    description: 'A novel set in the Jazz Age that explores themes of wealth, love, and the American Dream.',
    coverUrl: 'https://via.placeholder.com/200x300?text=The+Great+Gatsby',
    isbn: '978-0743273565',
    publishYear: 1925,
    available: true
  },
  {
    id: '2',
    title: 'To Kill a Mockingbird',
    author: 'Harper Lee',
    category: 'Classic Literature',
    description: 'A gripping tale of racial injustice and childhood innocence in the American South.',
    coverUrl: 'https://via.placeholder.com/200x300?text=To+Kill+a+Mockingbird',
    isbn: '978-0061120084',
    publishYear: 1960,
    available: true
  },
  {
    id: '3',
    title: '1984',
    author: 'George Orwell',
    category: 'Science Fiction',
    description: 'A dystopian social science fiction novel exploring surveillance and totalitarianism.',
    coverUrl: 'https://via.placeholder.com/200x300?text=1984',
    isbn: '978-0451524935',
    publishYear: 1949,
    available: false
  },
  {
    id: '4',
    title: 'Pride and Prejudice',
    author: 'Jane Austen',
    category: 'Romance',
    description: 'A romantic novel of manners exploring themes of love, reputation, and class.',
    coverUrl: 'https://via.placeholder.com/200x300?text=Pride+and+Prejudice',
    isbn: '978-0141439518',
    publishYear: 1813,
    available: true
  },
  {
    id: '5',
    title: 'The Hobbit',
    author: 'J.R.R. Tolkien',
    category: 'Fantasy',
    description: 'A fantasy adventure about Bilbo Baggins\' quest to win a share of treasure guarded by a dragon.',
    coverUrl: 'https://via.placeholder.com/200x300?text=The+Hobbit',
    isbn: '978-0547928227',
    publishYear: 1937,
    available: true
  },
  {
    id: '6',
    title: 'Harry Potter and the Sorcerer\'s Stone',
    author: 'J.K. Rowling',
    category: 'Fantasy',
    description: 'A young wizard begins his magical education at Hogwarts School of Witchcraft and Wizardry.',
    coverUrl: 'https://via.placeholder.com/200x300?text=Harry+Potter',
    isbn: '978-0439708180',
    publishYear: 1997,
    available: true
  },
  {
    id: '7',
    title: 'The Catcher in the Rye',
    author: 'J.D. Salinger',
    category: 'Classic Literature',
    description: 'A story of teenage rebellion and alienation narrated by Holden Caulfield.',
    coverUrl: 'https://via.placeholder.com/200x300?text=The+Catcher+in+the+Rye',
    isbn: '978-0316769174',
    publishYear: 1951,
    available: true
  },
  {
    id: '8',
    title: 'The Lord of the Rings',
    author: 'J.R.R. Tolkien',
    category: 'Fantasy',
    description: 'An epic high-fantasy novel following the quest to destroy the One Ring.',
    coverUrl: 'https://via.placeholder.com/200x300?text=The+Lord+of+the+Rings',
    isbn: '978-0544003415',
    publishYear: 1954,
    available: true
  },
  {
    id: '9',
    title: 'Brave New World',
    author: 'Aldous Huxley',
    category: 'Science Fiction',
    description: 'A dystopian novel set in a futuristic World State with advanced technology.',
    coverUrl: 'https://via.placeholder.com/200x300?text=Brave+New+World',
    isbn: '978-0060850524',
    publishYear: 1932,
    available: true
  },
  {
    id: '10',
    title: 'The Chronicles of Narnia',
    author: 'C.S. Lewis',
    category: 'Fantasy',
    description: 'A series of fantasy novels about the magical land of Narnia.',
    coverUrl: 'https://via.placeholder.com/200x300?text=Chronicles+of+Narnia',
    isbn: '978-0066238500',
    publishYear: 1950,
    available: true
  },
  {
    id: '11',
    title: 'Dune',
    author: 'Frank Herbert',
    category: 'Science Fiction',
    description: 'A science fiction novel set in the distant future amidst a huge interstellar empire.',
    coverUrl: 'https://via.placeholder.com/200x300?text=Dune',
    isbn: '978-0441172719',
    publishYear: 1965,
    available: false
  },
  {
    id: '12',
    title: 'Sense and Sensibility',
    author: 'Jane Austen',
    category: 'Romance',
    description: 'A novel about two sisters finding love and security in class-conscious England.',
    coverUrl: 'https://via.placeholder.com/200x300?text=Sense+and+Sensibility',
    isbn: '978-0141439662',
    publishYear: 1811,
    available: true
  },
  {
    id: '13',
    title: 'Foundation',
    author: 'Isaac Asimov',
    category: 'Science Fiction',
    description: 'A science fiction novel about the collapse and rebirth of galactic civilization.',
    coverUrl: 'https://via.placeholder.com/200x300?text=Foundation',
    isbn: '978-0553293357',
    publishYear: 1951,
    available: true
  },
  {
    id: '14',
    title: 'Wuthering Heights',
    author: 'Emily Brontë',
    category: 'Romance',
    description: 'A tale of passion and revenge on the Yorkshire moors.',
    coverUrl: 'https://via.placeholder.com/200x300?text=Wuthering+Heights',
    isbn: '978-0141439556',
    publishYear: 1847,
    available: true
  },
  {
    id: '15',
    title: 'The Hunger Games',
    author: 'Suzanne Collins',
    category: 'Science Fiction',
    description: 'A dystopian novel where teens fight to the death in a televised competition.',
    coverUrl: 'https://via.placeholder.com/200x300?text=The+Hunger+Games',
    isbn: '978-0439023481',
    publishYear: 2008,
    available: true
  }
];

export const getCategories = () => {
  const categories = [...new Set(mockBooks.map(book => book.category))];
  return categories.sort();
};
