import { auth } from "@/auth";
import { redirect } from "next/navigation";
import { SideNavBar } from "./SideNavBar";
import { TopAppBar } from "./TopAppBar";

export async function DashboardLayout({ children }: { children: React.ReactNode }) {
  const session = await auth();
  if (!session) {
    redirect("/login");
  }

  return (
    <div className="bg-background font-body text-on-background min-h-screen">
      <SideNavBar />
      <TopAppBar />
      <main className="ml-72 min-h-screen pt-28 px-10 pb-12">
        {children}
      </main>
    </div>
  );
}
