import { DashboardLayout } from "@/components/DashboardLayout";
import { PrismaClient } from "@prisma/client";

const prisma = new PrismaClient();

export const dynamic = "force-dynamic";

export default async function FinancialHealth() {
  const projects = await prisma.project.findMany({
    orderBy: { createdAt: "desc" }
  });

  const totalPortfolioValue = projects.reduce((acc: number, p: any) => acc + (p.totalValue || 0), 0);
  const totalBurn = projects.reduce((acc: number, p: any) => acc + ((p.totalValue || 0) * (p.progress / 100)), 0);
  const burnPercentage = totalPortfolioValue > 0 ? (totalBurn / totalPortfolioValue) * 100 : 0;

  const formatCurrency = (amount: number, currency: string = "BDT") => {
    const symbol = currency === 'USD' ? '$' : currency === 'EUR' ? '€' : currency === 'AUD' ? 'A$' : '৳';
    return `${symbol}${amount.toLocaleString()}`;
  };

  return (
    <DashboardLayout>
      <div className="pt-28 px-12 pb-20 max-w-7xl mx-auto">
        {/* Header Section */}
        <div className="flex justify-between items-end mb-12">
          <div>
            <span className="text-primary font-bold tracking-widest uppercase text-xs mb-2 block">Fiscal Q3 2024</span>
            <h2 className="text-4xl font-extrabold tracking-tight text-on-background">Financial Health</h2>
          </div>
          <div className="flex gap-4">
            <button className="px-6 py-3 rounded-xl bg-surface-container-highest text-on-surface font-semibold text-sm hover:shadow-inner transition-all">Download Audit</button>
            <button className="px-6 py-3 rounded-xl bg-gradient-to-br from-primary to-primary-container text-white font-bold text-sm shadow-lg shadow-primary/20 hover:scale-105 transition-all">Generate Forecast</button>
          </div>
        </div>

        {/* Bento Grid Financials */}
        <div className="grid grid-cols-12 gap-8 mb-12">
          {/* Large Revenue Card */}
          <div className="col-span-12 lg:col-span-7 rounded-[1.5rem_1.5rem_0_1.5rem] bg-slate-900 p-8 text-white relative overflow-hidden group">
            <div className="absolute -right-20 -top-20 w-64 h-64 bg-orange-500/10 rounded-full blur-3xl transition-transform group-hover:scale-150 duration-1000"></div>
            <div className="relative z-10 flex justify-between items-start mb-8">
              <div>
                <p className="text-slate-400 text-sm font-medium mb-1">Total Portfolio Value (BDT Eqv)</p>
                <h3 className="text-5xl font-black tracking-tighter">৳{totalPortfolioValue.toLocaleString()}</h3>
              </div>
              <span className="bg-emerald-500/20 text-emerald-400 px-3 py-1 rounded-full text-xs font-bold">+12.4% vs LY</span>
            </div>
            {/* Simple Bar Chart Placeholder */}
            <div className="relative z-10 flex items-end gap-1 h-32 mb-6">
              {[40, 60, 30, 80, 100, 70, 75].map((h, i) => (
                <div key={i} className={`w-full bg-slate-800 rounded-t-lg transition-all duration-500`} style={{ height: `${h}%`, backgroundColor: i === 4 ? '#f1732d' : '' }}></div>
              ))}
            </div>
            <div className="flex justify-between text-xs font-bold uppercase tracking-widest text-slate-500">
              <span>Jan</span><span>Feb</span><span>Mar</span><span>Apr</span><span>May</span><span>Jun</span><span>Jul</span>
            </div>
          </div>

          {/* Operating Margin Card */}
          <div className="col-span-12 lg:col-span-5 bg-surface-container-lowest rounded-xl p-8 flex flex-col justify-between shadow-2xl shadow-black/5">
            <div>
              <div className="flex justify-between items-start mb-6">
                <div className="w-12 h-12 bg-primary/10 rounded-xl flex items-center justify-center">
                  <span className="material-symbols-outlined text-primary" style={{ fontVariationSettings: "'FILL' 1" }}>analytics</span>
                </div>
              </div>
              <p className="text-tertiary font-bold text-sm mb-1">Portfolio Burn Rate</p>
              <h4 className="text-3xl font-extrabold text-on-surface">{burnPercentage.toFixed(1)}%</h4>
              <div className="mt-4 w-full bg-surface-container-high h-2 rounded-full overflow-hidden">
                <div className="bg-primary h-full" style={{ width: `${burnPercentage}%` }}></div>
              </div>
              <p className="text-[10px] text-tertiary mt-2 uppercase tracking-tight">Utilized Capital across active work orders</p>
            </div>
            <div className="mt-8 grid grid-cols-2 gap-4">
              <div className="bg-surface-container-low p-4 rounded-xl">
                <p className="text-[10px] uppercase font-bold text-tertiary">Total Burn</p>
                <p className="text-lg font-extrabold text-on-surface">৳{(totalBurn / 1000000).toFixed(1)}M</p>
              </div>
              <div className="bg-surface-container-low p-4 rounded-xl">
                <p className="text-[10px] uppercase font-bold text-tertiary">Active Projects</p>
                <p className="text-lg font-extrabold text-on-surface">{projects.length}</p>
              </div>
            </div>
          </div>
        </div>

        {/* Detailed Ledger Table Section */}
        <div className="bg-surface-container-lowest rounded-3xl p-8 shadow-2xl shadow-black/5">
          <div className="flex justify-between items-center mb-10">
            <h3 className="text-2xl font-black text-on-surface">Capital Allocation</h3>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full text-left">
              <thead>
                <tr className="text-tertiary font-black text-[10px] uppercase tracking-widest border-b border-surface-container-high">
                  <th className="pb-6 pl-2">Project Entity</th>
                  <th className="pb-6">Current Status</th>
                  <th className="pb-6">Work Order Value</th>
                  <th className="pb-6">Execution %</th>
                  <th className="pb-6 text-right pr-2">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-surface-container-low">
                {projects.length === 0 ? (
                  <tr>
                    <td colSpan={5} className="py-20 text-center text-slate-400 uppercase text-xs font-bold tracking-widest">No financial data available</td>
                  </tr>
                ) : (
                  projects.map((project: any) => (
                    <tr key={project.id} className="group hover:bg-surface-container-low transition-colors">
                      <td className="py-6 pl-2">
                        <div className="flex items-center gap-4">
                          <div className="w-10 h-10 rounded-lg overflow-hidden bg-slate-200 flex items-center justify-center">
                             <span className="material-symbols-outlined text-slate-400">payments</span>
                          </div>
                          <div>
                            <p className="font-bold text-on-surface">{project.name}</p>
                            <p className="text-xs text-tertiary">{project.client || "Institutional Partner"}</p>
                          </div>
                        </div>
                      </td>
                      <td className="py-6">
                        <span className={`px-3 py-1 rounded-full text-[10px] font-black uppercase ${
                          project.status === 'Live' ? 'bg-emerald-100 text-emerald-700' : 'bg-primary/10 text-primary'
                        }`}>
                          {project.status === 'Live' ? 'Active' : 'Allocated'}
                        </span>
                      </td>
                      <td className="py-6 font-bold text-on-surface">
                        {formatCurrency(project.totalValue, project.currency)}
                      </td>
                      <td className="py-6">
                        <div className="flex items-center gap-3">
                          <div className="w-24 bg-surface-container-high h-1.5 rounded-full">
                            <div className="bg-primary h-full" style={{ width: `${project.progress}%` }}></div>
                          </div>
                          <span className="text-xs font-bold text-tertiary">{project.progress}%</span>
                        </div>
                      </td>
                      <td className="py-6 text-right pr-2">
                        <button className="text-slate-400 hover:text-primary transition-colors"><span className="material-symbols-outlined">chevron_right</span></button>
                      </td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </DashboardLayout>
  );
}

