import FeedbackCard from '@/components/card/FeedbackCard';
import Link from 'next/link';
import React from 'react';

const baseUrl = process.env.NEXT_PUBLIC_server || "http://localhost:3000"

const getFeedback= async ()=>{
    const res = await fetch(`${baseUrl}/api/feedback`,{
        cache:"force-cache",
        next:{revalidate: 60 }
    })
    return res.json();
}

const FeedbackPage =async () => {
    const feedback =await getFeedback();
    console.log(feedback);
    return (
        <div>
            <div className='flex justify-between items-center'>
                <h2 className='text-2xl font-bold my-2'>Total <span className='text-amber-500 text-4xl'>{feedback.length} </span> feedback found</h2>
                <div className='border-2 rounded-2xl bg-amber-500 hover:bg-amber-700 cursor-pointer w-fit px-2 py-1'>
                    <Link href={'/feedback/add'}>Add feedback</Link>
                </div>
            </div>

            <div className='my-3'>
                {
                    feedback.map(fid=>{
                        return <FeedbackCard key={fid._id} feedback={fid}></FeedbackCard>
                    })
                }
            </div>
        </div>

        
    );
};

export default FeedbackPage;