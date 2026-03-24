import { DashboardLayout } from "@/components/DashboardLayout";

export default function CustomDevelopment() {
  return (
    <DashboardLayout>
      <div className="pt-28 px-12 pb-20">
        {/* Header Section with Asymmetric Design */}
        <header className="mb-16 relative">
          <div className="absolute -left-8 top-0 w-1 h-24 kinetic-gradient rounded-full"></div>
          <h1 className="text-5xl font-black tracking-tight text-on-background mb-4">Custom Development</h1>
          <p className="text-tertiary text-lg max-w-2xl leading-relaxed">
            Track and manage bespoke architectural components across enterprise portfolios. Kinetic morphing assets are prioritized for transformation.
          </p>
          <div className="mt-10 flex gap-4">
            <div className="bg-surface-container-low px-6 py-4 rounded-xl flex items-center gap-4">
              <span className="text-3xl font-bold text-primary">24</span>
              <span className="text-xs font-bold uppercase tracking-widest text-tertiary">Active<br/>Developments</span>
            </div>
            <div className="bg-surface-container-low px-6 py-4 rounded-xl flex items-center gap-4">
              <span className="text-3xl font-bold text-secondary">89%</span>
              <span className="text-xs font-bold uppercase tracking-widest text-tertiary">Reuse<br/>Efficiency</span>
            </div>
          </div>
        </header>

        {/* Kinetic Bento Grid Layout */}
        <div className="grid grid-cols-12 gap-8">
          {/* Large Focus Card */}
          <div className="col-span-12 lg:col-span-8 rounded-[1.5rem_1.5rem_0_1.5rem] bg-surface-container-lowest p-8 shadow-sm relative overflow-hidden group">
            <div className="absolute top-0 right-0 w-64 h-64 bg-primary/5 rounded-full -mr-20 -mt-20 blur-3xl group-hover:bg-primary/10 transition-colors duration-500"></div>
            <div className="flex justify-between items-start mb-12 relative z-10">
              <div>
                <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-orange-100 text-orange-700 text-[10px] font-black uppercase tracking-widest mb-4">
                  <span className="w-1.5 h-1.5 rounded-full bg-orange-500 animate-pulse"></span>
                  Newly Developed
                </span>
                <h2 className="text-3xl font-bold text-on-background tracking-tight">Kinetic Facade Engine v4.2</h2>
              </div>
              <div className="flex -space-x-3">
                <img alt="Team Member" className="w-10 h-10 rounded-full border-2 border-white shadow-sm object-cover" src="https://lh3.googleusercontent.com/aida-public/AB6AXuCetxdfuqdoW_7ExhuawT5iX3D0OoJwj6jqu74H5qMVzKg8VbnGuxnCeIMFLKbh2aFL1HPW0N243q3BV0ixNkFWvtjne9EDwi5sgLeFR5XIz3H0U-3g1WVcGqCVBY0nakkq9Nxm2Z8Wvl4Uq9rZxtqiQK0CQL3gmo94qYAGYgu_FQ2iI61iY482gCZ3k4FB9G4OBLFo50sL7etcyMvY8HHlH6Geo0MeBBw1cHO_goDG7UldzFu3jP7IZCRPv1S0tIi_CkWOC8pQYhE" />
                <img alt="Team Member" className="w-10 h-10 rounded-full border-2 border-white shadow-sm object-cover" src="https://lh3.googleusercontent.com/aida-public/AB6AXuB4DlMysZs5CDXKXL-YxvtGf526VaX1LZmdLjlSEPambDUTNoz_DqobFVE7n3THnsbYYv2ts-GNj61iWH6tFzCkB4ludpBVWX-kiML90PMxxipweciEBs-RoxsU4Sq8TLJcVAeaARmDejaJMee6qwWbGa4Rnn_52agInoYQVctWav4UF7liiiE-zIKLFkYblIqB6hs5qdJvh_wtARqHo6P6eOr91yr-hm5VxlhV61YAyR_uywxXPLoMLBlHMI3V4koHntJoGTlzpVs" />
                <img alt="Team Member" className="w-10 h-10 rounded-full border-2 border-white shadow-sm object-cover" src="https://lh3.googleusercontent.com/aida-public/AB6AXuBbe6tXTlKs4U5BZ6wBzxSN-hERwvXi-v2nYBPgl3dkFhybMxdrpSSVjdgIwGSZf3vlfqDVSADd3JK9Q9i560HQgjs9Q_GknfpGJFNRkn12YTukC06dkjRhWLDCJF9SU3mp3nuWRo_RZ6Plb_UNVA_4XhxMqjkk66TX3ELzi1Q5xT7HQBT2dfbk7H3LLPfBCvea01dtCGtCcDCMFicVo8YxDyqZgxcl7VID7aCUC-NOzPCY9KLof4MKTerKU08unr818ncYMhebWcs" />
                <div className="w-10 h-10 rounded-full bg-surface-container-highest border-2 border-white flex items-center justify-center text-[10px] font-bold text-tertiary">+4</div>
              </div>
            </div>
            <div className="grid grid-cols-3 gap-8 relative z-10">
              <div className="space-y-1">
                <p className="text-[10px] uppercase font-bold text-tertiary tracking-widest">Complexity</p>
                <p className="text-lg font-bold">High (Tier 1)</p>
              </div>
              <div className="space-y-1">
                <p className="text-[10px] uppercase font-bold text-tertiary tracking-widest">Est. Deployment</p>
                <p className="text-lg font-bold">Oct 12, 2024</p>
              </div>
              <div className="space-y-1">
                <p className="text-[10px] uppercase font-bold text-tertiary tracking-widest">Branch Status</p>
                <div className="flex items-center gap-2 text-primary font-bold">
                  <span className="material-symbols-outlined text-sm">account_tree</span>
                  Mainline
                </div>
              </div>
            </div>
            <div className="mt-12 pt-8 border-t border-surface-variant flex items-center justify-between relative z-10">
              <div className="flex gap-4">
                <button className="px-6 py-2 rounded-full bg-surface-container-highest text-on-surface font-bold text-sm hover:bg-surface-variant transition-colors">View Documentation</button>
                <button className="px-6 py-2 rounded-full kinetic-gradient text-white font-bold text-sm shadow-md active:scale-95 transition-all">Audit Development</button>
              </div>
              <div className="flex items-center gap-2 text-tertiary hover:text-primary cursor-pointer transition-colors">
                <span className="text-sm font-bold">History</span>
                <span className="material-symbols-outlined">trending_up</span>
              </div>
            </div>
          </div>

          {/* Secondary List Section */}
          <div className="col-span-12 lg:col-span-4 flex flex-col gap-6">
            {/* Mini Card 1 */}
            <div className="bg-surface-container-low p-6 rounded-xl hover:shadow-xl hover:shadow-primary/5 transition-all duration-300 border-l-4 border-secondary/20">
              <div className="flex justify-between items-start mb-4">
                <span className="inline-flex items-center px-2 py-0.5 rounded-md bg-secondary-fixed text-on-secondary-fixed-variant text-[9px] font-bold uppercase tracking-widest">
                  Reused
                </span>
                <span className="material-symbols-outlined text-tertiary-container">more_vert</span>
              </div>
              <h3 className="text-lg font-bold text-on-surface mb-2">Solar Shading Array</h3>
              <p className="text-xs text-tertiary leading-relaxed mb-6">Component salvaged from Berlin Project. Refactored for kinetic efficiency.</p>
              <div className="flex items-center justify-between">
                <div className="flex -space-x-2">
                  <img alt="Avatar" className="w-6 h-6 rounded-full border border-white" src="https://lh3.googleusercontent.com/aida-public/AB6AXuDgvAy9Ky_z65KkglpasYCthYo84RvH1sgyY3eOOfX1dHx-dTxIaMn6sbUnHFiFqXBQafnV5aiLACwOBl28Ofv1Q4c6_QIKPvISo7rAPrfdC7uaHPj16UL-Ade3TDOXG3BX6s0Eh1oU9z07E2IsSNv24kjQX2khpjNnZZjLT-U6XIx4vHHg3jOxvIEKSwbMDFCwIjtrMt2Hm6tISKCTTsCclrXaX_YusLJQLI6W6BUvyvDkrGGgMI_1JJ81PwcJGdkBmH3Vb0SAZeE" />
                  <img alt="Avatar" className="w-6 h-6 rounded-full border border-white" src="https://lh3.googleusercontent.com/aida-public/AB6AXuAq1Qzabcu1xR3spVcIKcUIMYwzEx3ggemS8F3E4_m3JhubgZt__VKPtxx9-D5FF7tGZrcMMBMci18uFeLl5JIQBaK99Y9ksC-sTnsD3PZIc58eDgANUhcoIFNku58LJdb0tufqWvCcuk1-SotpqkrPKR_2VtxYJFwRtwV_xHr6l8h84y7djTOuvOmP7gC7HqzSsG3HXFEfO4V96g1HFuCGErqtwsOgEuxTJwX9thsuR29YkH2WMtMpNrrrvd3bA8BXmdTQ4wDpF1k" />
                </div>
                <span className="text-[10px] font-bold text-tertiary">Updated 2h ago</span>
              </div>
            </div>

            {/* Mini Card 2 */}
            <div className="bg-surface-container-low p-6 rounded-xl hover:shadow-xl hover:shadow-primary/5 transition-all duration-300 border-l-4 border-primary/20">
              <div className="flex justify-between items-start mb-4">
                <span className="inline-flex items-center px-2 py-0.5 rounded-md bg-orange-100 text-orange-700 text-[9px] font-bold uppercase tracking-widest">
                  Newly Developed
                </span>
                <span className="material-symbols-outlined text-tertiary-container">more_vert</span>
              </div>
              <h3 className="text-lg font-bold text-on-surface mb-2">Thermal Bridge Module</h3>
              <p className="text-xs text-tertiary leading-relaxed mb-6">High-performance insulation logic for bespoke curtain walls.</p>
              <div className="flex items-center justify-between">
                <div className="flex -space-x-2">
                  <img alt="Avatar" className="w-6 h-6 rounded-full border border-white" src="https://lh3.googleusercontent.com/aida-public/AB6AXuBU42sjPgco8SD1cAuf9CPRQ4E9g-VLVzGvCWfLFpZxk_QoVeiZlWapnr85Z9lZp8q2pXVOlx7SK49FQue5fdHXNTujLymDgPdt9tL5rm_HQTsHtT-x7kqylCd6jS5gd1U5bJNguE_H1WClO3exszXyzR5Q1USuihDJUbJNQ0Hp6usPSZNR0jmmdzRxf4fS6gUfsZ_3Csd0b-JhKB6YOQUKWUnKIWeNSo-dFbnazgUxUPNoPnpE7IDdffwgOKt1wdZYmevWsV0cw3w" />
                </div>
                <span className="text-[10px] font-bold text-tertiary">Updated 1d ago</span>
              </div>
            </div>

            {/* Analytics Callout */}
            <div className="kinetic-gradient p-8 rounded-xl text-white shadow-2xl shadow-orange-900/20 relative overflow-hidden group">
              <span className="material-symbols-outlined absolute -bottom-4 -right-4 text-9xl opacity-10 group-hover:scale-125 transition-transform duration-700">insights</span>
              <h4 className="text-sm font-bold uppercase tracking-[0.2em] mb-4 opacity-80">Development Velocity</h4>
              <p className="text-3xl font-black mb-2">+14.2%</p>
              <p className="text-xs opacity-90 leading-relaxed">System-wide efficiency increase since adopting the Kinetic Morph design system.</p>
            </div>
          </div>

          {/* Detailed Grid Row */}
          <div className="col-span-12 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {/* Item 1 */}
            <div className="bg-white p-1 rounded-2xl shadow-sm hover:shadow-md transition-shadow">
              <div className="bg-surface-container-lowest p-6 rounded-2xl h-full border border-transparent hover:border-outline-variant/30 transition-colors">
                <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center text-primary mb-6">
                  <span className="material-symbols-outlined">api</span>
                </div>
                <h4 className="text-xl font-bold mb-2">BIM Integration Hub</h4>
                <p className="text-sm text-tertiary mb-6 leading-relaxed">Cloud-syncing service for real-time architectural data streaming across distributed teams.</p>
                <div className="flex items-center gap-3 pt-6 border-t border-surface-variant">
                  <div className="flex-1 bg-surface-container rounded-full h-1.5 overflow-hidden">
                    <div className="bg-primary h-full w-[65%] rounded-full"></div>
                  </div>
                  <span className="text-[10px] font-bold text-tertiary">65% Build</span>
                </div>
              </div>
            </div>
            {/* Item 2 */}
            <div className="bg-white p-1 rounded-2xl shadow-sm hover:shadow-md transition-shadow">
              <div className="bg-surface-container-lowest p-6 rounded-2xl h-full border border-transparent hover:border-outline-variant/30 transition-colors">
                <div className="w-12 h-12 rounded-xl bg-secondary/10 flex items-center justify-center text-secondary mb-6">
                  <span className="material-symbols-outlined">architecture</span>
                </div>
                <h4 className="text-xl font-bold mb-2">Spatial Analytics SDK</h4>
                <p className="text-sm text-tertiary mb-6 leading-relaxed">Tools for measuring user flow and occupant density in large-scale commercial developments.</p>
                <div className="flex items-center gap-3 pt-6 border-t border-surface-variant">
                  <div className="flex-1 bg-surface-container rounded-full h-1.5 overflow-hidden">
                    <div className="bg-secondary h-full w-[100%] rounded-full"></div>
                  </div>
                  <span className="text-[10px] font-bold text-tertiary">Shipped</span>
                </div>
              </div>
            </div>
            {/* Item 3 */}
            <div className="bg-white p-1 rounded-2xl shadow-sm hover:shadow-md transition-shadow">
              <div className="bg-surface-container-lowest p-6 rounded-2xl h-full border border-transparent hover:border-outline-variant/30 transition-colors">
                <div className="w-12 h-12 rounded-xl bg-tertiary/10 flex items-center justify-center text-tertiary mb-6">
                  <span className="material-symbols-outlined">data_object</span>
                </div>
                <h4 className="text-xl font-bold mb-2">Geometry Micro-service</h4>
                <p className="text-sm text-tertiary mb-6 leading-relaxed">Offloaded calculation engine for complex non-Euclidean structural intersections.</p>
                <div className="flex items-center gap-3 pt-6 border-t border-surface-variant">
                  <div className="flex-1 bg-surface-container rounded-full h-1.5 overflow-hidden">
                    <div className="bg-primary h-full w-[30%] rounded-full"></div>
                  </div>
                  <span className="text-[10px] font-bold text-tertiary">Alpha</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Contextual FAB */}
      <button className="fixed bottom-10 right-10 kinetic-gradient text-white w-16 h-16 rounded-full shadow-2xl shadow-orange-900/30 flex items-center justify-center hover:scale-110 active:scale-95 transition-all z-50 group">
        <span className="material-symbols-outlined text-3xl transition-transform group-hover:rotate-90">add</span>
      </button>
    </DashboardLayout>
  );
}
