"use server";
import { PrismaClient } from "@prisma/client";
import { revalidatePath } from "next/cache";

const prisma = new PrismaClient();

export async function createPersonnel(formData: FormData) {
  const name = formData.get("name") as string;
  const role = formData.get("role") as string;
  const department = formData.get("department") as string;
  
  if (!name || !role || !department) return { error: "Missing fields" };

  await prisma.personnel.create({
    data: { name, role, department, capacity: 100 },
  });
  
  revalidatePath("/project-directory");
  return { success: true };
}

export async function updatePersonnel(id: string, formData: FormData) {
  const name = formData.get("name") as string;
  const role = formData.get("role") as string;

  await prisma.personnel.update({
    where: { id },
    data: { name, role },
  });

  revalidatePath("/project-directory");
  return { success: true };
}

export async function deletePersonnel(id: string) {
  await prisma.personnel.delete({ where: { id } });
  revalidatePath("/project-directory");
  revalidatePath("/master-data");
  return { success: true };
}
