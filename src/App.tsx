import { useEffect } from 'react';
import { Routes, Route, useLocation } from 'react-router-dom';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import Home from '@/pages/Home';
import About from '@/pages/About';
import Services from '@/pages/Services';
import Contact from '@/pages/Contact';
import { useSEO } from '@/hooks/useSEO';

const SEO_BY_PATH: Record<string, { title: string; description: string; path: string }> = {
  '/': {
    title: 'Website Design for Singapore SMEs — Fixed Annual Fee | KH Web Design',
    description:
      'Affordable website design for small businesses in Singapore — clinics, salons, tailors, and retail shops. One fixed annual fee covers design, hosting, and maintenance. Get a free quote on WhatsApp.',
    path: '/',
  },
  '/about': {
    title: 'About — Website Designer for Singapore Small Businesses | KH Web Design',
    description:
      'Meet Kai Hong, a solo freelance web designer in Singapore who builds websites for small and medium businesses. Direct communication, custom design, no templates, no agency markups.',
    path: '/about',
  },
  '/services': {
    title: 'Website Design & Hosting Packages for SMEs | KH Web Design',
    description:
      'One fixed annual fee for a custom website plus hosting, security, and maintenance — built for Singapore small businesses like clinics, salons, tailors, and retail shops.',
    path: '/services',
  },
  '/contact': {
    title: 'Get a Free Website Quote for Your Business | KH Web Design',
    description:
      'Get a free website quote on WhatsApp. Freelance web designer for Singapore SMEs — tell me about your business and I will get back to you personally within a day.',
    path: '/contact',
  },
};

export default function App() {
  const location = useLocation();

  const seo = SEO_BY_PATH[location.pathname] ?? SEO_BY_PATH['/'];
  useSEO(seo);

  useEffect(() => {
    window.scrollTo({ top: 0 });
  }, [location.pathname]);

  return (
    <div className="flex min-h-screen flex-col bg-ink-50">
      <Navbar />
      <main className="flex-1">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/about" element={<About />} />
          <Route path="/services" element={<Services />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="*" element={<Home />} />
        </Routes>
      </main>
      <Footer />
    </div>
  );
}
