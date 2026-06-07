import { motion } from 'motion/react';
import { ArrowRight } from 'lucide-react';

export default function CTA() {
  return (
    <section id="agendar" className="py-0 relative overflow-hidden bg-light-100">
      <div className="max-w-7xl mx-auto px-6 md:px-12 py-32 rounded-3xl relative overflow-hidden">
        
        {/* Cinematic background inside the container */}
        <div className="absolute inset-0 z-0">
          <img 
            src="https://images.unsplash.com/photo-1593702275687-f8b402bf1fb5?q=80&w=2670&auto=format&fit=crop" 
            alt="Interior" 
            className="w-full h-full object-cover grayscale opacity-30"
          />
          <div className="absolute inset-0 bg-light-200/80 backdrop-blur-md"></div>
          <div className="absolute inset-0 bg-gradient-to-t from-light-100 via-transparent to-light-100"></div>
        </div>

        <div className="relative z-10 flex flex-col items-center text-center max-w-4xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
          >
            <div className="inline-flex items-center gap-3 mb-10">
              <div className="w-8 h-[1px] bg-dark-100/30"></div>
              <span className="text-[10px] tracking-[0.4em] uppercase text-dark-muted font-bold">O Próximo Passo</span>
              <div className="w-8 h-[1px] bg-dark-100/30"></div>
            </div>
            
            <h2 className="text-5xl md:text-7xl lg:text-8xl font-serif text-dark-100 leading-[1.05] tracking-tight mb-8">
              Seu visual fala <br />
              <i className="italic font-light">antes de você.</i>
            </h2>
            
            <p className="text-lg md:text-xl text-dark-300 font-light mb-14 max-w-2xl mx-auto leading-relaxed">
              Experimente um novo patamar de exclusividade. Agende seu horário e descubra a diferença que a maestria faz.
            </p>
            
            <motion.div
              className="relative group"
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
            >
              {/* Outer pulsing glow */}
              <div className="absolute -inset-2 bg-gradient-to-r from-dark-100/0 via-dark-100/30 to-dark-100/0 blur-xl opacity-0 group-hover:opacity-100 transition-opacity duration-1000 rounded-full animate-pulse pointer-events-none"></div>
              
              <a 
                href="https://wa.me/5585991842207" 
                target="_blank" 
                rel="noopener noreferrer"
                className="relative inline-flex items-center justify-center gap-6 px-12 py-6 bg-dark-100 text-white overflow-hidden rounded-full transition-shadow duration-700 shadow-[0_10px_30px_rgba(15,23,42,0.1)] hover:shadow-[0_0_50px_rgba(15,23,42,0.4)]"
              >
                {/* Dynamic gradient background */}
                <div className="absolute inset-0 bg-gradient-to-tr from-dark-300 via-dark-200 to-dark-100 opacity-0 group-hover:opacity-100 transition-opacity duration-700 ease-[0.16,1,0.3,1] rounded-full"></div>
                
                {/* Shine effect */}
                <div className="absolute inset-x-0 top-0 h-[1px] bg-gradient-to-r from-transparent via-white/30 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-700"></div>
                
                {/* Inner glass reflection */}
                <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-700 pointer-events-none shadow-[inset_0_0_20px_rgba(255,255,255,0.2)] rounded-full"></div>
                
                <span className="relative z-10 text-xs uppercase tracking-[0.3em] font-medium group-hover:text-light-100 transition-colors duration-500">Reservar Experiência</span>
                <ArrowRight className="relative z-10 w-4 h-4 group-hover:translate-x-1 group-hover:text-light-100 transition-all duration-500" />
              </a>
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
