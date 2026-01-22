export function Header() {
  return (
    <header>
      <div>
        <div className="brand">Northwind Library</div>
        <div className="tagline">Borrow, return, and discover with zero friction.</div>
      </div>
      <div className="badge" aria-label="availability status">Live mock data</div>
    </header>
  );
}
