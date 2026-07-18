import Link from "next/link";
import React from "react";
import AddToCart from "../button/AddToCart";
import Image from "next/image";

const FoodCard = ({ food }) => {
    const { title, foodImg, price, category } = food;

    return (
        <div className=" rounded-2xl shadow-md hover:shadow-xl transition-all duration-300 overflow-hidden border ">
            {/* Image */}
            <div className="h-56 overflow-hidden">
                {/* <img
                    src={foodImg}
                    alt={title}
                    className="w-full h-full object-cover hover:scale-105 transition-transform duration-300"
                /> */}
                <Image
                    width={300}
                    height={150}
                    src={foodImg}
                    alt={title}
                    className="w-full h-full object-cover hover:scale-105 transition-transform duration-300"
                ></Image>
            </div>

            {/* Content */}
            <div className="p-5">
                <span className="inline-block px-3 py-1 text-xs font-medium  text-orange-600 rounded-full">
                    {category}
                </span>

                <h2 className="text-xl font-bold mt-3 line-clamp-1">
                    {title}
                </h2>

                <p className="text-2xl font-bold text-orange-600 mt-3">
                    ${price}
                </p>

                {/* Buttons */}
                <div className="flex gap-3 mt-5">
                    <AddToCart food={food} />

                    <Link href={`/foods/${food.id}`} className="flex-1 text-center border border-orange-500 text-orange-500 hover:bg-orange-500 hover:text-white font-semibold py-2 rounded-lg transition">
                        View Details
                    </Link>
                </div>
            </div>
        </div>
    );
};

export default FoodCard;