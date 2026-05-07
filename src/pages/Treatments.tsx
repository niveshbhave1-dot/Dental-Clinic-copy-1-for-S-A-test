"use client";

import React from "react";
import { Link } from "react-router-dom";

const Treatments = () => {
  return (
    <section className="min-h-screen bg-white py-24">
      <div className="max-w-7xl mx-auto px-6 md:px-20">
        <h1 className="text-4xl font-bold text-slate-900 mb-8">
          Treatments
        </h1>
        <p className="text-lg text-slate-600 mb-12">
          Detailed descriptions of each service category will be displayed here.
        </p>
        <Link
          to="/"
          className="inline-block bg-slate-900 text-white px-6 py-3 rounded-full hover:bg-slate-800 transition"
        >
          Back to Home
        </Link>
      </div>
    </section>
  );
};

export default Treatments;