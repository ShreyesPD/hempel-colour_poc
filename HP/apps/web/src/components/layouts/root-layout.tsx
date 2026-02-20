import { Link, Outlet, useLocation } from 'react-router';

const navLinks = [
  { to: '/', label: 'Home' },
  { to: '/visualizer', label: 'Visualizer' },
] as const;

export function RootLayout() {
  const location = useLocation();

  return (
    <div className="flex min-h-screen flex-col bg-white text-gray-900">
      <header className="border-b border-gray-200 px-4 py-3 sm:px-6">
        <nav className="mx-auto flex max-w-7xl items-center justify-between">
          <Link
            to="/"
            className="text-lg font-semibold tracking-tight"
          >
            Hempel Colour Visualizer
          </Link>
          <div className="flex items-center gap-1">
            {navLinks.map((link) => (
              <Link
                key={link.to}
                to={link.to}
                className={`rounded-md px-3 py-1.5 text-sm font-medium transition-colors ${
                  location.pathname === link.to
                    ? 'bg-gray-100 text-gray-900'
                    : 'text-gray-500 hover:bg-gray-50 hover:text-gray-700'
                }`}
              >
                {link.label}
              </Link>
            ))}
          </div>
        </nav>
      </header>
      <main className="flex-1">
        <Outlet />
      </main>
      <footer className="border-t border-gray-100 px-4 py-3 sm:px-6">
        <p className="mx-auto max-w-7xl text-center text-xs text-gray-400">
          Colours shown are digital approximations. Order a sample for accurate
          matching.
        </p>
      </footer>
    </div>
  );
}
