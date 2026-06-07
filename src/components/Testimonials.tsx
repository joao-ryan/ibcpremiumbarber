import { motion } from 'motion/react';

const testimonials = [
  {
    name: 'Carlos Henrique',
    text: 'Atenção aos detalhes que eu nunca havia presenciado. O ambiente transborda sofisticação e o corte é executado como uma verdadeira obra de arte.',
    role: 'Empresário'
  },
  {
    name: 'Rafael Mendes',
    text: 'Eles realmente dominam o visagismo. O nível de consultoria antes do corte é algo de outro mundo.',
    role: 'Arquiteto'
  },
  {
    name: 'Lucas Albuquerque',
    text: 'Experiência impecável. Do espresso servido na chegada ao alinhamento final da barba, tudo respira alto padrão.',
    role: 'Diretor Criativo'
  },
];

export default function Testimonials() {
  return (
    <section id="depoimentos" className="py-32 bg-light-200">
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        <div className="flex flex-col lg:flex-row gap-16 lg:gap-24">
          
          <motion.div 
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
            className="lg:w-1/3"
          >
            <div className="sticky top-40">
              <div className="inline-flex items-center gap-3 mb-8">
                <div className="w-12 h-[1px] bg-dark-100/30"></div>
                <span className="text-[10px] tracking-[0.3em] uppercase text-dark-muted font-medium">Reputação</span>
              </div>
              <h2 className="text-5xl lg:text-6xl font-serif text-dark-100 leading-[1.05] tracking-tight mb-6">
                A palavra <br />
                <i className="italic font-light">de excelência.</i>
              </h2>
              <p className="text-dark-muted font-light leading-relaxed">
                Resultados inquestionáveis geram clientes para a vida inteira.
              </p>
            </div>
          </motion.div>

          <div className="lg:w-2/3 flex flex-col gap-8">
            {testimonials.map((testimonial, index) => (
              <motion.div
                key={testimonial.name}
                initial={{ filter: "blur(10px)", opacity: 0, y: 30 }}
                whileInView={{ filter: "blur(0px)", opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-100px" }}
                transition={{ duration: 1.2, delay: index * 0.15, ease: [0.16, 1, 0.3, 1] }}
                className="glass-card glass-card-inner p-10 md:p-14 relative group overflow-hidden"
              >
                {/* Elegant quote mark */}
                <div className="absolute top-8 right-8 text-[120px] font-serif text-dark-100/5 leading-none select-none group-hover:text-dark-100/10 transition-colors duration-700">"</div>
                
                <p className="text-xl md:text-3xl text-dark-100 leading-relaxed font-serif italic mb-10 relative z-10 max-w-2xl group-hover:text-dark-200 transition-colors duration-700">
                  {testimonial.text}
                </p>
                
                <div className="flex flex-col relative z-10">
                  <h4 className="font-semibold text-sm tracking-widest uppercase text-dark-100 mb-1">{testimonial.name}</h4>
                  <span className="text-[10px] text-dark-muted uppercase tracking-[0.2em]">{testimonial.role}</span>
                </div>

                <div className="absolute bottom-0 left-0 w-0 h-[2px] bg-gradient-to-r from-dark-100/0 via-dark-100/20 to-dark-100/0 group-hover:w-full transition-all duration-1000 ease-[0.16,1,0.3,1]"></div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
