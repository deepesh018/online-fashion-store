import React from 'react'
import fashion_01 from "../../assets/images/men_fashion.jpg";
import fashion_02 from "../../assets/images/women_fashion.jpg";
import fashion_03 from "../../assets/images/unisex_fashion.jpg";

const Categories = () => {
  const cardItems = [
    {
      name: "MEN'S",
      btnText: "Shop Now",
      img: fashion_01,
      link: "/products"
    },
    {
      name: "WOMEN'S",
      btnText: "Shop Now",
      img: fashion_02,
      link: "/products"
    },
    {
      name: "UNISEX",
      btnText: "Shop Now",
      img: fashion_03,
      link: "/products"
    },
  ]

  return (
    <section className="relative w-full py-6 px-6">
      <div className="container mx-auto grid grid-cols-1 sm:grid-cols-3 gap-4">
        {cardItems.map((item, index) => (
          <div 
            key={index} 
            className="relative h-[250px] rounded-lg overflow-hidden group "
            style={{ backgroundImage: `url(${item.img})`, backgroundSize: "cover", backgroundPosition: "center" }}
          >
            {/* Overlay */}
            <div className="absolute inset-0 bg-black/40 group-hover:bg-black/60 transition-all"></div>

            {/* Content */}
            <div className="relative z-10 flex flex-col items-center justify-center h-full text-white">
              <h2 className="text-xl font-bold mb-3">{item.name}</h2>
              <button className="px-4 py-2 bg-white text-black rounded hover:bg-gray-200 cursor-pointer transition">
                <a href={item.link}>{item.btnText}</a>             
              </button>
            </div>
          </div>
        ))}
      </div>
    </section>
  )
}

export default Categories
