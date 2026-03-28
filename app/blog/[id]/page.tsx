'use client';

import React, { useEffect, useState } from 'react';
import { Heart, MessageCircle, Send } from 'lucide-react';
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
  const [loading, setLoading] = useState(false);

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

    setLoading(true);
    await commentApi(id, { text: comment });
    setComment('');
    setLoading(false);
    fetchBlog();
  };

  if (!blog)
    return <p className="text-center mt-10 text-gray-500">Loading...</p>;

  return (
    <div className="min-h-screen bg-gradient-to-br from-[#eef2ff] via-white to-[#f5f3ff] py-10 px-4 flex justify-center">

      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        className="max-w-3xl w-full bg-white rounded-2xl shadow-lg overflow-hidden"
      >

        {/* IMAGE */}
        <div className="w-full h-64 overflow-hidden">
          <img
            src={`http://localhost:3001/${blog.image}`}
            className="w-full h-full object-cover"
          />
        </div>

        <div className="p-6 space-y-6">

          {/* TITLE */}
          <h1 className="text-2xl md:text-3xl font-bold text-gray-900 leading-snug">
            {blog.title}
          </h1>

          {/* AUTHOR */}
          <div className="flex items-center justify-between text-sm text-gray-500">
            <p>✍️ {blog.user?.name}</p>
            <p>{new Date(blog.createdAt).toDateString()}</p>
          </div>

          {/* CONTENT */}
          <p className="text-gray-700 leading-relaxed whitespace-pre-line">
            {blog.content}
          </p>

          {/* ACTIONS */}
          <div className="flex items-center gap-6 border-t pt-4">

            {/* LIKE */}
            <button
              onClick={handleLike}
              className="flex items-center gap-2 bg-gray-100 px-4 py-2 rounded-full text-sm hover:bg-red-100 transition"
            >
              <Heart size={16} />
              {blog.likes?.length || 0}
            </button>

            {/* COMMENT COUNT */}
            <div className="flex items-center gap-2 text-gray-500 text-sm">
              <MessageCircle size={16} />
              {blog.comments?.length || 0}
            </div>

          </div>

          {/* COMMENT BOX */}
          <div className="flex gap-2">

            <input
              value={comment}
              onChange={(e) => setComment(e.target.value)}
              placeholder="Write a comment..."
              className="flex-1 border border-gray-200 rounded-xl px-4 py-2 text-sm focus:ring-2 focus:ring-purple-400 outline-none"
            />

            <button
              onClick={handleComment}
              disabled={loading}
              className="bg-gradient-to-r from-blue-500 to-purple-500 text-white px-4 py-2 rounded-xl text-sm flex items-center gap-1"
            >
              <Send size={14} />
              {loading ? "Posting..." : "Post"}
            </button>

          </div>

          {/* COMMENTS */}
          {/* COMMENTS */}
          <div className="space-y-4">

            <h3 className="font-semibold text-gray-800">
              Comments ({blog.comments?.length || 0})
            </h3>

            {/* 👇 SCROLL CONTAINER */}
            <div className="max-h-52 overflow-y-auto space-y-3 pr-1">

              {blog.comments?.length === 0 && (
                <p className="text-sm text-gray-400">
                  No comments yet
                </p>
              )}

              {blog.comments?.map((c: any, i: number) => (
                <div
                  key={i}
                  className="flex gap-3 bg-gray-50 p-3 rounded-xl"
                >
                  <div className="w-9 h-9 bg-purple-500 text-white flex items-center justify-center rounded-full text-sm font-bold">
                    {c.user?.name?.charAt(0)}
                  </div>

                  <div>
                    <p className="text-sm font-semibold text-gray-800">
                      {c.user?.name}
                    </p>
                    <p className="text-sm text-gray-600">
                      {c.text}
                    </p>
                  </div>
                </div>
              ))}

            </div>

          </div>

        </div>

      </motion.div>
    </div>
  );
}