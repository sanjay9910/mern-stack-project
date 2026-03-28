'use client';

import Image from "next/image";
import { motion } from "framer-motion";
import Link from "next/link";
import { useSelector, useDispatch } from 'react-redux';
import { getProfile } from "@/app/redux/features/authSlice";
import type { AppDispatch } from '@/app/redux/store'; 
import { useEffect } from "react";

export default function Page() {

const dispatch = useDispatch<AppDispatch>();

const user = useSelector((state: any) => state.auth.user);
const token = useSelector((state: any) => state.auth.token);

useEffect(() => {
  if (token) {
    dispatch(getProfile());
  }
}, [dispatch, token]);

  return (
    <div className="min-h-screen bg-gradient-to-br from-[#eef2ff] via-white to-[#f5f3ff] py-10 px-4 flex justify-center">

      <motion.div
        initial={{ opacity: 0, y: 40 }}
        animate={{ opacity: 1, y: 0 }}
        className="w-full max-w-4xl bg-white/80 backdrop-blur-xl rounded-xl shadow-xl border border-blue-700 overflow-hidden"
      >

        {/* Cover */}
        <div className="relative h-40 md:h-52 bg-gradient-to-r from-green-500 to-purple-500">
          <Image
            src='/assests/profile.jpg'
            fill
            alt="Image"
          />
          <div className="absolute -bottom-12 left-6">
            <Image
              src="/assests/profile.jpg"
              width={100}
              height={100}
              alt="profile"
              className="rounded-full border-2 border-blue-700 shadow-lg object-cover"
            />

          </div>
        </div>

        {/* Content */}
        <div className="pt-16 px-6 pb-6 space-y-6">

          {/* Name + Bio */}
          <div>
            <h1 className="text-xl md:text-xl font-700 text-gray-900">
             Name - {user?.name}
            </h1>
            <p className="text-gray-500 text-sm">
              Email - {user?.email}
            </p>
          </div>

          {/* Stats */}
          <div className="grid grid-cols-3 text-center gap-4">

            <div className="bg-gray-50 rounded-xl p-3">
              <p className="font-bold text-lg">12</p>
              <p className="text-xs text-gray-500">Blogs</p>
            </div>

            <div className="bg-gray-50 rounded-xl p-3">
              <p className="font-bold text-lg">100.2k</p>
              <p className="text-xs text-gray-500">Followers</p>
            </div>

            <div className="bg-gray-50 rounded-xl p-3">
              <p className="font-bold text-lg">300</p>
              <p className="text-xs text-gray-500">Following</p>
            </div>

          </div>

          {/* Buttons */}
          <div className="flex flex-col sm:flex-row gap-3">

            <div className="flex justify-center">
              <Link
                href="/components/createBlog"
                className="bg-gradient-to-r from-blue-500  to-purple-500 text-white px-10 py-2 rounded-xl hover:opacity-90 transition"
              >
                ✍️ Create Blog
              </Link>
            </div>

              <Link
                href="/components/ViewMyBlog"
                className="bg-gradient-to-r from-blue-500  to-purple-500 text-white px-10 py-2 rounded-xl hover:opacity-90 transition"
              >
              📚 View Blogs
               </Link>

          </div>

          {/* About */}
          <div>
            <h2 className="font-semibold text-gray-800 mb-2">About</h2>
            <p className="text-sm text-gray-600 leading-relaxed">
              Passionate full stack developer building modern web applications using React, Next.js, and Node.js.
              Love creating UI/UX that feels smooth and premium.
            </p>
          </div>

          {/* Recent Blogs */}
          <div>
            <h2 className="font-semibold text-gray-800 mb-3">Recent Blogs</h2>

            <div className="space-y-3">

              {[1, 2, 3].map((item) => (
                <motion.div
                  key={item}
                  whileHover={{ scale: 1.02 }}
                  className="p-4 bg-gray-50 rounded-xl flex justify-between items-center cursor-pointer"
                >
                  <div>
                    <p className="font-medium text-gray-800">
                      How to Learn Next.js Faster
                    </p>
                    <p className="text-xs text-gray-500">March 2026</p>
                  </div>

                  <span className="text-sm text-blue-500">Read →</span>
                </motion.div>
              ))}

            </div>
          </div>

        </div>

      </motion.div>

    </div>
  );
}