import React from 'react';

const FoodDetailsSkeleton = () => {
    return (
        <div className="max-w-7xl mx-auto px-5 py-12 animate-pulse">

            <div className="grid lg:grid-cols-2 gap-12">

                <div className="h-[500px] rounded-2xl bg-gray-200"></div>

                <div>

                    <div className="h-8 w-28 bg-gray-200 rounded-full"></div>

                    <div className="h-12 w-3/4 bg-gray-200 rounded mt-6"></div>

                    <div className="space-y-4 mt-8">
                        <div className="h-4 bg-gray-200 rounded"></div>
                        <div className="h-4 bg-gray-200 rounded"></div>
                        <div className="h-4 w-2/3 bg-gray-200 rounded"></div>
                    </div>

                    <div className="space-y-5 mt-10">
                        <div className="h-6 bg-gray-200 rounded"></div>
                        <div className="h-6 bg-gray-200 rounded"></div>
                        <div className="h-8 w-40 bg-gray-200 rounded"></div>
                    </div>

                    <div className="h-12 w-44 bg-gray-200 rounded-xl mt-10"></div>

                </div>

            </div>

            <div className="mt-20">
                <div className="h-10 w-56 bg-gray-200 rounded mb-6"></div>
                <div className="aspect-video rounded-2xl bg-gray-200"></div>
            </div>

        </div>
    );
};

export default FoodDetailsSkeleton;