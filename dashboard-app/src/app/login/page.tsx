export default function Login() {
  return (
    <div className="bg-slate-950 font-body overflow-hidden min-h-screen relative text-on-surface">
      {/* Background Layer with Transformational Axis Visual */}
      <div className="fixed inset-0 z-0 overflow-hidden pointer-events-none">
        <div className="absolute -top-[20%] -left-[10%] w-[60%] h-[70%] bg-primary/20 rounded-full blur-[120px] mix-blend-screen opacity-50"></div>
        <div className="absolute -bottom-[20%] -right-[10%] w-[50%] h-[60%] bg-secondary/20 rounded-full blur-[100px] mix-blend-screen opacity-40"></div>
        <img alt="Background" className="absolute inset-0 w-full h-full object-cover opacity-20 mix-blend-overlay" src="https://lh3.googleusercontent.com/aida-public/AB6AXuDdM8kob47LzIA5SIATOi3z5ccwmnrgso_T4tiFtR01ywGq6u1Z5hGTDHeOhfc3dNLvyfiHlR0lIamJ42pS9qjMgWoP8ohh8E0FTcNUxdUDtHMViYhHjuorrI0MSH5n_c9EJmloHx-moQ6k9WG43pXlJE_5H7pKRVQ2FhHIXRlfP7kbbQVvJhU750FoP5PkQTkn4BzkcmpyQasfuow92Ynbj2-3kAZG0P-3pJ1WEalVhT0yOiGcHPnsBDWyQPJsSS_K0t07jy8yJ-A" />
      </div>

      {/* Main Content Canvas */}
      <main className="relative z-10 flex min-h-screen items-center justify-center p-6 md:p-12">
        <div className="w-full max-w-xl">
          {/* Brand Anchor */}
          <div className="text-center mb-16">
            <h1 className="font-headline font-black text-4xl md:text-5xl tracking-[0.4em] text-white uppercase mb-4">
              METAMORPHOSIS
            </h1>
            <p className="font-label text-primary-container tracking-widest uppercase font-bold text-sm">
              Executive Portal Access
            </p>
          </div>

          {/* Login Container (Asymmetric Card Pattern) */}
          <div className="rounded-[0.75rem_0.75rem_0.75rem_0] backdrop-blur-[24px] bg-slate-900/85 p-8 md:p-12 shadow-2xl border border-white/5 relative overflow-hidden">
            {/* Subtle Gradient Accent */}
            <div className="absolute top-0 right-0 w-32 h-1 bg-gradient-to-r from-primary to-primary-container"></div>
            
            <form action={async (formData) => {
              "use server";
              const { signIn } = await import("@/auth");
              try {
                await signIn("credentials", {
                  email: formData.get("email"),
                  password: formData.get("password"),
                  redirectTo: "/executive-dashboard",
                });
              } catch (error) {
                if (error instanceof Error && error.message.includes("NEXT_REDIRECT")) {
                  throw error; // Let Next.js handle the redirect
                }
                const { redirect } = await import("next/navigation");
                redirect("/login?error=CredentialsSignin");
              }
            }} className="space-y-8">
              <div className="space-y-6">
                {/* Email Input */}
                <div className="group">
                  <label className="block text-surface-variant text-xs font-bold uppercase tracking-wider mb-3" htmlFor="email">Institutional Email</label>
                  <div className="relative">
                    <span className="material-symbols-outlined absolute left-4 top-1/2 -translate-y-1/2 text-tertiary-fixed-dim">alternate_email</span>
                    <input name="email" className="w-full bg-slate-800/50 border-none rounded-lg py-4 pl-12 pr-4 text-white placeholder-slate-500 focus:ring-2 focus:ring-primary/40 transition-all outline-none" id="email" placeholder="executive@metamorphosis.inc" type="email" />
                  </div>
                </div>

                {/* Password Input */}
                <div className="group">
                  <div className="flex justify-between items-center mb-3">
                    <label className="block text-surface-variant text-xs font-bold uppercase tracking-wider" htmlFor="password">Secure Credential</label>
                    <a className="text-primary-container text-[10px] font-bold uppercase tracking-tighter hover:text-white transition-colors" href="#">Recover Access</a>
                  </div>
                  <div className="relative">
                    <span className="material-symbols-outlined absolute left-4 top-1/2 -translate-y-1/2 text-tertiary-fixed-dim">lock</span>
                    <input name="password" className="w-full bg-slate-800/50 border-none rounded-lg py-4 pl-12 pr-4 text-white placeholder-slate-500 focus:ring-2 focus:ring-primary/40 transition-all outline-none" id="password" placeholder="••••••••••••" type="password" />
                  </div>
                </div>
              </div>

              {/* Action Button */}
              <button className="w-full bg-gradient-to-br from-primary to-primary-container text-white font-headline font-extrabold uppercase tracking-widest py-5 rounded-lg shadow-lg shadow-primary/20 hover:scale-[1.02] active:scale-[0.98] transition-all flex items-center justify-center gap-3 group" type="submit">
                Sign In With Credentials
                <span className="material-symbols-outlined group-hover:translate-x-1 transition-transform">arrow_forward</span>
              </button>
            </form>

            {/* Help & Social Proof */}
            <div className="mt-12 flex flex-col items-center gap-6 border-t border-white/10 pt-8">
              <p className="text-tertiary-fixed-dim text-[10px] font-bold uppercase tracking-widest">Authorized Personnel Only</p>
              <div className="flex gap-8">
                <div className="flex flex-col items-center">
                  <span className="material-symbols-outlined text-white/40 mb-1">security</span>
                  <span className="text-[9px] text-white/30 uppercase font-black">256-bit AES</span>
                </div>
                <div className="flex flex-col items-center">
                  <span className="material-symbols-outlined text-white/40 mb-1">verified_user</span>
                  <span className="text-[9px] text-white/30 uppercase font-black">ISO 27001</span>
                </div>
                <div className="flex flex-col items-center">
                  <span className="material-symbols-outlined text-white/40 mb-1">policy</span>
                  <span className="text-[9px] text-white/30 uppercase font-black">SOC 2 Type II</span>
                </div>
              </div>
            </div>
          </div>

          {/* Footer Links */}
          <footer className="mt-8 flex justify-center gap-6 relative z-10">
            <a className="text-white/30 text-[10px] uppercase font-bold tracking-widest hover:text-primary-container transition-colors" href="#">Privacy Protocol</a>
            <a className="text-white/30 text-[10px] uppercase font-bold tracking-widest hover:text-primary-container transition-colors" href="#">System Status</a>
            <a className="text-white/30 text-[10px] uppercase font-bold tracking-widest hover:text-primary-container transition-colors" href="#">Admin Support</a>
          </footer>
        </div>
      </main>

      {/* Asymmetric Decorative Element */}
      <div className="fixed bottom-0 right-0 w-[30vw] h-[30vw] pointer-events-none opacity-10">
        <div className="absolute bottom-0 right-0 w-full h-full border-r-[100px] border-b-[100px] border-white transform rotate-45 translate-x-1/2 translate-y-1/2"></div>
      </div>
    </div>
  );
}
