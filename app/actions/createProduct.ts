"use server";

import { prisma } from "@/lib/prisma";
import { auth } from "@/auth";
import { revalidatePath } from "next/cache";

export async function createProduct(prevState: any, formData: FormData) {
  const session = await auth();
  
  if (!session?.user?.id) {
    return { error: "You must be logged in to create a product" };
  }

  try {
    const imagesStr = formData.get("images") as string;
    let images: string[] = [];
    
    try {
      images = imagesStr ? JSON.parse(imagesStr) : [];
    } catch {
      images = [];
    }

    const title = formData.get("title") as string;
    const description = formData.get("description") as string;
    const price = parseFloat(formData.get("price") as string);
    const category = formData.get("category") as string;
    const condition = formData.get("condition") as string;
    const brand = (formData.get("brand") as string) || null;
    const size = formData.get("size") as string;
    const location = formData.get("location") as string;

    if (!title || title.length < 3) {
      return { error: "Title must be at least 3 characters" };
    }
    if (!description || description.length < 10) {
      return { error: "Description must be at least 10 characters" };
    }
    if (!price || price < 1) {
      return { error: "Price must be at least 1" };
    }
    if (!category) {
      return { error: "Category is required" };
    }
    if (!condition) {
      return { error: "Condition is required" };
    }
    if (!size) {
      return { error: "Size is required" };
    }
    if (!location) {
      return { error: "Location is required" };
    }
    if (!images || images.length < 1) {
      return { error: "At least 1 image is required" };
    }

    const product = await prisma.product.create({
      data: {
        title,
        description,
        price,
        category: category as any,
        condition: condition as any,
        brand,
        size,
        location,
        images,
        sellerId: session.user.id,
      } as any,
    });

    revalidatePath("/");
    revalidatePath("/profile");
    
    return { success: true, productId: product.id };
  } catch (error) {
    console.error("Create product error:", error);
    return {
      error: "Failed to create product: " + (error as Error).message,
    };
  }
}
