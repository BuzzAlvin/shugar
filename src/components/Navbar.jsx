import { useState } from "react";
import { LuSearch, LuHeart, LuShoppingCart } from "react-icons/lu";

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
      <img src="/images/logo.png" alt="logo image" className="w-50" />

      <div className="flex justify-between bg-white/35 w-76 py-1 px-1 rounded-full">
        {navLink.map((link) => (
          <button
            key={link.id}
            href="#"
            className={`py-2 px-2 rounded-full capitalize text-xs md:text-sm cursor-pointer ${active === link.name ? "bg-white text-red-600" : "text-white"}`}
            onClick={() => setActive(link.name)}
          >
            {link.name}
          </button>
        ))}
      </div>

      <div className="flex gap-2">
        {navIcons.map((icon, index) => (
            <button key={index} className="nav-icon-container">{icon.Icon}</button>
        ))}
      </div>
    </nav>
  );
};

export default Navbar;
