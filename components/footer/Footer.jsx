import Link from "next/link"
import Logo from "../header/Logo"

const Footer = () => {
  return (
    <div className=" bg-[#171717] px-40 py-12 outline outline-white/20 flex gap-14 w-full">
      <div>
        <Logo />
      </div>
      <div className=" flex flex-col gap-y-4 text-gray-400 text-sm ">
        <Link href={"/home"} className="hover:underline hover:text-white">Home</Link>
        <Link href={"/"} className="hover:underline hover:text-white">About</Link>
        <Link href={"/"} className="hover:underline hover:text-white">Terms & conditions</Link>
        <Link href={"/"} className="hover:underline hover:text-white">Shipping & Return Policy</Link>
        <Link href={"/"} className="hover:underline hover:text-white">Privacy Policy</Link>
        <Link href={"/"} className="hover:underline hover:text-white">FAQ</Link>
      </div>
    </div>
  )
}

export default Footer
