import { Link, Outlet, createRootRoute } from "@tanstack/react-router";

const RootLayout = () => (
  <div className="app">
    <header className="app-header">
      <nav className="app-nav">
        <Link activeOptions={{ exact: true }} to="/">
          Home
        </Link>
        <Link to="/about">About</Link>
      </nav>
    </header>
    <main className="app-main">
      <Outlet />
    </main>
  </div>
);

export const Route = createRootRoute({
  component: RootLayout,
});
