import Link from "next/link";

const Logo = () => {
  return (
    <Link className="flex items-center gap-x-2" href={"/"}>
      <div className="p-2 border-white/30 border rounded-xl">
        <svg
          xmlns="http://www.w3.org/2000/svg"
          aria-label="Acme Store logo"
          viewBox="0 0 32 28"
          className=" h-4 w-4 fill-white"
        >
          <path d="M21.5758 9.75769L16 0L0 28H11.6255L21.5758 9.75769Z"></path>
          <path d="M26.2381 17.9167L20.7382 28H32L26.2381 17.9167Z"></path>
        </svg>
      </div>
      <div className="text-sm font-bold uppercase text-white">Acme Store</div>
    </Link>
  );
};

export default Logo;
