import { Prisma } from "@prisma/client";

export interface UserBasic {
  id: string;
  name: string | null;
  avatar: string | null;
  bio?: string | null;
}

export interface ProductBasic {
  id: string;
  title: string;
  price: number;
  images: string[];
  status: string;
  location?: string;
  sellerId?: string;
  seller?: UserBasic;
}

export interface ProductWithDetails extends ProductBasic {
  description: string;
  category: string;
  condition: string;
  brand: string | null;
  size: string;
  buyerId?: string | null;
  seller?: UserBasic;
}

export interface MessageWithSender {
  id: string;
  content: string;
  productId: string | null;
  senderId: string;
  receiverId: string;
  readAt: Date | null;
  createdAt: Date;
  sender: UserBasic;
}

export interface Conversation {
  productId: string | null;
  product: ProductBasic | null;
  otherUserId: string;
  otherUser: UserBasic;
  lastMessage: MessageWithSender;
}

export interface NotificationData {
  id: string;
  userId: string;
  type: string;
  message: string;
  productId: string | null;
  link: string | null;
  read: boolean;
  createdAt: Date;
}

export interface ActionResult<T = void> {
  success?: boolean;
  error?: string;
  data?: T;
}

export type ProductStatus = "AVAILABLE" | "RESERVED" | "SOLD";
export type Category = "TOPS" | "BOTTOMS" | "OUTERWEAR" | "DRESSES" | "SHOES" | "ACCESSORIES";
export type Condition = "NEW" | "LIKE_NEW" | "GOOD" | "FAIR";
