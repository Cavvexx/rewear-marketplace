"use server";

import { auth } from "@/auth";
import { prisma } from "@/lib/prisma";

export async function createNotification(
  userId: string,
  type: string,
  message: string,
  productId?: string,
  link?: string
) {
  try {
    const notification = await prisma.notification.create({
      data: {
        userId,
        type,
        message,
        productId,
        link,
      },
    });
    return { success: true, notification };
  } catch (error) {
    console.error("Failed to create notification:", error);
    return { error: "Failed to create notification" };
  }
}

export async function getNotifications() {
  const session = await auth();
  if (!session?.user?.id) {
    return [];
  }

  try {
    const notifications = await prisma.notification.findMany({
      where: { userId: session.user.id },
      orderBy: { createdAt: "desc" },
      take: 20,
    });
    return notifications;
  } catch (error) {
    console.error("Failed to get notifications:", error);
    return [];
  }
}

export async function getUnreadNotificationCount() {
  const session = await auth();
  if (!session?.user?.id) {
    return 0;
  }

  try {
    const count = await prisma.notification.count({
      where: {
        userId: session.user.id,
        read: false,
      },
    });
    return count;
  } catch (error) {
    console.error("Failed to get unread count:", error);
    return 0;
  }
}

export async function markNotificationAsRead(id: string) {
  const session = await auth();
  if (!session?.user?.id) {
    return { error: "Unauthorized" };
  }

  try {
    await prisma.notification.update({
      where: { id, userId: session.user.id },
      data: { read: true },
    });
    return { success: true };
  } catch (error) {
    console.error("Failed to mark as read:", error);
    return { error: "Failed to mark as read" };
  }
}

export async function markAllNotificationsAsRead() {
  const session = await auth();
  if (!session?.user?.id) {
    return { error: "Unauthorized" };
  }

  try {
    await prisma.notification.updateMany({
      where: { userId: session.user.id, read: false },
      data: { read: true },
    });
    return { success: true };
  } catch (error) {
    console.error("Failed to mark all as read:", error);
    return { error: "Failed to mark all as read" };
  }
}
