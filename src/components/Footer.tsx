import { Mail, MessageCircle, ArrowUpRight } from 'lucide-react';
import { Link } from 'react-router-dom';

const WHATSAPP_URL = 'https://wa.me/6593600512';
const EMAIL = 'kaihongstwork@gmail.com';

export default function Footer() {
  return (
    <footer className="border-t border-ink-200/70 bg-ink-50">
      <div className="container-px py-14">
        <div className="grid gap-10 md:grid-cols-12">
          <div className="md:col-span-5">
            <Link
              to="/"
              className="group flex items-center gap-2.5"
              aria-label="KH Web Design home"
            >
              <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-ink-900 font-serif text-base font-semibold text-ink-50 transition-colors group-hover:bg-accent-700">
                K
              </span>
              <span className="font-serif text-lg font-semibold tracking-tight text-ink-900">
                KH<span className="text-accent-700"> Web Design</span>
              </span>
            </Link>
            <p className="mt-4 max-w-sm text-sm leading-relaxed text-ink-500">
              Clean, modern websites designed and maintained for small
              businesses. Built by one person who cares about the details.
            </p>
          </div>

          <div className="md:col-span-3">
            <h3 className="text-xs font-semibold uppercase tracking-widest text-ink-400">
              Pages
            </h3>
            <ul className="mt-4 space-y-2.5">
              {([
                ['Home', '/'],
                ['About', '/about'],
                ['Services', '/services'],
                ['Contact', '/contact'],
              ] as [string, string][]).map(([label, to]) => (
                <li key={to}>
                  <Link
                    to={to}
                    className="text-sm text-ink-600 transition-colors hover:text-ink-900"
                  >
                    {label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="md:col-span-4">
            <h3 className="text-xs font-semibold uppercase tracking-widest text-ink-400">
              Get in touch
            </h3>
            <ul className="mt-4 space-y-3">
              <li>
                <a
                  href={`mailto:${EMAIL}`}
                  className="group flex items-center gap-2.5 text-sm text-ink-600 transition-colors hover:text-ink-900"
                >
                  <Mail size={16} className="text-accent-700" />
                  {EMAIL}
                </a>
              </li>
              <li>
                <a
                  href={WHATSAPP_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group flex items-center gap-2.5 text-sm text-ink-600 transition-colors hover:text-ink-900"
                >
                  <MessageCircle size={16} className="text-accent-700" />
                  WhatsApp
                  <ArrowUpRight
                    size={13}
                    className="opacity-0 transition-opacity group-hover:opacity-100"
                  />
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-12 flex flex-col items-start justify-between gap-3 border-t border-ink-200/60 pt-6 text-xs text-ink-400 sm:flex-row sm:items-center">
          <p>© {new Date().getFullYear()} KH Web Design. All rights reserved.</p>
          <p>Designed & built in Singapore.</p>
        </div>
      </div>
    </footer>
  );
}
