const ReviewCardSkeleton = () => {
    return (
        <div className="border rounded-2xl p-6 shadow-sm animate-pulse">
            {/* Header */}
            <div className="flex justify-between items-start">
                <div className="flex items-center gap-4">
                    {/* Avatar */}
                    <div className="w-14 h-14 rounded-full bg-gray-200"></div>

                    {/* Name & Date */}
                    <div>
                        <div className="h-5 w-36 bg-gray-200 rounded"></div>
                        <div className="h-4 w-24 bg-gray-200 rounded mt-2"></div>
                    </div>
                </div>

                {/* Rating */}
                <div className="h-5 w-20 bg-gray-200 rounded"></div>
            </div>

            {/* Review Text */}
            <div className="mt-6 space-y-3">
                <div className="h-4 w-full bg-gray-200 rounded"></div>
                <div className="h-4 w-full bg-gray-200 rounded"></div>
                <div className="h-4 w-5/6 bg-gray-200 rounded"></div>
                <div className="h-4 w-2/3 bg-gray-200 rounded"></div>
            </div>

            {/* Footer */}
            <div className="flex justify-between items-center mt-8 pt-5 border-t">
                <div className="h-5 w-28 bg-gray-200 rounded"></div>

                <div className="h-10 w-28 bg-gray-200 rounded-lg"></div>
            </div>
        </div>
    );
};

export default ReviewCardSkeleton;