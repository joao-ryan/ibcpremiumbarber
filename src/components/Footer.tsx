import { motion } from 'motion/react';
import Logo from './Logo';

export default function Footer() {
  return (
    <footer className="bg-dark-100 pt-32 pb-12 relative overflow-hidden">
      {/* Refined subtle border and glow */}
      <div className="absolute top-0 w-full h-[1px] bg-gradient-to-r from-transparent via-white/10 to-transparent"></div>
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-3/4 h-32 bg-white/5 blur-[60px] pointer-events-none"></div>
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-1/4 h-[1px] bg-gradient-to-r from-transparent via-white/30 to-transparent shadow-[0_0_15px_rgba(255,255,255,0.2)]"></div>

      <div className="max-w-7xl mx-auto px-6 md:px-12 relative z-10">
        <div className="flex flex-col lg:flex-row justify-between items-start gap-16 lg:gap-24 mb-24">
          
          <motion.div 
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-50px" }}
            transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
            className="lg:max-w-xs xl:max-w-sm"
          >
            <Logo light={true} />
            <p className="text-white/60 font-light text-sm leading-relaxed pe-4">
              A barbearia que redefiniu o padrão de luxo e excelência em Fortaleza. Arquitetura de corte para o homem contemporâneo.
            </p>
          </motion.div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-12 lg:gap-16 xl:gap-24 w-full lg:w-auto">
            <motion.div 
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 1, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
              className="flex flex-col gap-6"
            >
              <h4 className="text-[10px] font-semibold tracking-[0.3em] uppercase text-light-100 mb-2">Contato</h4>
              <a href="tel:+5585998274419" className="text-white/60 hover:text-light-100 transition-colors font-light text-sm flex flex-col gap-1">
                <span className="text-[10px] uppercase tracking-widest text-white/40">Concierge</span>
                (85) 99827-4419
              </a>
              <a href="https://wa.me/5585991842207" target="_blank" rel="noopener noreferrer" className="text-white/60 hover:text-light-100 transition-colors font-light text-sm flex flex-col gap-1">
                <span className="text-[10px] uppercase tracking-widest text-white/40">WhatsApp</span>
                (85) 99184-2207
              </a>
            </motion.div>

            <motion.div 
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 1, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
              className="flex flex-col gap-6"
            >
              <h4 className="text-[10px] font-semibold tracking-[0.3em] uppercase text-light-100 mb-2">Endereço</h4>
              <p className="text-white/60 font-light text-sm leading-relaxed">
                Rua Leonardo Mota, 1840 <br />
                Aldeota — Fortaleza, CE <br />
                <span className="text-[10px] uppercase tracking-widest opacity-60 mt-1 block">CEP: 60170-041</span>
              </p>
            </motion.div>

            <motion.div 
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 1, delay: 0.3, ease: [0.16, 1, 0.3, 1] }}
              className="flex flex-col gap-6"
            >
              <h4 className="text-[10px] font-semibold tracking-[0.3em] uppercase text-light-100 mb-2">Social</h4>
              <a href="https://instagram.com/imperiumbarberclub" target="_blank" rel="noopener noreferrer" className="text-white/60 hover:text-light-100 transition-colors font-light text-sm flex items-center gap-2">
                Instagram
              </a>
              <div className="mt-4 pt-4 border-t border-white/10">
                <p className="text-[10px] text-white/60 font-light leading-relaxed">
                  Seg — Sáb <br />
                  09:00 — 21:00
                </p>
              </div>
            </motion.div>
          </div>

        </div>

        <motion.div 
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 1.5, delay: 0.5 }}
          className="pt-8 flex flex-col md:flex-row items-center justify-between gap-4 border-t border-white/10"
        >
          <p className="text-[10px] tracking-widest uppercase text-white/40 font-medium">
            &copy; {new Date().getFullYear()} Imperium Barber Club.
          </p>
          <div className="flex gap-6">
            <span className="text-[10px] tracking-widest uppercase text-white/40 hover:text-light-100 cursor-pointer transition-colors">Privacidade</span>
            <span className="text-[10px] tracking-widest uppercase text-white/40 hover:text-light-100 cursor-pointer transition-colors">Termos</span>
          </div>
        </motion.div>
      </div>
    </footer>
  );
}
