import React from "react";

const FoodCardSkeleton = () => {
    return (
        <div className="rounded-2xl shadow-md overflow-hidden animate-pulse">
            {/* Image */}
            <div className="h-56 bg-gray-300"></div>

            {/* Content */}
            <div className="p-5">
                <div className="h-6 w-24 bg-gray-300 rounded-full"></div>

                <div className="h-6 bg-gray-300 rounded mt-4 w-3/4"></div>

                <div className="h-8 bg-gray-300 rounded mt-5 w-1/3"></div>

                <div className="flex gap-3 mt-6">
                    <div className="flex-1 h-10 bg-gray-300 rounded-lg"></div>
                    <div className="flex-1 h-10 bg-gray-300 rounded-lg"></div>
                </div>
            </div>
        </div>
    );
};

export default FoodCardSkeleton;