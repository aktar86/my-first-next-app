import React from "react";

const AuthLayout = ({ children }) => {
  return (
    <div className="flex min-h-[calc(100vh-121px)]   gap-5">
      {/* children */}
      <div className="flex-2">{children}</div>
      {/* welcome text */}
      <div className="flex-1 flex justify-center items-center bg-purple-500 p-8">
        <h1 className="text-4xl font-bold text-white text-center">
          Welcome to <br />
          <span className="block text-yellow-300">devStory</span>
        </h1>
      </div>
    </div>
  );
};

export default AuthLayout;
