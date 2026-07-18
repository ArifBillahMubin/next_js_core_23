const getSingleFood = async (id) => {
    const res = await fetch(
        `https://taxi-kitchen-api.vercel.app/api/v1/foods/${id}`,
        {
            cache: "no-store",
        }
    );

    const data = await res.json();
    return data.details || null;
};

const FoodDetails = async ({ params }) => {
    const { id } = await params;
    const food = await getSingleFood(id);

    if (!food) {
        return (
            <div className="min-h-screen flex items-center justify-center">
                <h1 className="text-3xl font-bold">Food Not Found</h1>
            </div>
        );
    }

    const videoId = food.video?.split("v=")[1]?.split("&")[0];
    const embedUrl = `https://www.youtube.com/embed/${videoId}`;

    return (
        <div className="max-w-7xl mx-auto px-5 py-12">

            {/* Food Details */}
            <div className="grid lg:grid-cols-2 gap-12 items-center">

                {/* Food Image */}
                <div>
                    <img
                        src={food.foodImg}
                        alt={food.title}
                        className="w-full h-[500px] object-cover rounded-2xl shadow-lg"
                    />
                </div>

                {/* Food Info */}
                <div>

                    <span className="inline-block border border-gray-300 px-4 py-1 rounded-full text-sm font-medium">
                        {food.category}
                    </span>

                    <h1 className="text-5xl font-bold mt-5">
                        {food.title}
                    </h1>

                    <p className="text-gray-600 mt-6 leading-8">
                        Enjoy this delicious {food.category.toLowerCase()} recipe prepared
                        with fresh ingredients. This recipe is simple, tasty, and perfect
                        for any occasion.
                    </p>

                    <div className="mt-8 space-y-5">

                        <div className="flex justify-between border-b pb-3">
                            <span className="font-semibold">Food ID</span>
                            <span>#{food.id}</span>
                        </div>

                        <div className="flex justify-between border-b pb-3">
                            <span className="font-semibold">Category</span>
                            <span>{food.category}</span>
                        </div>

                        <div className="flex justify-between border-b pb-3">
                            <span className="font-semibold">Price</span>
                            <span className="text-3xl font-bold">
                                ${food.price}
                            </span>
                        </div>

                    </div>

                    <button className="flex-1 px-2 my-4 bg-orange-500 hover:bg-orange-600 text-white font-semibold py-2 rounded-lg transition">
                        Add to Cart
                    </button>

                </div>
            </div>

            {/* Video */}
            {food.video && (
                <div className="mt-20">

                    <h2 className="text-3xl font-bold mb-6">
                        Recipe Video
                    </h2>

                    <div className="aspect-video rounded-2xl overflow-hidden shadow-lg">
                        <iframe
                            src={embedUrl}
                            title={food.title}
                            className="w-full h-full"
                            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                            allowFullScreen
                        />
                    </div>

                </div>
            )}
        </div>
    );
};

export default FoodDetails;