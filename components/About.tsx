import React from 'react';
import { CAREER_OBJECTIVE } from '../constants';

const About: React.FC = () => {
  return (
    <section className="relative overflow-hidden py-24 bg-gradient-to-br from-sky-100 via-sky-200 to-blue-300">
      {/* Background Blobs */}
      <div className="blob blob-1 absolute top-0 -left-20 w-96 h-96 bg-gradient-to-br from-blue-200 to-purple-200"></div>
      <div className="blob blob-2 absolute bottom-0 -right-20 w-80 h-80 bg-gradient-to-br from-pink-200 to-indigo-200"></div>
      
      <div className="relative z-10">
        <h2 className="text-4xl font-bold text-center mb-2 text-[var(--midnight-blue)]">About Me</h2>
        <div className="text-center mb-12">
          <span className="inline-block w-20 h-1 bg-gradient-to-r from-[var(--peter-river-blue)] to-[#2980b9] rounded-full"></span>
        </div>
        <div className="max-w-3xl mx-auto bg-white/70 backdrop-blur-sm border border-gray-200 p-10 rounded-xl shadow-lg">
          <p className="text-[#34495e] text-lg leading-relaxed text-center">
            {CAREER_OBJECTIVE}
          </p>
        </div>
      </div>
    </section>
  );
};

export default About;
