"use client";
import React, { useEffect, useState } from "react";
import Header from "../Components/Header";

interface Submission {
  name: string;
  email: string;
  message: string;
}

export default function SubmissionsPage() {
  const [dataList, setDataList] = useState<Submission[]>([]);

  useEffect(() => {
    const storedContacts = JSON.parse(localStorage.getItem("contacts") || "[]");
    setDataList(storedContacts);
  }, []);

  const handleClearRecords = () => {
    if (confirm("Are you sure you want to wipe local records?")) {
      localStorage.removeItem("contacts");
      setDataList([]);
    }
  };

  return (
    <main className="pt-20 min-h-screen bg-slate-50">
      <Header />
      <section className="py-16 px-6 max-w-4xl mx-auto">
        <div className="flex justify-between items-center mb-10">
          <div>
            <h1 className="text-3xl font-bold text-slate-900 tracking-tight">
              All Submissions
            </h1>
            <p className="text-slate-500 text-sm mt-1">
              Stored form interactions parsed from local browser memory.
            </p>
          </div>
          {dataList.length > 0 && (
            <button
              onClick={handleClearRecords}
              className="text-xs bg-red-50 text-red-600 border border-red-200 px-4 py-2 rounded-lg hover:bg-red-100 transition font-medium"
            >
              Clear All Logs
            </button>
          )}
        </div>

        {dataList.length === 0 ? (
          <div className="bg-white border border-dashed border-slate-200 rounded-2xl p-16 text-center">
            <span className="text-4xl block mb-4">📥</span>
            <p className="text-slate-500 font-medium">
              No storage logs registered yet.
            </p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {dataList.map((entry, index) => (
              <div
                key={index}
                className="bg-white border border-slate-100 shadow-sm p-6 rounded-2xl relative overflow-hidden"
              >
                <div className="absolute top-0 left-0 w-1.5 h-full bg-[#00b09b]" />
                <h3 className="font-bold text-slate-900 text-lg mb-1">
                  {entry.name}
                </h3>
                <span className="text-[#00b09b] text-sm font-medium block mb-4">
                  {entry.email}
                </span>
                <p className="text-slate-600 text-sm bg-slate-50 p-4 rounded-xl border border-slate-100 whitespace-pre-wrap">
                  {entry.message}
                </p>
              </div>
            ))}
          </div>
        )}
      </section>
    </main>
  );
}
