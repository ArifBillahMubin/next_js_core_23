import Link from 'next/link';
import React from 'react';

const Header = () => {
    return (
        <div className="bg-gray-800 text-white py-4 px-8">
            <div className="flex items-center justify-between">
                <Link href="/">
                    <img className="w-[120px] h-[30px]" src="/logo.png" alt="Logo" />
                </Link>
                <div className="flex items-center space-x-4">
                    <Link href="/about" className="mr-4 hover:text-gray-400">About</Link>
                    <Link href="/contact" className="hover:text-gray-400">Contact</Link>
                    <Link href="/foods" className="ml-4 hover:text-gray-400">Foods</Link>
                    <Link href="/reviews" className="ml-4 hover:text-gray-400">Reviews</Link>
                    <Link href="/feedback" className="ml-4 hover:text-gray-400">feedback</Link>

                </div>
            </div>
        </div>
    );
};

export default Header;