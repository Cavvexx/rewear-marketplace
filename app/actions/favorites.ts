"use server";

import { prisma } from "@/lib/prisma";
import { auth } from "@/auth";
import { revalidatePath } from "next/cache";

export async function getFavorites() {
  const session = await auth();
  
  if (!session?.user?.id) {
    return [];
  }

  const favorites = await prisma.favorite.findMany({
    where: { userId: session.user.id },
    select: { productId: true },
  });

  return favorites.map(f => f.productId);
}

export async function getFavoriteProducts() {
  const session = await auth();
  
  if (!session?.user?.id) {
    return [];
  }

  const favorites = await prisma.favorite.findMany({
    where: { userId: session.user.id },
    include: {
      product: {
        include: {
          seller: {
            select: { name: true },
          },
        },
      },
    },
    orderBy: { createdAt: "desc" },
  });

  return favorites.map(f => ({
    id: f.product.id,
    title: f.product.title,
    price: f.product.price,
    images: f.product.images,
    size: f.product.size,
    location: f.product.location,
    status: f.product.status,
    seller: f.product.seller.name,
  })) as any;
}

export async function addFavorite(productId: string) {
  const session = await auth();
  
  if (!session?.user?.id) {
    return { error: "Debes iniciar sesión para guardar favoritos" };
  }

  const existing = await prisma.favorite.findUnique({
    where: {
      userId_productId: {
        userId: session.user.id,
        productId,
      },
    },
  });

  if (existing) {
    return { success: true };
  }

  await prisma.favorite.create({
    data: {
      userId: session.user.id,
      productId,
    },
  });

  revalidatePath("/");
  revalidatePath("/favorites");
  
  return { success: true };
}

export async function removeFavorite(productId: string) {
  const session = await auth();
  
  if (!session?.user?.id) {
    return { error: "Debes iniciar sesión" };
  }

  await prisma.favorite.deleteMany({
    where: {
      userId: session.user.id,
      productId,
    },
  });

  revalidatePath("/");
  revalidatePath("/favorites");
  
  return { success: true };
}

export async function toggleFavorite(productId: string) {
  const session = await auth();
  
  if (!session?.user?.id) {
    return { error: "Debes iniciar sesión para guardar favoritos", needsAuth: true };
  }

  const existing = await prisma.favorite.findUnique({
    where: {
      userId_productId: {
        userId: session.user.id,
        productId,
      },
    },
  });

  if (existing) {
    await prisma.favorite.delete({
      where: { id: existing.id },
    });
    revalidatePath("/");
    revalidatePath("/favorites");
    return { isFavorite: false };
  } else {
    await prisma.favorite.create({
      data: {
        userId: session.user.id,
        productId,
      },
    });
    revalidatePath("/");
    revalidatePath("/favorites");
    return { isFavorite: true };
  }
}
