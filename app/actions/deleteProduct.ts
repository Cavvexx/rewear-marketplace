"use server";

import { prisma } from "@/lib/prisma";
import { auth } from "@/auth";
import { revalidatePath } from "next/cache";

export async function deleteProduct(productId: string) {
  const session = await auth();
  
  if (!session?.user?.id) {
    return { error: "Unauthorized" };
  }

  const product = await prisma.product.findUnique({
    where: { id: productId },
  });

  if (!product) {
    return { error: "Product not found" };
  }

  if (product.sellerId !== session.user.id) {
    return { error: "You can only delete your own products" };
  }

  await prisma.product.delete({
    where: { id: productId },
  });

  revalidatePath("/profile");
  revalidatePath("/");

  return { success: true };
}
