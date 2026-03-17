"use server";

import { signIn, signOut } from "@/auth";
import { prisma } from "@/lib/prisma";
import bcrypt from "bcryptjs";
// Notice: We removed the import for 'redirect'

export async function login(formData: FormData) {
  const email = formData.get("email") as string;
  const password = formData.get("password") as string;

  if (!email || !password) {
    return { error: "Email and password are required" };
  }

  try {
    await signIn("credentials", {
      email,
      password,
      redirect: false, // Important: prevents NextAuth from redirecting
    });

    // Return success instead of redirecting
    return { success: true };
  } catch (error: any) {
    if (
      error.type === "CredentialsSignin" ||
      error.message.includes("CredentialsSignin")
    ) {
      return { error: "Invalid email or password" };
    }
    return { error: "Something went wrong. Please try again." };
  }
}

export async function register(formData: FormData) {
  const name = formData.get("name") as string;
  const email = formData.get("email") as string;
  const password = formData.get("password") as string;

  if (!name || !email || !password) {
    return { error: "All fields are required" };
  }

  if (password.length < 6) {
    return { error: "Password must be at least 6 characters" };
  }

  const existingUser = await prisma.user.findUnique({
    where: { email },
  });

  if (existingUser) {
    return { error: "Email already registered" };
  }

  const hashedPassword = await bcrypt.hash(password, 10);

  await prisma.user.create({
    data: {
      name,
      email,
      password: hashedPassword,
      role: "USER",
    },
  });

  // Return success instead of redirecting
  return { success: true };
}

// You actually don't need this server action for logout if you use
// signOut() from "next-auth/react" directly on your client buttons,
// but if you want to keep it:
export async function logout() {
  await signOut({ redirect: false });
  return { success: true };
}
