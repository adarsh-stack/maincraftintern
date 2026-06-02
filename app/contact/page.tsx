"use client";
import React, { useState } from "react";
import Header from "../Components/Header";
export default function ContactPage() {
  const [formData, setFormData] = useState({ name: "", email: "", message: "" }); 

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleFormSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    // Requirement Check: Ensure all validation targets contain entries [cite: 197, 216]
    if (!formData.name.trim() || !formData.email.trim() || !formData.message.trim()) { 
      alert("All fields are required!"); 
      return; 
    }

    const existingSubmissions = JSON.parse(localStorage.getItem("contacts") || "[]"); 
    existingSubmissions.push(formData); 
    localStorage.setItem("contacts", JSON.stringify(existingSubmissions)); 

    alert("Form submitted successfully!"); 
    setFormData({ name: "", email: "", message: "" });
  };

  return (
    <main className="pt-20 min-h-screen bg-slate-50">
      <Header />
      <section className="py-20 px-6 max-w-xl mx-auto">
        <div className="bg-white p-8 md:p-10 rounded-2xl shadow-xl shadow-slate-100 border border-slate-100">
          <h1 className="text-3xl font-bold text-slate-900 mb-2">Contact Us</h1> 
          <p className="text-slate-500 mb-8 text-sm">Fill in the fields to store your context locally.</p>
          
          <form onSubmit={handleFormSubmit} className="space-y-6 text-gray-900" id="contactForm"> 
            <div>
              <label className="block text-sm font-semibold text-slate-700 mb-2">Name</label>
              <input 
                type="text" 
                name="name"
                value={formData.name} 
                onChange={handleChange}
                placeholder="Enter Name"
                className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:outline-none focus:border-[#00b09b] transition"
              />
            </div>

            <div>
              <label className="block text-sm font-semibold text-slate-700 mb-2">Email</label>
              <input 
                type="email" 
                name="email"
                value={formData.email} 
                onChange={handleChange}
                placeholder="Enter Email" 
                className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:outline-none focus:border-[#00b09b] transition"
              />
            </div>

            <div>
              <label className="block text-sm font-semibold text-slate-700 mb-2">Message</label>
              <textarea 
                name="message"
                value={formData.message} 
                onChange={handleChange}
                placeholder="Enter Message"
                rows={4}
                className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:outline-none focus:border-[#00b09b] transition resize-none"
              ></textarea>
            </div>

            <button type="submit" className="w-full bg-[#00b09b] text-white py-4 rounded-xl font-bold text-center tracking-wide shadow-md hover:bg-[#009483] transition duration-200"> 
              Submit 
            </button>
          </form>
        </div>
      </section>
    </main>
  );
}