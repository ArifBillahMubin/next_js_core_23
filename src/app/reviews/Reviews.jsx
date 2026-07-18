"use client";
import ReviewCard from '@/components/card/ReviewCard';
import ReviewCardSkeleton from '@/components/skeleton/ReviewCardSkeleton';
import { Anek_Bangla } from 'next/font/google';
import React, { useEffect, useState } from 'react';

const anek = Anek_Bangla({
    weight:['400']
})

const Reviews = () => {
    const [reviews, setReviews] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        fetch(' https://taxi-kitchen-api.vercel.app/api/v1/reviews')
            .then((response) => response.json())
            .then((data) => {
                setReviews(data.reviews);
                setLoading(false);
            })
            .catch((error) => console.error('Error fetching reviews:', error));
    }, []);

    if (loading) {
        return (
            <div className='grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4'>
                {
                    [...Array(12)].map((_, index) => (
                        <ReviewCardSkeleton key={index} />
                    ))
                }
            </div>
        );
    }

    return (
        <div className={anek.className}>
            <div className='grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4'>
                {
                    reviews.map((review) => (
                        <ReviewCard key={review.id} review={review} />
                    ))
                }
            </div>
        </div>
    );
}

export default Reviews;