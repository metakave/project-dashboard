"use client";

import { useTransition, useState } from "react";
import { createProject } from "@/actions/projects";
import { useRouter } from "next/navigation";

export function ProjectForm({ clients = [] }: { clients?: any[] }) {
  const [isPending, startTransition] = useTransition();
  const [status, setStatus] = useState("In Development");
  const [progress, setProgress] = useState(0);
  const [currency, setCurrency] = useState("BDT");
  const router = useRouter();

  const handleSave = async (formData: FormData) => {
    formData.append("status", status);
    formData.append("progress", progress.toString());
    formData.append("currency", currency);

    startTransition(async () => {
      const result = await createProject(formData);
      if (result.success) {
        router.push("/executive-dashboard");
      } else {
        alert("Failed to save project");
      }
    });
  };

  return (
    <form action={handleSave} className="grid grid-cols-12 gap-8 items-start">
      {/* Left Column: Primary Data */}
      <div className="col-span-12 lg:col-span-7 space-y-8">
        {/* Core Information Section */}
        <section className="rounded-[1.5rem_1.5rem_1.5rem_0] bg-surface-container-lowest p-8 shadow-sm">
          <div className="flex items-center space-x-3 mb-8">
            <div className="w-1.5 h-8 bg-primary rounded-full"></div>
            <h3 className="text-xl font-extrabold tracking-tight text-on-surface">Core Information</h3>
          </div>
          <div className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="space-y-2">
                <label className="text-xs font-bold uppercase tracking-widest text-on-surface-variant px-1">Project Name</label>
                <input name="name" required className="w-full bg-surface-container-low border-none rounded-xl p-4 focus:ring-2 focus:ring-primary/20 transition-all outline-none" placeholder="e.g. Project Metamorphosis" type="text" />
              </div>
              <div className="space-y-2">
                <label className="text-xs font-bold uppercase tracking-widest text-on-surface-variant px-1">Client</label>
                <select 
                  name="client" 
                  required 
                  className="w-full bg-surface-container-low border-none rounded-xl p-4 focus:ring-2 focus:ring-primary/20 transition-all outline-none appearance-none font-bold text-on-surface"
                >
                  <option value="" disabled selected>Select participating client...</option>
                  {clients.map((c) => (
                    <option key={c.id} value={c.name} className="bg-surface-container-lowest p-2">
                      {c.name}
                    </option>
                  ))}
                  {clients.length === 0 && <option disabled>No clients registered. Go to Master Data first.</option>}
                </select>
              </div>
            </div>
            
            <div className="space-y-2">
              <label className="text-xs font-bold uppercase tracking-widest text-on-surface-variant px-1">Current Status</label>
              <div className="flex flex-wrap gap-3">
                {["In Development", "Live", "On Hold", "Archived"].map((s) => (
                  <button
                    key={s}
                    type="button"
                    onClick={() => setStatus(s)}
                    className={`px-6 py-2.5 rounded-full font-bold text-sm transition-all ${
                      status === s 
                        ? "bg-primary text-white shadow-lg shadow-primary/20" 
                        : "bg-surface-container-high text-on-surface-variant hover:bg-surface-container-highest"
                    }`}
                  >
                    {s}
                  </button>
                ))}
              </div>
            </div>

            <div className="space-y-4 pt-4">
              <div className="flex justify-between items-end">
                <label className="text-xs font-bold uppercase tracking-widest text-on-surface-variant px-1">Overall Progress</label>
                <span className="text-2xl font-black text-primary">{progress}%</span>
              </div>
              <input 
                type="range" 
                min="0" 
                max="100" 
                value={progress}
                onChange={(e) => setProgress(parseInt(e.target.value))}
                className="w-full h-2 bg-surface-container-high rounded-full appearance-none cursor-pointer" 
                style={{
                  background: `linear-gradient(to right, #a14100 ${progress}%, #e2e2e2 ${progress}%)`,
                }} 
              />
              <div className="flex justify-between text-[10px] font-bold text-slate-400 uppercase tracking-tighter">
                <span>Initiation</span>
                <span>Execution</span>
                <span>Delivery</span>
              </div>
            </div>
          </div>
        </section>

        {/* Financials Section */}
        <section className="rounded-[1.5rem_1.5rem_1.5rem_0] bg-slate-900 p-8 text-white relative overflow-hidden">
          <div className="absolute -right-12 -top-12 w-48 h-48 bg-orange-500/10 rounded-full blur-3xl"></div>
          <div className="flex items-center justify-between mb-8 relative z-10">
            <div className="flex items-center space-x-3">
              <div className="w-1.5 h-8 bg-orange-500 rounded-full"></div>
              <h3 className="text-xl font-extrabold tracking-tight">Financial Projections</h3>
            </div>
            <div className="flex items-center gap-2">
               <label className="text-[10px] font-bold uppercase tracking-widest text-slate-400">Currency:</label>
               <select 
                 value={currency} 
                 onChange={(e) => setCurrency(e.target.value)}
                 className="bg-slate-800 text-xs font-bold border-none rounded-lg p-2 outline-none cursor-pointer"
               >
                 <option value="BDT">BDT (Default)</option>
                 <option value="USD">USD</option>
                 <option value="EUR">EUR</option>
                 <option value="AUD">AUD</option>
               </select>
            </div>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 relative z-10">
            <div className="space-y-2">
              <label className="text-[10px] font-bold uppercase tracking-widest text-slate-400">Total WO Value</label>
              <div className="relative">
                <span className="absolute left-4 top-1/2 -translate-y-1/2 text-orange-500 font-bold">{currency === 'USD' ? '$' : currency === 'EUR' ? '€' : currency === 'AUD' ? 'A$' : '৳'}</span>
                <input name="totalValue" className="w-full bg-slate-800 border-none rounded-xl p-4 pl-10 focus:ring-2 focus:ring-orange-500/50 transition-all outline-none text-white font-mono" placeholder="0.00" type="number" step="0.01" />
              </div>
            </div>
            <div className="space-y-2">
              <label className="text-[10px] font-bold uppercase tracking-widest text-slate-400">Invoice Amount</label>
              <div className="relative">
                <span className="absolute left-4 top-1/2 -translate-y-1/2 text-orange-500 font-bold">{currency === 'USD' ? '$' : currency === 'EUR' ? '€' : currency === 'AUD' ? 'A$' : '৳'}</span>
                <input name="invoiceAmount" className="w-full bg-slate-800 border-none rounded-xl p-4 pl-10 focus:ring-2 focus:ring-orange-500/50 transition-all outline-none text-white font-mono" placeholder="0.00" type="number" step="0.01" />
              </div>
            </div>
            <div className="space-y-2">
              <label className="text-[10px] font-bold uppercase tracking-widest text-slate-400">CR Potential</label>
              <div className="relative">
                <span className="absolute left-4 top-1/2 -translate-y-1/2 text-orange-500 font-bold">{currency === 'USD' ? '$' : currency === 'EUR' ? '€' : currency === 'AUD' ? 'A$' : '৳'}</span>
                <input name="crPotential" className="w-full bg-slate-800 border-none rounded-xl p-4 pl-10 focus:ring-2 focus:ring-orange-500/50 transition-all outline-none text-white font-mono" placeholder="0.00" type="number" step="0.01" />
              </div>
            </div>
          </div>
        </section>
      </div>

      {/* Right Column: Secondary Data */}
      <div className="col-span-12 lg:col-span-5 space-y-8">
        {/* Placeholder for Team Management & Milestones - can be expanded later */}
        <section className="bg-surface-container-lowest p-8 rounded-xl shadow-sm border border-outline-variant/10 opacity-60">
           <p className="text-xs font-bold text-center text-slate-400 uppercase tracking-widest">Team & Milestone management coming soon</p>
        </section>
      </div>

      {/* Fixed Action Bar */}
      <div className="fixed bottom-0 right-0 left-72 bg-white/80 backdrop-blur-2xl px-12 py-6 flex justify-between items-center z-50 border-t border-slate-100">
        <div className="flex items-center space-x-4">
          <span className="material-symbols-outlined text-slate-400">info</span>
          <p className="text-xs font-medium text-slate-500">Make sure to review all fields before saving.</p>
        </div>
        <div className="flex items-center space-x-4">
          <button type="button" onClick={() => router.back()} className="px-8 py-3 text-sm font-bold text-on-surface-variant hover:text-primary transition-colors">Cancel</button>
          <button 
            type="submit" 
            disabled={isPending}
            className="px-10 py-3 rounded-full kinetic-gradient font-black text-white text-sm shadow-xl shadow-orange-900/20 hover:scale-[1.02] active:scale-[0.98] transition-all disabled:opacity-50"
          >
            {isPending ? "Saving..." : "Save Project"}
          </button>
        </div>
      </div>
    </form>
  );
}
