import { DashboardLayout } from "@/components/DashboardLayout";
import { PrismaClient } from "@prisma/client";

const prisma = new PrismaClient();

export const dynamic = "force-dynamic";

export default async function ExecutiveDashboard() {
  const projects = await prisma.project.findMany({
    orderBy: { createdAt: "desc" },
    include: {
      teamMembers: {
        include: {
          personnel: true
        }
      }
    }
  });

  const totalProjects = projects.length;
  const inDevCount = projects.filter((p: any) => p.status === "In Development").length;
  const pilotCount = projects.filter((p: any) => p.status === "Pilot Phase" || p.status === "Live").length;
  
  const totalRevenue = projects.reduce((acc: number, p: any) => acc + (p.totalValue || 0), 0);
  const revenueStr = totalRevenue > 1000000 
    ? `$${(totalRevenue / 1000000).toFixed(1)}M` 
    : `$${(totalRevenue / 1000).toFixed(0)}K`;

  return (
    <DashboardLayout>
      {/* Hero Header Section */}
      <section className="mb-10 flex flex-col md:flex-row md:items-end justify-between gap-6">
        <div className="max-w-2xl">
          <span className="text-primary font-extrabold text-sm uppercase tracking-[0.2em] mb-2 block">System Pulse</span>
          <h1 className="text-5xl font-extrabold tracking-tight text-on-surface mb-4">Transformative <span className="text-primary italic">Momentum.</span></h1>
          <p className="text-tertiary text-lg leading-relaxed">Global project operations are currently operating at <span className="text-on-surface font-bold">94% efficiency</span>. Strategic growth targets for Q3 are tracking 12% ahead of initial projections.</p>
        </div>
        <div className="flex gap-4">
          <button className="bg-surface-container-highest text-on-surface px-6 py-3 rounded-xl font-bold flex items-center gap-2 hover:bg-surface-variant transition-all">
            <span className="material-symbols-outlined">download</span> Export Metrics
          </button>
        </div>
      </section>

      {/* Bento Grid Summary */}
      <section className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-12">
        {/* Large Stats Card */}
        <div className="md:col-span-2 flex flex-col justify-between rounded-[1.5rem] rounded-br-[0.25rem] bg-gradient-to-br from-slate-900 to-slate-800 p-8 text-white relative overflow-hidden shadow-2xl">
          <div className="relative z-10 flex flex-col h-full justify-between">
            <div>
              <div className="flex items-center gap-2 text-orange-400 mb-6">
                <span className="material-symbols-outlined" style={{ fontVariationSettings: "'FILL' 1" }}>analytics</span>
                <span className="text-xs font-bold uppercase tracking-widest">Global Portfolio</span>
              </div>
              <h3 className="text-6xl font-black tracking-tighter mb-2">{totalProjects}</h3>
              <p className="text-slate-400 font-medium">Active Executive Projects</p>
            </div>
            <div className="mt-8 flex items-center gap-4">
              <div className="flex -space-x-3">
                 {/* Placeholder avatars for lead architects */}
                <div className="w-8 h-8 rounded-full border-2 border-slate-900 bg-slate-700 flex items-center justify-center text-[10px]">JD</div>
                <div className="w-8 h-8 rounded-full border-2 border-slate-900 bg-slate-600 flex items-center justify-center text-[10px]">AS</div>
                <div className="w-8 h-8 rounded-full border-2 border-slate-900 bg-slate-500 flex items-center justify-center text-[10px]">MT</div>
              </div>
              <span className="text-xs text-slate-400">+18 Lead Architects</span>
            </div>
          </div>
          <div className="absolute -right-10 -bottom-10 w-64 h-64 bg-orange-600/10 rounded-full blur-3xl"></div>
        </div>
        
        {/* Projects by Status */}
        <div className="bg-surface-container-low rounded-xl p-6 flex flex-col justify-between">
          <div>
            <div className="flex justify-between items-start mb-6">
              <h4 className="font-bold text-on-surface">Strategic Pillars</h4>
              <span className="text-primary material-symbols-outlined">donut_large</span>
            </div>
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <span className="text-sm text-tertiary">In Development</span>
                <span className="text-sm font-bold text-on-surface">{inDevCount}</span>
              </div>
              <div className="w-full h-1.5 bg-surface-container-highest rounded-full overflow-hidden">
                <div className="bg-primary h-full" style={{ width: `${(inDevCount / (totalProjects || 1)) * 100}%` }}></div>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-sm text-tertiary">Live / Pilot</span>
                <span className="text-sm font-bold text-on-surface">{pilotCount}</span>
              </div>
              <div className="w-full h-1.5 bg-surface-container-highest rounded-full overflow-hidden">
                <div className="bg-secondary h-full" style={{ width: `${(pilotCount / (totalProjects || 1)) * 100}%` }}></div>
              </div>
            </div>
          </div>
        </div>

        {/* Financial Health Card */}
        <div className="bg-secondary-container rounded-xl p-6 flex flex-col justify-between relative overflow-hidden">
          <div className="relative z-10">
            <div className="flex justify-between items-start mb-4">
              <h4 className="font-bold text-on-secondary-container">Revenue Velocity</h4>
              <span className="material-symbols-outlined text-on-secondary-container">trending_up</span>
            </div>
            <p className="text-3xl font-black text-on-secondary-container tracking-tighter">{revenueStr}</p>
            <span className="text-xs font-bold text-on-secondary-container/70 uppercase">PROJECTED PORTFOLIO</span>
          </div>
          <div className="relative z-10 mt-6 bg-white/30 backdrop-blur-md rounded-lg p-3">
            <p className="text-[10px] font-bold text-on-secondary-container uppercase mb-1">Forecast Integrity</p>
            <p className="text-xs text-on-secondary-container leading-tight">Dynamic valuation based on active work orders.</p>
          </div>
        </div>
      </section>

      {/* Main Project List */}
      <section className="bg-surface-container-lowest rounded-2xl p-8 shadow-sm">
        <div className="flex items-center justify-between mb-8">
          <div>
            <h2 className="text-2xl font-bold tracking-tight text-on-surface">Critical Projects</h2>
            <p className="text-tertiary text-sm">Real-time status tracking of tier-one enterprise initiatives.</p>
          </div>
        </div>

        <div className="space-y-2">
          {projects.length === 0 ? (
            <div className="py-20 text-center border-2 border-dashed border-slate-100 rounded-2xl">
               <p className="text-slate-400 font-bold uppercase tracking-widest text-xs">No active projects found in the matrix</p>
            </div>
          ) : (
            projects.map((project: any) => (
              <div key={project.id} className="group flex flex-col md:flex-row md:items-center gap-6 p-5 rounded-xl transition-all hover:bg-surface-container-low">
                <div className="flex items-center gap-4 md:w-1/3">
                  <div className="w-12 h-12 bg-surface-container-high rounded-xl flex items-center justify-center text-primary group-hover:scale-110 transition-transform">
                    <span className="material-symbols-outlined" style={{ fontVariationSettings: "'FILL' 1" }}>corporate_fare</span>
                  </div>
                  <div>
                    <h4 className="font-bold text-on-surface">{project.name}</h4>
                    <p className="text-xs text-tertiary">{project.client || "Institutional Partner"}</p>
                  </div>
                </div>
                <div className="md:flex-1">
                  <div className="flex justify-between mb-2">
                    <span className="text-xs font-bold text-on-surface-variant uppercase tracking-tighter">Velocity Progress</span>
                    <span className="text-xs font-black text-primary">{project.progress}%</span>
                  </div>
                  <div className="w-full h-2 bg-surface-container-highest rounded-full overflow-hidden">
                    <div className="h-full bg-gradient-to-r from-primary to-primary-container" style={{ width: `${project.progress}%` }}></div>
                  </div>
                </div>
                <div className="flex items-center justify-between md:justify-end gap-8 md:w-1/4">
                  <div className="flex -space-x-2">
                    {project.teamMembers.length > 0 ? (
                      project.teamMembers.slice(0, 3).map((tm: any, idx: number) => (
                        <div key={idx} className="w-7 h-7 rounded-full bg-slate-700 border-2 border-surface-container-lowest flex items-center justify-center text-[8px] text-white">
                          {tm.personnel.name.split(' ').map((n: string) => n[0]).join('')}
                        </div>
                      ))
                    ) : (
                      <div className="text-[10px] text-slate-400 font-bold tracking-tighter">UNASSIGNED</div>
                    )}
                  </div>
                  <span className={`px-3 py-1 text-[10px] font-black uppercase rounded-full tracking-widest ${
                    project.status === 'In Development' ? 'bg-blue-100 text-blue-700' :
                    project.status === 'Live' ? 'bg-green-100 text-green-700' :
                    'bg-slate-100 text-slate-700'
                  }`}>
                    {project.status}
                  </span>
                </div>
              </div>
            ))
          )}
        </div>
      </section>
    </DashboardLayout>
  );
}

