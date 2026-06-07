import { motion } from 'motion/react';

const images = [
  'https://images.unsplash.com/photo-1599351431202-1e0f0137899a?q=80&w=2788&auto=format&fit=crop',
  'https://images.unsplash.com/photo-1585747860715-2ba37e788b70?q=80&w=2674&auto=format&fit=crop',
  'https://images.unsplash.com/photo-1503951914875-452162b0f3f1?q=80&w=2670&auto=format&fit=crop',
  'https://images.unsplash.com/photo-1512690459411-b9245aed614b?q=80&w=2670&auto=format&fit=crop',
];

export default function Gallery() {
  return (
    <section id="galeria" className="py-32 bg-light-100">
      <div className="max-w-7xl mx-auto px-6 md:px-12 mb-16 flex justify-between items-end">
        <motion.h2 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-4xl md:text-5xl lg:text-7xl font-serif text-dark-100 tracking-tight"
        >
          O Padrão <i className="italic">Imperium.</i>
        </motion.h2>
        <motion.p 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.2 }}
          className="hidden md:block text-dark-muted max-w-xs text-sm font-light text-right leading-relaxed"
        >
          Ambiente projetado para o conforto extremo e sofisticação inigualável.
        </motion.p>
      </div>

      <div className="w-full px-4 md:px-6">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 md:gap-6 perspective-1000">
          {images.map((src, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, scale: 0.9, y: 50, filter: "blur(15px)", rotateX: 10 }}
              whileInView={{ opacity: 1, scale: 1, y: 0, filter: "blur(0px)", rotateX: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 1.5, delay: index * 0.15, ease: [0.16, 1, 0.3, 1] }}
              className={`relative overflow-hidden cursor-pointer group rounded-[16px] shadow-lg hover:shadow-2xl transition-shadow duration-[1.5s] ${
                index === 0 || index === 3 ? 'md:col-span-2 lg:col-span-1' : ''
              } aspect-[4/5]`}
              style={{ transformStyle: "preserve-3d" }}
            >
              <img
                src={src}
                alt={`Portfólio Imperium ${index + 1}`}
                className="w-full h-full object-cover grayscale opacity-90 group-hover:scale-110 group-hover:grayscale-0 transition-transform duration-[2s] ease-[0.16,1,0.3,1] scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-dark-100/60 via-dark-100/10 to-transparent mix-blend-multiply opacity-50 group-hover:opacity-80 transition-opacity duration-[1.5s]"></div>
              
              <div className="absolute bottom-6 left-6 right-6 translate-y-4 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-all duration-700 ease-[0.16,1,0.3,1] z-10 flex items-center justify-between">
                <span className="text-light-100 font-serif italic text-2xl">0{index + 1}</span>
                <div className="w-12 h-[1px] bg-light-100/30"></div>
              </div>
              
              {/* Inner glass reflect */}
              <div className="absolute inset-0 border border-white/20 rounded-[16px] pointer-events-none opacity-0 group-hover:opacity-100 transition-opacity duration-1000"></div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
