import Link from "next/link";
import React from "react";
import "./Header.css";

const Header = () => {
  return (
    <div className="px-5 py-10 flex justify-between items-center border-b border-gray-800">
      <Link href="/">
        <h1 className="font-bold text-3xl">DevStory</h1>
      </Link>

      <div className="flex justify-center items-center gap-5">
        <nav className="flex gap-4">
          <Link href="/">Home</Link>
          <Link href="/tutorials">Tutorials</Link>
          <Link href="/about">About</Link>
        </nav>
        <Link
          href="/login"
          className="px-10 py-2 bg-linear-to-r from-purple-600 to-pink-600 rounded-full"
        >
          Login
        </Link>
      </div>
    </div>
  );
};

export default Header;
