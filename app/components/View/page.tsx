'use client';

import React, { useEffect, useState } from 'react';
import { Heart, MessageCircle, Share2 } from 'lucide-react';
import { motion } from 'framer-motion';
import { useParams } from 'next/navigation';
import {
  getSingleBlogApi,
  likeBlogApi,
  commentApi,
} from '@/app/services/blogApi';

export default function Page() {
  const { id } = useParams();

  const [blog, setBlog] = useState<any>(null);
  const [comment, setComment] = useState('');

  // 🔥 FETCH BLOG
  const fetchBlog = async () => {
    const res = await getSingleBlogApi(id);
    setBlog(res.data.blog);
  };

  useEffect(() => {
    fetchBlog();
  }, []);

  // ❤️ LIKE
  const handleLike = async () => {
    await likeBlogApi(id);
    fetchBlog();
  };

  // 💬 COMMENT
  const handleComment = async () => {
    if (!comment.trim()) return;

    await commentApi(id, { text: comment });
    setComment('');
    fetchBlog();
  };

  if (!blog) return <p className="text-center mt-10">Loading...</p>;

  return (
    <div className="min-h-screen bg-gradient-to-br from-[#eef2ff] via-white to-[#f5f3ff] py-10 px-4 flex justify-center">

      <motion.div
        initial={{ opacity: 0, y: 40 }}
        animate={{ opacity: 1, y: 0 }}
        className="max-w-3xl w-full bg-white rounded-3xl shadow-xl overflow-hidden"
      >

        {/* IMAGE */}
        <img
          src={`http://localhost:3001/${blog.image}`}
          className="w-full h-64 object-cover"
        />

        <div className="p-6 space-y-5">

          {/* TITLE */}
          <h1 className="text-2xl font-bold">{blog.title}</h1>

          {/* AUTHOR */}
          <p className="text-sm text-gray-500">
            By {blog.user?.name}
          </p>

          {/* CONTENT */}
          <p className="text-gray-600">{blog.content}</p>

          {/* ACTIONS */}
          <div className="flex items-center gap-5 border-t pt-4">

            {/* LIKE */}
            <button
              onClick={handleLike}
              className="flex items-center gap-2 bg-gray-100 px-4 py-2 rounded-full"
            >
              <Heart size={16} />
              {/* {blog.likes?.length || 0} */}
            </button>

            {/* COMMENTS COUNT */}
            <div className="flex items-center gap-2 text-gray-500">
              <MessageCircle size={16} />
              {blog.comments?.length || 0}
            </div>

          </div>

          {/* COMMENT INPUT */}
          <div className="flex gap-2">
            <input
              value={comment}
              onChange={(e) => setComment(e.target.value)}
              placeholder="Write comment..."
              className="flex-1 border p-2 rounded"
            />
            <button
              onClick={handleComment}
              className="bg-blue-500 text-white px-4 rounded"
            >
              Post
            </button>
          </div>

          {/* COMMENTS LIST */}
          <div className="space-y-3">
            {blog.comments?.map((c: any, i: number) => (
              <div key={i} className="bg-gray-100 p-3 rounded">
                <p className="font-semibold">{c.user?.name}</p>
                <p className="text-sm">{c.text}</p>
              </div>
            ))}
          </div>

        </div>

      </motion.div>
    </div>
  );
}