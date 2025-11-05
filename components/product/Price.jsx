const Price = ({ price, currency }) => {
  return (
    <div className="flex-none rounded-full bg-blue-600 p-2 text-white text-xs font-semibold">
      ${price} <span>USD</span>
    </div>
  );
};

export default Price;
