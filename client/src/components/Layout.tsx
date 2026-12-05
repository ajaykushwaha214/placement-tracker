import { Link, Outlet, useNavigate } from 'react-router-dom'
import { useAuth } from '../hooks/useAuth'

export default function Layout() {
  const { user, logout } = useAuth()
  const navigate = useNavigate()

  function handleLogout() {
    logout()
    navigate('/login')
  }

  return (
    <div>
      <header className="header">
        <h1>Placement Tracker</h1>
        <nav>
          {user ? (
            <>
              <Link to="/">Board</Link>
              <Link to="/analytics">Analytics</Link>
              <button className="link-button" onClick={handleLogout}>
                Logout ({user.name})
              </button>
            </>
          ) : (
            <Link to="/login">Login</Link>
          )}
        </nav>
      </header>
      <main>
        <Outlet />
      </main>
    </div>
  )
}
