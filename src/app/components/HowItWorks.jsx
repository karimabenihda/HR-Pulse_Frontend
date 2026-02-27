export default function HowItWorks() {
  const steps = [
    { title: "Upload du fichier", desc: "Déposez votre CSV contenant les offres d'emploi." },
    { title: "Analyse Automatique", desc: "L'IA Azure extrait les entités et prédit les valeurs." },
    { title: "Résultats Live", desc: "Visualisez les insights sur votre dashboard personnel." }
  ];

  return (
    <section className="py-24 bg-slate-50">
      <div className="max-w-7xl mx-auto px-6">
        <h2 className="text-3xl font-bold text-center mb-16 text-slate-900">Processus simplifié</h2>
        <div className="grid md:grid-cols-3 gap-12 relative">
          {steps.map((step, i) => (
            <div key={i} className="text-center group">
              <div className="w-16 h-16 bg-white border-4 border-blue-100 rounded-full flex items-center justify-center mx-auto mb-6 text-2xl font-black text-blue-600 group-hover:bg-blue-600 group-hover:text-white transition-colors">
                {i + 1}
              </div>
              <h3 className="text-xl font-bold mb-3 text-slate-900">{step.title}</h3>
              <p className="text-slate-500">{step.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}