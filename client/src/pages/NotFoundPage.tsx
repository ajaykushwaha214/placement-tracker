import { Link } from 'react-router-dom'

export default function NotFoundPage() {
  return (
    <div className="not-found">
      <h2>Page not found</h2>
      <Link to="/">Go to the board</Link>
    </div>
  )
}
