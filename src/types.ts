export type Category = 'Fiction' | 'Non-fiction' | 'Science' | 'History' | 'Technology' | 'Art';

export interface Book {
  id: string;
  title: string;
  author: string;
  category: Category;
  description: string;
  availability: number;
}

export interface BorrowRecord {
  id: string;
  bookId: string;
  title: string;
  borrowedAt: string;
  returnedAt?: string;
}

export interface LibraryState {
  books: Book[];
  borrowed: Record<string, number>;
  history: BorrowRecord[];
}
