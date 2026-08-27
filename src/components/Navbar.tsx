import { useEffect, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Menu, X } from 'lucide-react';

const links: { label: string; to: string }[] = [
  { label: 'Home', to: '/' },
  { label: 'About', to: '/about' },
  { label: 'Services', to: '/services' },
  { label: 'Contact', to: '/contact' },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    setOpen(false);
  }, [location.pathname]);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-500 ${
        scrolled
          ? 'border-b border-ink-200/70 bg-ink-50/85 backdrop-blur-xl'
          : 'border-b border-transparent bg-transparent'
      }`}
    >
      <nav className="container-px flex h-16 items-center justify-between sm:h-20">
        <Link
          to="/"
          className="group flex items-center gap-2.5"
          aria-label="KH Web Design home"
        >
          <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-ink-900 font-serif text-base font-semibold text-ink-50 transition-colors duration-300 group-hover:bg-accent-700">
            K
          </span>
          <span className="font-serif text-lg font-semibold tracking-tight text-ink-900">
            KH<span className="text-accent-700"> Web Design</span>
          </span>
        </Link>

        <div className="hidden items-center gap-1 md:flex">
          {links.map((l) => (
            <Link
              key={l.to}
              to={l.to}
              className={`relative rounded-full px-4 py-2 text-sm font-medium transition-colors duration-300 ${
                location.pathname === l.to
                  ? 'text-ink-900'
                  : 'text-ink-500 hover:text-ink-900'
              }`}
            >
              {l.label}
              <span
                className={`absolute inset-x-4 -bottom-px h-px bg-ink-900 transition-transform duration-300 ${
                  location.pathname === l.to ? 'scale-x-100' : 'scale-x-0'
                }`}
              />
            </Link>
          ))}
          <Link to="/contact" className="btn-primary ml-3 px-5 py-2.5">
            Contact Me
          </Link>
        </div>

        <button
          className="rounded-lg p-2 text-ink-800 md:hidden"
          onClick={() => setOpen((o) => !o)}
          aria-label="Toggle menu"
        >
          {open ? <X size={22} /> : <Menu size={22} />}
        </button>
      </nav>

      <div
        className={`overflow-hidden border-t border-ink-200/60 bg-ink-50/95 backdrop-blur-xl transition-[max-height,opacity] duration-400 md:hidden ${
          open ? 'max-h-96 opacity-100' : 'max-h-0 opacity-0'
        }`}
      >
        <div className="container-px flex flex-col gap-1 py-4">
          {links.map((l) => (
            <Link
              key={l.to}
              to={l.to}
              className={`rounded-lg px-4 py-3 text-left text-base font-medium transition-colors ${
                location.pathname === l.to
                  ? 'bg-ink-100 text-ink-900'
                  : 'text-ink-600 hover:bg-ink-100/60'
              }`}
            >
              {l.label}
            </Link>
          ))}
          <Link to="/contact" className="btn-primary mt-2">
            Contact Me
          </Link>
        </div>
      </div>
    </header>
  );
}
