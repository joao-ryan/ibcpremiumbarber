import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Menu, X } from 'lucide-react';
import Logo from './Logo';

export default function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'Sobre Nós', href: '#sobre' },
    { name: 'Serviços', href: '#servicos' },
    { name: 'Galeria', href: '#galeria' },
    { name: 'Depoimentos', href: '#depoimentos' },
  ];

  return (
    <>
      <motion.header
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1.2, ease: [0.16, 1, 0.3, 1] }}
        className={`fixed top-0 md:top-6 left-0 md:left-1/2 md:-translate-x-1/2 w-full md:w-[calc(100%-4rem)] max-w-7xl z-50 transition-colors duration-700 md:rounded-[24px] ${
          isScrolled
            ? 'py-4 bg-white/40 backdrop-blur-[24px] border border-white/40 shadow-[0_10px_40px_rgba(15,23,42,0.05)]'
            : 'py-6 bg-transparent border border-transparent'
        }`}
      >
        <div className="px-6 md:px-8 flex items-center justify-between">
          <Logo />

          {/* Desktop Nav */}
          <nav className="hidden md:flex items-center gap-10">
            {navLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                className="text-[11px] font-medium tracking-[0.2em] text-dark-300 uppercase hover:text-dark-100 transition-colors relative after:absolute after:-bottom-2 after:left-0 after:w-0 after:h-[1px] after:bg-dark-100 hover:after:w-full after:transition-all after:duration-300"
              >
                {link.name}
              </a>
            ))}
          </nav>

          <div className="hidden md:block">
            <a
              href="#agendar"
              className="px-6 py-2.5 rounded-full bg-dark-100 text-white text-[11px] font-medium tracking-[0.2em] uppercase hover:bg-dark-200 transition-colors shadow-[0_10px_20px_rgba(15,23,42,0.1)] hover:shadow-[0_10px_20px_rgba(15,23,42,0.2)]"
            >
              Agendar
            </a>
          </div>

          {/* Mobile Menu Toggle */}
          <button
            className="md:hidden text-dark-100 p-2"
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          >
            {isMobileMenuOpen ? <X className="w-6 h-6" strokeWidth={1} /> : <Menu className="w-6 h-6" strokeWidth={1} />}
          </button>
        </div>
      </motion.header>

      {/* Mobile Nav */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="fixed inset-0 z-40 bg-white/95 backdrop-blur-2xl pt-32 px-8 pb-8 flex flex-col"
          >
            <nav className="flex flex-col gap-8 items-start mb-auto">
              {navLinks.map((link) => (
                <a
                  key={link.name}
                  href={link.href}
                  onClick={() => setIsMobileMenuOpen(false)}
                  className="text-4xl font-serif text-dark-100 italic"
                >
                  {link.name}
                </a>
              ))}
            </nav>
            
            <a
              href="#agendar"
              onClick={() => setIsMobileMenuOpen(false)}
              className="w-full py-5 rounded-none bg-dark-100 text-white text-center text-xs font-medium tracking-[0.2em] uppercase"
            >
              Agendar Horário
            </a>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
