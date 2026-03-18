"use server";

import { auth } from "@/auth";
import { prisma } from "@/lib/prisma";
import { revalidatePath } from "next/cache";

export async function sendMessage(productId: string | null, receiverId: string, content: string) {
  const session = await auth();
  if (!session?.user?.id) {
    return { error: "You must be logged in" };
  }

  if (!content.trim()) {
    return { error: "Message cannot be empty" };
  }

  if (!receiverId) {
    return { error: "Receiver is required" };
  }

  try {
    const message = await prisma.message.create({
      data: {
        content: content.trim(),
        productId: productId || undefined,
        senderId: session.user.id,
        receiverId,
      } as any,
    });

    revalidatePath("/chat");

    return { success: true, message };
  } catch (error) {
    console.error("Failed to send message:", error);
    return { error: "Failed to send message" };
  }
}

export async function getProductById(productId: string) {
  try {
    // Handle general chat (no specific product)
    if (productId === "general-chat") {
      return null;
    }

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

export async function getUserById(userId: string) {
  try {
    const user = await prisma.user.findUnique({
      where: { id: userId },
      select: {
        id: true,
        name: true,
        avatar: true,
        bio: true,
      },
    });
    return user;
  } catch (error) {
    console.error("Failed to get user:", error);
    return null;
  }
}

export async function getConversations() {
  const session = await auth();
  if (!session?.user?.id) {
    return [];
  }

  try {
    const messages = await prisma.message.findMany({
      where: {
        OR: [
          { senderId: session.user.id },
          { receiverId: session.user.id },
        ],
      },
      include: {
        sender: {
          select: { id: true, name: true, avatar: true },
        },
        receiver: {
          select: { id: true, name: true, avatar: true },
        },
        product: {
          select: { id: true, title: true, images: true, price: true, sellerId: true },
        },
      },
      orderBy: { createdAt: "desc" },
    });

    const conversationsMap = new Map();

    for (const msg of messages as any[]) {
      const otherUserId = msg.senderId === session.user.id ? msg.receiverId : msg.senderId;
      const otherUser = msg.senderId === session.user.id ? msg.receiver : msg.sender;
      const key = `${msg.productId || 'general'}-${otherUserId}`;

      if (!conversationsMap.has(key)) {
        conversationsMap.set(key, {
          productId: msg.productId,
          product: msg.product,
          otherUserId,
          otherUser,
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

export async function getUnreadCountPerConversation() {
  const session = await auth();
  if (!session?.user?.id) {
    return {};
  }

  try {
    const messages = await prisma.message.groupBy({
      by: ['productId', 'senderId'],
      where: {
        receiverId: session.user.id,
        readAt: null,
      },
      _count: true,
    });

    const unreadMap: Record<string, number> = {};
    for (const msg of messages) {
      const key = `${msg.productId || 'general'}-${msg.senderId}`;
      unreadMap[key] = (unreadMap[key] || 0) + msg._count;
    }

    return unreadMap;
  } catch (error) {
    console.error("Failed to get unread counts:", error);
    return {};
  }
}

export async function getMessages(productId: string | null, otherUserId: string) {
  const session = await auth();
  if (!session?.user?.id) {
    return [];
  }

  if (!otherUserId) {
    return [];
  }

  try {
    const whereClause = productId 
      ? {
          OR: [
            { productId, senderId: session.user.id, receiverId: otherUserId },
            { productId, senderId: otherUserId, receiverId: session.user.id },
          ],
        }
      : {
          OR: [
            { productId: null, senderId: session.user.id, receiverId: otherUserId },
            { productId: null, senderId: otherUserId, receiverId: session.user.id },
          ],
        };

    const messages = await prisma.message.findMany({
      where: whereClause as any,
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

    // Get unique senders (excluding the seller themselves)
    const messages = await prisma.message.findMany({
      where: { 
        productId,
        senderId: { not: session.user.id },
      },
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

    const previousStatus = product.status;

    // Build update data
    const updateData: any = { status };
    
    // Clear buyerId when unreserving
    if (status === "AVAILABLE") {
      updateData.buyerId = null;
    }
    
    // Save buyerId when reserving or selling
    if (buyerId && (status === "RESERVED" || status === "SOLD")) {
      updateData.buyerId = buyerId;
    }

    await prisma.product.update({
      where: { id: productId },
      data: updateData,
    });

    revalidatePath("/");
    revalidatePath("/product/" + productId);
    revalidatePath("/profile");

    // Send notification when reserving or selling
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

    // Send notification when unreserving (RESERVED -> AVAILABLE)
    if (previousStatus === "RESERVED" && status === "AVAILABLE" && buyerId) {
      await prisma.notification.create({
        data: {
          userId: buyerId,
          type: "UNRESERVED",
          message: `Tu artículo "${product.title}" ya no está reservado`,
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
        readAt: null,
      },
    });
    return count;
  } catch (error) {
    console.error("Failed to get unread count:", error);
    return 0;
  }
}

export async function markMessagesAsRead(productId: string, otherUserId: string) {
  const session = await auth();
  if (!session?.user?.id) {
    return { error: "You must be logged in" };
  }

  try {
    await prisma.message.updateMany({
      where: {
        productId,
        senderId: otherUserId,
        receiverId: session.user.id,
        readAt: null,
      },
      data: {
        readAt: new Date(),
      },
    });
    return { success: true };
  } catch (error) {
    console.error("Failed to mark messages as read:", error);
    return { error: "Failed to mark messages as read" };
  }
}

export async function finalizePurchase(productId: string) {
  const session = await auth();
  if (!session?.user?.id) {
    return { error: "You must be logged in" };
  }

  try {
    const product = await prisma.product.findUnique({
      where: { id: productId },
    });

    if (!product) {
      return { error: "Product not found" };
    }

    // Only the buyer can finalize the purchase
    if (product.buyerId !== session.user.id) {
      return { error: "You can only finalize your own purchase" };
    }

    await prisma.product.update({
      where: { id: productId },
      data: { status: "SOLD" },
    });

    // Notify seller that the product was purchased
    await prisma.notification.create({
      data: {
        userId: product.sellerId,
        type: "SOLD",
        message: `Tu artículo "${product.title}" ha sido comprado. ¡Felicidades!`,
        productId: product.id,
        link: `/product/${product.id}`,
      },
    });

    revalidatePath("/");
    revalidatePath("/product/" + productId);
    revalidatePath("/profile");

    return { success: true };
  } catch (error) {
    console.error("Failed to finalize purchase:", error);
    return { error: "Failed to finalize purchase" };
  }
}

export async function getPurchasedProducts() {
  const session = await auth();
  if (!session?.user?.id) {
    return [];
  }

  try {
    const products = await prisma.product.findMany({
      where: { 
        buyerId: session.user.id,
        status: "SOLD",
      },
      include: {
        seller: {
          select: { name: true, avatar: true },
        },
      },
      orderBy: { updatedAt: "desc" },
    });

    return products;
  } catch (error) {
    console.error("Failed to get purchased products:", error);
    return [];
  }
}
