import Link from 'next/link';
import React from 'react';

const Navbar = () => {
    return (
        <div>
            <nav className="flex gap-6 items-center p-4 bg-gray-400 text-black list-none">
                <li><Link href={'/'}>Home</Link></li>
                <li><Link href={'/about'}>About</Link></li>
                <li><Link href={'/service'}>Service</Link></li>
                <li><Link href={'/blog'}>Blog</Link></li>
                <li><Link href={'/posts'}>Posts</Link></li>
            </nav>
        </div>
    );
};

export default Navbar;