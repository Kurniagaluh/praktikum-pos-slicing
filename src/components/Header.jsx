export default function Header() {
  return (
    <header className="header">
      <div className="logo">Dreams<span>POS</span></div>
      
      <div className="header-right">
        <button className="search-btn">🔍</button>
        <button className="notification-btn">🔔</button>
        <div className="user-avatar">👤</div>
      </div>
    </header>
  );
}