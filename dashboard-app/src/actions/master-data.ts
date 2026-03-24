"use server";

import { PrismaClient } from "@prisma/client";
import { revalidatePath } from "next/cache";

const prisma = new PrismaClient();

export async function createClient(formData: FormData) {
  const name = formData.get("name") as string;
  const address = formData.get("address") as string;
  const contactPerson = formData.get("contactPerson") as string;
  const designation = formData.get("designation") as string;
  const phone = formData.get("phone") as string;

  if (!name || !address || !contactPerson) {
    throw new Error("Missing required client fields");
  }

  await prisma.client.create({
    data: {
      name,
      address,
      contactPerson,
      designation,
      phone,
    },
  });

  revalidatePath("/master-data");
  revalidatePath("/new-project"); // Projects might need the new client list
}

export async function createResource(formData: FormData) {
  const name = formData.get("name") as string;
  const designation = formData.get("designation") as string;
  const phone = formData.get("phone") as string;
  const role = formData.get("role") as string;

  if (!name || !role) {
    throw new Error("Missing required resource fields");
  }

  await prisma.personnel.create({
    data: {
      name,
      designation,
      phone,
      role,
      department: "Software Engineering", // Default for now
    },
  });

  revalidatePath("/master-data");
  revalidatePath("/project-directory");
}

export async function deleteClient(id: string) {
  await prisma.client.delete({ where: { id } });
  revalidatePath("/master-data");
  revalidatePath("/new-project");
}
