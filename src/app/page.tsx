// app/about/page.tsx
"use client";
import React from "react";
import Image from "next/image";

const AboutPage = () => {
  return (
    <div className="min-h-screen bg-white flex flex-col">
      <header className="bg-indigo-600 text-white py-12 text-center">
        <h1 className="text-5xl font-extrabold">About Us</h1>
        <p className="mt-4 text-lg opacity-80">
          Learn more about our journey and mission.
        </p>
      </header>

      <main className="flex flex-col md:flex-row items-center justify-center flex-1 px-10 gap-10">
        <Image
          src="/aww.png"
          alt="Team"
          width={400}
          height={300}
          className="rounded-xl shadow-lg"
        />
        <div className="max-w-lg text-gray-700">
          <h2 className="text-2xl font-bold text-indigo-700">Our Story</h2>
          <p className="mt-4">
            Founded in 2020, we are passionate about creating modern web
            experiences. Our goal is to build tools that empower developers
            and businesses worldwide.
          </p>
        </div>
      </main>

      <footer className="bg-gray-900 text-gray-400 text-center py-6">
        <p>© {new Date().getFullYear()} AboutUs Inc. All rights reserved.</p>
      </footer>
    </div>
  );
};

export default AboutPage;
