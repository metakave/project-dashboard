import { DashboardLayout } from "@/components/DashboardLayout";
import { TeamAllocation } from "@/components/TeamAllocationClient";

export default function UpdateAdmin() {
  return (
    <DashboardLayout>
      <div className="relative">
        {/* Background Decoration */}
        <div className="absolute top-0 right-0 w-full lg:w-1/3 h-full pointer-events-none opacity-20 overflow-hidden z-0">
          <div className="absolute top-[-10%] right-[-10%] w-[600px] h-[600px] bg-primary-container/20 rounded-full blur-[120px]"></div>
          <div className="absolute bottom-[-5%] right-[5%] w-[400px] h-[400px] bg-secondary-container/30 rounded-full blur-[100px]"></div>
        </div>

        <div className="max-w-5xl mx-auto relative z-10">
          {/* Header Section */}
          <div className="flex flex-wrap justify-between items-end mb-12 gap-8">
            <div>
              <span className="text-primary font-bold tracking-[0.2em] uppercase text-xs mb-2 block">System Configuration</span>
              <h2 className="text-5xl font-black text-on-surface tracking-tighter leading-none">PROJECT <br/><span className="text-primary-container">METAMORPHOSIS</span></h2>
            </div>
            <div className="text-right">
              <p className="text-sm text-tertiary mb-1">ENTRY ID: #MP-9021</p>
              <p className="text-xs font-bold text-primary uppercase tracking-widest">Active Draft Session</p>
            </div>
          </div>

          {/* Form Container */}
          <form className="space-y-12 pb-24">
            {/* Core Identity Section: Bento Grid Layout */}
            <div className="grid grid-cols-12 gap-8">
              {/* Project Name */}
              <div className="col-span-12 md:col-span-8 bg-surface-container-lowest p-8 rounded-[1.5rem_1.5rem_1.5rem_0] shadow-sm">
                <label className="block text-[10px] font-black uppercase tracking-[0.2em] text-tertiary mb-4">Project Name (Client)</label>
                <input className="w-full text-3xl font-bold bg-transparent border-none p-0 focus:ring-0 placeholder:text-surface-container-highest text-on-surface" placeholder="e.g. Neo-Genesis Infrastructure" type="text" />
                <div className="h-px w-full bg-surface-container mt-4"></div>
                <p className="mt-4 text-xs text-tertiary/60 italic">Define the primary entity and operational scope for this metamorphosis lifecycle.</p>
              </div>

              {/* Status Dropdown */}
              <div className="col-span-12 md:col-span-4 bg-surface-container-high p-8 rounded-xl flex flex-col justify-between">
                <div>
                  <label className="block text-[10px] font-black uppercase tracking-[0.2em] text-tertiary mb-4">Deployment Status</label>
                  <select className="w-full bg-transparent border-none p-0 text-xl font-bold text-primary focus:ring-0 appearance-none cursor-pointer">
                    <option>In Development</option>
                    <option>Live &amp; Stable</option>
                    <option>Legacy Maintenance</option>
                    <option>Architectural Review</option>
                  </select>
                </div>
                <div className="flex items-center gap-2 mt-4">
                  <span className="w-2 h-2 rounded-full bg-primary animate-pulse"></span>
                  <span className="text-[10px] font-bold uppercase tracking-widest text-primary">System Online</span>
                </div>
              </div>

              {/* Progress Slider */}
              <div className="col-span-12 bg-surface-container-low p-8 rounded-xl">
                <div className="flex justify-between items-center mb-8">
                  <label className="text-[10px] font-black uppercase tracking-[0.2em] text-tertiary">Development Momentum</label>
                  <span className="text-2xl font-black text-primary">74%</span>
                </div>
                <input className="w-full h-2 bg-surface-container-highest rounded-full appearance-none cursor-pointer accent-primary" max="100" min="0" type="range" defaultValue="74" style={{
                  WebkitAppearance: "none",
                  appearance: "none",
                  background: "#a14100",
                  height: "8px", 
                  boxShadow: "inset 0 0 5px rgba(0,0,0,0.1)"
                }} />
                <div className="flex justify-between mt-4">
                  <span className="text-[10px] text-tertiary uppercase font-bold hidden sm:block">Ideation</span>
                  <span className="text-[10px] text-tertiary uppercase font-bold hidden sm:block">Alpha</span>
                  <span className="text-[10px] text-tertiary uppercase font-bold hidden sm:block">Beta</span>
                  <span className="text-[10px] text-tertiary uppercase font-bold hidden sm:block">V1.0 Release</span>
                </div>
              </div>
            </div>

            {/* Team & Leadership Section */}
            <div className="grid grid-cols-12 gap-8">
              {/* Project Manager */}
              <div className="col-span-12 md:col-span-4 bg-white p-8 rounded-xl shadow-sm">
                <label className="block text-[10px] font-black uppercase tracking-[0.2em] text-tertiary mb-6">Principal POC</label>
                <div className="space-y-4">
                  <div className="flex items-center gap-4 p-3 bg-surface-container-low rounded-lg border-2 border-primary/20">
                    <img className="w-12 h-12 rounded-full object-cover" alt="Sarah Jenkins" src="https://lh3.googleusercontent.com/aida-public/AB6AXuBnr3bXs2lERvs6qxaacB8tfbKQJYEdg1f_6emmIsUKToAvK-S0svjprc7uwRXlZX-Cg2C3tnu0Jg7LcqGLue6GOCyejaobExgMI9ZoaMCsOkOJ8b2qPPoTXN4UCniCj_4NsPansLwCtvLs1lrBRXwOprDmSXsX0XJgxVvizCwADVqw4ygV0ZXwp_1TmD4xOop4JAtkMnKpuqdEWCbjLRtwPau8M63P091AD-itPl0ZZfGRlog8a7y4Y8eiD8hM6BsknkN8h058ndE" />
                    <div>
                      <p className="text-sm font-bold text-on-surface">Sarah Jenkins</p>
                      <p className="text-[10px] text-tertiary uppercase font-bold">Lead Project Manager</p>
                    </div>
                  </div>
                  <button className="w-full py-3 text-[10px] font-black uppercase tracking-widest text-primary hover:bg-primary/5 rounded-lg transition-colors" type="button">
                    Change Lead
                  </button>
                </div>
              </div>

              {/* Dynamic Team Allocation */}
              <TeamAllocation />
            </div>

            {/* Milestones Section */}
            <div className="bg-slate-900 p-10 rounded-3xl text-white">
              <div className="flex flex-wrap justify-between items-center mb-10 gap-4">
                <div>
                  <h3 className="text-2xl font-black tracking-tight mb-2">PROJECT MILESTONES</h3>
                  <p className="text-slate-500 text-xs font-medium uppercase tracking-widest">Chronological roadmap &amp; delivery anchors</p>
                </div>
                <button className="px-6 py-3 rounded-full border border-slate-700 hover:bg-slate-800 transition-colors text-[10px] font-black uppercase tracking-widest" type="button">
                  Add Phase
                </button>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                {/* Milestone Card */}
                <div className="p-6 bg-slate-800/50 rounded-2xl border-l-4 border-orange-500">
                  <input className="bg-transparent border-none p-0 text-orange-500 font-bold text-xs uppercase mb-4 focus:ring-0 block w-full" type="date" defaultValue="2023-11-15" />
                  <textarea className="bg-transparent border-none p-0 w-full text-lg font-bold text-white focus:ring-0 resize-none h-12 leading-tight" placeholder="Milestone description..." defaultValue={"Initial Architecture Approval"}></textarea>
                  <div className="flex items-center gap-2 mt-4">
                    <span className="material-symbols-outlined text-orange-500 text-sm">check_circle</span>
                    <span className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Completed</span>
                  </div>
                </div>
                {/* Milestone Card */}
                <div className="p-6 bg-slate-800/50 rounded-2xl border-l-4 border-slate-600">
                  <input className="bg-transparent border-none p-0 text-slate-400 font-bold text-xs uppercase mb-4 focus:ring-0 block w-full" type="date" defaultValue="2024-02-20" />
                  <textarea className="bg-transparent border-none p-0 w-full text-lg font-bold text-white focus:ring-0 resize-none h-12 leading-tight" placeholder="Milestone description..." defaultValue={"Beta Stress Testing Stage"}></textarea>
                  <div className="flex items-center gap-2 mt-4">
                    <span className="material-symbols-outlined text-slate-500 text-sm">pending</span>
                    <span className="text-[10px] font-black text-slate-500 uppercase tracking-widest">In Progress</span>
                  </div>
                </div>
                {/* Milestone Card (Empty State) */}
                <div className="p-6 border-2 border-dashed border-slate-700 rounded-2xl flex flex-col items-center justify-center text-center group hover:border-orange-500 transition-colors cursor-pointer min-h-[160px]">
                  <span className="material-symbols-outlined text-slate-600 mb-2 group-hover:text-orange-500">calendar_add_on</span>
                  <span className="text-[10px] font-black text-slate-600 uppercase tracking-widest group-hover:text-orange-500">Define New Target</span>
                </div>
              </div>
            </div>

            {/* Footer Actions */}
            <div className="flex flex-wrap items-center justify-between pt-8 border-t border-surface-container gap-6">
              <button className="text-tertiary font-bold uppercase tracking-widest text-xs hover:text-on-surface transition-colors flex items-center gap-2" type="button">
                <span className="material-symbols-outlined text-sm">close</span>
                Discard Changes
              </button>
              <div className="flex gap-4">
                <button className="px-8 py-4 bg-surface-container-highest text-on-surface font-black uppercase tracking-widest text-xs rounded-xl hover:bg-surface-container-high transition-all" type="button">
                  Save as Draft
                </button>
                <button className="px-12 py-4 kinetic-gradient text-white font-black uppercase tracking-widest text-xs rounded-xl shadow-xl shadow-orange-900/20 hover:scale-105 active:scale-95 transition-all" type="submit">
                  Publish Transformation
                </button>
              </div>
            </div>
          </form>
        </div>
      </div>
    </DashboardLayout>
  );
}
