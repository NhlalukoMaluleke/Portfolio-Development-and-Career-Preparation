import React, { useState, useEffect } from 'react';
import { Project } from '../types';
import GitHubIcon from './icons/GitHubIcon';
import ExternalLinkIcon from './icons/ExternalLinkIcon';

interface ProjectCardProps {
  project: Project;
  onProjectSelect: (project: Project) => void;
  isHovered: boolean;
  isDimmed: boolean;
  onMouseEnter: () => void;
}

const ProjectCard: React.FC<ProjectCardProps> = ({ project, onProjectSelect, isHovered, isDimmed, onMouseEnter }) => {
  const [currentImageIndex, setCurrentImageIndex] = useState(0);

  useEffect(() => {
    if (project.imageUrls && project.imageUrls.length > 1) {
      const interval = setInterval(() => {
        setCurrentImageIndex((prevIndex) => (prevIndex + 1) % project.imageUrls.length);
      }, 5000); // Change image every 5 seconds
      return () => clearInterval(interval);
    }
  }, [project.imageUrls]);


  const handleLinkClick = (e: React.MouseEvent) => {
    e.stopPropagation();
  };

  const baseClasses = 'bg-white/70 backdrop-blur-sm border border-gray-200 rounded-xl overflow-hidden flex flex-col transition-all duration-500 ease-in-out cursor-pointer';
  
  let dynamicClasses = '';
  if (isHovered) {
    dynamicClasses = 'shadow-2xl scale-105 z-10 shadow-[var(--peter-river-blue)]/30';
  } else if (isDimmed) {
    dynamicClasses = 'opacity-50 scale-95';
  } else {
    dynamicClasses = 'shadow-lg hover:shadow-xl hover:-translate-y-2';
  }

  return (
    <div
      className={`${baseClasses} ${dynamicClasses}`}
      onMouseEnter={onMouseEnter}
      onClick={() => onProjectSelect(project)}
      onKeyDown={(e) => { if (e.key === 'Enter' || e.key === ' ') onProjectSelect(project) }}
      role="button"
      tabIndex={0}
      aria-label={`View details for ${project.title}`}
    >
      <div className="relative w-full h-52 overflow-hidden">
        {project.imageUrls.map((url, index) => (
          <img
            key={index}
            src={url}
            alt={`${project.title} slideshow image ${index + 1}`}
            className={`absolute inset-0 w-full h-full object-cover transition-opacity duration-1000 ease-in-out ${index === currentImageIndex ? 'opacity-100' : 'opacity-0'}`}
            loading="lazy"
          />
        ))}
      </div>
      <div className="p-6 flex flex-col flex-grow">
        <h3 className="text-xl font-bold mb-2 text-[var(--midnight-blue)]">{project.title}</h3>
        <p className="text-[#34495e] text-sm mb-4 flex-grow">{project.description}</p>
        <div className="mb-4">
          <div className="flex flex-wrap gap-2">
            {project.tags.map((tag) => (
              <span key={tag} className="text-xs bg-gradient-to-r from-[var(--peter-river-blue)] to-[#2980b9] text-white px-3 py-1 rounded-full font-semibold">
                {tag}
              </span>
            ))}
          </div>
        </div>
        <div className="mt-auto pt-4 border-t border-gray-200 flex justify-between items-center">
          <a
            href={project.liveDemoUrl}
            target="_blank"
            rel="noopener noreferrer"
            onClick={handleLinkClick}
            className="flex items-center text-[var(--peter-river-blue)] hover:text-[var(--alizarin-red)] transition-colors font-semibold"
          >
            Live Demo <ExternalLinkIcon className="w-4 h-4 ml-2" />
          </a>
          <a
            href={project.githubUrl}
            target="_blank"
            rel="noopener noreferrer"
            onClick={handleLinkClick}
            className="text-[var(--midnight-blue)] hover:text-[var(--peter-river-blue)] transition-colors"
          >
            <GitHubIcon className="w-6 h-6" />
          </a>
        </div>
      </div>
    </div>
  );
};

export default ProjectCard;