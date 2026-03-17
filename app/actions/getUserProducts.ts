"use server";

import { prisma } from "@/lib/prisma";
import { auth } from "@/auth";

export async function getUserProducts() {
  const session = await auth();
  
  if (!session?.user?.id) {
    return [];
  }

  const products = await prisma.product.findMany({
    where: { sellerId: session.user.id },
    orderBy: { createdAt: "desc" },
  });

  return products;
}
