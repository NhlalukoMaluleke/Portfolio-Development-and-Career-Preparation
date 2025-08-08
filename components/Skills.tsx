import React from 'react';
import { SKILLS, SOFT_SKILLS } from '../constants';

const SkillList: React.FC<{ skills: string[] }> = ({ skills }) => (
  <div className="flex flex-wrap justify-center gap-4">
    {skills.map((skill) => (
      <span
        key={skill}
        className="bg-gradient-to-r from-[var(--peter-river-blue)] to-[#2980b9] text-white px-5 py-2 rounded-full text-base font-semibold shadow-md transform transition-transform duration-300 hover:-translate-y-1 hover:shadow-lg cursor-default"
      >
        {skill}
      </span>
    ))}
  </div>
);

const Skills: React.FC = () => {
  return (
    <section className="relative overflow-hidden py-24 bg-gradient-to-bl from-violet-100 via-violet-200 to-purple-300">
      {/* Background Blobs */}
      <div className="blob blob-1 absolute top-1/4 -right-20 w-96 h-96 bg-gradient-to-br from-peter-river-blue to-purple-300"></div>
      <div className="blob blob-2 absolute bottom-1/4 -left-20 w-80 h-80 bg-gradient-to-br from-pink-200 to-orange-200"></div>

      <div className="relative z-10">
        <h2 className="text-4xl font-bold text-center mb-2 text-[var(--midnight-blue)]">Skills</h2>
        <div className="text-center mb-12">
          <span className="inline-block w-20 h-1 bg-gradient-to-r from-[var(--peter-river-blue)] to-[#2980b9] rounded-full"></span>
        </div>
        <div className="max-w-5xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-12">
          <div className="bg-white/70 backdrop-blur-sm border border-gray-200 p-8 rounded-xl shadow-lg flex flex-col">
            <h3 className="text-2xl font-bold text-center mb-8 text-[var(--midnight-blue)]">Technical Skills</h3>
            <div className="flex-grow flex items-center justify-center">
              <SkillList skills={SKILLS} />
            </div>
          </div>
          <div className="bg-white/70 backdrop-blur-sm border border-gray-200 p-8 rounded-xl shadow-lg flex flex-col">
            <h3 className="text-2xl font-bold text-center mb-8 text-[var(--midnight-blue)]">Soft Skills</h3>
            <div className="flex-grow flex items-center justify-center">
              <SkillList skills={SOFT_SKILLS} />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Skills;
