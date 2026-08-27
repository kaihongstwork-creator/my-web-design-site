import { ArrowRight } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

const WHATSAPP_URL = 'https://wa.me/6593600512';

export default function About() {
  const navigate = useNavigate();

  return (
    <div className="pt-32 sm:pt-40">
      <section className="container-px pb-20 sm:pb-28">
        <div className="grid gap-12 md:grid-cols-12 md:gap-16">
          <div className="md:col-span-7">
            <p className="animate-fade-up text-xs font-semibold uppercase tracking-widest text-accent-700">
              About
            </p>
            <h1 className="animate-fade-up mt-3 font-serif text-4xl font-medium leading-[1.1] tracking-tight text-ink-900 sm:text-5xl">
              Hi, I'm Kai Hong — I build websites for Singapore small
              businesses.
            </h1>
            <div className="animate-fade-up mt-6 space-y-5 text-lg leading-relaxed text-ink-600">
              <p>
                I work solo, which means the person you talk to is the person
                designing and building your site. No account managers, no
                handoffs, no agency markups.
              </p>
              <p>
                I focus on websites for small and medium businesses — clinics,
                salons, tailors, and retail shops that need a site that looks
                established and gives customers confidence, without the cost
                or complexity of a big agency.
              </p>
              <p>
                Beyond the initial build, I offer ongoing maintenance and
                hosting for one fixed annual fee, so your site stays secure and
                up to date without you having to think about it. If something
                breaks, you message one person and it gets fixed.
              </p>
            </div>

            <div className="animate-fade-up mt-10 flex flex-col gap-3 sm:flex-row">
              <a
                href={WHATSAPP_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-primary group"
              >
                Work with me
                <ArrowRight
                  size={16}
                  className="transition-transform duration-300 group-hover:translate-x-0.5"
                />
              </a>
              <button
                onClick={() => navigate('/services')}
                className="btn-outline"
              >
                See services
              </button>
            </div>
          </div>

          <div className="md:col-span-5">
            <div className="animate-fade-in sticky top-28 space-y-4">
              <div className="rounded-2xl border border-ink-200 bg-white p-7">
                <h3 className="text-xs font-semibold uppercase tracking-widest text-ink-400">
                  Approach
                </h3>
                <ul className="mt-4 space-y-3 text-sm text-ink-600">
                  {[
                    'Direct communication — you talk to me, not a team.',
                    'Custom design, no recycled templates.',
                    'One fixed annual fee, no hidden costs.',
                    'Honest advice on what your site actually needs.',
                  ].map((t) => (
                    <li key={t} className="flex gap-2.5">
                      <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-accent-700" />
                      {t}
                    </li>
                  ))}
                </ul>
              </div>
              <div className="rounded-2xl border border-ink-200 bg-ink-900 p-7">
                <h3 className="text-xs font-semibold uppercase tracking-widest text-accent-400">
                  Based in
                </h3>
                <p className="mt-3 font-serif text-2xl font-medium text-ink-50">
                  Singapore
                </p>
                <p className="mt-1 text-sm text-ink-400">
                  Working with small businesses everywhere.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
