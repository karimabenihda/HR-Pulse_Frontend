import { CheckCircle2 } from 'lucide-react';

const benefits = [
  "Réduction de 70% du temps d'analyse manuelle",
  "Infrastructure scalable gérée via Terraform",
  "Sécurité Cloud Azure conforme RGPD",
  "Précision accrue des budgets recrutement"
];

export default function Benefits() {
  return (
    <section id="benefits" className="py-24 bg-white overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 grid lg:grid-cols-2 gap-16 items-center">
        <div className="bg-gradient-to-br from-blue-600 to-purple-700 p-12 rounded-3xl text-white relative">
            <div className="absolute top-0 right-0 p-8 opacity-10">
                <CheckCircle2 size={200} />
            </div>
            <h2 className="text-4xl font-bold mb-8">Pourquoi choisir HR-Pulse ?</h2>
            <div className="space-y-6">
              {benefits.map((b, i) => (
                <div key={i} className="flex items-center gap-4 text-xl">
                  <div className="bg-white/20 p-1 rounded-full"><CheckCircle2 size={24} /></div>
                  <p>{b}</p>
                </div>
              ))}
            </div>
        </div>
        <div>
          <h2 className="text-4xl font-bold text-slate-900 mb-6">Prenez des décisions basées sur la donnée, pas sur l'intuition.</h2>
          <p className="text-lg text-slate-600 mb-8">
            En couplant l'IA générative avec des modèles de régression robustes, HR-Pulse offre une vision claire du marché de l'emploi en temps réel.
          </p>
          <div className="grid grid-cols-2 gap-6">
            <div className="p-6 border border-slate-100 rounded-2xl bg-slate-50">
                <p className="text-3xl font-bold text-blue-600">99.9%</p>
                <p className="text-slate-500">Uptime Azure</p>
            </div>
            <div className="p-6 border border-slate-100 rounded-2xl bg-slate-50">
                <p className="text-3xl font-bold text-purple-600">Infrastructure</p>
                <p className="text-slate-500">As Code (IaC)</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}