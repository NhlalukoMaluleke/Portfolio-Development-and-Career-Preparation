import React from 'react';
import GitHubIcon from './icons/GitHubIcon';
import LinkedInIcon from './icons/LinkedInIcon';
import { GITHUB_URL, LINKEDIN_URL } from '../constants';

const Footer: React.FC = () => {
  return (
    <footer className="bg-transparent mt-24">
      <div className="container mx-auto py-8 px-4 sm:px-6 lg:px-8 text-center text-[#34495e]">
        <div className="flex justify-center space-x-8 mb-6">
          <a href={GITHUB_URL} target="_blank" rel="noopener noreferrer" className="text-[var(--midnight-blue)] hover:text-[var(--peter-river-blue)] transition-transform transform hover:scale-110">
            <GitHubIcon className="w-7 h-7" />
          </a>
          <a href={LINKEDIN_URL} target="_blank" rel="noopener noreferrer" className="text-[var(--midnight-blue)] hover:text-[var(--peter-river-blue)] transition-transform transform hover:scale-110">
            <LinkedInIcon className="w-7 h-7" />
          </a>
        </div>
        <p className="font-semibold">&copy; {new Date().getFullYear()} NHLALUKO MALULEKE. All rights reserved.</p>
        <p className="text-sm text-gray-500 mt-2">Built with React and Tailwind CSS.</p>
      </div>
    </footer>
  );
};

export default Footer;