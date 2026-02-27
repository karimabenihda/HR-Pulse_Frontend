export default function CTAFinal() {
  return (
    <section className="py-20 px-6">
      <div className="max-w-5xl mx-auto bg-slate-900 rounded-[2.5rem] p-12 text-center relative overflow-hidden">
        <div className="absolute top-0 left-0 w-full h-full bg-[radial-gradient(circle_at_top_right,_var(--tw-gradient-stops))] from-blue-500/20 via-transparent to-transparent"></div>
        <h2 className="text-4xl font-bold text-white mb-6 relative z-10">Optimisez votre stratégie RH dès aujourd’hui</h2>
        <p className="text-slate-400 text-lg mb-10 max-w-xl mx-auto relative z-10">
          Rejoignez les entreprises qui utilisent l'IA pour transformer leur processus de recrutement.
        </p>
        <button className="bg-blue-600 text-white px-10 py-4 rounded-2xl font-bold text-lg hover:bg-blue-700 transition relative z-10 shadow-xl shadow-blue-900/50">
          Créer un compte gratuit
        </button>
      </div>
    </section>
  );
}