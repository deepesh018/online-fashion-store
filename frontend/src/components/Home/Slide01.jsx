import React from 'react'
import Image05 from "../../assets/Home/hero_img5.jpg";

const Slide01 = () => {
    return (
        <div>
            <div className="border-gray-800 m-4 ">
                <img
                    src={Image05}
                    alt="Hero Image"
                    className="w-full  md:h-[600px]   object-cover rounded-lg" />

            </div>
        </div>
    )
}

export default Slide01