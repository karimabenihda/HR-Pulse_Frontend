"use client"
import React, { useState } from 'react';
import { ArrowLeft, Sparkles, Calculator } from 'lucide-react'; // Optional: install lucide-react or remove icons

const PredictSalary = () => {
  const [formData, setFormData] = useState({
    Rating: 0, Location: 0, Size: 0, Founded: 0, Industry: 0,
    Sector: 0, Revenue: 0, Competitors: 0, Company_Name: 0, Type_ownership: 0
  });
  const [prediction, setPrediction] = useState(null);
  const [loading, setLoading] = useState(false);

 const handleSubmit = async (e) => {
  e.preventDefault();
  setLoading(true);
  try {
    const token = localStorage.getItem("token"); // récupère le JWT
    if (!token) {
      alert("Vous devez être connecté pour prédire le salaire !");
      setLoading(false);
      return;
    }

    const response = await fetch('http://localhost:8000/predict', {
      method: 'POST',
      headers: { 
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${token}` // ✅ ajouter le token
      },
      body: JSON.stringify(formData)
    });

    if (!response.ok) {
      const errorText = await response.text();
      throw new Error(errorText || "Erreur lors de la prédiction");
    }

    const result = await response.json();
    setPrediction(result); 
  } catch (error) {
    console.error("Error:", error);
    alert("Erreur : " + error.message);
  } finally {
    setLoading(false);
  }
};

  const handleInputChange = (key, value) => {
    setFormData({ ...formData, [key]: value === "" ? 0 : parseFloat(value) });
  };

  return (
    <div className="min-h-screen bg-[#fcfcfd] font-sans text-slate-900 selection:bg-indigo-100">
      <div className="max-w-3xl mx-auto px-6 py-16">
        
        {/* Header Section */}
        <header className="mb-12 text-center">
          <div className="inline-flex items-center justify-center w-12 h-12 bg-indigo-50 text-indigo-600 rounded-xl mb-4">
            <Calculator size={24} />
          </div>
          <h1 className="text-4xl font-semibold tracking-tight text-slate-900 mb-2">
            Salary Predictor
          </h1>
          <p className="text-slate-500 text-lg">
            Enter company metrics to estimate market compensation.
          </p>
        </header>

        {/* Form Card */}
        <div className="bg-white border border-slate-200 rounded-3xl shadow-sm overflow-hidden">
          <form onSubmit={handleSubmit} className="p-8 md:p-10">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-x-8 gap-y-6">
              {Object.keys(formData).map((key) => (
                <div key={key} className="space-y-1.5">
                  <label className="text-sm font-medium text-slate-700 capitalize">
                    {key.replace('_', ' ')}
                  </label>
                  <input
                    type="number"
                    step="any"
                    placeholder="0.00"
                    className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-2.5 text-slate-900 placeholder:text-slate-400 focus:bg-white focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500 outline-none transition-all"
                    onChange={(e) => handleInputChange(key, e.target.value)}
                    required
                  />
                </div>
              ))}
            </div>

            <button 
              type='submit' 
              disabled={loading}
              className="w-full mt-10 bg-slate-900 hover:bg-slate-800 text-white py-4 rounded-2xl font-semibold transition-all flex items-center justify-center gap-2 disabled:opacity-50"
            >
              {loading ? (
                <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
              ) : (
                <>
                  <Sparkles size={18} />
                  Calculate Estimate
                </>
              )}
            </button>
          </form>

          {/* Result Section */}
          {prediction && (
            <div className="bg-indigo-600 p-8 md:p-10 text-center text-white animate-in slide-in-from-bottom-4 duration-500">
              <span className="text-indigo-100 text-sm font-medium uppercase tracking-widest">
                Estimated Annual Salary
              </span>
              <div className="mt-2 flex items-center justify-center gap-1">
                <span className="text-5xl font-bold">
                  ${typeof prediction === 'object' ? prediction.estimated_salary : prediction}
                </span>
                <span className="text-2xl font-medium text-indigo-200">k</span>
              </div>
            </div>
          )}
        </div>

        {/* Footer Link */}
        <div className="mt-8 text-center">
          <button onClick={() => window.history.back()} className="text-slate-400 hover:text-slate-600 transition flex items-center justify-center gap-2 mx-auto text-sm">
            <ArrowLeft size={16} /> Back to Job List
          </button>
        </div>
      </div>
    </div>
  );
};

export default PredictSalary;