import { Link, Outlet } from 'react-router'

export default function Layout() {
  return (
    <>
      <header className="top">
        <Link className="brand" to="/">
          Ghost Message
        </Link>
      </header>
      <main>
        <Outlet />
      </main>
    </>
  )
}
