import { useState } from "react";
import Logo from "./Logo";
import { Search, User, ShoppingCart, Heart, Menu, X } from "lucide-react";

const Navbar = () => {
  const [openNav, setOpenNav] = useState(false);

  const navitems = [
    { name: "Home", link: "/" },
    { name: "Men", link: "/" },
    { name: "Women", link: "/" },
    { name: "Shop", link: "/" },
    { name: "Pages", link: "/" },
    { name: "Contact", link: "/" },
  ];

  const logos = [
    { name: "Search", icon: Search },
    { name: "User", icon: User },
    { name: "Wishlist", icon: Heart },
    { name: "Cart", icon: ShoppingCart },
  ];

  return (
    <div className="w-full bg-white shadow-sm">
      <div className="container mx-auto flex justify-between items-center py-3 px-4">
        {/* Logo */}
        <Logo />
        {/* Desktop Navigation */}
        <ul className="hidden md:flex space-x-6">
          {navitems.map((item) => (
            <li key={item.name}>
              <a
                href={item.link}
                className="hover:text-black text-gray-600 text-lg transition duration-300"
              >
                {item.name}
              </a>
            </li>
          ))}
        </ul>

        {/* Icons (Always visible) */}
        <div className="hidden md:flex space-x-4">
          {logos.map((logo, index) => {
            const Icon = logo.icon;
            return (
              <a href="#" key={index}>
                <Icon className="w-6.5 h-6.5 p-0.5 text-black cursor-pointer  hover:bg-gray-200 border rounded-lg border-none transition" />
              </a>
            );
          })}
        </div>

        {/* Mobile Menu Button */}
        <button
          className="md:hidden text-gray-700"
          onClick={() => setOpenNav(!openNav)}
        >
          {openNav ? <X className="w-7 h-7" /> : <Menu className="w-7 h-7" />}
        </button>
      </div>

      {/* Mobile Navigation */}
      {openNav && (
        <div className="md:hidden bg-white border-t ">
          <ul className="flex flex-col items-center py-4 space-y-4">
            {navitems.map((item) => (
              <li key={item.name}>
                <a
                  href={item.link}
                  className="hover:text-black text-gray-600 text-lg transition duration-300"
                >
                  {item.name}
                </a>
              </li>
            ))}
          </ul>

          {/* Mobile Icons */}
          <div className="flex justify-center space-x-6 pb-4">
            {logos.map((logo, index) => {
              const Icon = logo.icon;
              return (
                <a href="#" key={index}>
                  <Icon className="w-6 h-6 text-gray-600 cursor-pointer hover:text-black transition" />
                </a>
              );
            })}
          </div>
        </div>
      )}
    </div>
  );
};

export default Navbar;
