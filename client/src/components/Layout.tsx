import { Link, Outlet } from 'react-router-dom'

export default function Layout() {
  return (
    <div>
      <header className="header">
        <h1>Placement Tracker</h1>
        <nav>
          <Link to="/">Board</Link>
          <Link to="/analytics">Analytics</Link>
          <Link to="/login">Login</Link>
        </nav>
      </header>
      <main>
        <Outlet />
      </main>
    </div>
  )
}
