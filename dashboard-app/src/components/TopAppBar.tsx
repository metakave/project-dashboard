import React from "react";

export function TopAppBar() {
  return (
    <header className="fixed top-0 right-0 left-72 z-30 bg-slate-900/80 backdrop-blur-xl h-20 px-8 flex justify-between items-center shadow-2xl shadow-black/10 font-manrope antialiased tracking-tight">
      <div className="flex items-center gap-8">
        <h2 className="text-2xl font-black tracking-tighter text-white">Executive Architect</h2>
        <nav className="hidden lg:flex items-center gap-6">
          <a className="text-orange-500 font-bold border-b-2 border-orange-500 pb-1" href="#">Overview</a>
          <a className="text-slate-400 hover:text-slate-100 transition-colors" href="#">Reports</a>
          <a className="text-slate-400 hover:text-slate-100 transition-colors" href="#">Team</a>
        </nav>
      </div>
      <div className="flex items-center gap-4">
        <div className="relative group">
          <div className="absolute inset-y-0 left-3 flex items-center pointer-events-none text-slate-500">
            <span className="material-symbols-outlined text-sm">search</span>
          </div>
          <input className="bg-white/5 border-none rounded-full py-2 pl-10 pr-4 text-sm text-white focus:ring-2 focus:ring-orange-500 w-64 transition-all outline-none" placeholder="Global search..." type="text" />
        </div>
        <div className="flex items-center gap-2">
          <button className="p-2 text-slate-400 hover:bg-white/5 rounded-full transition-all active:scale-95">
            <span className="material-symbols-outlined">notifications</span>
          </button>
          <button className="p-2 text-slate-400 hover:bg-white/5 rounded-full transition-all active:scale-95">
            <span className="material-symbols-outlined">settings</span>
          </button>
          <div className="h-10 w-10 rounded-full overflow-hidden border-2 border-orange-500/30 ml-2">
            <img alt="Executive User Profile" src="https://lh3.googleusercontent.com/aida-public/AB6AXuC6qrghcTpnRgI3mk5mkDeQ-AwRe4lenc9jtE__qxH3TVh_fjO3y1AvpeH2UQwYczCOIjPgBauvgG6XE72b9DOZ44pngosb_GU81mLpyt0IdDMH95zeYBRuYUKBo0VU6cldil8Z6Ss7lvYz8qwS5290otWURN_hTu0PeLnaBAc6FhMSZ0cmAMlF1Cg84VEocbZzIAkrYt71naPvWlwO5pX2tHWnKYAZoHsg5h4aFls8owblae5kVU0tYTOKZ0bdcPKmpsn-qywLtKk" />
          </div>
        </div>
      </div>
    </header>
  );
}
