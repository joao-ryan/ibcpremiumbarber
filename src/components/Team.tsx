import { motion } from 'motion/react';

const team = [
  {
    name: 'Gabriel Torres',
    role: 'Master Barber',
    image: 'https://images.unsplash.com/photo-1618077360395-f3068be8e001?q=80&w=2680&auto=format&fit=crop',
  },
  {
    name: 'Matheus Cavalcante',
    role: 'Especialista em Textura',
    image: 'https://images.unsplash.com/photo-1595152772835-219674b2a8a6?q=80&w=2680&auto=format&fit=crop',
  },
  {
    name: 'Vinícius Rocha',
    role: 'Visagista',
    image: 'https://images.unsplash.com/photo-1520699049698-acd2fce18738?q=80&w=2670&auto=format&fit=crop',
  },
];

export default function Team() {
  return (
    <section id="equipe" className="py-32 bg-light-100">
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        <div className="text-center mb-20 flex flex-col items-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="inline-flex items-center gap-3 mb-6"
          >
            <div className="w-12 h-[1px] bg-dark-100/30"></div>
            <span className="text-[10px] tracking-[0.3em] uppercase text-dark-muted font-medium">Os Especialistas</span>
            <div className="w-12 h-[1px] bg-dark-100/30"></div>
          </motion.div>
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-5xl md:text-7xl font-serif text-dark-100 tracking-tight"
          >
            Mestres <i className="italic">Artesãos.</i>
          </motion.h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-12 lg:gap-16">
          {team.map((member, index) => (
            <motion.div
              key={member.name}
              initial={{ filter: "blur(10px)", opacity: 0, y: 40 }}
              whileInView={{ filter: "blur(0px)", opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ delay: index * 0.2, duration: 1.5, ease: [0.16, 1, 0.3, 1] }}
              className="group cursor-pointer flex flex-col items-center text-center"
            >
              <div className="relative overflow-hidden aspect-[3/4] w-full mb-8 rounded-[12px] shadow-[0_20px_40px_rgba(15,23,42,0.06)] group-hover:shadow-[0_30px_60px_rgba(15,23,42,0.12)] transition-shadow duration-1000">
                <img 
                  src={member.image} 
                  alt={member.name} 
                  className="w-full h-full object-cover grayscale opacity-90 group-hover:scale-110 group-hover:grayscale-0 transition-all duration-[2s] ease-[0.16,1,0.3,1]"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-dark-100/40 via-transparent to-transparent mix-blend-multiply opacity-0 group-hover:opacity-100 transition-opacity duration-1000"></div>
              </div>
              
              <h3 className="text-3xl font-serif text-dark-100 mb-2 group-hover:text-dark-200 transition-colors duration-700">{member.name}</h3>
              <p className="text-[10px] tracking-[0.3em] font-medium uppercase text-dark-muted">{member.role}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
