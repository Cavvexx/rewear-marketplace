import { prisma } from "@/lib/prisma";
import { notFound } from "next/navigation";
import ClientProductDetail from "./ClientProductDetail";

export default async function ProductPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  
  const product = await prisma.product.findUnique({
    where: { id },
    include: { seller: true },
  });

  if (!product) {
    notFound();
  }

  return <ClientProductDetail product={product} />;
}
