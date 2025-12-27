"use client";
import { useRouter } from "next/navigation";
import React from "react";

const Banner = () => {
  const router = useRouter();

  const handleButton = () => {
    const password = prompt("enter your password");
    if (password === "1234") {
      router.push("/dashboard");
    }
  };

  return (
    <div className="px-2 py-20 bg-blue-500 text-center space-y-5">
      <h1 className="text-4xl font-bold ">Welcome to Dev story</h1>
      <button
        onClick={handleButton}
        className="cursor-pointer px-5 py-2 bg-linear-to-r from-purple-500 to-pink-500 rounded-full "
      >
        Share Story
      </button>
    </div>
  );
};

export default Banner;
