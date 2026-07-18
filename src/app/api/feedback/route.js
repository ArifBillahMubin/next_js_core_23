import { connect } from "@/app/lib/dbconnect";
import { feedback } from "../route";
import { revalidatePath } from "next/cache";

const feedbackCollection = connect("feedbacks");

export async function GET(request) {
    try {
        
        const result = await feedbackCollection.find().toArray();

        return Response.json(result);
    } catch (error) {
        console.error("Mongo Error:", error);

        return Response.json(
            { message: error.message },
            { status: 500 }
        );
    }
}

export async function POST(request) {
    const { message } = await request.json();

    if (!message || typeof message !== "string") {
        return Response.json(
            {
                message: "Please send a message.",
            },
            {
                status: 400,
            }
        );
    }

    const newFeedback = {
        message,
        date: new Date().toISOString(),
    };

    const result = await feedbackCollection.insertOne(newFeedback);
    revalidatePath("/feedback")

    return Response.json(result, {
        status: 201,
    });
}
