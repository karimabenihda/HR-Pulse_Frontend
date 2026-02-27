"use client";
import { motion } from 'framer-motion';
import { ArrowRight, Play } from 'lucide-react';

export default function Hero() {
  return (
    <section className="pt-32 pb-20 px-6">
      <div className="max-w-7xl mx-auto grid lg:grid-cols-2 gap-12 items-center">
        <motion.div 
          initial={{ opacity: 0, x: -30 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.6 }}
        >
          <div className="inline-block px-4 py-1.5 mb-6 text-sm font-semibold tracking-wide text-blue-600 uppercase bg-blue-50 rounded-full">
            Propulsé par Azure AI
          </div>
          <h1 className="text-5xl lg:text-6xl font-extrabold text-slate-900 leading-tight mb-6">
            Automatisez l’analyse de vos offres d’emploi avec <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-purple-600">l’IA</span>
          </h1>
          <p className="text-xl text-slate-600 mb-8 leading-relaxed max-w-lg">
            Utilisez le NER et le Machine Learning pour extraire les compétences clés et prédire les salaires en temps réel.
          </p>
          <div className="flex flex-wrap gap-4">
            <button className="bg-blue-600 text-white px-8 py-4 rounded-2xl font-bold flex items-center gap-2 hover:bg-blue-700 shadow-lg shadow-blue-200 transition-all active:scale-95">
              Commencer l’analyse <ArrowRight size={20} />
            </button>
            <button className="bg-white text-slate-900 border-2 border-slate-100 px-8 py-4 rounded-2xl font-bold flex items-center gap-2 hover:border-purple-200 transition-all">
              <Play size={20} className="text-purple-600 fill-purple-600" /> Voir la démo
            </button>
          </div>
        </motion.div>
        
        <motion.div 
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="relative"
        >
          <div className="absolute -inset-4 bg-gradient-to-r from-blue-500 to-purple-500 rounded-3xl blur-3xl opacity-10"></div>
          <div className="relative bg-white border border-slate-200 rounded-2xl shadow-2xl overflow-hidden">
             <div className="bg-slate-50 border-b p-4 flex gap-2">
                <div className="w-3 h-3 rounded-full bg-red-400"></div>
                <div className="w-3 h-3 rounded-full bg-yellow-400"></div>
                <div className="w-3 h-3 rounded-full bg-green-400"></div>
             </div>
             <div className="p-6 space-y-6">
                <div className="flex justify-between items-center">
                   <div className="h-4 w-32 bg-slate-100 rounded"></div>
                   <div className="h-8 w-8 bg-blue-100 rounded-full"></div>
                </div>
                <div className="h-40 w-full bg-gradient-to-br from-blue-50 to-purple-50 rounded-xl border border-blue-100 flex flex-col items-center justify-center p-4">
                   <div className="w-full space-y-3">
                      <div className="h-2 w-full bg-blue-200/50 rounded"></div>
                      <div className="h-2 w-5/6 bg-blue-200/50 rounded"></div>
                      <div className="h-2 w-4/6 bg-blue-200/50 rounded"></div>
                   </div>
                </div>
                <div className="grid grid-cols-2 gap-4">
                   <div className="h-16 bg-slate-50 rounded-xl border border-slate-100 p-3 space-y-2">
                      <div className="h-2 w-10 bg-slate-200 rounded"></div>
                      <div className="h-3 w-16 bg-blue-400 rounded"></div>
                   </div>
                   <div className="h-16 bg-slate-50 rounded-xl border border-slate-100 p-3 space-y-2">
                      <div className="h-2 w-10 bg-slate-200 rounded"></div>
                      <div className="h-3 w-16 bg-purple-400 rounded"></div>
                   </div>
                </div>
             </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}