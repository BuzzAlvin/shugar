import { useState } from "react";
import { LuSearch, LuHeart, LuShoppingCart } from "react-icons/lu";
import {FaBars} from "react-icons/fa"

const Navbar = () => {
    const [active, setActive] = useState("product");

  const navLink = [
    {
      id: 1,
      name: "product",
    },
    {
      id: 2,
      name: "find store",
    },
    {
      id: 3,
      name: "about us",
    },
    {
      id: 4,
      name: "blog",
    },
  ];

  const navIcons = [
    {Icon: <LuSearch className="nav-icon" />, label: "Search"},
    {Icon: <LuHeart className="nav-icon" />, label: "Favorites"},
    {Icon: <LuShoppingCart className="nav-icon" />, label: "Cart"},
  ]
  return (
    <nav className="">
      <img src="/images/logo.png" alt="logo image" className="w-30 sm:w-45 md:w-50" />

    {/* Navigation for tablet and desktop */}
      <div className=" justify-between bg-white/35 w-76 py-1 px-1 rounded-full hidden md:flex">
        {navLink.map((link) => (
          <button
            key={link.id}
            href="#"
            className={`py-2 px-2 rounded-full capitalize text-xs md:text-sm cursor-pointer ${active === link.name ? "bg-white" : "text-white"}`}
            onClick={() => setActive(link.name)}
          >
            {link.name}
          </button>
        ))}
      </div>

        {/* Navigation for tablet and desktop */}
      <div className="gap-2 hidden md:flex">
        {navIcons.map((icon, index) => (
            <button key={index} className="nav-icon-container">{icon.Icon}</button>
        ))}
      </div>

      {/* Navigation for mobile */}
      <div className="mr-2 text-white text-[18px] sm:text-[23px] block md:hidden cursor-pointer">
        <FaBars />
      </div>
    </nav>
  );
};

export default Navbar;
