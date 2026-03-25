import { DashboardLayout } from "@/components/DashboardLayout";
import { ProjectForm } from "@/components/ProjectForm";
import { PrismaClient } from "@prisma/client";

const prisma = new PrismaClient();

export default async function NewProject() {
  const clients = await prisma.client.findMany({
    orderBy: { name: 'asc' }
  });

  return (
    <DashboardLayout>
      <div className="pt-24 pb-32 px-12 max-w-7xl mx-auto">
        <div className="mb-10">
          <h2 className="text-3xl font-black tracking-tighter text-on-surface">Initialize <span className="text-primary italic">Vanguard</span> Project</h2>
          <p className="text-tertiary font-medium">Define core parameters for the next organizational metamorphosis.</p>
        </div>
        
        <ProjectForm clients={clients} />
      </div>
    </DashboardLayout>
  );
}

