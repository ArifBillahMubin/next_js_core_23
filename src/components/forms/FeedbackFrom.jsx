"use client";
import React from 'react';

const FeedbackFrom = () => {
    const handleFeedbackForm = async (e)=>{
        e.preventDefault()
        const message = e.target.message.value;
        const res = await fetch(`${process.env.NEXT_PUBLIC_server}/api/feedback`, {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body:JSON.stringify({message})
        });

        const data = await res.json();
        console.log(data)

        if(data.insertedId){
            alert('success......')
        }else{
            alert('error...')
        }
    }

    return (
        <div>
            <form onSubmit={handleFeedbackForm} className='text-center space-y-2 mt-10'>
                <textarea
                    className='border-dashed border-2 p-2'
                    name="message"
                    id=""
                    cols={40}
                    rows={7}
                    placeholder='ender your feedback'
                    required
                ></textarea>
                <br />
                <hr />
                <button className='border-2 rounded-2xl bg-amber-500 hover:bg-amber-700 cursor-pointer w-fit px-2 py-1'>Add feedback</button>
            </form>
        </div>

    );
};

export default FeedbackFrom;