import { Link } from 'react-router-dom'

export default function NotFound() {
  return (
    <div className="wrap">
      <h1>Page not found</h1>
      <p className="lead">That map, agent or page does not exist.</p>
      <Link className="btn primary" to="/maps">Go to maps</Link>
    </div>
  )
}
