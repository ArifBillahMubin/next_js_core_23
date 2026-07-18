"use client";
import { CartContext } from '@/context/CartProvider';
import React, { use } from 'react';

const CartItems = () => {
    const {cartItems} = use(CartContext);
    return (
        <div>
            <h2 className='border-2 my-2 rounded-lg text-center'> {cartItems.length} Items Added</h2>
            <div>
                {cartItems.map((item, index) => (
                    <div key={index} className='bg-gray-100 p-2 rounded-lg my-2 text-black'>
                        <hr />
                        <h3>{item.title}</h3>
                        <p>${item.price}</p>
                        <hr />
                        <br />
                    </div>
                ))}
            </div>

        </div>
    );
};

export default CartItems;