import Link from "next/link";

export function SideNavBar() {
  return (
    <aside className="h-screen w-72 fixed left-0 top-0 z-40 bg-slate-900 dark:bg-slate-950 shadow-[10px_0_30px_rgba(0,0,0,0.2)] flex flex-col py-8 gap-2 font-manrope font-medium text-sm">
      <div className="px-8 mb-10 flex items-center gap-3">
        <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-orange-500 to-orange-700 flex items-center justify-center shadow-lg shadow-orange-900/40">
          <span className="material-symbols-outlined text-white" style={{ fontVariationSettings: "'FILL' 1" }}>architecture</span>
        </div>
        <div>
          <h1 className="text-orange-500 font-extrabold uppercase tracking-widest text-xs">Architect Portal</h1>
          <p className="text-slate-500 text-[10px] uppercase tracking-tighter">Enterprise Management</p>
        </div>
      </div>
      <nav className="flex-1 space-y-1">
        <Link href="/executive-dashboard" className="bg-gradient-to-r from-orange-600 to-orange-400 text-white rounded-r-full py-3 px-6 shadow-lg shadow-orange-900/20 flex items-center gap-4 mx-2">
          <span className="material-symbols-outlined">dashboard</span>
          Executive Overview
        </Link>
        <Link href="/project-directory" className="text-slate-400 hover:text-orange-300 py-3 px-6 transition-all flex items-center gap-4 hover:translate-x-1 duration-300">
          <span className="material-symbols-outlined">folder_shared</span>
          Project Directory
        </Link>
        <Link href="/project-milestones" className="text-slate-400 hover:text-orange-300 py-3 px-6 transition-all flex items-center gap-4 hover:translate-x-1 duration-300">
          <span className="material-symbols-outlined">event_available</span>
          Project Milestones
        </Link>
        <Link href="/financial-health" className="text-slate-400 hover:text-orange-300 py-3 px-6 transition-all flex items-center gap-4 hover:translate-x-1 duration-300">
          <span className="material-symbols-outlined">payments</span>
          Financial Health
        </Link>
        <Link href="/custom-dev" className="text-slate-400 hover:text-orange-300 py-3 px-6 transition-all flex items-center gap-4 hover:translate-x-1 duration-300">
          <span className="material-symbols-outlined">code</span>
          Custom Development
        </Link>
        <Link href="/master-data" className="text-slate-400 hover:text-orange-300 py-3 px-6 transition-all flex items-center gap-4 hover:translate-x-1 duration-300">
          <span className="material-symbols-outlined">database</span>
          Master Data
        </Link>
        <Link href="/update-admin" className="text-slate-400 hover:text-orange-300 py-3 px-6 transition-all flex items-center gap-4 hover:translate-x-1 duration-300">
          <span className="material-symbols-outlined">admin_panel_settings</span>
          Admin Portal
        </Link>
      </nav>
      <div className="px-6 mt-auto space-y-4">
        <Link href="/new-project" className="w-full bg-primary-container text-white font-bold py-4 rounded-xl shadow-xl shadow-orange-900/20 hover:scale-[1.02] active:scale-95 transition-all flex items-center justify-center gap-2">
          <span className="material-symbols-outlined">add_circle</span>
          Create Project
        </Link>
        <div className="pt-6 border-t border-slate-800 space-y-1">
          <Link href="#" className="text-slate-400 hover:text-orange-300 py-2 flex items-center gap-4 transition-all">
            <span className="material-symbols-outlined">help</span>
            Support
          </Link>
          <Link href="/login" className="text-slate-400 hover:text-orange-300 py-2 flex items-center gap-4 transition-all">
            <span className="material-symbols-outlined">logout</span>
            Sign Out
          </Link>
        </div>
      </div>
    </aside>
  );
}
