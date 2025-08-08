import React, { useState } from 'react';
import { PROJECTS } from '../constants';
import { Project } from '../types';
import ProjectCard from './ProjectCard';
import ProjectModal from './ProjectModal';

const Projects: React.FC = () => {
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);
  const [hoveredIndex, setHoveredIndex] = useState<number | null>(null);

  const handleProjectSelect = (project: Project) => {
    setSelectedProject(project);
  };

  const handleCloseModal = () => {
    setSelectedProject(null);
  };

  return (
    <section className="relative overflow-hidden py-24 bg-gradient-to-br from-teal-100 via-green-100 to-cyan-200">
      {/* Background Blobs */}
      <div className="blob blob-1 absolute -top-1/4 -left-20 w-[30rem] h-[30rem] bg-gradient-to-br from-blue-300 to-green-200"></div>
      <div className="blob blob-2 absolute -bottom-1/4 -right-20 w-[32rem] h-[32rem] bg-gradient-to-br from-purple-300 to-red-200"></div>
      
      <div className="relative z-10">
        <h2 className="text-4xl font-bold text-center mb-2 text-[var(--midnight-blue)]">Featured Projects</h2>
        <div className="text-center mb-12">
          <span className="inline-block w-20 h-1 bg-gradient-to-r from-[var(--peter-river-blue)] to-[#2980b9] rounded-full"></span>
        </div>
        <div 
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
          onMouseLeave={() => setHoveredIndex(null)}
        >
          {PROJECTS.map((project, index) => (
            <ProjectCard 
              key={index} 
              project={project} 
              onProjectSelect={handleProjectSelect}
              isHovered={hoveredIndex === index}
              isDimmed={hoveredIndex !== null && hoveredIndex !== index}
              onMouseEnter={() => setHoveredIndex(index)}
            />
          ))}
        </div>
        {selectedProject && (
          <ProjectModal project={selectedProject} onClose={handleCloseModal} />
        )}
      </div>
    </section>
  );
};

export default Projects;