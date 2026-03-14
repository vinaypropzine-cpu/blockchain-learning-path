import { ArrowUpRight, GraduationCap, Zap, BookOpen } from 'lucide-react';

export default function TopicCard({ topic }) {
  const levelData = {
    "I": { color: "text-emerald-600", bg: "bg-emerald-50", border: "border-emerald-100", label: "Introductory", icon: <BookOpen size={14}/> },
    "II": { color: "text-amber-600", bg: "bg-amber-50", border: "border-amber-100", label: "Intermediate", icon: <Zap size={14}/> },
    "III": { color: "text-rose-600", bg: "bg-rose-50", border: "border-rose-100", label: "Expert", icon: <GraduationCap size={14}/> }
  };

  const current = levelData[topic.level] || levelData["I"];

  return (
    <div className="group relative bg-white border border-slate-200 rounded-[2.5rem] p-8 transition-all duration-500 hover:shadow-[0_20px_60px_-15px_rgba(59,130,246,0.15)] hover:-translate-y-2 cursor-pointer flex flex-col h-full">
      <div className="flex justify-between items-start mb-6">
        <span className={`flex items-center gap-1.5 px-4 py-1.5 rounded-full border text-[10px] font-black uppercase tracking-widest ${current.bg} ${current.color} ${current.border}`}>
          {current.icon} {current.label}
        </span>
        <span className="text-4xl font-black text-slate-50 group-hover:text-blue-50/50 transition-colors pointer-events-none">
          {topic.category}
        </span>
      </div>

      <h3 className="text-2xl font-bold text-slate-800 group-hover:text-blue-600 transition-colors mb-4 pr-6">
        {topic.title}
      </h3>
      
      <p className="text-slate-500 text-sm font-medium leading-relaxed flex-grow">
        Deep dive into {topic.title} implementation, consensus theory, and real-world utility within the Web3 ecosystem.
      </p>

      <div className="mt-8 pt-6 border-t border-slate-50 flex items-center justify-between">
        <span className="text-xs font-bold text-slate-400 group-hover:text-blue-500 transition-colors">START MODULE</span>
        <div className="w-10 h-10 rounded-full bg-slate-50 flex items-center justify-center text-slate-400 group-hover:bg-blue-600 group-hover:text-white transition-all shadow-sm">
          <ArrowUpRight size={18} />
        </div>
      </div>
    </div>
  );
}