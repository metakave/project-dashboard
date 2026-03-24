import { signOut } from "@/auth";

export default function PendingApproval() {
  return (
    <div className="min-h-screen bg-slate-950 flex flex-col items-center justify-center p-6 text-center font-body">
      <div className="max-w-md w-full p-10 rounded-3xl shadow-2xl border border-white/5 bg-surface-container-highest/10 backdrop-blur-3xl relative overflow-hidden">
        <div className="absolute -top-20 -right-20 w-40 h-40 bg-primary/20 rounded-full blur-3xl"></div>
        <div className="relative z-10">
          <span className="material-symbols-outlined text-primary text-6xl mb-6" style={{ fontVariationSettings: "'FILL' 1" }}>hourglass_top</span>
          <h1 className="text-2xl font-black text-white uppercase tracking-widest mb-4">Pending Activation</h1>
          <p className="text-slate-400 text-sm mb-10 leading-relaxed">
            Your credentials have been verified via Google, but access to this secure Executive Portal must be explicitly granted by an Administrator.
          </p>
          <form action={async () => {
            "use server";
            await signOut({ redirectTo: "/login" });
          }}>
            <button type="submit" className="w-full bg-gradient-to-r from-orange-600 to-orange-400 text-white font-black py-4 rounded-xl shadow-lg shadow-orange-900/20 hover:scale-[1.02] active:scale-95 transition-all uppercase tracking-[0.2em] text-[10px]">
              Sign Out & Return
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}
