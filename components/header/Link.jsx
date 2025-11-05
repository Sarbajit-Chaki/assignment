import Link from "next/link";

const HeaderLink = ({ tag }) => {
  return (
    <div>
      <Link href={tag === "all" ? `/search` : `/search/${tag}`}>
        <p className="capitalize hover:underline hover:text-white text-sm text-white/70">
          {tag}
        </p>
      </Link>
    </div>
  );
};

export default HeaderLink;
