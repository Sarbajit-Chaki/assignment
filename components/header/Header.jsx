import Cart from "./Cart";
import HeaderLink from "./Link";
import Logo from "./Logo";
import SearchComponent from "./SearchComponent";

const tags = ["all", "tshirts", "bags"];

const Header = () => {
  return (
    <div className="w-full flex items-center py-5 px-8 bg-neutral-900 relative">
      <div className="md:w-1/3 flex flex-row items-center gap-x-10">
        <Logo />
        <div className="flex items-center gap-x-4">
          {tags && tags.map((tag, i) => <HeaderLink key={i} tag={tag} />)}
        </div>
      </div>
      <SearchComponent />
      <div className="md:w-1/3 flex justify-end">
        <Cart />
      </div>
    </div>
  );
};

export default Header;
