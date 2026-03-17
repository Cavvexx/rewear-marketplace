"use server";

import { prisma } from "@/lib/prisma";
import { auth } from "@/auth";
import { redirect } from "next/navigation";
import { z } from "zod";

const productSchema = z.object({
  title: z.string().min(3, "Title must be at least 3 characters").max(100),
  description: z.string().min(10, "Description must be at least 10 characters").max(1000),
  price: z.coerce.number().min(1, "Price must be at least 1"),
  category: z.enum(["TOPS", "BOTTOMS", "OUTERWEAR", "DRESSES", "SHOES", "ACCESSORIES"]),
  condition: z.enum(["NEW", "LIKE_NEW", "GOOD", "FAIR"]),
  brand: z.string().optional(),
  size: z.string().min(1, "Size is required"),
  location: z.string().min(1, "Location is required"),
  images: z.array(z.string()).min(1, "At least 1 image is required").max(5, "Maximum 5 images allowed"),
});

export async function createProduct(prevState: any, formData: FormData) {
  const session = await auth();
  
  if (!session?.user) {
    redirect("/login");
  }

  try {
    const rawData = {
      title: formData.get("title"),
      description: formData.get("description"),
      price: formData.get("price"),
      category: formData.get("category"),
      condition: formData.get("condition"),
      brand: formData.get("brand"),
      size: formData.get("size"),
      location: formData.get("location"),
      images: formData.get("images"),
    };

    const imagesJson = rawData.images ? JSON.parse(rawData.images as string) : [];

    const validated = productSchema.parse({
      ...rawData,
      images: imagesJson,
    });

    const product = await prisma.product.create({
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
        sellerId: session.user.id,
        status: "AVAILABLE",
      } as any,
    });

    redirect(`/product/${product.id}`);
  } catch (error) {
    if (error instanceof z.ZodError) {
      return {
        error: error.issues[0].message,
      };
    }
    return {
      error: "Failed to create product",
    };
  }
}
