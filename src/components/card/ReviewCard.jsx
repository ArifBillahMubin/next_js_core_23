import Image from "next/image";
import React from "react";

const ReviewCard = ({ review }) => {
    const { user, photo, rating, review: comment, likes, date } = review;

    return (
        <div className="border rounded-2xl p-6 shadow-sm hover:shadow-lg transition-all duration-300 ">
            {/* Header */}
            <div className="flex justify-between items-start">
                <div className="flex items-center gap-4">
                    {/* <img
                        src={photo}
                        alt={user}
                        className="w-14 h-14 rounded-full object-cover"
                    /> */}
                    <Image
                        src={photo}
                        alt={user}
                        className="w-14 h-14 rounded-full object-cover"
                        width={56}
                        height={56}
                    ></Image>

                    <div>
                        <h3 className="font-semibold text-lg">{user}</h3>
                        <p className="text-sm text-gray-500">
                            {new Date(date).toLocaleDateString()}
                        </p>
                    </div>
                </div>

                <div className="flex text-yellow-500 text-lg">
                    {"⭐".repeat(rating)}
                </div>
            </div>

            {/* Review */}
            <p className="mt-5 text-gray-700 leading-8">
                {comment}
            </p>

            {/* Footer */}
            <div className="flex justify-between items-center mt-6 pt-5 border-t">
                <span className="text-sm text-gray-500">
                    {likes.length} people liked this
                </span>

                <button className="flex items-center gap-2 px-5 py-2 rounded-lg border hover:bg-red-50 hover:border-red-500 hover:text-red-500 transition">
                    ❤️
                    <span>Like ({likes.length})</span>
                </button>
            </div>
        </div>
    );
};

export default ReviewCard;