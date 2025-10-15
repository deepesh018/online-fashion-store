import React, { useEffect, useState } from 'react'
import hero01 from "../../assets/images/hero_img1.jpg"
import hero02 from "../../assets/images/hero_img2.jpg"
import hero03 from "../../assets/images/hero_img3.jpg"


const Carousel = () => {
    const images = [
        hero01,
        hero02,
        hero03
    ]
    const prevSlide = () => {
        setCurrent((prev) => (prev === 0 ? images.length - 1 : prev - 1));
    }
    const nextSlide = () => {
        setCurrent((prev) => (prev === images.length - 1 ? 0 : prev + 1));
    }
    useEffect(() => {
        const interval = setInterval(() => {
            setCurrent((prev) => (prev === images.length - 1 ? 0 : prev + 1));
        }, 5000);
        return () => clearInterval(interval);
    }, [images.length]);


    const [current, setCurrent] = useState(0);
    return (
        <div className="w-full h-[400px] md:h-[650px] p-4 relative overflow-hidden">

            <div className="relative w-full h-full  md:h-full ">
                {images.map((image, index) => (
                    <a href="/products">
                    <img src={image} alt="dd"
                        key={index}
                        className={`absolute w-full h-full rounded-lg shadow-md shadow-gray-400 transistion-opacity duration-700 ${current === index ? "opacity-100" : "opacity-0"}`}
                    />
                    </a>
                ))}
                <div className="absolute z-30 flex bottom-5 left-1/2 -translate-x-1/2 space-x-3">
                    {images.map((_, index) => (
                        <button
                            key={index}
                            onClick={() => setCurrent(index)}
                            className={`w-3 h-3 rounded-full ${current === index ? "bg-white" : "bg-gray-400/50"}`}
                        >

                        </button>
                    ))}
                </div>
                <button
                    onClick={prevSlide}
                    className="h-full absolute top-0 left-0 flex justify-center items-center px-2 cursor-pointer">
                    <span className="inline-flex items-center justify-center w-10 h-10 rounded-full bg-white/30 hover:bg-white/50">
                        <svg
                            className="w-4 h-4 text-white"
                            xmlns="http://www.w3.org/2000/svg"
                            fill="none"
                            viewBox="0 0 6 10"
                        >
                            <path
                                stroke="currentColor"
                                strokeLinecap="round"
                                strokeLinejoin="round"
                                strokeWidth="2"
                                d="M5 1 1 5l4 4"
                            />
                        </svg>
                    </span>
                </button>
                <button
                    onClick={nextSlide}
                    className="absolute top-0 right-0 z-30 flex items-center justify-center h-full px-5 cursor-pointer"
                >
                    <span className="inline-flex items-center justify-center w-10 h-10 rounded-full bg-white/30 hover:bg-white/50">
                        <svg
                            className="w-4 h-4 text-white"
                            xmlns="http://www.w3.org/2000/svg"
                            fill="none"
                            viewBox="0 0 6 10"
                        >
                            <path
                                stroke="currentColor"
                                strokeLinecap="round"
                                strokeLinejoin="round"
                                strokeWidth="2"
                                d="m1 9 4-4-4-4"
                            />
                        </svg>
                    </span>
                </button>
            </div>

        </div>
    )
}

export default Carousel