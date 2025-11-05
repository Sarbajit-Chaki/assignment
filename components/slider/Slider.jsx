"use client";
import * as React from "react";
import {
  Carousel,
  CarouselContent,
  CarouselItem,
} from "@/components/ui/carousel";
import Autoplay from "embla-carousel-autoplay";
import ProductCard from "../product/ProductCard";

const Slider = ({ data }) => {
  const plugin = React.useRef(
    Autoplay({ delay: 5000, stopOnInteraction: true })
  );
  return (
    <Carousel plugins={[plugin.current]} className="w-full mt-4">
      <CarouselContent className="-ml-1">
        {data.map(
          (product, index) =>
            ((product.isFeatured && index > 2) && (
              <CarouselItem key={index} className="pl-1 basis-1/3">
                <div className="p-1">
                  <ProductCard
                    name={product.name}
                    slug={product.slug}
                    image={product.variants[0].image}
                    price={product.price}
                    category={product.category}
                    height={"200px"}
                    labelPosition="bottom"
                  />
                </div>
              </CarouselItem>
            ))
        )}
      </CarouselContent>
    </Carousel>
  );
};

export default Slider;
