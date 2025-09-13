import Link from 'next/link';
import React from 'react'



export default function blogPage() {

    const blogs = [
        {
            id: 1,
            title: "Getting Started with Web Development",
            author: "Nazmul Haqqi",
            date: "2025-08-20",
            content: "Web development is an exciting journey. In this post, we’ll explore the basics of HTML, CSS, and JavaScript to kickstart your learning path."
        },
        {
            id: 2,
            title: "Why Responsive Design Matters",
            author: "Guest Author",
            date: "2025-08-18",
            content: "A responsive website improves user experience across devices. Learn why mobile-first design is essential in modern web development."
        },
        {
            id: 3,
            title: "Top 5 JavaScript ES6 Features",
            author: "Nazmul Haqqi",
            date: "2025-08-15",
            content: "ES6 introduced powerful features like let/const, arrow functions, template literals, and more. Here’s a quick breakdown of the most useful ones."
        },
        {
            id: 4,
            title: "Boosting Website Performance",
            author: "Developer Team",
            date: "2025-08-10",
            content: "Optimizing images, minifying CSS/JS, and using lazy loading can drastically improve website speed and SEO rankings."
        }
    ];

    return (
        <>
            <div className='grid grid-cols-2 gap-6 my-10 bg-teal-200 py-8'>
                {
                    blogs.map(blog => <div
                        key={blog.id}
                        className='w-sm border px-6 py-8 rounded-2xl ml-6'
                    >
                        <p>Id: {blog.id}</p>
                        <h1>Title: {blog.title}</h1>
                        <button
                            className='bg-amber-50 p-2 rounded-2xl'
                        ><Link href={`/blog/${blog.id}`}>View Details</Link>
                        </button>
                    </div>)
                }
            </div>
        </>
    )
}
