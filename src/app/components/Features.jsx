"use client";
import { motion } from 'framer-motion';
import { Brain, TrendingUp, Database, ShieldCheck } from 'lucide-react';

const features = [
  { 
    icon: Brain, 
    title: "Extraction via Azure AI", 
    desc: "Analyse NER ultra-précise pour identifier compétences et outils dans vos offres.", 
    color: "text-blue-600", 
    bg: "bg-blue-50" 
  },
  { 
    icon: TrendingUp, 
    title: "Prédiction de Salaires", 
    desc: "Modèles de ML entraînés pour estimer les budgets selon le marché actuel.", 
    color: "text-purple-600", 
    bg: "bg-purple-50" 
  },
  { 
    icon: Database, 
    title: "Azure SQL Database", 
    desc: "Centralisez vos données avec une base relationnelle performante et sécurisée.", 
    color: "text-indigo-600", 
    bg: "bg-indigo-50" 
  },
  { 
    icon: ShieldCheck, 
    title: "Observabilité Totale", 
    desc: "Tracking des performances avec OpenTelemetry et Jaeger intégré.", 
    color: "text-cyan-600", 
    bg: "bg-cyan-50" 
  },
];

export default function Features() {
  return (
    <section id="features" className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-slate-900 mb-4">Technologies de pointe</h2>
          <p className="text-slate-500 max-w-2xl mx-auto">Une infrastructure robuste pour des analyses RH fiables.</p>
        </div>
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {features.map((f, i) => (
            <motion.div 
              key={i}
              whileHover={{ y: -8 }}
              className="p-8 rounded-2xl bg-white border border-slate-100 shadow-sm hover:shadow-xl transition-all duration-300"
            >
              <div className={`w-12 h-12 ${f.bg} ${f.color} rounded-xl flex items-center justify-center mb-6`}>
                <f.icon size={24} />
              </div>
              <h3 className="text-xl font-bold mb-3 text-slate-900">{f.title}</h3>
              <p className="text-slate-600 text-sm leading-relaxed">{f.desc}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}