'use client';

import { useState } from 'react';
import Image from 'next/image';
import { useDispatch } from 'react-redux';
import { createBlog } from '@/app/redux/features/blogSlice';
import type { AppDispatch } from '@/app/redux/store';

export default function Page() {
  const dispatch = useDispatch<AppDispatch>();

  const [title, setTitle] = useState('');
  const [content, setContent] = useState('');
  const [image, setImage] = useState<any>(null);
  const [preview, setPreview] = useState<any>(null);
  const [loading, setLoading] = useState(false);

  // 📸 Image Upload
  const handleImage = (e: any) => {
    const file = e.target.files[0];
    if (file) {
      setImage(file);
      setPreview(URL.createObjectURL(file));
    }
  };

  // 🚀 Submit
  const handleSubmit = async () => {
    if (!title || !content || !image) {
      alert('Please fill all fields');
      return;
    }

    const formData = new FormData();
    formData.append("title", title);
    formData.append("content", content);
    formData.append("image", image);

    try {
      setLoading(true);

      await dispatch(createBlog(formData)).unwrap();

      alert("Blog Created 🚀");

      // reset
      setTitle('');
      setContent('');
      setImage(null);
      setPreview(null);

    } catch (err: any) {
      console.log(err);
      alert(err?.message || "Something went wrong");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-[#eef2ff] via-white to-[#f5f3ff] py-10 px-4 flex justify-center">

      <div className="w-full max-w-3xl bg-white rounded-2xl shadow-lg border border-gray-200 p-6 md:p-8 space-y-6">

        {/* Heading */}
        <div>
          <h1 className="text-2xl md:text-3xl font-bold text-gray-900">
            ✍️ Create New Blog
          </h1>
          <p className="text-sm text-gray-500 mt-1">
            Share your ideas with the world
          </p>
        </div>

        {/* Image Upload */}
        <div className="space-y-2">
          <p className="text-sm font-medium text-gray-700">Cover Image</p>

          <label className="block border-2 border-dashed border-gray-300 rounded-xl p-5 text-center cursor-pointer hover:border-purple-400 transition">

            {preview ? (
              <div className="relative w-full h-48">
                <Image
                  src={preview}
                  alt="preview"
                  fill
                  className="object-cover rounded-lg"
                />
              </div>
            ) : (
              <p className="text-gray-400 text-sm">
                Click to upload image
              </p>
            )}

            <input type="file" hidden onChange={handleImage} />
          </label>
        </div>

        {/* Title */}
        <div className="space-y-2">
          <p className="text-sm font-medium text-gray-700">Title</p>
          <input
            type="text"
            placeholder="Enter blog title..."
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            className="w-full border rounded-xl px-4 py-3 text-sm focus:ring-2 focus:ring-purple-400 outline-none"
          />
        </div>

        {/* Content */}
        <div className="space-y-2">
          <p className="text-sm font-medium text-gray-700">Content</p>
          <textarea
            rows={6}
            placeholder="Write your blog content..."
            value={content}
            onChange={(e) => setContent(e.target.value)}
            className="w-full border rounded-xl px-4 py-3 text-sm focus:ring-2 focus:ring-purple-400 outline-none resize-none"
          />
        </div>

        {/* Buttons */}
        <div className="flex flex-col sm:flex-row gap-3">

          <button
            onClick={handleSubmit}
            disabled={loading}
            className="flex-1 bg-gradient-to-r from-blue-500 to-purple-500 text-white py-3 rounded-xl font-medium hover:opacity-90 transition"
          >
            {loading ? "Publishing..." : "🚀 Publish Blog"}
          </button>

          <button
            onClick={() => {
              setTitle('');
              setContent('');
              setImage(null);
              setPreview(null);
            }}
            className="flex-1 border py-3 rounded-xl hover:bg-gray-100 transition"
          >
            Reset
          </button>

        </div>

        {/* Preview */}
        {(title || content || preview) && (
          <div className="pt-6 border-t space-y-4">

            <h2 className="font-semibold text-gray-800">Preview</h2>

            {preview && (
              <div className="relative w-full h-40">
                <Image
                  src={preview}
                  alt="preview"
                  fill
                  className="object-cover rounded-xl"
                />
              </div>
            )}

            <h3 className="text-lg font-bold">{title}</h3>
            <p className="text-gray-600 text-sm whitespace-pre-line">
              {content}
            </p>

          </div>
        )}

      </div>
    </div>
  );
}