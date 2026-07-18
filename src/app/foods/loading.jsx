import FoodCardSkeleton from '@/components/skeleton/FoodCardSkeleton';
import React from 'react';

const loading = () => {
    return (
        <div className='grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4'>
            {
                [...Array(12)].map((_, index) => (
                    <FoodCardSkeleton key={index} />
                ))
            }
        </div>
    );
};

export default loading;