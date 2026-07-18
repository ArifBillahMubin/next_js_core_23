import React from "react";
import { Pencil, Trash2 } from "lucide-react";

const FeedbackCard = ({ feedback }) => {
    const { _id, message, date } = feedback;

    return (
        <div className="border rounded-2xl p-6 hover:shadow-md transition-all duration-300 my-3">
            {/* Header */}
            <div className="flex justify-between items-center">
                <h3 className="text-lg font-semibold">Feedback</h3>

                <span className="text-sm text-gray-500">
                    {new Date(date).toLocaleDateString()}
                </span>
            </div>

            {/* Message */}
            <p className="mt-5 text-gray-700 leading-8">
                {message}
            </p>

            {/* Footer */}
            <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mt-6 pt-5 border-t">
                <span className="text-sm text-gray-500">
                    ID: {_id.slice(-8)}
                </span>

                <div className="flex gap-3">
                    <button className="flex items-center gap-2 px-4 py-2 rounded-lg border border-blue-500 text-blue-500 hover:bg-blue-500 hover:text-white transition">
                        <Pencil size={18} />
                        Update
                    </button>

                    <button className="flex items-center gap-2 px-4 py-2 rounded-lg border border-red-500 text-red-500 hover:bg-red-500 hover:text-white transition">
                        <Trash2 size={18} />
                        Delete
                    </button>
                </div>
            </div>
        </div>
    );
};

export default FeedbackCard;