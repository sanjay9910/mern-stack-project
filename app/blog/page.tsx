'use client';

import { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import Navbar from '../components/Navbar';
import Footer from '../common/footer/page';
import BlogCard from '../common/card/page';
import { fetchBlogs } from "../redux/features/blogSlice";

export default function BlogPage() {
  const dispatch = useDispatch();

  const { blogs } = useSelector((state: any) => state.blog);

  useEffect(() => {
    dispatch(fetchBlogs());
  }, [dispatch]);

  return (
    <div className="min-h-screen flex flex-col bg-white">

      <Navbar />

      {/* HERO / HEADER */}
      <section className="pt-24 pb-12 px-4 bg-gradient-to-br from-blue-50 via-white to-purple-100 text-center">
        <div className="max-w-3xl mx-auto animate-fadeIn">
          <h1 className="text-3xl sm:text-4xl md:text-5xl font-bold mb-4">
            Discover Amazing Blogs ✨
          </h1>
          <p className="text-gray-600 text-sm sm:text-base">
            Explore ideas, stories, and knowledge from creators around the world.
          </p>
        </div>

        {/* SEARCH */}
        <div className="mt-6 flex justify-center animate-fadeIn delay-200">
          <input
            type="text"
            placeholder="Search blogs..."
            className="w-full max-w-md px-4 py-3 border border-gray-300 rounded-full focus:outline-none focus:ring-2 focus:ring-blue-400 shadow-sm"
          />
        </div>
      </section>

      {/* BLOG GRID */}
      <section className="px-4 py-12 flex-grow">
        <div className="max-w-7xl mx-auto">

          <div className="grid gap-6 sm:grid-cols-2 md:grid-cols-3">

            {blogs && blogs.length > 0 ? (
              blogs.map((blog: any, index: number) => (
                <div key={blog._id} className="animate-fadeIn">
                  <BlogCard blog={blog} />
                </div>
              ))
            ) : (
              <p className="text-center col-span-3">No blogs found</p>
            )}

          </div>

        </div>
      </section>

      <Footer />

      {/* Animation */}
      <style jsx>{`
        .animate-fadeIn {
          animation: fadeIn 0.6s ease-in-out;
        }

        .delay-100 {
          animation-delay: 0.1s;
        }

        .delay-200 {
          animation-delay: 0.2s;
        }

        @keyframes fadeIn {
          from {
            opacity: 0;
            transform: translateY(20px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }
      `}</style>
    </div>
  );
}