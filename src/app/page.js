import React from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Features from './components/Features';
import HowItWorks from './components/HowItWorks';
import Benefits from './components/Benefits';
import CTAFinal from './components/CTAFinal';
import Footer from './components/Footer';

export const metadata = {
  title: 'HR-Pulse | IA & Analyse d\'offres d\'emploi',
  description: 'Optimisez votre stratégie RH avec l\'intelligence artificielle Azure et le Machine Learning.',
};

export default function LandingPage() {
  return (
    <main className="min-h-screen bg-slate-50 overflow-hidden">
      <Navbar />
      <Hero />
      <Features />
      <HowItWorks />
      {/* <Benefits /> */}
      <CTAFinal />
      <Footer />
    </main>
  );
}