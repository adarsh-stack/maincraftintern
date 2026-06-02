"use client"; // 1. THIS MUST BE ON LINE 1 BEFORE ANY IMPORTS

import Header from "../Components/Header"; // 2. Ensure this path points correctly to your file



export default function AboutPage() {
  return (
    <main className="pt-20">
      <Header />
      <section className="py-20 px-6 max-w-4xl mx-auto">
        <span className="text-[#00b09b] font-semibold text-sm uppercase tracking-wider block mb-3">
          Who We Are
        </span>
        <h1 className="text-4xl md:text-5xl font-bold text-slate-400 mb-8 tracking-tight">
          About MainCrafts Technology
        </h1>
        
        <div className="prose prose-slate max-w-none text-slate-200 leading-relaxed space-y-6 text-lg">
          <p>
            Welcome to MainCrafts Technology. We are a forward-thinking digital solution ecosystem 
            dedicated to empowering businesses, startups, and developers with scalable web applications. 
            Our platform bridges innovation with absolute performance, ensuring your ideas make an impactful digital impression.
          </p>
          
          <h2 className="text-2xl font-bold text-slate-400 pt-4">Our Core Philosophy</h2>
          <p>
            We believe that clean engineering coupled with stellar UI/UX layouts can turn basic software into immersive business assets. 
            Whether building localized minimal landing environments or high-scale multi-tier cloud portals, our focus remains on fast, responsive, and robust code.
          </p>
          
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 pt-6">
            <div className="bg-slate-50 p-6 rounded-xl border border-slate-100">
              <h3 className="font-bold text-slate-900 mb-2">Our Mission</h3>
              <p className="text-sm text-gray-800">To provide developers and students with real-world technical training structures that mirror industry-grade full-stack operations.</p>
            </div>
            <div className="bg-slate-50 p-6 rounded-xl border border-slate-100">
              <h3 className="font-bold text-slate-900 mb-2">Our Vision</h3>
              <p className="text-sm text-gray-800">Fostering globally distributed engineering teams capable of tackling enterprise application architecture seamlessly.</p>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}