import { ArrowRight, Sparkles, ShieldCheck, Zap } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

const WHATSAPP_URL = 'https://wa.me/6593600512';

export default function Home() {
  const navigate = useNavigate();

  return (
    <div>
      {/* Hero */}
      <section className="relative overflow-hidden pt-32 pb-20 sm:pt-40 sm:pb-28">
        <div
          className="pointer-events-none absolute inset-0 -z-10"
          aria-hidden
        >
          <div className="absolute -top-40 left-1/2 h-[36rem] w-[36rem] -translate-x-1/2 rounded-full bg-accent-200/40 blur-3xl" />
          <div className="absolute right-0 top-40 h-72 w-72 rounded-full bg-accent-100/50 blur-3xl" />
        </div>

        <div className="container-px">
          <div className="mx-auto max-w-3xl text-center">
            <span className="animate-fade-up inline-flex items-center gap-2 rounded-full border border-ink-200 bg-white/60 px-4 py-1.5 text-xs font-medium text-ink-600 backdrop-blur">
              <Sparkles size={13} className="text-accent-700" />
              Website design for small businesses in Singapore
            </span>
            <h1 className="animate-fade-up mt-6 font-serif text-4xl font-medium leading-[1.1] tracking-tight text-ink-900 sm:text-6xl">
              A professional website for
              <br className="hidden sm:block" /> your business, one fixed fee
              a year.
            </h1>
            <p className="animate-fade-up mx-auto mt-6 max-w-xl text-lg leading-relaxed text-ink-500">
              I design, build, and host websites for Singapore SMEs — clinics,
              salons, tailors, and retail shops. One annual fee covers
              everything: design, hosting, and maintenance. No hidden costs,
              no surprise invoices.
            </p>
            <div className="animate-fade-up mt-9 flex flex-col items-center justify-center gap-3 sm:flex-row">
              <button
                onClick={() => navigate('/contact')}
                className="btn-primary group"
              >
                Contact Me
                <ArrowRight
                  size={16}
                  className="transition-transform duration-300 group-hover:translate-x-0.5"
                />
              </button>
              <button
                onClick={() => navigate('/services')}
                className="btn-outline"
              >
                View Services
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Value proposition */}
      <section className="border-y border-ink-200/60 bg-white/50">
        <div className="container-px py-16 sm:py-20">
          <div className="grid gap-10 md:grid-cols-3">
            {[
              {
                icon: Sparkles,
                title: 'Built for your business, not a template',
                body: 'Your website is designed around your shop, clinic, or practice — not a generic layout every other SME site looks like.',
              },
              {
                icon: Zap,
                title: 'One fixed annual fee',
                body: 'No hourly billing, no surprise add-on costs. You know exactly what you pay, once a year, upfront.',
              },
              {
                icon: ShieldCheck,
                title: 'Hosting & upkeep included',
                body: 'Hosting, security updates, and small content changes are handled for you — one point of contact, not a ticket queue.',
              },
            ].map((f) => (
              <div key={f.title} className="group">
                <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-ink-100 text-accent-700 transition-colors duration-300 group-hover:bg-accent-700 group-hover:text-white">
                  <f.icon size={20} />
                </div>
                <h3 className="mt-5 font-serif text-xl font-medium text-ink-900">
                  {f.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-ink-500">
                  {f.body}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Services overview */}
      <section className="container-px py-20 sm:py-28">
        <div className="max-w-2xl">
          <p className="text-xs font-semibold uppercase tracking-widest text-accent-700">
            What I do
          </p>
          <h2 className="mt-3 font-serif text-3xl font-medium tracking-tight text-ink-900 sm:text-4xl">
            Everything your business website needs.
          </h2>
          <p className="mt-4 text-base leading-relaxed text-ink-500">
            Most small businesses don't need a marketing department — they
            need a website that looks credible, loads fast, and doesn't
            require any upkeep on their end. That's what I focus on.
          </p>
        </div>

        <div className="mt-12 grid gap-6 md:grid-cols-2">
          {[
            {
              num: '01',
              title: 'Website Design',
              body: 'A custom website built around your business — from first draft to launch, ready to show customers you\'re established and easy to reach.',
            },
            {
              num: '02',
              title: 'Website Maintenance & Hosting',
              body: 'Hosting, security updates, and small content changes handled for you — included in the same annual fee, so nothing extra to manage.',
            },
          ].map((s) => (
            <button
              key={s.num}
              onClick={() => navigate('/services')}
              className="group relative overflow-hidden rounded-2xl border border-ink-200 bg-white p-8 text-left transition-all duration-300 hover:-translate-y-1 hover:border-ink-900 hover:shadow-xl hover:shadow-ink-900/5"
            >
              <span className="font-serif text-sm font-medium text-ink-300">
                {s.num}
              </span>
              <h3 className="mt-4 font-serif text-2xl font-medium text-ink-900">
                {s.title}
              </h3>
              <p className="mt-3 text-sm leading-relaxed text-ink-500">
                {s.body}
              </p>
              <span className="mt-6 inline-flex items-center gap-1.5 text-sm font-medium text-ink-900">
                Learn more
                <ArrowRight
                  size={15}
                  className="transition-transform duration-300 group-hover:translate-x-1"
                />
              </span>
            </button>
          ))}
        </div>
      </section>

      {/* Closing CTA */}
      <section className="container-px pb-24">
        <div className="relative overflow-hidden rounded-3xl bg-ink-900 px-8 py-16 text-center sm:px-16 sm:py-20">
          <div
            className="pointer-events-none absolute inset-0 -z-0"
            aria-hidden
          >
            <div className="absolute -right-20 -top-20 h-64 w-64 rounded-full bg-accent-700/30 blur-3xl" />
            <div className="absolute -bottom-24 -left-10 h-64 w-64 rounded-full bg-accent-600/20 blur-3xl" />
          </div>
          <div className="relative">
            <h2 className="font-serif text-3xl font-medium tracking-tight text-ink-50 sm:text-4xl">
              Give your business a website customers trust.
            </h2>
            <p className="mx-auto mt-4 max-w-md text-base leading-relaxed text-ink-300">
              Tell me about your business and I'll send you a fixed annual
              quote — no obligation, no hard sell.
            </p>
            <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row">
              <a
                href={WHATSAPP_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-primary group"
              >
                Contact Me
                <ArrowRight
                  size={16}
                  className="transition-transform duration-300 group-hover:translate-x-0.5"
                />
              </a>
              <button
                onClick={() => navigate('/about')}
                className="inline-flex items-center justify-center gap-2 rounded-full border border-ink-700 px-7 py-3.5 text-sm font-medium text-ink-100 transition-all duration-300 hover:border-ink-500 hover:bg-ink-800"
              >
                About Me
              </button>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
