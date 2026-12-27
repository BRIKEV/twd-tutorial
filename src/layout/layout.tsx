import { NavLink, Outlet } from 'react-router'

export function Layout() {
  return (
    <>
      <header className="site-header">
        <strong>Paper &amp; Co.</strong>
        <nav aria-label="Main">
          <NavLink to="/orders">Orders</NavLink>
          <NavLink to="/account">Account</NavLink>
        </nav>
      </header>
      <main>
        <Outlet />
      </main>
    </>
  )
}
