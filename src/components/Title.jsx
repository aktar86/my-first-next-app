import React from "react";

const Title = ({ children }) => {
  return (
    <div>
      <h1 className="font-bold text-4xl text-gray-700">{children}</h1>
    </div>
  );
};

export default Title;
