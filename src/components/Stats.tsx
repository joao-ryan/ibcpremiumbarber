import { motion } from 'motion/react';

const stats = [
  { value: '+4.8k', label: 'Clientes Atendidos', suffix: '' },
  { value: '7', label: 'Anos no Mercado', suffix: '' },
  { value: '4.9', label: 'Nota Média', suffix: '/5' },
  { value: '12k', label: 'Cortes Realizados', suffix: '' },
];

export default function Stats() {
  return (
    <section className="py-24 relative overflow-hidden bg-light-100">
      <div className="absolute inset-0 flex items-center justify-center opacity-[0.03] pointer-events-none overflow-hidden mix-blend-multiply">
        <span className="text-[30vw] font-serif font-bold whitespace-nowrap leading-none tracking-tighter text-dark-100 italic">EXPERIENCE</span>
      </div>
      
      <div className="max-w-7xl mx-auto px-6 md:px-12 relative z-10">
        <div className="border-t border-b border-dark-100/10 py-24 relative backdrop-blur-sm">
          <div className="absolute inset-0 bg-gradient-to-r from-light-100/50 via-transparent to-light-100/50"></div>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-16 md:gap-8 relative z-10">
            {stats.map((stat, index) => (
              <motion.div
                key={stat.label}
                initial={{ opacity: 0, y: 30, filter: "blur(10px)" }}
                whileInView={{ opacity: 1, y: 0, filter: "blur(0px)" }}
                viewport={{ once: true, margin: "-100px" }}
                transition={{ duration: 1.5, delay: index * 0.15, ease: [0.16, 1, 0.3, 1] }}
                className="flex flex-col items-center md:items-start text-center md:text-left relative group cursor-default"
              >
                <div className="absolute -top-12 -left-6 md:-left-8 text-[100px] md:text-[140px] font-serif leading-none tracking-tighter text-dark-100/5 opacity-0 group-hover:opacity-100 group-hover:-translate-y-4 transition-all duration-700 ease-[0.16,1,0.3,1] italic">
                  {stat.value.replace('+', '')}
                </div>
                
                <div className="flex items-baseline gap-1 mb-4 relative z-10">
                  <span className="font-serif text-6xl lg:text-7xl font-light text-dark-100 tracking-tight">
                    {stat.value}
                  </span>
                  {stat.suffix && (
                    <span className="text-2xl text-dark-muted font-light">{stat.suffix}</span>
                  )}
                </div>
                <div className="w-8 h-[1px] bg-dark-100/20 mb-4 group-hover:w-16 transition-all duration-700"></div>
                <p className="text-[10px] text-dark-100 tracking-[0.2em] uppercase font-semibold relative z-10">
                  {stat.label}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
