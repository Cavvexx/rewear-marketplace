"use server";

import { auth } from "@/auth";
import { prisma } from "@/lib/prisma";
import { revalidatePath } from "next/cache";

export async function getCurrentUser() {
  const session = await auth();
  if (!session?.user?.email) return null;

  const user = await prisma.user.findUnique({
    where: { email: session.user.email },
    select: {
      id: true,
      name: true,
      email: true,
      bio: true,
      avatar: true,
      role: true,
      createdAt: true,
    },
  });

  return user;
}

export async function updateProfile(formData: FormData) {
  const session = await auth();
  if (!session?.user?.email) {
    return { error: "You must be logged in" };
  }

  const name = formData.get("name") as string;
  const bio = formData.get("bio") as string;

  if (!name || name.trim().length === 0) {
    return { error: "Name is required" };
  }

  try {
    const updatedUser = await prisma.user.update({
      where: { email: session.user.email },
      data: {
        name: name.trim(),
        bio: bio?.trim() || null,
      },
    });

    revalidatePath("/profile");
    revalidatePath("/");

    return { success: true, user: updatedUser };
  } catch (error) {
    console.error("Failed to update profile:", error);
    return { error: "Failed to update profile" };
  }
}

export async function updateAvatar(avatarUrl: string) {
  const session = await auth();
  if (!session?.user?.email) {
    return { error: "You must be logged in" };
  }

  try {
    const updatedUser = await prisma.user.update({
      where: { email: session.user.email },
      data: {
        avatar: avatarUrl,
      },
    });

    revalidatePath("/profile");
    revalidatePath("/");

    return { success: true, user: updatedUser };
  } catch (error) {
    console.error("Failed to update avatar:", error);
    return { error: "Failed to update avatar" };
  }
}
