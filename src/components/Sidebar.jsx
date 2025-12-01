import { Link } from 'react-router-dom';

export default function Sidebar() {
  return (
    <aside className="sidebar">
      <nav>
        <ul>
          <li>
            <Link to="/">Dashboard</Link>
          </li>
          <li>
            <Link to="/">Produk</Link>
          </li>
          <li>
            <Link to="/">Pesanan</Link>
          </li>
          <li>
            <Link to="/">Laporan</Link>
          </li>
          <li>
            <Link to="/">Pengaturan</Link>
          </li>
        </ul>
      </nav>
    </aside>
  );
}