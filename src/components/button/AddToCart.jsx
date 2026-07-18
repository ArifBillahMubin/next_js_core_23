"use client";
import { CartContext } from '@/context/CartProvider';
import React, { use, useState } from 'react';

const AddToCart = ({ food }) => {
    const [inCart, setInCart] = useState(false);
    const {addToCart} = use(CartContext);
    

    const handleAddCart = () => {
        addToCart(food);
        setInCart(true);
    };

    return (
        <button disabled={inCart} onClick={handleAddCart} className="flex-1 bg-orange-500 hover:bg-orange-600 text-white font-semibold py-2 rounded-lg transition disabled:bg-gray-400 disabled:cursor-not-allowed">
            {inCart ?  'Added': 'Add to Cart'}
        </button>
    );
};

export default AddToCart;