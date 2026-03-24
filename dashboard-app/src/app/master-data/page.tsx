import { DashboardLayout } from "@/components/DashboardLayout";
import { createClient, createResource, deleteClient } from "@/actions/master-data";
import { deletePersonnel } from "@/actions/personnel";
import { PrismaClient } from "@prisma/client";
import Link from "next/link";
import { DeleteButton } from "@/components/DeleteButton";

const prisma = new PrismaClient();

export default async function MasterDataPage({
  searchParams,
}: {
  searchParams: Promise<{ tab?: string }>;
}) {
  const { tab } = await searchParams;
  const activeTab = tab || "clients";
  
  const personnel: any[] = await prisma.personnel.findMany({
    orderBy: { createdAt: "desc" },
  });

  const clients: any[] = await prisma.client.findMany({
    orderBy: { createdAt: "desc" },
  });

  return (
    <DashboardLayout>
      <div className="space-y-10 animate-in fade-in duration-700">
        {/* Header section with Tabs */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
          <div className="flex flex-col gap-2">
            <h2 className="text-3xl font-headline font-black tracking-tighter text-white uppercase italic">
              Master Data <span className="text-primary">Matrix</span>
            </h2>
            <p className="text-slate-500 text-sm font-label tracking-widest uppercase">
              Centralized Governance for Stakeholders & Resources
            </p>
          </div>

          <div className="flex bg-slate-900/40 p-1 rounded-2xl border border-white/5 backdrop-blur-md">
            <Link
              href="/master-data?tab=clients"
              className={`px-6 py-2 rounded-xl text-xs font-bold uppercase tracking-widest transition-all ${
                activeTab === "clients"
                  ? "bg-primary text-white shadow-lg shadow-primary/20"
                  : "text-slate-400 hover:text-white hover:bg-white/5"
              }`}
            >
              Clients
            </Link>
            <Link
              href="/master-data?tab=resources"
              className={`px-6 py-2 rounded-xl text-xs font-bold uppercase tracking-widest transition-all ${
                activeTab === "resources"
                  ? "bg-secondary text-white shadow-lg shadow-secondary/20"
                  : "text-slate-400 hover:text-white hover:bg-white/5"
              }`}
            >
              Resources
            </Link>
            <Link
              href="/master-data?tab=teams"
              className={`px-6 py-2 rounded-xl text-xs font-bold uppercase tracking-widest transition-all ${
                activeTab === "teams"
                  ? "bg-orange-600 text-white shadow-lg shadow-orange-900/20"
                  : "text-slate-400 hover:text-white hover:bg-white/5"
              }`}
            >
              Teams
            </Link>
          </div>
        </div>

        <div className="min-h-[600px]">
          {activeTab === "clients" && (
            <div className="space-y-12 animate-in slide-in-from-bottom-4 duration-500">
              {/* New Client Form */}
              <div className="max-w-4xl backdrop-blur-xl bg-slate-900/60 p-8 rounded-3xl border border-white/5 shadow-2xl relative overflow-hidden group">
                <div className="absolute top-0 left-0 w-1 h-full bg-gradient-to-b from-primary to-transparent opacity-50"></div>
                <div className="flex items-center gap-4 mb-8">
                  <div className="w-12 h-12 rounded-2xl bg-primary/10 flex items-center justify-center border border-primary/20">
                    <span className="material-symbols-outlined text-primary">business</span>
                  </div>
                  <div>
                    <h3 className="text-xl font-headline font-bold text-white tracking-tight">New Client Architecture</h3>
                    <p className="text-slate-500 text-xs">Register a new enterprise partner</p>
                  </div>
                </div>

                <form action={createClient} className="space-y-5">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                    <div className="space-y-4">
                      <div className="space-y-2">
                        <label className="text-[10px] font-bold uppercase tracking-widest text-slate-400 ml-1">Client Name</label>
                        <input 
                          name="name" 
                          required 
                          placeholder="Global Systems Inc." 
                          className="w-full bg-slate-950/50 border border-white/5 rounded-xl px-4 py-3 text-white placeholder:text-slate-700 focus:outline-none focus:ring-2 focus:ring-primary/40 transition-all font-medium"
                        />
                      </div>
                      <div className="space-y-2">
                        <label className="text-[10px] font-bold uppercase tracking-widest text-slate-400 ml-1">Office Address</label>
                        <textarea 
                          name="address" 
                          required 
                          placeholder="Floor 12, Tech Tower, Silicon Valley" 
                          className="w-full bg-slate-950/50 border border-white/5 rounded-xl px-4 py-3 text-white placeholder:text-slate-700 focus:outline-none focus:ring-2 focus:ring-primary/40 transition-all font-medium h-24 resize-none"
                        />
                      </div>
                    </div>
                    <div className="space-y-4">
                      <div className="grid grid-cols-2 gap-4">
                        <div className="space-y-2">
                          <label className="text-[10px] font-bold uppercase tracking-widest text-slate-400 ml-1">Contact Person</label>
                          <input 
                            name="contactPerson" 
                            required 
                            placeholder="John Doe" 
                            className="w-full bg-slate-950/50 border border-white/5 rounded-xl px-4 py-3 text-white placeholder:text-slate-700 focus:outline-none focus:ring-2 focus:ring-primary/40 transition-all font-medium"
                          />
                        </div>
                        <div className="space-y-2">
                          <label className="text-[10px] font-bold uppercase tracking-widest text-slate-400 ml-1">Designation</label>
                          <input 
                            name="designation" 
                            required 
                            placeholder="Account Manager" 
                            className="w-full bg-slate-950/50 border border-white/5 rounded-xl px-4 py-3 text-white placeholder:text-slate-700 focus:outline-none focus:ring-2 focus:ring-primary/40 transition-all font-medium"
                          />
                        </div>
                      </div>
                      <div className="space-y-2">
                        <label className="text-[10px] font-bold uppercase tracking-widest text-slate-400 ml-1">Phone Number</label>
                        <input 
                          name="phone" 
                          required 
                          placeholder="+1 (555) 000-0000" 
                          className="w-full bg-slate-950/50 border border-white/5 rounded-xl px-4 py-3 text-white placeholder:text-slate-700 focus:outline-none focus:ring-2 focus:ring-primary/40 transition-all font-medium"
                        />
                      </div>
                    </div>
                  </div>

                  <button type="submit" className="w-full bg-primary hover:bg-primary-container text-white font-bold py-4 rounded-xl mt-4 shadow-lg shadow-primary/20 hover:scale-[1.01] active:translate-y-0.5 transition-all flex items-center justify-center gap-2">
                    <span className="material-symbols-outlined text-sm">save_as</span>
                    Initialize Client Data
                  </button>
                </form>
              </div>

              {/* Clients Registry */}
              <div className="space-y-6">
                <div className="flex items-center gap-3 px-2">
                  <div className="w-1.5 h-6 bg-primary rounded-full"></div>
                  <h4 className="font-headline font-extrabold text-xl tracking-tight text-white uppercase">Client Registry</h4>
                </div>
                
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                  {clients.map(client => (
                    <div key={client.id} className="backdrop-blur-xl bg-slate-900/40 p-6 rounded-2xl border border-white/5 shadow-xl hover:border-primary/30 transition-all group relative">
                      <div className="absolute top-4 right-4 flex items-center gap-2">
                         <DeleteButton id={client.id} onDelete={deleteClient} />
                      </div>
                      <h5 className="text-white font-bold text-lg mb-1">{client.name}</h5>
                      <p className="text-primary text-[10px] font-bold uppercase tracking-widest mb-4">{client.contactPerson} &bull; {client.designation}</p>
                      
                      <div className="space-y-2 pt-4 border-t border-white/5">
                        <div className="flex items-start gap-2">
                          <span className="material-symbols-outlined text-sm text-slate-500 mt-0.5">location_on</span>
                          <span className="text-slate-400 text-xs leading-relaxed">{client.address}</span>
                        </div>
                        <div className="flex items-center gap-2">
                          <span className="material-symbols-outlined text-sm text-slate-500">call</span>
                          <span className="text-slate-300 text-xs font-mono">{client.phone}</span>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>

                {clients.length === 0 && (
                  <div className="py-20 text-center border-2 border-dashed border-white/5 rounded-3xl">
                    <p className="text-slate-600 font-bold uppercase tracking-widest text-xs">No project partners currently registered</p>
                  </div>
                )}
              </div>
            </div>
          )}

          {activeTab === "resources" && (
            <div className="max-w-2xl animate-in slide-in-from-bottom-4 duration-500">
              {/* New Resource Form */}
              <div className="backdrop-blur-xl bg-slate-900/60 p-8 rounded-3xl border border-white/5 shadow-2xl relative overflow-hidden group">
                <div className="absolute top-0 left-0 w-1 h-full bg-gradient-to-b from-secondary to-transparent opacity-50"></div>
                <div className="flex items-center gap-4 mb-8">
                  <div className="w-12 h-12 rounded-2xl bg-secondary/10 flex items-center justify-center border border-secondary/20">
                    <span className="material-symbols-outlined text-secondary">group_add</span>
                  </div>
                  <div>
                    <h3 className="text-xl font-headline font-bold text-white tracking-tight">Enterprise Resource Entry</h3>
                    <p className="text-slate-500 text-xs">Onboard new personnel to the ecosystem</p>
                  </div>
                </div>

                <form action={createResource} className="space-y-5">
                  <div className="grid grid-cols-1 gap-5">
                    <div className="space-y-2">
                      <label className="text-[10px] font-bold uppercase tracking-widest text-slate-400 ml-1">Full Name</label>
                      <input 
                        name="name" 
                        required 
                        placeholder="Sarah Miller" 
                        className="w-full bg-slate-950/50 border border-white/5 rounded-xl px-4 py-3 text-white placeholder:text-slate-700 focus:outline-none focus:ring-2 focus:ring-secondary/40 transition-all font-medium"
                      />
                    </div>
                    <div className="grid grid-cols-2 gap-4">
                      <div className="space-y-2">
                        <label className="text-[10px] font-bold uppercase tracking-widest text-slate-400 ml-1">Current Designation</label>
                        <input 
                          name="designation" 
                          required 
                          placeholder="Senior Architect" 
                          className="w-full bg-slate-950/50 border border-white/5 rounded-xl px-4 py-3 text-white placeholder:text-slate-700 focus:outline-none focus:ring-2 focus:ring-secondary/40 transition-all font-medium"
                        />
                      </div>
                      <div className="space-y-2">
                        <label className="text-[10px] font-bold uppercase tracking-widest text-slate-400 ml-1">Organizational Role</label>
                        <select 
                          name="role" 
                          required 
                          className="w-full bg-slate-950/50 border border-white/5 rounded-xl px-4 py-3 text-white placeholder:text-slate-700 focus:outline-none focus:ring-2 focus:ring-secondary/40 transition-all font-medium appearance-none"
                        >
                          <option value="Lead Engineer">Lead Engineer</option>
                          <option value="Senior Developer">Senior Developer</option>
                          <option value="Project Manager">Project Manager</option>
                          <option value="QA Specialist">QA Specialist</option>
                          <option value="UI/UX Designer">UI/UX Designer</option>
                        </select>
                      </div>
                    </div>
                    <div className="space-y-2">
                      <label className="text-[10px] font-bold uppercase tracking-widest text-slate-400 ml-1">Contact Phone</label>
                      <input 
                        name="phone" 
                        required 
                        placeholder="+880 1XXX-XXXXXX" 
                        className="w-full bg-slate-950/50 border border-white/5 rounded-xl px-4 py-3 text-white placeholder:text-slate-700 focus:outline-none focus:ring-2 focus:ring-secondary/40 transition-all font-medium"
                      />
                    </div>
                  </div>

                  <button type="submit" className="w-full bg-secondary hover:bg-secondary-container text-white font-bold py-4 rounded-xl mt-4 shadow-lg shadow-secondary/20 hover:scale-[1.01] active:translate-y-0.5 transition-all flex items-center justify-center gap-2">
                    <span className="material-symbols-outlined text-sm">person_add_alt</span>
                    Finalize Resource Profile
                  </button>
                </form>
              </div>
            </div>
          )}

          {activeTab === "teams" && (
            <div className="space-y-6 animate-in slide-in-from-bottom-4 duration-500">
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
                {personnel.map((p) => (
                  <div key={p.id} className="backdrop-blur-xl bg-slate-900/40 p-6 rounded-2xl border border-white/5 shadow-xl hover:border-orange-500/30 transition-all group relative">
                    <div className="flex items-start justify-between mb-4">
                      <div className="flex items-center gap-4">
                        <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-slate-800 to-slate-900 flex items-center justify-center border border-white/10 text-orange-500 font-black text-xl">
                          {p.name.charAt(0)}
                        </div>
                        <div>
                          <h4 className="text-white font-bold tracking-tight">{p.name}</h4>
                          <p className="text-orange-500 text-[10px] uppercase font-bold tracking-widest leading-none mt-1">
                            {p.role}
                          </p>
                        </div>
                      </div>
                      <DeleteButton id={p.id} onDelete={deletePersonnel} className="opacity-0 group-hover:opacity-100" />
                    </div>
                    
                    <div className="space-y-3 pt-4 border-t border-white/5">
                      <div className="flex items-center justify-between">
                        <span className="text-slate-500 text-[10px] uppercase font-bold tracking-wider">Designation</span>
                        <span className="text-slate-300 text-xs font-medium">{p.designation}</span>
                      </div>
                      <div className="flex items-center justify-between">
                        <span className="text-slate-500 text-[10px] uppercase font-bold tracking-wider">Department</span>
                        <span className="text-slate-300 text-xs font-medium">{p.department}</span>
                      </div>
                      <div className="flex items-center justify-between">
                        <span className="text-slate-500 text-[10px] uppercase font-bold tracking-wider">Contact</span>
                        <span className="text-orange-400 text-xs font-mono">{p.phone || "N/A"}</span>
                      </div>
                    </div>
                  </div>
                ))}
              </div>

              {personnel.length === 0 && (
                <div className="flex flex-col items-center justify-center py-20 text-slate-500 border-2 border-dashed border-white/5 rounded-3xl">
                  <span className="material-symbols-outlined text-4xl mb-2">person_off</span>
                  <p className="text-sm uppercase tracking-widest font-bold">No active resources found in the matrix</p>
                </div>
              )}
            </div>
          )}
        </div>
      </div>
    </DashboardLayout>
  );
}
