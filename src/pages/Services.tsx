import { ArrowRight, Monitor, ServerCog } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

const WHATSAPP_URL = 'https://wa.me/6593600512';

const services = [
  {
    num: '01',
    icon: Monitor,
    title: 'Website Design',
    summary:
      'A custom website built around your business — from the first draft to the final launch.',
    points: [
      'Custom design tailored to your business, not a template',
      'Responsive across mobile, tablet, and desktop',
      'Fast-loading pages that build customer trust',
      'Clear calls to action — WhatsApp, call, or visit',
      'Built with modern, maintainable code',
    ],
  },
  {
    num: '02',
    icon: ServerCog,
    title: 'Website Maintenance & Hosting',
    summary:
      'Reliable hosting plus ongoing care, included in the same fixed annual fee — no separate hosting bill.',
    points: [
      'Secure, reliable hosting for your website',
      'Regular updates to keep everything running smoothly',
      'Security monitoring and backups',
      'Content updates and small tweaks as needed',
      'One point of contact when something needs fixing',
    ],
  },
];

export default function Services() {
  const navigate = useNavigate();

  return (
    <div className="pt-32 sm:pt-40">
      <section className="container-px pb-12">
        <div className="max-w-2xl">
          <p className="animate-fade-up text-xs font-semibold uppercase tracking-widest text-accent-700">
            Services
          </p>
          <h1 className="animate-fade-up mt-3 font-serif text-4xl font-medium leading-[1.1] tracking-tight text-ink-900 sm:text-5xl">
            One annual fee. Website and hosting included.
          </h1>
          <p className="animate-fade-up mt-4 text-lg leading-relaxed text-ink-500">
            I keep things simple for small business owners: a website built
            around your business, and reliable maintenance to keep it
            running — both covered by one fixed fee, paid once a year.
          </p>
        </div>
      </section>

      <section className="container-px py-12 sm:py-16">
        <div className="space-y-6">
          {services.map((s) => (
            <div
              key={s.num}
              className="group grid gap-8 rounded-3xl border border-ink-200 bg-white p-8 transition-all duration-300 hover:border-ink-900 hover:shadow-xl hover:shadow-ink-900/5 sm:p-10 md:grid-cols-12"
            >
              <div className="md:col-span-5">
                <div className="flex items-center gap-4">
                  <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-ink-100 text-accent-700 transition-colors duration-300 group-hover:bg-accent-700 group-hover:text-white">
                    <s.icon size={22} />
                  </div>
                  <span className="font-serif text-sm font-medium text-ink-300">
                    {s.num}
                  </span>
                </div>
                <h2 className="mt-5 font-serif text-2xl font-medium text-ink-900 sm:text-3xl">
                  {s.title}
                </h2>
                <p className="mt-3 text-base leading-relaxed text-ink-500">
                  {s.summary}
                </p>
              </div>
              <div className="md:col-span-7 md:border-l md:border-ink-200 md:pl-10">
                <ul className="grid gap-3 sm:grid-cols-2">
                  {s.points.map((p) => (
                    <li
                      key={p}
                      className="flex gap-2.5 text-sm leading-relaxed text-ink-600"
                    >
                      <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-accent-700" />
                      {p}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          ))}
        </div>
      </section>

      <section className="container-px pb-24 pt-8">
        <div className="relative overflow-hidden rounded-3xl border border-ink-200 bg-ink-50 px-8 py-14 text-center sm:px-16">
          <h2 className="font-serif text-2xl font-medium tracking-tight text-ink-900 sm:text-3xl">
            Not sure which one you need?
          </h2>
          <p className="mx-auto mt-3 max-w-md text-base leading-relaxed text-ink-500">
            Message me on WhatsApp and I'll help you figure out the right fit for
            your business.
          </p>
          <div className="mt-7 flex flex-col items-center justify-center gap-3 sm:flex-row">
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
              className="btn-outline"
            >
              About Me
            </button>
          </div>
        </div>
      </section>
    </div>
  );
}
