import Title from "@/components/Title";
import Link from "next/link";
import React from "react";

const About = () => {
  return (
    <div>
      <nav className="space-x-5 bg-gray-900 py-3 text-right px-5">
        <Link href="/about/contacts">Contacts</Link>
        <Link href="/about/teams">Teams</Link>
      </nav>
      <Title>This is About page</Title>
    </div>
  );
};

export default About;
