import React from "react";

const Tutorials = async ({ params }) => {
  const { slug } = await params;
  const [technology, topic, pages, page_no, subject] = slug || [];
  return (
    <div>
      <h1 className="text-3xl font-semibold"> Technology: {technology}</h1>
      <br />
      <p>Topic: {topic}</p>
      <hr />
      <div className="flex justify-between">
        <p>{subject}</p>
        <p>
          {pages} : {page_no}
        </p>
      </div>
    </div>
  );
};

export default Tutorials;

// react/useEffect()/pages/22/cleanup%20function

// ["react", "useEffect()", "pages", "22", "cleanup%20function"];
