import { prisma } from "@/lib/prisma";
import ClientHome from "./ClientHome";

export const dynamic = "force-dynamic";

export default async function Home() {
  const products = await prisma.product.findMany({
    where: { status: "AVAILABLE" },
    orderBy: { createdAt: "desc" },
    include: { seller: true },
  });

  return <ClientHome products={products} />;
}
