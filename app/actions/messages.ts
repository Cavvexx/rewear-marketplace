"use server";

import { auth } from "@/auth";
import { prisma } from "@/lib/prisma";
import { revalidatePath } from "next/cache";

export async function sendMessage(productId: string, receiverId: string, content: string) {
  const session = await auth();
  if (!session?.user?.id) {
    return { error: "You must be logged in" };
  }

  if (!content.trim()) {
    return { error: "Message cannot be empty" };
  }

  try {
    const message = await prisma.message.create({
      data: {
        content: content.trim(),
        productId,
        senderId: session.user.id,
        receiverId,
      } as any,
    });

    return { success: true, message };
  } catch (error) {
    console.error("Failed to send message:", error);
    return { error: "Failed to send message" };
  }
}

export async function getProductById(productId: string) {
  try {
    const product = await prisma.product.findUnique({
      where: { id: productId },
      select: {
        id: true,
        title: true,
        images: true,
        price: true,
        sellerId: true,
        seller: {
          select: { id: true, name: true, avatar: true },
        },
      },
    });
    return product;
  } catch (error) {
    console.error("Failed to get product:", error);
    return null;
  }
}

export async function getConversations() {
  const session = await auth();
  if (!session?.user?.id) {
    return [];
  }

  try {
    const messages = await prisma.$queryRaw<any[]>`
      SELECT * FROM "Message" 
      WHERE "senderId" = ${session.user.id} OR "receiverId" = ${session.user.id}
      ORDER BY "createdAt" DESC
    `;

    const conversationsMap = new Map();

    for (const msg of messages) {
      const otherUserId = msg.senderId === session.user.id ? msg.receiverId : msg.senderId;
      const key = `${msg.productId}-${otherUserId}`;

      if (!conversationsMap.has(key)) {
        conversationsMap.set(key, {
          productId: msg.productId,
          otherUserId,
          lastMessage: msg,
        });
      }
    }

    return Array.from(conversationsMap.values());
  } catch (error) {
    console.error("Failed to get conversations:", error);
    return [];
  }
}

export async function getMessages(productId: string, otherUserId: string) {
  const session = await auth();
  if (!session?.user?.id) {
    return [];
  }

  try {
    const messages = await prisma.message.findMany({
      where: {
        OR: [
          { productId, senderId: session.user.id, receiverId: otherUserId },
          { productId, senderId: otherUserId, receiverId: session.user.id },
        ],
      },
      include: {
        sender: {
          select: { id: true, name: true, avatar: true },
        },
      },
      orderBy: { createdAt: "asc" },
    });

    return messages;
  } catch (error) {
    console.error("Failed to get messages:", error);
    return [];
  }
}

export async function getProductBuyers(productId: string) {
  const session = await auth();
  if (!session?.user?.id) {
    return [];
  }

  try {
    const product = await prisma.product.findUnique({
      where: { id: productId },
      select: { sellerId: true },
    });

    if (!product || product.sellerId !== session.user.id) {
      return [];
    }

    const messages = await prisma.message.findMany({
      where: { productId },
      include: {
        sender: {
          select: { id: true, name: true, avatar: true },
        },
      } as any,
      distinct: ["senderId"],
      orderBy: { createdAt: "desc" },
    });

    return messages.map((m) => m.sender);
  } catch (error) {
    console.error("Failed to get product buyers:", error);
    return [];
  }
}

export async function updateProductStatus(productId: string, status: string, buyerId?: string) {
  const session = await auth();
  if (!session?.user?.id) {
    return { error: "You must be logged in" };
  }

  try {
    const product = await prisma.product.findUnique({
      where: { id: productId },
    });

    if (!product || product.sellerId !== session.user.id) {
      return { error: "You can only edit your own products" };
    }

    await prisma.product.update({
      where: { id: productId },
      data: { status } as any,
    });

    revalidatePath("/");
    revalidatePath("/product/" + productId);
    revalidatePath("/profile");

    if (buyerId && (status === "RESERVED" || status === "SOLD")) {
      const message = status === "RESERVED" 
        ? `Tu artículo "${product.title}" ha sido reservado`
        : `Tu artículo "${product.title}" ha sido vendido`;
      
      await prisma.notification.create({
        data: {
          userId: buyerId,
          type: status,
          message,
          productId: product.id,
          link: `/product/${product.id}`,
        },
      });
    }

    return { success: true };
  } catch (error) {
    console.error("Failed to update product status:", error);
    return { error: "Failed to update product status" };
  }
}

export async function getUnreadCount() {
  const session = await auth();
  if (!session?.user?.id) {
    return 0;
  }

  try {
    const count = await prisma.message.count({
      where: {
        receiverId: session.user.id,
      },
    });
    return count;
  } catch (error) {
    console.error("Failed to get unread count:", error);
    return 0;
  }
}
