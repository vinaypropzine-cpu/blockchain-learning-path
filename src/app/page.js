"use client";
import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Search, Zap, BookOpen, GraduationCap, BarChart3, Filter } from 'lucide-react';
import TopicCard from '@/components/TopicCard';
import topicsData from '@/data/blockchainTopics.json';

export default function Home() {
  const [searchTerm, setSearchTerm] = useState('');
  const [activeLevel, setActiveLevel] = useState('All');
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 20);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const filteredTopics = topicsData.filter(topic => {
    const matchesSearch = topic.title.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesLevel = activeLevel === 'All' || topic.level === activeLevel;
    return matchesSearch && matchesLevel;
  });

  return (
    <div className="min-h-screen bg-[#F8FAFC] text-slate-900 selection:bg-blue-100">
      
      {/* 1. Dynamic Navigation */}
      <nav className={`fixed top-0 w-full z-50 transition-all duration-500 ${isScrolled ? 'bg-white/80 backdrop-blur-xl border-b border-slate-200 py-3 shadow-sm' : 'bg-transparent py-6'}`}>
        <div className="max-w-7xl mx-auto px-6 flex justify-between items-center">
          <div className="flex items-center gap-3">
            <div className="bg-blue-600 p-2 rounded-xl shadow-lg shadow-blue-200">
              <Zap size={20} className="text-white fill-current" />
            </div>
            <span className="text-xl font-bold tracking-tight text-slate-800">ChainPulse</span>
          </div>
          <div className="flex bg-slate-100 p-1 rounded-full border border-slate-200 shadow-inner">
            {['All', 'I', 'II', 'III'].map((lvl) => (
              <button
                key={lvl}
                onClick={() => setActiveLevel(lvl)}
                className={`px-4 py-1.5 rounded-full text-xs font-bold transition-all ${activeLevel === lvl ? 'bg-white text-blue-600 shadow-md' : 'text-slate-500 hover:text-slate-800'}`}
              >
                {lvl === 'All' ? 'All' : `Level ${lvl}`}
              </button>
            ))}
          </div>
        </div>
      </nav>

      {/* 2. Interactive Hero Section */}
      <header className="pt-40 pb-20 px-6 relative overflow-hidden bg-white border-b border-slate-100">
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full h-full opacity-40 pointer-events-none">
          <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[60%] bg-blue-100 blur-[120px] rounded-full" />
          <div className="absolute bottom-[10%] right-[-5%] w-[30%] h-[50%] bg-purple-100 blur-[100px] rounded-full" />
        </div>

        <div className="max-w-4xl mx-auto text-center relative z-10">
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8 }}>
            <h1 className="text-6xl md:text-7xl font-black text-slate-900 mb-6 tracking-tight leading-[1.1]">
              Blockchain <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-indigo-600">Architect.</span>
            </h1>
            <p className="text-xl text-slate-500 mb-10 max-w-2xl mx-auto font-medium">
              A precise, interactive journey through {topicsData.length} core concepts, from cryptography basics to ZK-Rollups.
            </p>
          </motion.div>

          <div className="relative max-w-2xl mx-auto group">
            <Search className="absolute left-5 top-1/2 -translate-y-1/2 text-slate-400 group-focus-within:text-blue-500 transition-colors" size={22} />
            <input 
              type="text" 
              placeholder="Search concepts (e.g. Oracles, Gas, NFTs)..."
              className="w-full pl-14 pr-6 py-5 rounded-[2rem] border border-slate-200 bg-white shadow-2xl shadow-blue-100/40 focus:ring-4 focus:ring-blue-500/10 focus:border-blue-500 outline-none transition-all text-lg font-medium"
              onChange={(e) => setSearchTerm(e.target.value)}
            />
          </div>
        </div>
      </header>

      {/* 3. The Grid with Staggered Entrance */}
      <main className="max-w-7xl mx-auto px-6 py-20">
        <div className="flex items-center justify-between mb-12">
          <div className="flex items-center gap-3">
            <div className="bg-blue-50 text-blue-600 p-2 rounded-lg"><Filter size={18}/></div>
            <h2 className="text-2xl font-bold text-slate-800">Learning Path</h2>
          </div>
          <p className="text-sm font-semibold text-slate-400">Total Entries: {filteredTopics.length}</p>
        </div>

        <motion.div layout className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          <AnimatePresence mode="popLayout">
            {filteredTopics.map((topic, index) => (
              <motion.div
                key={topic.id}
                layout
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.9 }}
                transition={{ duration: 0.4, delay: index * 0.02 }}
              >
                <TopicCard topic={topic} />
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>
      </main>
    </div>
  );
}