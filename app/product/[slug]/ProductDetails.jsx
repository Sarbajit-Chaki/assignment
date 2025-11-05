"use client";
import { useState } from "react";
import Image from "next/image";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

export default function ProductDetails({ product }) {
  const [selectedVariant, setSelectedVariant] = useState(
    product.variants?.[0] || null
  );

  const [selectedSize, setSelectedSize] = useState(product?.size[0] || null);

  const currentVariant =
    product.variants?.find((v) => v === selectedVariant) ||
    product.variants?.[0] ||
    {};

  const addToCart = () => {
    const cart = JSON.parse(localStorage.getItem("cartItems") || "[]");

    // Create a new cart item
    const newItem = {
      ...product,
      size: selectedSize,
      variant: selectedVariant,
      variants: undefined, // cleanup if not needed
      quantity: 1,
    };

    // Check if same product (same id, size, and variant color) already exists
    const existingIndex = cart.findIndex(
      (item) =>
        item._id === newItem._id &&
        item.size === newItem.size &&
        item.variant?.color === newItem.variant?.color
    );

    if (existingIndex !== -1) {
      // If found, just increase quantity
      cart[existingIndex].quantity += 1;
    } else {
      // Otherwise, add new product
      cart.push(newItem);
    }

    // Save updated cart
    localStorage.setItem("cartItems", JSON.stringify(cart));
  };

  return (
    <>
      <div className=" min-h-screen w-full text-white ">
        <div className=" bg-black h-screen mx-8 p-10 rounded-md flex items-center">
          <div className="flex justify-center w-3/5">
            <img
              src={currentVariant.image || product.variants[0].image}
              alt={product.name}
              width={350}
              height={350}
              className=" object-contain"
            />
          </div>

          <div className=" w-2/5">
            <h1 className="text-5xl font-semibold mb-3 w-[500px]">
              {product.name}
            </h1>
            <p className="bg-blue-500 text-white text-lg font-semibold mb-6 w-fit text-center rounded-2xl p-2 ">
              ${product.price}USD
            </p>

            <hr className="border-neutral-800 w-[500px] mb-6" />

            {/* Color */}
            <div className="mb-6">
              <h3 className="uppercase text-sm text-gray-400 mb-2">Color</h3>
              <div className="flex gap-3">
                {product.variants.map((p, i) => (
                  <button
                    key={i}
                    className={`px-4 py-1 rounded-full border border-gray-700 ${
                      selectedVariant === p ? "bg-gray-700" : ""
                    }`}
                    onClick={() => setSelectedVariant(p)}
                  >
                    {p.color}
                  </button>
                ))}
              </div>
            </div>

            {/* Size */}
            <div className="mb-6">
              <h3 className="uppercase text-sm text-gray-400 mb-2">Size</h3>
              <div className="flex flex-wrap gap-3">
                {product.size.map((s, i) => (
                  <button
                    key={i}
                    className={`px-4 py-1 rounded-full border border-gray-700 ${
                      selectedSize === s ? "bg-gray-700" : ""
                    }`}
                    onClick={() => setSelectedSize(s)}
                  >
                    {s}
                  </button>
                ))}
              </div>
            </div>

            {/* Description */}
            <p className="text-gray-400 text-sm mb-8">{product.description}</p>

            {/* Add to Cart Button */}
            <button
              onClick={addToCart}
              className="bg-blue-700 hover:bg-blue-600 w-full flex items-center justify-center gap-2 py-4 rounded-full text-lg font-semibold transition"
            >
              Add To Cart
            </button>
          </div>
        </div>
      </div>
    </>
  );
}
