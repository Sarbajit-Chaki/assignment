import ProductLabel from "./ProductLabel";
import Link from "next/link";

const ProductCard = ({
  name,
  slug,
  description,
  image,
  price,
  category,
  size,
  variants,
  height,
  width,
  labelPosition = "bottom",
}) => {
  return (
    <Link
      href={`/product/${slug}`}
      style={{ height, width }}
      className="bg-black overflow-hidden rounded-lg relative border border-white/20 flex items-center justify-center hover:border-blue-600 trainsition-all duration-200"
    >
      <img
        src={image}
        alt="product"
        className="w-full h-full object-contain hover:scale-105 transition-all duration-200"
      />
      <div
        className={`absolute ${labelPosition === "bottom" ? "left-5 bottom-5" : "top-[20%] left-[10%]"}`}
      >
        <ProductLabel price={price} name={name} />
      </div>
    </Link>
  );
};

export default ProductCard;
