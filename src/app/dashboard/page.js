"use client"
import React, { useState, useEffect } from 'react';
import { Search, TrendingUp, Star, Building2 } from 'lucide-react';
import api from '../api/api'
const JobList = () => {
  const [jobs, setJobs] = useState([]);
  const [searchTerm, setSearchTerm] = useState('');

   useEffect(() => {
    const fetchJobs = async () => {
      try {
        const token = localStorage.getItem("token"); // Récupère JWT
        if (!token) return; // pas connecté

        const res = await api.get("/job_list", {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        });

        setJobs(res.data);
      } catch (error) {
        console.error("Erreur fetch jobs:", error);
      }
    };

    fetchJobs();
  }, []);

  const filteredJobs = jobs.filter(job => 
    job.Job_Title?.toLowerCase().includes(searchTerm.toLowerCase()) ||
    job.extracted_skills?.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="min-h-screen bg-[#fcfcfd] font-sans text-slate-900">
      <div className="max-w-6xl mx-auto px-6 py-12">
        
        {/* Header Section */}
        <header className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
          <div>
            <h1 className="text-4xl font-semibold tracking-tight text-slate-900">
              Opportunity Board
            </h1>
            <p className="text-slate-500 mt-2 text-lg">
              Explore the latest roles in Data Science and Engineering.
            </p>
          </div>
          
          <a 
            href="/predict" 
            className="inline-flex items-center gap-2 bg-indigo-600 hover:bg-indigo-700 text-white px-6 py-3 rounded-2xl font-semibold transition-all shadow-sm hover:shadow-indigo-200"
          >
            <TrendingUp size={18} />
            Salary Predictor
          </a>
        </header>

        {/* Search Bar */}
        <div className="relative mb-10 group">
          <div className="absolute inset-y-0 left-4 flex items-center pointer-events-none text-slate-400 group-focus-within:text-indigo-500 transition-colors">
            <Search size={20} />
          </div>
          <input 
            type="text" 
            placeholder="Search by title, skills, or keywords..." 
            className="w-full pl-12 pr-4 py-4 bg-white border border-slate-200 rounded-2xl shadow-sm outline-none focus:ring-4 focus:ring-indigo-500/5 focus:border-indigo-500 transition-all text-slate-800 placeholder:text-slate-400"
            onChange={(e) => setSearchTerm(e.target.value)}
          />
        </div>

        {/* Table Container */}
        <div className="bg-white border border-slate-200 rounded-3xl shadow-sm overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="border-b border-slate-100">
                  <th className="p-5 text-sm font-semibold text-slate-500 uppercase tracking-wider">Role</th>
                  <th className="p-5 text-sm font-semibold text-slate-500 uppercase tracking-wider">Skills</th>
                  <th className="p-5 text-sm font-semibold text-slate-500 uppercase tracking-wider">Company Info</th>
                  <th className="p-5 text-sm font-semibold text-slate-500 uppercase tracking-wider">Rating</th>
                  <th className="p-5 text-sm font-semibold text-slate-500 uppercase tracking-wider text-right">Estimate</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-50">
                {filteredJobs.map(job => (
                  <tr key={job.id} className="group hover:bg-slate-50/50 transition-colors">
                    <td className="p-5">
                      <div className="font-semibold text-slate-900 group-hover:text-indigo-600 transition-colors">
                        {job.Job_Title}
                      </div>
                    </td>
                    <td className="p-5">
                      <div className="flex flex-wrap gap-2 text-sm text-slate-600">
                        {job.extracted_skills || "General Data Science"}
                      </div>
                    </td>
                    <td className="p-5 text-sm text-slate-500">
                      <div className="flex flex-col">
                        <span className="flex items-center gap-1"><Building2 size={14}/> Est. {job.Founded}</span>
                        <span className="text-xs italic">vs {job.Competitors} competitors</span>
                      </div>
                    </td>
                    <td className="p-5">
                      <div className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-amber-50 text-amber-700 text-sm font-medium border border-amber-100">
                        <Star size={14} fill="currentColor" />
                        {job.Rating}
                      </div>
                    </td>
                    <td className="p-5 text-right">
                      <span className="text-lg font-bold text-emerald-600">
                        ${job.Salary_Estimate}k
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          {filteredJobs.length === 0 && (
            <div className="p-20 text-center text-slate-400">
              No jobs found matching your search.
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default JobList;