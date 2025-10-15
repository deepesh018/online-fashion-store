import React from 'react'
import Banner02 from "../../assets/images/Banner02.jpg"

const SalePromo = () => {
    return (
        <div
            className=" w-full h-[400px] md:h-[500px]  justify-center items-center p-5"
        >
            <div
                className="relative w-full h-full md:full bg-cover bg-center flex items-center justify-center"
                style={{ backgroundImage: `url(${Banner02})` }}
            >
                {/* Overlay */}
                <div className="absolute inset-0 bg-black/40"></div>

                {/* Content */}
                <div className="relative text-center text-white px-6">
                    <h1 className="text-3xl md:text-5xl font-bold mb-4">
                        🔥 Big Fashion Sale Is Here!
                    </h1>
                    <p className="text-lg md:text-xl mb-6">
                        Get up to <span className="font-semibold">60% OFF</span> on latest trends
                    </p>

                    <div className="flex justify-center gap-4">
                        <button className="bg-white text-black font-semibold px-5 py-2 rounded-full hover:bg-gray-200 transition cursor-pointer">
                            <a href="./products">Shop Now</a>
                            
                        </button>
                        <button className="bg-transparent border border-white text-white font-semibold px-5 py-2 rounded-full hover:bg-white hover:text-black transition cursor-pointer">
                            <a href="/products">Learn More</a>  
                        </button>
                    </div>
                </div>
            </div>
        </div>
    )
}

export default SalePromo