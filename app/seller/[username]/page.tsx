import { notFound } from "next/navigation";
import { getSellerByUsername } from "@/app/actions/getSeller";
import SellerProfileClient from "./SellerProfileClient";

export const dynamic = "force-dynamic";
export const revalidate = 60;

export default async function SellerPage({ params }: { params: Promise<{ username: string }> }) {
  const { username } = await params;
  const seller = await getSellerByUsername(username);

  if (!seller) {
    notFound();
  }

  return <SellerProfileClient seller={seller as any} />;
}
