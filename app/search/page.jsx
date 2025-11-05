import SearchProducts from "@/components/searchProducts/searchProducts";

export const dynamic = "force-dynamic";

export default async function Search() {
  const res = await fetch(`${process.env.BASE_URL}/api/products`, {
    cache: "no-store"
  });
  const data = await res.json();

  return (
    <>
      <SearchProducts data={data} />
    </>
  );
}
