import { motion } from 'motion/react';

const services = [
  {
    title: 'Corte Tradicional',
    price: 'R$ 45',
    description: 'Técnica clássica com acabamento perfeito em tesoura e máquina.',
  },
  {
    title: 'Degradê Premium',
    price: 'R$ 60',
    description: 'Fade milimétrico, texturização superior e finalização sofisticada.',
    highlight: true,
  },
  {
    title: 'Barba Royal',
    price: 'R$ 35',
    description: 'Toalha quente ozonizada, alinhamento navalhado e hidratação.',
  },
  {
    title: 'O Ritual',
    price: 'R$ 80',
    description: 'A experiência completa de excelência em Corte e Barba.',
    highlight: true,
  },
  {
    title: 'Sobrancelha',
    price: 'R$ 15',
    description: 'Limpeza milimétrica e alinhamento viril.',
  },
  {
    title: 'Camuflagem',
    price: 'R$ 30',
    description: 'Disfarce de grisalhos com aspecto 100% natural e opaco.',
  },
];

export default function Services() {
  return (
    <section id="servicos" className="py-32 relative bg-light-200">
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        
        <div className="flex flex-col md:flex-row justify-between items-start md:items-end mb-20 gap-8">
          <div>
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="inline-flex items-center gap-4 mb-6"
            >
              <div className="w-12 h-[1px] bg-dark-100/30"></div>
              <span className="text-[10px] uppercase tracking-[0.3em] font-medium text-dark-muted">Menu de Assinaturas</span>
            </motion.div>
            <motion.h2 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.1 }}
              className="text-4xl md:text-5xl lg:text-7xl font-serif text-dark-100 tracking-tight"
            >
              Serviços <i className="italic">Premium.</i>
            </motion.h2>
          </div>
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="text-dark-muted max-w-sm text-base md:text-lg font-light leading-relaxed"
          >
            Execução impecável por profissionais de elite, com produtos de padrão internacional.
          </motion.p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 auto-rows-[280px]">
          {services.map((service, index) => {
            const isLarge = index === 1 || index === 3;
            
            return (
              <motion.div
                key={service.title}
                initial={{ opacity: 0, scale: 0.95, filter: "blur(10px)" }}
                whileInView={{ opacity: 1, scale: 1, filter: "blur(0px)" }}
                viewport={{ once: true, margin: "-100px" }}
                whileHover={{ y: -8, scale: 1.02 }}
                transition={{ duration: 1, delay: index * 0.1, ease: [0.16, 1, 0.3, 1] }}
                className={`glass-card glass-card-inner p-8 md:p-10 flex flex-col justify-between group cursor-pointer relative overflow-hidden transition-all duration-700
                  ${isLarge ? 'md:col-span-2' : 'col-span-1'}
                `}
              >
                <div>
                  <div className="flex justify-between items-start mb-6">
                    <div className="text-[9px] font-medium tracking-[0.2em] uppercase text-dark-muted">
                      {service.highlight ? 'Destaque' : 'Classic'}
                    </div>
                    {service.highlight && <div className="glow-dot-accent" />}
                  </div>
                  
                  <h3 className={`font-serif text-dark-100 mb-2 ${isLarge ? 'text-4xl' : 'text-2xl'}`}>{service.title}</h3>
                  <div className="text-dark-300 font-sans tracking-wide mb-6">{service.price}</div>
                  
                  <p className={`text-dark-muted font-light leading-relaxed mb-6 ${isLarge ? 'text-sm max-w-sm' : 'text-xs'}`}>
                    {service.description}
                  </p>
                </div>
                
                <div className="mt-auto flex items-center gap-3 opacity-0 translate-y-2 group-hover:opacity-100 group-hover:translate-y-0 transition-all duration-700 ease-[0.16,1,0.3,1]">
                  <span className="text-[10px] font-semibold uppercase tracking-[0.2em] text-dark-100">Agendar</span>
                  <div className="w-12 h-[1px] bg-dark-100/30 group-hover:w-16 transition-all duration-700"></div>
                </div>

                {/* Subtle sheen effect */}
                <div className="absolute inset-0 bg-gradient-to-tr from-white/0 via-white/40 to-white/0 opacity-0 group-hover:opacity-100 transition-opacity duration-1000 ease-[0.16,1,0.3,1] pointer-events-none transform -translate-x-full group-hover:translate-x-full"></div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
