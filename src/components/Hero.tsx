import { motion, useScroll, useTransform } from 'motion/react';
import { useRef } from 'react';
import { ArrowRight } from 'lucide-react';

export default function Hero() {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start start", "end start"]
  });
  
  const yImage = useTransform(scrollYProgress, [0, 1], [0, 200]);
  const yText = useTransform(scrollYProgress, [0, 1], [0, 100]);
  const opacity = useTransform(scrollYProgress, [0, 0.8], [1, 0]);
  
  const yGradient1 = useTransform(scrollYProgress, [0, 1], [0, 400]);
  const yGradient2 = useTransform(scrollYProgress, [0, 1], [0, -300]);
  const yGradient3 = useTransform(scrollYProgress, [0, 1], [0, 150]);

  return (
    <section ref={ref} className="relative min-h-[100svh] flex flex-col justify-center pt-32 pb-20 bg-light-100">
      {/* Subtle luxury gradients with parallax */}
      <motion.div style={{ y: yGradient1 }} className="absolute top-[-10%] right-[-10%] w-[800px] h-[800px] bg-dark-100/5 blur-[120px] rounded-full pointer-events-none" />
      <motion.div style={{ y: yGradient2 }} className="absolute bottom-[-20%] left-[-10%] w-[600px] h-[600px] bg-dark-200/5 blur-[100px] rounded-full pointer-events-none" />
      <motion.div style={{ y: yGradient3 }} className="absolute top-[40%] left-[20%] w-[400px] h-[400px] bg-dark-300/5 blur-[90px] rounded-full pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 md:px-12 w-full relative z-10 flex-1 flex items-center">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center w-full">
          
          {/* Main content */}
          <motion.div 
            style={{ y: yText, opacity }}
            className="lg:col-span-7 flex flex-col items-center text-center lg:items-start lg:text-left"
          >
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
              className="inline-flex items-center gap-3 mb-8 px-4 py-1.5 rounded-full border border-dark-100/10 bg-white/40 backdrop-blur-md"
            >
              <div className="glow-dot"></div>
              <span className="text-[10px] tracking-[0.3em] uppercase text-dark-100 font-semibold">
                Exclusividade Diária
              </span>
            </motion.div>

            <motion.h1 
              initial={{ filter: "blur(10px)", opacity: 0, y: 30 }}
              animate={{ filter: "blur(0px)", opacity: 1, y: 0 }}
              transition={{ duration: 1.5, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
              className="text-6xl sm:text-7xl lg:text-8xl xl:text-[9rem] font-serif leading-[0.85] tracking-tight mb-8 text-dark-100 relative z-20"
            >
              Visual de <br className="hidden xl:block" />
              respeito<br />
              começa no <i className="font-bold font-serif italic text-dark-200 block mt-2 xl:mt-4">corte certo.</i>
            </motion.h1>

            <motion.p
              initial={{ filter: "blur(10px)", opacity: 0, y: 30 }}
              animate={{ filter: "blur(0px)", opacity: 1, y: 0 }}
              transition={{ duration: 1.5, delay: 0.3, ease: [0.16, 1, 0.3, 1] }}
              className="text-lg md:text-xl font-light text-dark-muted leading-relaxed max-w-lg mb-12 relative z-20"
            >
              Na Imperium Barber Club, combinamos técnicas clássicas e arquitetura de corte moderna para homens que exigem presença e estilo irretocável.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 1, delay: 0.4, ease: [0.16, 1, 0.3, 1] }}
              className="flex flex-col sm:flex-row items-center gap-6 w-full sm:w-auto"
            >
              <a
                href="#agendar"
                className="group relative w-full sm:w-auto inline-flex items-center justify-center gap-4 px-10 py-5 bg-gradient-to-r from-dark-100 to-dark-200 text-white overflow-hidden rounded-full transition-all duration-700 shadow-[0_10px_40px_rgba(15,23,42,0.15)] hover:shadow-[0_20px_50px_rgba(15,23,42,0.3)] hover:-translate-y-1"
              >
                <div className="absolute inset-0 bg-gradient-to-r from-dark-200 to-dark-300 translate-y-full group-hover:translate-y-0 transition-transform duration-700 ease-[0.16,1,0.3,1] rounded-full"></div>
                <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-700 pointer-events-none shadow-[inset_0_0_20px_rgba(255,255,255,0.15)] rounded-full"></div>
                <span className="relative z-10 text-[11px] uppercase tracking-[0.2em] font-medium group-hover:text-light-100 transition-colors duration-500">Agendar Horário</span>
                <ArrowRight className="w-4 h-4 relative z-10 group-hover:translate-x-1 group-hover:text-light-100 transition-all duration-500" />
              </a>
              
              <div className="flex items-center gap-4">
                <span className="text-3xl font-serif text-dark-100">4.9</span>
                <div className="flex flex-col">
                  <div className="flex gap-1 mb-1">
                    {[1, 2, 3, 4, 5].map((s) => (
                      <svg key={s} className="w-3 h-3 text-dark-100" fill="currentColor" viewBox="0 0 20 20">
                        <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                      </svg>
                    ))}
                  </div>
                  <span className="text-[9px] uppercase tracking-[0.15em] text-dark-muted font-medium">Google Reviews</span>
                </div>
              </div>
            </motion.div>
          </motion.div>

          {/* Abstract Image Composition */}
          <motion.div 
            style={{ y: yImage, opacity }} 
            className="lg:col-span-5 relative hidden lg:block perspective-1000"
          >
            <motion.div 
              initial={{ rotateY: 15, rotateX: 5, opacity: 0, scale: 0.9, filter: "blur(20px)" }}
              animate={{ rotateY: 0, rotateX: 0, opacity: 1, scale: 1, filter: "blur(0px)" }}
              transition={{ duration: 2, ease: [0.16, 1, 0.3, 1] }}
              className="relative w-full aspect-[3/4] rounded-[24px] overflow-hidden shadow-2xl"
              style={{ transformStyle: "preserve-3d" }}
            >
              <img 
                src="https://images.unsplash.com/photo-1599351431202-1e0f0137899a?q=80&w=2788&auto=format&fit=crop" 
                alt="Detalhe de corte Imperium" 
                className="w-full h-full object-cover grayscale opacity-90 scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-dark-100/40 via-transparent to-transparent mix-blend-multiply"></div>
              {/* Inner glass reflection */}
              <div className="absolute inset-0 border border-white/20 rounded-[24px] pointer-events-none"></div>
            </motion.div>
            
            {/* Floating Glass element */}
            <motion.div 
              initial={{ opacity: 0, x: 20, y: 20 }}
              animate={{ opacity: 1, x: 0, y: [0, -10, 0] }}
              transition={{ 
                opacity: { delay: 0.8, duration: 1 },
                x: { delay: 0.8, duration: 1 },
                y: { repeat: Infinity, duration: 6, ease: "easeInOut", delay: 1 }
              }}
              className="absolute -left-16 bottom-24 glass-card glass-card-inner p-8 z-20 backdrop-blur-[40px]"
            >
              <p className="font-serif italic text-2xl text-dark-100 max-w-[220px] leading-snug">
                "A arte de lapidar sua melhor versão."
              </p>
              <div className="w-12 h-[1px] bg-dark-100/20 mt-6"></div>
            </motion.div>
          </motion.div>

        </div>
      </div>
      
      {/* Scroll indicator */}
      <motion.div 
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.5, duration: 1 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-3"
      >
        <span className="text-[9px] uppercase tracking-[0.3em] font-semibold text-dark-muted">Scroll</span>
        <div className="w-[1px] h-16 bg-gradient-to-b from-dark-100/20 to-transparent"></div>
      </motion.div>
    </section>
  );
}
