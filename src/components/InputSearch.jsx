"use client"
import { useRouter, useSearchParams } from 'next/navigation';
import React from 'react';

const InputSearch = ({ className }) => {
    const router = useRouter();
    const params = useSearchParams();

    const handleSubmit = (e) => {
        e.preventDefault();
        // console.log(e.target.search.value);\
        const value = e.target.search.value;
        const searchParams = new URLSearchParams(params.toString());
        searchParams.set('search', value);
        router.push(`foods/?${searchParams.toString()}`);
        
    };

    return (
        <div className={className}>
            <form onSubmit={handleSubmit}>
                <input type="text" name="search" className='p-2 rounded-2xl border-2 border-amber-500' placeholder='Entered your food name' />
                <button className='bg-amber-500 text-white p-2 rounded-2xl hover:bg-amber-600'>Search</button>
            </form>
        </div>
    );
};

export default InputSearch;