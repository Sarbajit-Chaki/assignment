import SearchProducts from "@/components/searchProducts/searchProducts";

export default async function SearchCategory({ params }) {
    const { slug } = await params;
  const res = await fetch(`${process.env.BASE_URL}/api/products`, {
    cache: "no-store",
  });
  const data = await res.json();

  const matchedProducts = data.filter((product) => product.category.toLowerCase() === slug.toLowerCase());

  return (
    <>
      <SearchProducts data={matchedProducts} />
    </>
  );
}
