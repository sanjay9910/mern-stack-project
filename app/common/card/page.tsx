'use client';

import { useRouter } from "next/navigation";

export default function BlogCard({ blog }) {
  const router = useRouter();

  const handleClick = () => {
    router.push(`/blog/${blog._id}`);
  };

  return (
    <div className="bg-white rounded-2xl border-2 border-blue-700 shadow-sm w-full max-w-sm h-[370px] flex flex-col overflow-hidden">
      <div className="absolute mt-2 ml-2 bg-white px-3 py-1 rounded-full text-xs shadow">
        ❤️ {blog.likes?.length || 0}
      </div>
      {/* IMAGE */}
      <div className="w-full h-48 flex-shrink-0">
        <img
          src={`http://localhost:3001/${blog.image}`}
          alt="blog"
          className="w-full h-full object-cover"
        />
      </div>

      {/* CONTENT */}
      <div className="p-4 flex flex-col flex-grow">

        {/* TITLE */}
        <h2 className="text-base font-semibold text-gray-800 line-clamp-2">
          {blog.title}
        </h2>

        {/* DESCRIPTION */}
        <p className="text-gray-500 text-sm mt-2 line-clamp-3 flex-grow">
          {blog.content}
        </p>

        {/* FOOTER */}
        <div className="flex justify-between items-center mt-4">

          <span className="text-xs text-gray-400">
            💬 {blog.comments?.length || 0}
          </span>

          <button
            onClick={handleClick}
            className="text-sm bg-blue-700 font-bold p-1 px-2 rounded-sm text-bold text-white"
          >
            Read More →
          </button>

        </div>

      </div>
    </div>
  );
}