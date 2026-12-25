import { Link } from 'react-router'

export default function NotFound() {
  return (
    <div className="single">
      <h1>Bu sayfa bulunamadı</h1>
      <Link className="btn" to="/">
        Ana sayfaya dön
      </Link>
    </div>
  )
}
