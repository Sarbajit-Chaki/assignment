import Price from "./Price";

const ProductLabel = ({ price, name }) => {
  return (
    <div className="flex items-center justify-between gap-x-2 bg-black/50 backdrop-blur-md border border-white/30 px-1 py-1 rounded-full">
      <p className="ml-2 text-xs font-semibold text-white">{name}</p>
      <Price price={price} />
    </div>
  );
};

export default ProductLabel;
