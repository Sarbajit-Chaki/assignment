import ProductCard from "@/components/product/ProductCard";
import Slider from "@/components/slider/Slider";

export default async function Home() {
  const res = await fetch(`${process.env.BASE_URL}/api/products`, {
    cache: "force-cache"
  });
  const data = await res.json();
  console.log(data);

  return (
    <>
      <div className="bg-neutral-900 px-8 py-4 h-screen w-full mb-10">
        <div className="flex gap-x-4">
          <div className="md:w-2/3">
            <ProductCard
              name={data[0].name}
              slug={data[0].slug}
              description={data[0].description}
              image={data[0].variants[0].image}
              price={data[0].price}
              category={data[0].category}
              variants={data[0].variants}
              size={data[0].size}
              height={"450px"}
              labelPosition="center"
            />
          </div>

          <div className="md:w-1/3 flex flex-col justify-between">
            <ProductCard
              name={data[1].name}
              slug={data[1].slug}
              image={data[1].variants[0].image}
              price={data[1].price}
              category={data[1].category}
              height={"210px"}
              labelPosition="bottom"
            />

            <ProductCard
              name={data[2].name}
              slug={data[2].slug}
              image={data[2].variants[0].image}
              price={data[2].price}
              category={data[2].category}
              height={"210px"}
              labelPosition="bottom"
            />
          </div>
        </div>
        <div>
          <Slider data={data} />
        </div>
      </div>
    </>
  );
}
