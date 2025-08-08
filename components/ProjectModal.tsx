import React, { useState, useEffect, useCallback } from 'react';
import { Project } from '../types';
import GitHubIcon from './icons/GitHubIcon';
import ExternalLinkIcon from './icons/ExternalLinkIcon';
import CloseIcon from './icons/CloseIcon';
import ChevronLeftIcon from './icons/ChevronLeftIcon';
import ChevronRightIcon from './icons/ChevronRightIcon';

interface ProjectModalProps {
  project: Project;
  onClose: () => void;
}

const ProjectModal: React.FC<ProjectModalProps> = ({ project, onClose }) => {
  const [currentImageIndex, setCurrentImageIndex] = useState(0);

  const nextImage = useCallback(() => {
    setCurrentImageIndex((prevIndex) => (prevIndex + 1) % project.imageUrls.length);
  }, [project.imageUrls.length]);

  const prevImage = () => {
    setCurrentImageIndex((prevIndex) => (prevIndex - 1 + project.imageUrls.length) % project.imageUrls.length);
  };
  
  const goToImage = (index: number) => {
    setCurrentImageIndex(index);
  }

  useEffect(() => {
    const handleEsc = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onClose();
      }
    };

    const timer = setInterval(nextImage, 5000); // Auto-play every 5 seconds
    
    window.addEventListener('keydown', handleEsc);
    document.body.style.overflow = 'hidden';

    return () => {
      window.removeEventListener('keydown', handleEsc);
      document.body.style.overflow = 'auto';
      clearInterval(timer);
    };
  }, [onClose, nextImage]);

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="project-title"
      className="fixed inset-0 bg-[#2C3E50]/80 z-50 flex justify-center items-center p-4 transition-opacity duration-300 animate-fadeIn"
      onClick={onClose}
    >
      <div
        className="bg-white rounded-lg shadow-2xl overflow-hidden max-w-4xl w-full relative transform transition-transform duration-300 animate-scaleUp"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          onClick={onClose}
          aria-label="Close project details"
          className="absolute top-4 right-4 text-[#2C3E50] hover:text-[#E74C3C] transition-colors z-20 bg-white/50 rounded-full p-1"
        >
          <CloseIcon className="w-8 h-8" />
        </button>

        <div className="grid md:grid-cols-2">
            <div className="relative w-full h-64 md:h-full group">
              {project.imageUrls.map((url, index) => (
                <img
                    key={index}
                    src={url}
                    alt={`${project.title} slideshow image ${index + 1}`}
                    className={`absolute inset-0 w-full h-full object-cover transition-opacity duration-700 ease-in-out ${index === currentImageIndex ? 'opacity-100' : 'opacity-0'}`}
                />
              ))}
              {project.imageUrls.length > 1 && (
                <>
                  <button onClick={prevImage} aria-label="Previous image" className="absolute left-3 top-1/2 -translate-y-1/2 bg-black/40 text-white p-2 rounded-full hover:bg-black/60 transition-colors opacity-0 group-hover:opacity-100 focus:opacity-100">
                      <ChevronLeftIcon className="w-6 h-6" />
                  </button>
                  <button onClick={nextImage} aria-label="Next image" className="absolute right-3 top-1/2 -translate-y-1/2 bg-black/40 text-white p-2 rounded-full hover:bg-black/60 transition-colors opacity-0 group-hover:opacity-100 focus:opacity-100">
                      <ChevronRightIcon className="w-6 h-6" />
                  </button>
                  <div className="absolute bottom-4 left-1/2 -translate-x-1/2 flex space-x-2">
                      {project.imageUrls.map((_, index) => (
                          <button key={index} onClick={() => goToImage(index)} aria-label={`Go to image ${index + 1}`} className={`w-2.5 h-2.5 rounded-full ${index === currentImageIndex ? 'bg-white' : 'bg-white/50'} transition-colors`}></button>
                      ))}
                  </div>
                </>
              )}
            </div>
            <div className="p-8 flex flex-col">
                <h3 id="project-title" className="text-3xl font-bold mb-4 text-[#2C3E50]">{project.title}</h3>
                
                <div className="mb-6">
                    <div className="flex flex-wrap gap-2">
                        {project.tags.map((tag) => (
                        <span key={tag} className="text-xs bg-[#3498DB] text-white px-2 py-1 rounded-full font-semibold">
                            {tag}
                        </span>
                        ))}
                    </div>
                </div>

                <p className="text-[#34495e] leading-relaxed mb-6 flex-grow">{project.description}</p>
                
                <div className="mt-auto pt-6 border-t border-[#bdc3c7] flex justify-between items-center gap-4">
                    <a
                        href={project.liveDemoUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex items-center text-white bg-[#3498DB] hover:bg-[#E74C3C] transition-all font-semibold py-2 px-4 rounded-md"
                    >
                        Live Demo <ExternalLinkIcon className="w-5 h-5 ml-2" />
                    </a>
                    <a
                        href={project.githubUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-[#2C3E50] hover:text-[#3498DB] transition-colors"
                        aria-label="View on GitHub"
                    >
                        <GitHubIcon className="w-7 h-7" />
                    </a>
                </div>
            </div>
        </div>
      </div>
    </div>
  );
};

export default ProjectModal;