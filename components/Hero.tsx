import React from 'react';
import { PERSONAL_BRANDING, GITHUB_URL } from '../constants';

const Hero: React.FC = () => {
  return (
    <section className="relative text-center min-h-screen flex items-center justify-center overflow-hidden -mt-20">
      <div className="absolute inset-0 z-0">
        <div className="absolute inset-0 bg-gradient-to-r from-blue-100 via-purple-100 to-pink-100 animate-gradient-x"></div>
        <style>{`
          @keyframes gradient-x {
            0%, 100% { background-position: 0% 50%; }
            50% { background-position: 100% 50%; }
          }
          .animate-gradient-x {
            background-size: 200% 200%;
            animation: gradient-x 15s ease infinite;
          }
          @keyframes content-fade-in {
            from { opacity: 0; transform: translateY(20px); }
            to { opacity: 1; transform: translateY(0); }
          }
          .animate-fade-in {
            animation: content-fade-in 0.8s ease-out forwards;
          }
          .animate-fade-in-delay-1 { animation-delay: 0.2s; }
          .animate-fade-in-delay-2 { animation-delay: 0.4s; }
          .animate-fade-in-delay-3 { animation-delay: 0.6s; }
        `}</style>
      </div>

      <div className="relative z-10 max-w-4xl mx-auto px-4">
        <img 
          src="https://avatars.githubusercontent.com/u/211661916?v=4" 
          alt="Nhlaluko Maluleke - Profile Picture" 
          className="w-48 h-48 md:w-52 md:h-52 rounded-full mx-auto mb-8 border-4 border-white shadow-2xl animate-fade-in transform transition-transform duration-500 hover:scale-105"
        />
        <h1 className="text-4xl md:text-5xl lg:text-6xl font-extrabold text-[var(--midnight-blue)] mb-4 animate-fade-in animate-fade-in-delay-1 opacity-0">
          NHLALUKO MALULEKE
        </h1>
        <p className="text-lg md:text-xl text-[#34495e] mb-10 leading-relaxed animate-fade-in animate-fade-in-delay-2 opacity-0">
          {PERSONAL_BRANDING}
        </p>
        <a 
          href={GITHUB_URL}
          target="_blank"
          rel="noopener noreferrer"
          className="bg-gradient-to-r from-[var(--peter-river-blue)] to-[#2980b9] text-white font-bold py-4 px-10 rounded-full hover:shadow-xl transition-all transform hover:scale-105 inline-block animate-fade-in animate-fade-in-delay-3 opacity-0"
        >
          View My Work
        </a>
      </div>
    </section>
  );
};

export default Hero;