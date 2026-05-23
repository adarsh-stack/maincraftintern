"use client"; // 1. THIS MUST BE ON LINE 1 BEFORE ANY IMPORTS

import React, { useState } from "react";
import Header from "../Components/Header"; // 2. Ensure this path points correctly to your file

export default function ContactPage() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    message: ""
  });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleFormSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (formData.name.trim() === "" || formData.email.trim() === "") {
      alert("Name and Email must be filled out!"); 
      return;
    }
    alert(`Success! Message sent by ${formData.name}`);
    setFormData({ name: "", email: "", message: "" });
  };

  return (
    <main className="pt-24 min-h-screen bg-slate-50">
      <Header />
      <div className="max-w-md mx-auto bg-white p-8 rounded-xl shadow-md border mt-10">
        <h1 className="text-2xl font-bold mb-6 text-slate-800">Contact Us</h1>
        <form onSubmit={handleFormSubmit} className="space-y-4 text-emerald-600">
          <input 
            type="text" 
            name="name" 
            placeholder="Enter your name"
            value={formData.name} 
            onChange={handleChange}
            className="w-full p-3 border rounded-lg focus:outline-none focus:border-[#00b09b]"
          />
          <input 
            type="email" 
            name="email" 
            placeholder="Enter your email" 
            value={formData.email} 
            onChange={handleChange}
            className="w-full p-3 border rounded-lg focus:outline-none focus:border-[#00b09b]"
          />
          <textarea 
            name="message" 
            placeholder="Enter message" 
            value={formData.message} 
            onChange={handleChange}
            className="w-full p-3 border rounded-lg h-32 resize-none focus:outline-none focus:border-[#00b09b]"
          />
          <button type="submit" className="w-full bg-[#00b09b] text-white py-3 rounded-lg font-bold hover:bg-[#009483] transition">
            Send 
          </button>
        </form>
      </div>
    </main>
  );
}