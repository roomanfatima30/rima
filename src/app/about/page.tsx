"use client";
import React from "react";

const AboutPage: React.FC = () => {
  return (
    <div className="text-center">
      <h1 className="text-3xl font-bold mb-6">About Us</h1>
      <img
        src="/img.jpg"
        alt="img.jpg"
        className="mx-auto rounded-2xl shadow-lg w-80 h-60 object-cover mb-4"
      />
      <p className="text-lg max-w-xl mx-auto">
        My name is ruman Akhtar.It is my about page of my project.
      </p>
    </div>
  );
};

export default AboutPage;