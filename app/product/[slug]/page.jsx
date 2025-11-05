import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import ProductDetails from "./ProductDetails";

export const revalidate = 60;

export default async function product({ params }) {
  const { slug } = await params;
  const res = await fetch(`${process.env.BASE_URL}/api/products/${slug}`, {
    next: { revalidate: 60 },
  });
  const product = await res.json();

  return (
    <>
      <ProductDetails product={product} />
    </>
  );
}
