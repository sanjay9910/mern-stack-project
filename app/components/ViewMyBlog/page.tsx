'use client';

import Image from "next/image";
import { motion } from "framer-motion";

export default function Page() {

  const blogs = [
    {
      id: 1,
      title: "How to Learn Next.js Faster 🚀",
      desc: "Step-by-step guide to mastering Next.js in 2026.",
      date: "March 2026",
      image: "/assets/profile.jpg",
    },
    {
      id: 2,
      title: "React Best Practices 🔥",
      desc: "Improve your React code quality and structure.",
      date: "Feb 2026",
      image: "/assets/profile.jpg",
    },
    {
      id: 3,
      title: "Full Stack Roadmap 🧠",
      desc: "Complete roadmap to become a full stack dev.",
      date: "Jan 2026",
      image: "/assets/profile.jpg",
    },
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-[#eef2ff] via-white to-[#f5f3ff] py-10 px-4">

      <div className="max-w-6xl mx-auto space-y-8">

        {/* Heading */}
        <div className="flex flex-col sm:flex-row justify-between items-center gap-4">

          <h1 className="text-2xl md:text-3xl font-bold text-gray-900">
            📚 My Blogs
          </h1>

          <a
            href="/components/createBlog"
            className="bg-gradient-to-r from-blue-500 to-purple-500 text-white px-5 py-2 rounded-xl hover:scale-105 transition"
          >
            ✍️ Create Blog
          </a>

        </div>

        {/* Blog Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">

          {blogs.map((blog) => (
            <motion.div
              key={blog.id}
              whileHover={{ scale: 1.03 }}
              className="bg-white rounded-2xl shadow-lg overflow-hidden border"
            >

              {/* Image */}
              <div className="relative h-40 w-full">
                <Image
                  src={blog.image}
                  alt="blog"
                  fill
                  className="object-cover"
                />
              </div>

              {/* Content */}
              <div className="p-4 space-y-3">

                <h2 className="font-semibold text-gray-800 line-clamp-2">
                  {blog.title}
                </h2>

                <p className="text-sm text-gray-500 line-clamp-2">
                  {blog.desc}
                </p>

                <p className="text-xs text-gray-400">
                  {blog.date}
                </p>

                {/* Buttons */}
                <div className="flex justify-between items-center pt-2">

                  {/* <button className="text-blue-500 text-sm hover:underline">
                    Read
                  </button> */}

                  <button className="text-red-500 text-sm hover:underline">
                    Delete
                  </button>

                </div>

              </div>

            </motion.div>
          ))}

        </div>

      </div>

    </div>
  );
}