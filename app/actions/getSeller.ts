"use server";

import { prisma } from "@/lib/prisma";

export async function getSellerByUsername(username: string) {
  const seller = await prisma.user.findFirst({
    where: { 
      name: { equals: username, mode: "insensitive" }
    },
    include: {
      products: {
        where: { status: "AVAILABLE" },
        orderBy: { createdAt: "desc" },
      },
    },
  });

  return seller;
}
