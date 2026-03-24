import { DashboardLayout } from "@/components/DashboardLayout";
import Link from "next/link";
import { DepartmentSection } from "@/components/PersonnelClient";
import { PrismaClient } from "@prisma/client";

const prisma = new PrismaClient();

export const dynamic = "force-dynamic";

export default async function ProjectDirectory() {
  const personnel = await prisma.personnel.findMany({
    orderBy: { createdAt: 'desc' }
  });

  const swEng = personnel.filter((p: any) => p.department === "Software Engineering");
  const stratDel = personnel.filter((p: any) => p.department === "Strategic Delivery");
  const busInt = personnel.filter((p: any) => p.department === "Business Intelligence");
  const extLia = personnel.filter((p: any) => p.department === "External Liaisons");

  return (
    <DashboardLayout>
      {/* Header Section with Transformational Axis style */}
      <div className="relative mb-12 flex justify-between items-end flex-wrap">
        <div className="max-w-2xl mb-6 lg:mb-0">
          <span className="inline-block py-1 px-3 bg-secondary-container text-on-secondary-container text-[10px] font-black uppercase tracking-widest rounded-full mb-4">Organizational Catalyst</span>
          <h3 className="font-headline font-black text-5xl text-on-surface tracking-tighter leading-none mb-4">
            The Personnel <br/><span className="text-primary italic">Matrix</span>
          </h3>
          <p className="text-tertiary text-lg max-w-md leading-relaxed">
            Orchestrate your human capital across functional departments. High-precision management for the next phase of metamorphosis.
          </p>
        </div>
        <div className="flex gap-4">
          <Link href="/new-project" className="flex items-center gap-2 bg-gradient-to-br from-primary to-primary-container text-white px-8 py-4 rounded-xl font-bold shadow-lg shadow-primary/20 hover:scale-[1.02] active:scale-95 transition-all">
            <span className="material-symbols-outlined">add</span>
            <span>ADD NEW PROJECT</span>
          </Link>
          {/* Note: In a real app this could open a global modal, here users can directly click + on the department sections to onboard! */}
          <button className="flex items-center gap-2 bg-gradient-to-br from-primary to-primary-container text-white px-8 py-4 rounded-xl font-bold shadow-lg shadow-primary/20 hover:scale-[1.02] active:scale-95 transition-all cursor-not-allowed opacity-80" title="Use the + buttons below to onboard directly">
            <span className="material-symbols-outlined">person_add</span>
            <span>ONBOARD BELOW</span>
          </button>
        </div>
      </div>

      {/* Directory Grid */}
      <div className="grid grid-cols-1 xl:grid-cols-2 gap-8">
        <DepartmentSection title="Software Engineering" colorClass="bg-primary" data={swEng} />
        <DepartmentSection title="Strategic Delivery" colorClass="bg-secondary" data={stratDel} />
        <DepartmentSection title="Business Intelligence" colorClass="bg-tertiary" data={busInt} />
        <DepartmentSection title="External Liaisons" colorClass="bg-slate-400" data={extLia} />
      </div>

      {/* Overlapping Action Detail Card (Kinetic Morph style) */}
      <div className="mt-16 relative">
        <div className="bg-surface-container-high rounded-3xl p-10 overflow-hidden relative">
          <div className="absolute top-0 right-0 w-64 h-64 bg-primary-container/10 blur-3xl -mr-20 -mt-20 rounded-full"></div>
          <div className="flex flex-col lg:flex-row items-center gap-12 relative z-10">
            <div className="flex-1">
              <h4 className="font-headline font-black text-3xl tracking-tighter mb-4 text-on-surface">Personnel Capacity <br/>Real-time Visualization</h4>
              <p className="text-on-surface-variant leading-relaxed mb-8">
                Our transformational engine automatically balances workloads across departments to prevent engineer burnout and optimize output delivery.
              </p>
              <div className="grid grid-cols-2 gap-4">
                <div className="bg-surface-container-lowest p-4 rounded-xl shadow-sm">
                  <span className="text-primary font-black text-2xl block">82%</span>
                  <span className="text-[10px] uppercase font-bold text-slate-400 tracking-widest">Avg Utilization</span>
                </div>
                <div className="bg-surface-container-lowest p-4 rounded-xl shadow-sm">
                  <span className="text-primary font-black text-2xl block">4.2</span>
                  <span className="text-[10px] uppercase font-bold text-slate-400 tracking-widest">Active Velocity</span>
                </div>
              </div>
            </div>
            <div className="flex-shrink-0 w-full lg:w-96 h-64 bg-slate-900 rounded-2xl shadow-2xl relative overflow-hidden flex items-center justify-center">
              <div className="text-center">
                <span className="material-symbols-outlined text-orange-500 text-6xl mb-4">analytics</span>
                <p className="text-slate-500 font-mono text-[10px] tracking-widest">GENERATING DATA MESH...</p>
              </div>
              <div className="absolute inset-0 opacity-10 pointer-events-none">
                <div className="h-full w-px bg-white absolute left-1/4"></div>
                <div className="h-full w-px bg-white absolute left-2/4"></div>
                <div className="h-full w-px bg-white absolute left-3/4"></div>
                <div className="w-full h-px bg-white absolute top-1/4"></div>
                <div className="w-full h-px bg-white absolute top-2/4"></div>
                <div className="w-full h-px bg-white absolute top-3/4"></div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </DashboardLayout>
  );
}
