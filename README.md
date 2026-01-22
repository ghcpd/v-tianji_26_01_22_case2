# Digital Library

A frontend-only web application for a digital library system built with React and Vite.

## Features

- **Book Search**: Search for books by title, author, or category
- **Category Filtering**: Filter books by predefined categories (Fiction, Technology, Science, History)
- **Book Borrowing**: Borrow available e-books with a single click
- **Book Returns**: Return borrowed books easily
- **My Books**: View all currently borrowed books
- **Borrowing History**: Track all past and current borrowings with timestamps
- **Personalized Recommendations**: Get book suggestions based on reading preferences

## Project Structure

```
src/
├── components/          # Reusable UI components
│   ├── BookCard.jsx     # Individual book display with actions
│   ├── BookList.jsx     # Grid of book cards with empty state
│   ├── Navigation.jsx   # App navigation with borrowed count badge
│   ├── Notification.jsx # Toast notifications for user feedback
│   └── SearchBar.jsx    # Search input and category filters
├── context/
│   └── LibraryContext.jsx  # Global state management with useReducer
├── data/
│   └── books.js         # Mock book data
├── pages/
│   ├── BrowsePage.jsx       # Main library browsing page
│   ├── HistoryPage.jsx      # Borrowing history with table/cards
│   ├── MyBooksPage.jsx      # Currently borrowed books
│   └── RecommendationsPage.jsx  # Personalized recommendations
├── test/
│   ├── setup.js         # Test configuration
│   └── testUtils.jsx    # Test utilities and mock data
├── App.jsx              # Main app with routing
├── App.css              # Global styles and CSS variables
└── main.jsx             # Entry point
```

## Getting Started

### Prerequisites

- Node.js 18+ 
- npm or yarn

### Installation

```bash
npm install
```

### Running the Development Server

```bash
npm run dev
```

The application will be available at `http://localhost:5173`

### Running Tests

```bash
# Run all tests once
npm test

# Run tests in watch mode
npm run test:watch

# Run tests with coverage
npm run test:coverage
```

### Building for Production

```bash
npm run build
```

## Design Decisions & Trade-offs

### State Management
- **Choice**: React Context with `useReducer`
- **Rationale**: Provides centralized state without external dependencies. Suitable for this scale of application with predictable state transitions.
- **Trade-off**: For larger applications, libraries like Zustand or Redux might offer better developer tooling and performance optimizations.

### Styling
- **Choice**: CSS Modules with CSS custom properties (variables)
- **Rationale**: No external CSS framework dependency, full control over design, and native dark mode support via `prefers-color-scheme`.
- **Trade-off**: More CSS code to write, but results in a smaller bundle and faster load times compared to CSS-in-JS solutions.

### Routing
- **Choice**: React Router v6
- **Rationale**: Industry standard for React routing with excellent TypeScript support and data loading patterns.

### Recommendation Algorithm
- **Choice**: Simple category-based recommendations
- **Rationale**: Analyzes borrowed book categories and suggests books from preferred categories. Simple but effective for demonstrating the concept.
- **Trade-off**: A real system would use collaborative filtering or ML-based recommendations.

### Testing Strategy
- **Choice**: Vitest + React Testing Library
- **Rationale**: Fast test runner with excellent Vite integration. Testing Library encourages testing from user perspective.
- **Coverage**: Unit tests for reducer logic, component tests for UI behavior, integration tests for user flows.

### Responsive Design
- **Choice**: CSS Grid + Flexbox with mobile-first breakpoints
- **Rationale**: Native CSS solutions work well for this layout complexity. History page has separate table (desktop) and card (mobile) views.

### Accessibility
- **Features implemented**:
  - Semantic HTML elements
  - ARIA labels for interactive elements
  - Focus visible states
  - Role attributes for alerts
  - Keyboard navigation support

### Empty States
- All pages handle empty states gracefully with helpful messages and visual indicators
- Search provides contextual messages based on active filters

## Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)

## License

MIT
