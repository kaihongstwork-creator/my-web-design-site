import { MessageCircle, Mail, ArrowUpRight, Clock, MapPin } from 'lucide-react';

const WHATSAPP_URL = 'https://wa.me/6593600512';
const EMAIL = 'kaihongstwork@gmail.com';

export default function Contact() {
  return (
    <div className="pt-32 sm:pt-40">
      <section className="container-px pb-24 sm:pb-32">
        <div className="mx-auto max-w-2xl text-center">
          <p className="animate-fade-up text-xs font-semibold uppercase tracking-widest text-accent-700">
            Contact
          </p>
          <h1 className="animate-fade-up mt-3 font-serif text-4xl font-medium leading-[1.1] tracking-tight text-ink-900 sm:text-5xl">
            Get a free quote for your business.
          </h1>
          <p className="animate-fade-up mt-4 text-lg leading-relaxed text-ink-500">
            The quickest way to reach me is WhatsApp. Tell me about your
            business and I'll send you a fixed annual quote — no obligation.
          </p>
        </div>

        <div className="mx-auto mt-12 max-w-2xl">
          <a
            href={WHATSAPP_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="animate-fade-up group block overflow-hidden rounded-3xl bg-ink-900 p-8 text-center transition-all duration-300 hover:-translate-y-1 hover:shadow-2xl hover:shadow-ink-900/20 sm:p-12"
          >
            <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-2xl bg-accent-700 text-white transition-transform duration-300 group-hover:scale-110">
              <MessageCircle size={30} />
            </div>
            <h2 className="mt-6 font-serif text-2xl font-medium text-ink-50 sm:text-3xl">
              Contact Me on WhatsApp
            </h2>
            <p className="mt-2 text-base text-ink-300">
              Tap to start a chat — I'll reply as soon as I can.
            </p>
            <span className="mt-6 inline-flex items-center gap-2 rounded-full bg-white px-7 py-3.5 text-sm font-medium text-ink-900 transition-all duration-300 group-hover:gap-3">
              +65 9360 0512
              <ArrowUpRight size={16} />
            </span>
          </a>
        </div>

        <div className="mx-auto mt-10 grid max-w-2xl gap-4 sm:grid-cols-3">
          <a
            href={`mailto:${EMAIL}`}
            className="group flex flex-col items-center gap-2 rounded-2xl border border-ink-200 bg-white p-6 text-center transition-all duration-300 hover:border-ink-900 hover:shadow-lg hover:shadow-ink-900/5"
          >
            <Mail size={20} className="text-accent-700" />
            <span className="text-xs font-semibold uppercase tracking-widest text-ink-400">
              Email
            </span>
            <span className="text-sm text-ink-700 break-all">{EMAIL}</span>
          </a>
          <div className="flex flex-col items-center gap-2 rounded-2xl border border-ink-200 bg-white p-6 text-center">
            <Clock size={20} className="text-accent-700" />
            <span className="text-xs font-semibold uppercase tracking-widest text-ink-400">
              Hours
            </span>
            <span className="text-sm text-ink-700">Mon – Sat, 9am – 7pm SGT</span>
          </div>
          <div className="flex flex-col items-center gap-2 rounded-2xl border border-ink-200 bg-white p-6 text-center">
            <MapPin size={20} className="text-accent-700" />
            <span className="text-xs font-semibold uppercase tracking-widest text-ink-400">
              Location
            </span>
            <span className="text-sm text-ink-700">Singapore</span>
          </div>
        </div>
      </section>
    </div>
  );
}
