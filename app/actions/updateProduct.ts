"use server";

import { prisma } from "@/lib/prisma";
import { auth } from "@/auth";
import { redirect } from "next/navigation";
import { z } from "zod";

const updateProductSchema = z.object({
  title: z.string().min(3).max(100),
  description: z.string().min(10).max(1000),
  price: z.coerce.number().min(1),
  category: z.enum(["TOPS", "BOTTOMS", "OUTERWEAR", "DRESSES", "SHOES", "ACCESSORIES"]),
  condition: z.enum(["NEW", "LIKE_NEW", "GOOD", "FAIR"]),
  brand: z.string().optional(),
  size: z.string().min(1),
  location: z.string().min(1),
  status: z.enum(["AVAILABLE", "PENDING", "SOLD"]).optional(),
  images: z.array(z.string()).min(1).max(5),
});

export async function updateProduct(productId: string, formData: FormData) {
  const session = await auth();
  
  if (!session?.user?.id) {
    redirect("/login");
  }

  const product = await prisma.product.findUnique({
    where: { id: productId },
  });

  if (!product) {
    return { error: "Product not found" };
  }

  if (product.sellerId !== session.user.id) {
    return { error: "You can only edit your own products" };
  }

  const rawData = {
    title: formData.get("title"),
    description: formData.get("description"),
    price: formData.get("price"),
    category: formData.get("category"),
    condition: formData.get("condition"),
    brand: formData.get("brand"),
    size: formData.get("size"),
    location: formData.get("location"),
    status: formData.get("status"),
    images: formData.get("images"),
  };

  const imagesJson = rawData.images ? JSON.parse(rawData.images as string) : [];

  const validated = updateProductSchema.parse({
    ...rawData,
    images: imagesJson,
  });

  await prisma.product.update({
    where: { id: productId },
    data: {
      title: validated.title,
      description: validated.description,
      price: validated.price,
      category: validated.category,
      condition: validated.condition,
      brand: validated.brand || null,
      size: validated.size,
      location: validated.location,
      images: validated.images,
      status: validated.status || "AVAILABLE",
    } as any,
  });

  redirect(`/product/${productId}`);
}
