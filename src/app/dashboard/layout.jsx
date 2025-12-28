import Link from "next/link";
import React from "react";

const DashboardLayout = ({ children }) => {
  return (
    <div className="grid grid-cols-12 gap-5 min-h-screen">
      {/* side bar  */}
      <div className="col-span-3 border-r">
        <div className="mb-10">
          <Link href="/">
            <h1 className="font-bold text-3xl">DevStory</h1>
          </Link>
        </div>
        <aside className="w-full flex flex-col space-y-1">
          <Link
            className="px-2 py-2 bg-gray-700 w-full "
            href="/dashboard/add-story"
          >
            Add Story
          </Link>
          <Link
            className="px-2 py-2 bg-gray-700 w-full "
            href="/dashboard/my-story"
          >
            My Story
          </Link>
          <Link
            className="px-2 py-2 bg-gray-700 w-full "
            href="/dashboard/my-profile"
          >
            My Profile
          </Link>
        </aside>
      </div>

      {/* children */}
      <div className="col-span-9">{children}</div>
    </div>
  );
};

export default DashboardLayout;
