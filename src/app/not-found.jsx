import Link from "next/link";
import React from "react";

const NotFound404 = () => {
  return (
    <div>
      <h1>404 </h1>
      <p>Content not found, Please try again later</p>
      <Link href={"/"}>Go Back</Link>
    </div>
  );
};

export default NotFound404;
