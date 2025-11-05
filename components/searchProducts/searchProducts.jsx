"use client";
import Link from "next/link";
import ProductCard from "../product/ProductCard";
import { useState } from "react";


export default function SearchProducts({ data }) {
    const [sortby, setSortby] = useState("relevance");
    const  [products, setProducts] = useState(data);


  return (
    <>
      <div className=" text-white min-h-screen w-full flex justify-between">
        <div className=" w-[12%] px-5">
          <p className=" text-gray-500 text-xs">Collections</p>
          <div className=" text-sm my-2 flex flex-col gap-y-2">
            <Link href={`/search`} className=" hover:underline ">All</Link>
            <Link href={`/search/bags`} className=" hover:underline ">
              Bags
            </Link>
            <Link href={`/search/drinkwares`} className=" hover:underline ">
              Drinkware
            </Link>
            <Link href={`/search/electronics`} className=" hover:underline ">
              Electronics
            </Link>
            <Link href={`/search/kids`} className=" hover:underline ">
              Kids
            </Link>
            <Link href={`/search/hoodies`} className=" hover:underline ">
              Hoodies
            </Link>
            <Link href={`/search/headwares`} className=" hover:underline ">
              Headwear
            </Link>
            <Link href={`/search/jackets`} className=" hover:underline ">
              Jackets
            </Link>
            <Link href={`/search/tshirts`} className=" hover:underline ">
              Tshirts
            </Link>
            <Link href={`/search/stickers`} className=" hover:underline ">
              Stickers
            </Link>
          </div>
        </div>

        <div className=" w-[74%]">
          <div className="grid grid-cols-3 gap-4 my-6">
            {products.map((product) => (
              <ProductCard
                key={product._id}
                name={product.name}
                slug={product.slug}
                description={product.description}
                image={product.variants[0].image}
                price={product.price}
                category={product.category}
                variants={product.variants}
                size={product.size}
                height={"350px"}
                width={"350px"}
                labelPosition="bottom"
              />
            ))}
            {products.length === 0 && (
              <p className=" text-lg text-gray-500">No products found</p>
            )}
          </div>
        </div>

        <div className=" w-[12%]">
          <p className=" text-gray-500 text-xs">Sort by</p>
          <div className=" text-sm my-2 flex flex-col gap-y-2">
            <p onClick={()=>setProducts([...data])} className=" hover:underline cursor-pointer ">Relevance</p>
            <p onClick={()=>setProducts(data.filter((product) => product.isFeatured))} className=" hover:underline cursor-pointer ">Trending</p>
            <p onClick={()=>setProducts([...data].sort((a, b) => b.createdAt - a.createdAt))} className=" hover:underline cursor-pointer ">Latest arrivals</p>
            <p onClick={()=>setProducts([...data].sort((a, b) => a.price - b.price))} className=" hover:underline cursor-pointer ">Price: Low to High</p>
            <p onClick={()=>setProducts([...data].sort((a, b) => b.price - a.price))} className=" hover:underline cursor-pointer ">Price: High to Low</p>
          </div>
        </div>
      </div>
    </>
  );
}
