import { motion } from 'motion/react';

export default function Logo({ light = false }: { light?: boolean }) {
  const color = light ? "text-light-100" : "text-dark-100";
  const borderColor = light ? "border-white/20" : "border-dark-100/20";
  const dashedBorder = light ? "border-white/40" : "border-dark-100/40";
  const glow = light ? "group-hover:shadow-[0_0_20px_rgba(255,255,255,0.2)]" : "group-hover:shadow-[0_0_20px_rgba(15,23,42,0.1)]";

  return (
    <div className="flex items-center gap-4 group cursor-pointer">
      <div className="relative w-12 h-12 flex items-center justify-center">
        {/* Outer rotating ring */}
        <div className={`absolute inset-0 border ${borderColor} rounded-full rotate-0 group-hover:rotate-[135deg] transition-transform duration-[2.5s] ease-[0.16,1,0.3,1] ${glow}`}></div>
        
        {/* Inner zooming border */}
        <div className={`absolute inset-1 border ${borderColor} rounded-full opacity-0 group-hover:opacity-100 scale-75 group-hover:scale-100 transition-all duration-[1.5s] ease-[0.16,1,0.3,1]`}></div>
        
        {/* Subtle decorative dashed ring */}
        <div className={`absolute inset-2 border ${dashedBorder} border-dashed rounded-full rotate-45 group-hover:-rotate-90 opacity-20 group-hover:opacity-60 transition-all duration-[3s] ease-[0.16,1,0.3,1]`}></div>

        {/* Text */}
        <span className={`font-serif text-lg tracking-tighter font-medium ${color} group-hover:scale-110 transition-transform duration-[1.5s] ease-[0.16,1,0.3,1]`}>
          I<span className="italic">B</span>C
        </span>
      </div>
      <div className="flex flex-col justify-center overflow-hidden">
        <span className={`text-[11px] font-medium tracking-[0.3em] uppercase ${color} transition-transform duration-[1s] ease-[0.16,1,0.3,1] group-hover:translate-y-[-2px]`}>
          Imperium
        </span>
        <span className={`text-[8px] font-light tracking-[0.3em] uppercase ${light ? 'text-white/50' : 'text-dark-muted/80'} opacity-0 h-0 group-hover:opacity-100 group-hover:h-3 transition-all duration-[1s] ease-[0.16,1,0.3,1]`}>
          Barber Club
        </span>
      </div>
    </div>
  );
}
