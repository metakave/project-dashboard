"use server";

import { PrismaClient } from "@prisma/client";
import { revalidatePath } from "next/cache";

const prisma = new PrismaClient();

export async function createProject(formData: FormData) {
  const name = formData.get("name") as string;
  const client = formData.get("client") as string;
  const status = formData.get("status") as string;
  const progress = parseInt(formData.get("progress") as string || "0");
  const currency = formData.get("currency") as string || "BDT";
  const totalValue = parseFloat(formData.get("totalValue") as string || "0");
  const invoiceAmount = parseFloat(formData.get("invoiceAmount") as string || "0");
  const crPotential = parseFloat(formData.get("crPotential") as string || "0");

  try {
    const project = await prisma.project.create({
      data: {
        name,
        client,
        status,
        progress,
        currency,
        totalValue,
        invoiceAmount,
        crPotential,
      },
    });

    revalidatePath("/executive-dashboard");
    revalidatePath("/project-directory");
    return { success: true, project };
  } catch (error) {
    console.error("Failed to create project:", error);
    return { success: false, error: "Failed to create project" };
  }
}
