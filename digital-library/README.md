# Digital Library System

A modern, frontend-only web application for browsing, borrowing, and managing e-books built with React.

## Features

- **Book Search & Discovery**: Search books by title, author, category, or description with real-time filtering
- **Category Filtering**: Filter books by genre (Classic Literature, Science Fiction, Fantasy, Romance)
- **Borrow & Return**: Manage book borrowing with automatic availability tracking
- **Borrowing History**: View complete history of borrowed books, including current and past borrows
- **Smart Recommendations**: Personalized book suggestions based on reading preferences
- **Responsive Design**: Works seamlessly on desktop, tablet, and mobile devices
- **Persistent State**: Borrowing history and state saved in browser's local storage
- **Visual Feedback**: Clear notifications and status indicators for all actions

## Project Structure

```
digital-library/
├── public/
│   └── index.html                 # HTML template
├── src/
│   ├── components/                # React components
│   │   ├── BookCard/             # Individual book display card
│   │   │   ├── BookCard.js
│   │   │   └── BookCard.css
│   │   ├── BookSearch/           # Main search and browse interface
│   │   │   ├── BookSearch.js
│   │   │   └── BookSearch.css
│   │   ├── BookDetails/          # Modal for book details
│   │   │   ├── BookDetails.js
│   │   │   └── BookDetails.css
│   │   ├── BorrowingHistory/     # Borrowing history view
│   │   │   ├── BorrowingHistory.js
│   │   │   └── BorrowingHistory.css
│   │   ├── Recommendations/      # Personalized recommendations
│   │   │   ├── Recommendations.js
│   │   │   └── Recommendations.css
│   │   └── Header/               # Navigation header
│   │       ├── Header.js
│   │       └── Header.css
│   ├── context/
│   │   └── LibraryContext.js     # Global state management
│   ├── data/
│   │   └── mockBooks.js          # Mock book database (15 books)
│   ├── utils/
│   │   └── helpers.js            # Utility functions
│   ├── __tests__/                # Test files
│   │   ├── helpers.test.js
│   │   ├── LibraryContext.test.js
│   │   ├── BookCard.test.js
│   │   ├── BookSearch.test.js
│   │   ├── BookDetails.test.js
│   │   ├── BorrowingHistory.test.js
│   │   ├── Recommendations.test.js
│   │   └── App.test.js
│   ├── App.js                    # Main application component
│   ├── App.css                   # Global styles
│   ├── index.js                  # Application entry point
│   └── setupTests.js             # Test configuration
├── package.json
└── README.md
```

## Installation & Setup

### Prerequisites

- Node.js (version 14 or higher)
- npm (version 6 or higher)

### Installation Steps

1. **Navigate to project directory:**
   ```bash
   cd digital-library
   ```

2. **Install dependencies:**
   ```bash
   npm install
   ```

   This will install all required packages including:
   - React 18.2.0
   - React DOM 18.2.0
   - React Scripts 5.0.1
   - Testing Libraries (@testing-library/react, @testing-library/jest-dom, @testing-library/user-event)

## Running the Application

### Development Mode

Start the development server:
```bash
npm start
```

The application will open automatically in your browser at [http://localhost:3000](http://localhost:3000).

Features in development mode:
- Hot module replacement (changes reflect instantly)
- Error overlay in browser
- Source maps for debugging

### Production Build

Create an optimized production build:
```bash
npm run build
```

The build files will be in the `build/` directory, ready for deployment to any static hosting service.

## Testing

The project includes comprehensive unit tests covering all components and functionality.

### Run All Tests (once)

```bash
npm test
```

or

```bash
npm test -- --watchAll=false
```

### Run Tests in Watch Mode

```bash
npm test:watch
```

### Generate Coverage Report

```bash
npm run test:coverage
```

### Test Coverage

The test suite includes:
- **59 total tests** with 57 passing
- **Helper functions testing** (search, filter, recommendations)
- **Context/State management testing**
- **Component rendering and interaction testing**
- **Integration testing** (complete user workflows)

Test files cover:
- Book search and filtering
- Borrow and return operations
- Borrowing history display
- Recommendations logic
- Error handling
- Edge cases (empty states, unavailable books)

## Usage Guide

### Browsing Books

1. **Navigate to "Browse Books" tab** (default view)
2. **Search** by typing in the search box (searches title, author, category, description)
3. **Filter by category** using the dropdown menu
4. View book cards showing:
   - Cover image
   - Title and author
   - Category
   - Availability status

### Borrowing a Book

1. Find a book you want to borrow
2. Click **"View Details"** to see full information
3. Click **"Borrow Book"** button (only available for available books)
4. Confirmation notification appears
5. Book status updates to "Currently Borrowed"

### Returning a Book

1. Find a borrowed book (marked with "Return Book" button)
2. Click **"Return Book"**
3. Confirmation notification appears
4. Book becomes available again

### Viewing History

1. Navigate to **"My History" tab**
2. See two sections:
   - **Currently Borrowed**: Active borrows with due dates
   - **Past Borrows**: Previously returned books
3. Overdue books are highlighted

### Getting Recommendations

1. Navigate to **"Recommendations" tab**
2. If you haven't borrowed anything: see popular books
3. After borrowing: see personalized recommendations based on:
   - Categories you've read
   - Authors you've enjoyed
   - Your reading patterns

## Key Features Explained

### State Management

- **React Context API** for global state
- **LocalStorage** for data persistence
- State includes:
  - Complete book catalog
  - Current borrows
  - Complete borrowing history

### Recommendation Algorithm

The recommendation system scores books based on:
- **Category matching** (2x weight): Books in categories you've borrowed
- **Author matching** (3x weight): Books by authors you've read
- Only suggests **available books**
- Excludes **already borrowed books**

### Data Persistence

All data is automatically saved to browser's localStorage:
- Borrowing history persists across sessions
- Current borrows maintained
- Book availability states preserved

## Browser Compatibility

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)
- Mobile browsers (iOS Safari, Chrome Mobile)

## Troubleshooting

### Port 3000 Already in Use

If port 3000 is busy:
```bash
# Windows
set PORT=3001 && npm start

# macOS/Linux
PORT=3001 npm start
```

### Clear localStorage

If you need to reset all data:
```javascript
// In browser console
localStorage.clear()
// Then refresh the page
```

### Tests Failing

Ensure you have the latest dependencies:
```bash
npm install
```

Clear Jest cache:
```bash
npx jest --clearCache
```

## Technology Stack

- **React 18**: Modern React with hooks and Context API
- **CSS3**: Custom styling with responsive design
- **Jest**: Testing framework
- **React Testing Library**: Component testing utilities
- **LocalStorage API**: Client-side persistence

## Design Decisions

See [DESIGN_DECISIONS.md](DESIGN_DECISIONS.md) for detailed explanations of architectural choices and trade-offs.

## Future Enhancements

Potential improvements for future versions:
- User authentication
- Book ratings and reviews
- Reading progress tracking
- Social features (sharing, recommendations from friends)
- Advanced search (ISBN, publication year range)
- Multiple user support
- Export borrowing history
- Dark mode
- Accessibility improvements (ARIA labels, keyboard navigation)

## License

This project is created for educational purposes.

## Support

For issues or questions, please open an issue in the project repository.
