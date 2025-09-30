"use client";
import React from "react";

const ContactPage: React.FC = () => {
  return (
    <div className="text-center">
      <h1 className="text-3xl font-bold mb-6">Contact Page</h1>
      <img
        src="/img.jpg"
        alt="Contact"
        className="mx-auto rounded-2xl shadow-lg w-80 h-60 object-cover mb-4"
      />
      <p className="text-lg max-w-xl mx-auto">
        This is the contact page of our simple Next.js 15 website. 
        Here we share a little information about how you can explore our services, 
        get in touch with us, and stay connected for updates.
      </p>
    </div>
  );
};

export default ContactPage;
