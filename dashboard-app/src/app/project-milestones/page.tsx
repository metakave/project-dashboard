import { DashboardLayout } from "@/components/DashboardLayout";

export default function ProjectMilestones() {
  return (
    <DashboardLayout>
      <section className="px-12 py-12">
        {/* Page Header */}
        <div className="flex justify-between items-end mb-16">
          <div>
            <span className="text-primary font-extrabold tracking-widest uppercase text-xs">Dynamic Progress Tracking</span>
            <h3 className="text-on-background text-5xl font-black tracking-tighter mt-2 leading-tight">Project <span className="text-transparent bg-clip-text kinetic-gradient">Milestones</span></h3>
            <p className="text-tertiary body-lg mt-4 max-w-xl">Real-time transformation axis for Enterprise Infrastructure Phase 4. Tracking critical paths and executive achievements.</p>
          </div>
          <div className="flex gap-4">
            <div className="bg-surface-container-low px-6 py-4 rounded-xl flex items-center gap-4">
              <div className="text-right">
                <p className="text-[10px] uppercase font-bold text-tertiary">Current Velocity</p>
                <p className="text-2xl font-black text-on-surface">84%</p>
              </div>
              <div className="w-12 h-12 rounded-full border-4 border-primary-container flex items-center justify-center">
                <span className="material-symbols-outlined text-primary text-xl" style={{ fontVariationSettings: "'FILL' 1" }}>bolt</span>
              </div>
            </div>
          </div>
        </div>

        {/* Kinetic Timeline View */}
        <div className="relative min-h-[600px]">
          {/* Main Timeline Track (Transformational Axis) */}
          <div className="absolute left-1/2 top-0 bottom-0 w-1 -translate-x-1/2 bg-surface-container-highest">
            <div className="absolute top-0 w-full bg-gradient-to-b from-primary via-primary-container to-secondary-container h-[70%]"></div>
          </div>

          {/* Milestone Item 01 (Left Side - Completed) */}
          <div className="relative z-10 grid grid-cols-2 gap-24 mb-32 items-center">
            <div className="flex justify-end text-right">
              <div className="max-w-md">
                <span className="bg-surface-container-highest text-tertiary px-3 py-1 rounded-full text-[10px] font-bold uppercase tracking-wider">Completed Jan 12</span>
                <h4 className="text-2xl font-bold text-on-surface mt-3">Strategic Alignment Phase</h4>
                <p className="text-tertiary mt-2">Executive buy-in secured for multi-region deployment. Architecture blueprints approved by CTO council.</p>
                <div className="flex justify-end gap-2 mt-4">
                  <span className="w-8 h-8 rounded-full bg-orange-100 flex items-center justify-center text-primary">
                    <span className="material-symbols-outlined text-sm" style={{ fontVariationSettings: "'FILL' 1" }}>verified</span>
                  </span>
                  <span className="w-8 h-8 rounded-full bg-orange-100 flex items-center justify-center text-primary">
                    <span className="material-symbols-outlined text-sm" style={{ fontVariationSettings: "'FILL' 1" }}>groups</span>
                  </span>
                </div>
              </div>
            </div>
            {/* Center Point */}
            <div className="absolute left-1/2 -translate-x-1/2 flex flex-col items-center">
              <div className="w-8 h-8 rounded-full kinetic-gradient flex items-center justify-center shadow-lg shadow-orange-500/40 ring-8 ring-white">
                <span className="material-symbols-outlined text-white text-base" style={{ fontVariationSettings: "'FILL' 1" }}>check</span>
              </div>
            </div>
            <div>
              <div className="w-64 h-40 rounded-xl overflow-hidden shadow-xl rotate-3 bg-surface-container-high p-1">
                <img alt="Office board meeting" className="w-full h-full object-cover rounded-lg" src="https://lh3.googleusercontent.com/aida-public/AB6AXuDOUf_P_nIQlLQ33F91NhHNOsraoR-M5w5-KIvmrPLXNI04lmZEfumn1iFNpM7XURORa_MqC56F7gXmCgG2Y6mUir5jpKHTvjJWG8tHcuefrbZ3i7clw5-gj8YFfIQtt-RybbXr4BzBnJ8yR8c1ddp0tnPaSMZniBHmgdR55BGgn43-X2WaI6aSYk9284tOC5_k0nrUhdV0YDXiRBzRdAFsgQYhkpYNzRJ9pdmYX5uv72csTxmW_obIYxpgkh2GNIzoPkIvU0-XFoY" />
              </div>
            </div>
          </div>

          {/* Milestone Item 02 (Right Side - Current) */}
          <div className="relative z-10 grid grid-cols-2 gap-24 mb-32 items-center">
            <div className="order-2">
              <div className="max-w-md">
                <span className="kinetic-gradient text-white px-3 py-1 rounded-full text-[10px] font-bold uppercase tracking-wider">In Progress - 65%</span>
                <h4 className="text-2xl font-bold text-on-surface mt-3">Infrastructure Hardening</h4>
                <p className="text-tertiary mt-2">Implementing zero-trust security layers across distributed nodes. Latency tests pending for EMEA clusters.</p>
                <div className="mt-6 p-4 bg-surface-container rounded-xl flex items-center gap-4">
                  <div className="flex -space-x-3">
                    <img alt="Team member" className="w-10 h-10 rounded-full border-2 border-white object-cover" src="https://lh3.googleusercontent.com/aida-public/AB6AXuCnO_cUuQba08R4f0gxs__K3y9gyerGlibY7catQA0-NLn95RYr5UpViuEvj4np8GCe7SMU95-OmsyE-RkGgSAXs4LloOkzMBwJEMGB1y0xkvOtho-ascCaz-9HDkYVxEGI1id4ejBtwGJhP3o96DweS_LOe7m5_LoIaBHBq8gBTowidS3UXHVm6hhNMUGf1FT2-Bc9BvXbiw7r0jRVxeLi6ko2RlM5d7J5xF8xq8jIIFqvSq75Hvs1e3eYAXAkjAKZhIlY-fW5S5w" />
                    <img alt="Team member" className="w-10 h-10 rounded-full border-2 border-white object-cover" src="https://lh3.googleusercontent.com/aida-public/AB6AXuAlcT-cfEiZZfW5YWFbml5AS8sz6sPKfTtQVGQWCzsiyVetukYR0xPPyYitWVJqeJKAuTCHhY0LDh04__BlvZ1fish95TEISCHJMIzbd2XxftQh6ZHf-6VNQHdcRyETb-Yn0HN3Tp0vBX4Y4fzHrqWJg5nVXdpvtR-wOYGpNugDFhf98FHF9-MbFh-GUTRPOrGd5OP_9AgE9OuhlgictIzastOiu6pAWDpozdjlDFZ64EiLHFFdbHzNkJ554MsKBB5TOm_c5xA7ma0" />
                    <div className="w-10 h-10 rounded-full border-2 border-white bg-secondary-container flex items-center justify-center text-[10px] font-bold text-on-secondary-container">+4</div>
                  </div>
                  <button className="ml-auto text-primary font-bold text-sm flex items-center gap-1 hover:underline">
                    View Tickets <span className="material-symbols-outlined text-sm">arrow_forward</span>
                  </button>
                </div>
              </div>
            </div>
            {/* Center Point */}
            <div className="absolute left-1/2 -translate-x-1/2 flex flex-col items-center">
              <div className="w-12 h-12 rounded-full kinetic-gradient flex items-center justify-center shadow-2xl shadow-orange-500/50 ring-[12px] ring-surface ring-opacity-100">
                <span className="material-symbols-outlined text-white text-2xl" style={{ fontVariationSettings: "'FILL' 1" }}>engineering</span>
              </div>
              <div className="w-0.5 h-16 bg-primary-container mt-2 animate-pulse"></div>
            </div>
            <div className="order-1 flex justify-end">
              <div className="w-72 h-48 rounded-2xl bg-surface-container-low shadow-2xl p-6 -rotate-3 border border-orange-200/20 backdrop-blur-md">
                <div className="flex justify-between items-start mb-6">
                  <span className="material-symbols-outlined text-primary text-3xl">terminal</span>
                  <span className="text-[10px] font-black text-primary bg-primary/10 px-2 py-0.5 rounded">V2.4.1</span>
                </div>
                <div className="space-y-3">
                  <div className="h-2 w-full bg-surface-container-highest rounded-full overflow-hidden">
                    <div className="h-full bg-primary w-[65%]"></div>
                  </div>
                  <div className="h-2 w-3/4 bg-surface-container-highest rounded-full"></div>
                  <div className="h-2 w-1/2 bg-surface-container-highest rounded-full"></div>
                </div>
              </div>
            </div>
          </div>

          {/* Milestone Item 03 (Left Side - Upcoming) */}
          <div className="relative z-10 grid grid-cols-2 gap-24 items-center">
            <div className="flex justify-end text-right">
              <div className="max-w-md opacity-60">
                <span className="bg-surface-container-high text-tertiary px-3 py-1 rounded-full text-[10px] font-bold uppercase tracking-wider">Scheduled Q3</span>
                <h4 className="text-2xl font-bold text-on-surface mt-3">Global Migration Wave</h4>
                <p className="text-tertiary mt-2">The final transition of legacy workloads to the new architected core. High-risk executive window.</p>
              </div>
            </div>
            {/* Center Point */}
            <div className="absolute left-1/2 -translate-x-1/2 flex flex-col items-center">
              <div className="w-8 h-8 rounded-full bg-surface-container-highest flex items-center justify-center shadow shadow-black/5 ring-8 ring-white">
                <span className="material-symbols-outlined text-tertiary text-base">rocket_launch</span>
              </div>
            </div>
            <div>
              <div className="w-64 h-40 rounded-xl bg-surface-container-low flex items-center justify-center border-2 border-dashed border-tertiary/20 rotate-6">
                <span className="material-symbols-outlined text-tertiary-container text-5xl">lock_clock</span>
              </div>
            </div>
          </div>
        </div>

        {/* Kinetic Achievement Bento Grid */}
        <div className="mt-32">
          <h5 className="text-2xl font-black text-on-surface mb-8">Executive Achievement Badges</h5>
          <div className="grid grid-cols-4 gap-6">
            {/* Badge 1 */}
            <div className="bg-surface-container-lowest p-8 rounded-[2rem] rounded-tr-none shadow-xl shadow-black/[0.03] border border-orange-100/30">
              <div className="w-14 h-14 rounded-2xl kinetic-gradient flex items-center justify-center text-white mb-6 rotate-3">
                <span className="material-symbols-outlined text-3xl" style={{ fontVariationSettings: "'FILL' 1" }}>speed</span>
              </div>
              <h6 className="font-bold text-lg mb-2">Efficiency Lead</h6>
              <p className="text-tertiary text-sm leading-relaxed">Reduced deployment latency by 45% in European clusters.</p>
            </div>
            {/* Badge 2 */}
            <div className="bg-slate-900 p-8 rounded-[2rem] rounded-bl-none shadow-2xl">
              <div className="w-14 h-14 rounded-2xl bg-secondary flex items-center justify-center text-white mb-6 -rotate-3">
                <span className="material-symbols-outlined text-3xl" style={{ fontVariationSettings: "'FILL' 1" }}>security</span>
              </div>
              <h6 className="font-bold text-lg mb-2 text-white">Fortress Guard</h6>
              <p className="text-slate-400 text-sm leading-relaxed">Zero security incidents during initial data migration waves.</p>
            </div>
            {/* Badge 3 */}
            <div className="bg-surface-container-lowest p-8 rounded-[2rem] rounded-tl-none shadow-xl shadow-black/[0.03] border border-orange-100/30">
              <div className="w-14 h-14 rounded-2xl bg-orange-100 flex items-center justify-center text-primary mb-6">
                <span className="material-symbols-outlined text-3xl" style={{ fontVariationSettings: "'FILL' 1" }}>account_balance</span>
              </div>
              <h6 className="font-bold text-lg mb-2">Budget Master</h6>
              <p className="text-tertiary text-sm leading-relaxed">Infrastructure costs maintained 12% under original forecast.</p>
            </div>
            {/* Badge 4 */}
            <div className="bg-secondary-container/20 p-8 rounded-[2rem] rounded-br-none border-2 border-white shadow-lg">
              <div className="w-14 h-14 rounded-2xl bg-white flex items-center justify-center text-secondary mb-6 rotate-6 shadow-sm">
                <span className="material-symbols-outlined text-3xl" style={{ fontVariationSettings: "'FILL' 1" }}>auto_awesome</span>
              </div>
              <h6 className="font-bold text-lg mb-2 text-on-secondary-container">Morph Expert</h6>
              <p className="text-on-secondary-container/70 text-sm leading-relaxed">Successfully adapted 4 core modules to kinetic style.</p>
            </div>
          </div>
        </div>

        {/* Upcoming Sprints Ticker */}
        <div className="mt-20 overflow-hidden bg-surface-container rounded-3xl p-8 relative">
          <div className="absolute top-0 right-0 w-32 h-32 bg-primary/5 rounded-full -translate-y-12 translate-x-12"></div>
          <div className="flex items-center gap-8 no-scrollbar overflow-x-auto">
            <div className="flex-shrink-0">
              <p className="text-[10px] font-black uppercase tracking-tighter text-primary">Priority Sequence</p>
              <h6 className="text-xl font-bold">Upcoming Work</h6>
            </div>
            <div className="h-10 w-px bg-tertiary/20"></div>
            <div className="flex gap-4">
              <div className="bg-surface-container-lowest px-6 py-4 rounded-2xl flex items-center gap-4 border border-outline-variant/10 shadow-sm whitespace-nowrap">
                <div className="w-2 h-2 rounded-full bg-error"></div>
                <span className="font-bold text-sm">Cluster Re-indexing</span>
                <span className="text-xs text-tertiary">Due tomorrow</span>
              </div>
              <div className="bg-surface-container-lowest px-6 py-4 rounded-2xl flex items-center gap-4 border border-outline-variant/10 shadow-sm whitespace-nowrap">
                <div className="w-2 h-2 rounded-full bg-secondary-container"></div>
                <span className="font-bold text-sm">UI Polish: Dark Mode</span>
                <span className="text-xs text-tertiary">Next week</span>
              </div>
              <div className="bg-surface-container-lowest px-6 py-4 rounded-2xl flex items-center gap-4 border border-outline-variant/10 shadow-sm whitespace-nowrap">
                <div className="w-2 h-2 rounded-full bg-tertiary"></div>
                <span className="font-bold text-sm">API Documentation</span>
                <span className="text-xs text-tertiary">Aug 20</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Contextual FAB (Only if relevant to main task) */}
      <div className="fixed bottom-8 right-8 z-50">
        <button className="w-16 h-16 rounded-full kinetic-gradient text-white shadow-2xl shadow-orange-500/50 flex items-center justify-center group active:scale-90 transition-all">
          <span className="material-symbols-outlined text-3xl transition-transform group-hover:rotate-90">add</span>
        </button>
      </div>
    </DashboardLayout>
  );
}
