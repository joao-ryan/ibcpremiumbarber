import { motion, useScroll, useTransform } from 'motion/react';
import { useRef } from 'react';

export default function About() {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"]
  });

  const yImage = useTransform(scrollYProgress, [0, 1], [-50, 50]);

  return (
    <section id="sobre" className="py-32 md:py-48 relative overflow-hidden bg-white">
      <div className="max-w-7xl mx-auto px-6 md:px-12" ref={ref}>
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 lg:gap-24 items-center">
          
          {/* Image Column */}
          <div className="lg:col-span-5 relative order-2 lg:order-1 perspective-1000">
            <motion.div 
              style={{ y: yImage }}
              className="relative aspect-[4/5] rounded-[24px] overflow-hidden shadow-2xl"
            >
              <img 
                src="https://images.unsplash.com/photo-1622286342621-4bd786c2447c?q=80&w=2670&auto=format&fit=crop" 
                alt="Interior da barbearia Imperium" 
                className="w-full h-full object-cover grayscale opacity-90 scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-dark-100/30 via-transparent to-transparent mix-blend-multiply"></div>
            </motion.div>
            
            {/* Minimalist framing */}
            <div className="absolute -top-6 -left-6 w-32 h-32 border-t border-l border-dark-100/10 pointer-events-none transition-all duration-700"></div>
            <div className="absolute -bottom-6 -right-6 w-32 h-32 border-b border-r border-dark-100/10 pointer-events-none transition-all duration-700"></div>
            <motion.div 
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              transition={{ duration: 2, delay: 0.5 }}
              className="absolute -right-12 top-1/2 -translate-y-1/2 w-48 h-48 bg-light-300/60 blur-[80px] rounded-full pointer-events-none"
            ></motion.div>
          </div>

          {/* Text Column */}
          <div className="lg:col-span-7 order-1 lg:order-2">
            <motion.div
              initial={{ filter: "blur(10px)", opacity: 0, y: 30 }}
              whileInView={{ filter: "blur(0px)", opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 1.5, ease: [0.16, 1, 0.3, 1] }}
              className="space-y-12"
            >
              <div className="inline-flex items-center gap-4">
                <div className="w-12 h-[1px] bg-dark-100/30"></div>
                <span className="text-[10px] uppercase tracking-[0.3em] font-medium text-dark-muted">A Experiência</span>
              </div>
              
              <h2 className="text-4xl sm:text-5xl md:text-6xl font-serif text-dark-100 leading-[1.1] tracking-tight">
                Mais que um corte. <br className="hidden sm:block" />
                <i className="italic text-dark-200">Um ritual de excelência.</i>
              </h2>
              
              <div className="space-y-6 text-lg md:text-xl text-dark-300 font-light leading-relaxed max-w-2xl">
                <p>
                  A Imperium Barber Club nasceu para redefinir o padrão de barbearia contemporânea. Deixamos de lado os estereótipos comuns para focar no que realmente importa: a perfeição técnica e o luxo minimalista.
                </p>
                <p>
                  Combinamos técnicas seculares com a precisão exigida pelo homem moderno esteta. Cada visita é uma pausa intencional na sua rotina exigente.
                </p>
              </div>

              <div className="grid grid-cols-2 gap-8 pt-10 border-t border-dark-100/10">
                <div className="space-y-3">
                  <div className="text-[10px] tracking-[0.2em] font-medium uppercase text-dark-muted">01. Precisão</div>
                  <h4 className="font-serif text-2xl text-dark-100">Visagismo Aplicado</h4>
                  <p className="text-sm text-dark-muted font-light leading-relaxed">Cortes estruturados que respeitam suas linhas vitais.</p>
                </div>
                <div className="space-y-3">
                  <div className="text-[10px] tracking-[0.2em] font-medium uppercase text-dark-muted">02. Ambiente</div>
                  <h4 className="font-serif text-2xl text-dark-100">Luxo Silencioso</h4>
                  <p className="text-sm text-dark-muted font-light leading-relaxed">Um espaço arquitetado para o seu conforto absoluto.</p>
                </div>
              </div>
            </motion.div>
          </div>

        </div>
      </div>
    </section>
  );
}
