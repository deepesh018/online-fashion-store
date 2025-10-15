import React from "react";
import { Facebook, Instagram, Twitter, Youtube } from "lucide-react";

const Footer = () => {
  return (
    <footer className="bg-gray-900 text-gray-300 pt-14 pb-8">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        {/* Top Section */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-10 border-b border-gray-700 pb-12">
          {/* Logo + About */}
          <div>
            <h2 className="text-2xl font-extrabold text-white tracking-wide">
              CasuallyCoded
            </h2>
            <p className="mt-4 text-sm text-gray-400 leading-relaxed">
              Your go-to fashion store for Men, Women & Unisex collections.
              Discover trending outfits and accessories at the best prices.
            </p>
          </div>

          {/* Shop */}
          <div>
            <h3 className="text-sm font-bold tracking-wider text-white uppercase mb-4">
              Shop
            </h3>
            <ul className="space-y-3 text-sm">
              {["Men’s Fashion", "Women’s Fashion", "Accessories", "Sale"].map(
                (item, i) => (
                  <li key={i}>
                    <a
                      href="#"
                      className="hover:text-white transition relative after:absolute after:-bottom-1 after:left-0 after:w-0 after:h-[1px] after:bg-white hover:after:w-full after:transition-all after:duration-300"
                    >
                      {item}
                    </a>
                  </li>
                )
              )}
            </ul>
          </div>

          {/* Support */}
          <div>
            <h3 className="text-sm font-bold tracking-wider text-white uppercase mb-4">
              Support
            </h3>
            <ul className="space-y-3 text-sm">
              {["FAQs", "Shipping & Returns", "Contact Us", "Privacy Policy"].map(
                (item, i) => (
                  <li key={i}>
                    <a
                      href="#"
                      className="hover:text-white transition relative after:absolute after:-bottom-1 after:left-0 after:w-0 after:h-[1px] after:bg-white hover:after:w-full after:transition-all after:duration-300"
                    >
                      {item}
                    </a>
                  </li>
                )
              )}
            </ul>
          </div>

          {/* Newsletter */}
          <div>
            <h3 className="text-sm font-bold tracking-wider text-white uppercase mb-4">
              Newsletter
            </h3>
            <p className="text-sm text-gray-400 mb-4">
              Get special offers, free giveaways, and the latest fashion drops.
            </p>
            <form className="flex">
              <input
                type="email"
                placeholder="Enter your email"
                className="w-full px-4 py-2 rounded-l-lg bg-white focus:outline-none text-gray-900 shadow-sm focus:ring-2 "
              />
              <button
                type="submit"
                className="px-5 py-2 cursor-pointer bg-white text-gray-900 font-semibold rounded-r-lg hover:bg-gray-200 transition"
              >
                Subscribe
              </button>
            </form>
          </div>
        </div>

        {/* Bottom Section */}
        <div className="mt-8 flex flex-col md:flex-row items-center justify-between text-sm text-gray-500">
          <p>© {new Date().getFullYear()} CasuallyCoded. All rights reserved.</p>
          <div className="flex space-x-6 mt-4 md:mt-0">
            <a href="#" className="hover:text-white transition">
              <Facebook className="w-5 h-5" />
            </a>
            <a href="#" className="hover:text-white transition">
              <Instagram className="w-5 h-5" />
            </a>
            <a href="#" className="hover:text-white transition">
              <Twitter className="w-5 h-5" />
            </a>
            <a href="#" className="hover:text-white transition">
              <Youtube className="w-5 h-5" />
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
