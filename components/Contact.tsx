import React from 'react';
import { EMAIL, PHONE, GITHUB_URL, LINKEDIN_URL } from '../constants';
import EmailIcon from './icons/EmailIcon';
import PhoneIcon from './icons/PhoneIcon';
import GitHubIcon from './icons/GitHubIcon';
import LinkedInIcon from './icons/LinkedInIcon';

const ContactInfo: React.FC<{
  href: string;
  icon: React.ReactNode;
  defaultText: string;
  hoverText: string;
  isExternal?: boolean;
}> = ({ href, icon, defaultText, hoverText, isExternal = false }) => (
    <a
        href={href}
        target={isExternal ? "_blank" : undefined}
        rel={isExternal ? "noopener noreferrer" : undefined}
        className="flex items-center gap-4 p-4 rounded-xl hover:bg-gray-100 transition-colors group relative"
    >
        <span className="text-[var(--peter-river-blue)] group-hover:text-[var(--alizarin-red)] transition-colors">{icon}</span>
        <div className="text-[var(--midnight-blue)] font-semibold">
            <span className="group-hover:hidden group-focus:hidden">{defaultText}</span>
            <span className="hidden group-hover:inline group-focus:inline">{hoverText}</span>
        </div>
    </a>
);


const Contact: React.FC = () => {
    return (
        <section className="relative overflow-hidden py-24 bg-gradient-to-tr from-rose-100 via-pink-100 to-orange-200">
            {/* Background Blobs */}
            <div className="blob blob-1 absolute top-0 -right-20 w-96 h-96 bg-gradient-to-br from-red-200 to-yellow-200"></div>
            <div className="blob blob-2 absolute bottom-0 -left-20 w-80 h-80 bg-gradient-to-br from-teal-200 to-blue-200"></div>

            <div className="relative z-10">
                <h2 className="text-4xl font-bold text-center mb-2 text-[var(--midnight-blue)]">Get In Touch</h2>
                <div className="text-center mb-12">
                    <span className="inline-block w-20 h-1 bg-gradient-to-r from-[var(--peter-river-blue)] to-[#2980b9] rounded-full"></span>
                </div>
                <div className="max-w-lg mx-auto bg-white/70 backdrop-blur-sm border border-gray-200 p-8 rounded-xl shadow-lg">
                    <p className="text-center text-[#34495e] mb-8">
                        I'm always open to discussing new projects, creative ideas, or opportunities to be part of your visions. Feel free to reach out.
                    </p>
                    <div className="space-y-4">
                        <ContactInfo href={`mailto:${EMAIL}`} icon={<EmailIcon className="w-7 h-7" />} defaultText="Email Address" hoverText={EMAIL} />
                        <ContactInfo href={`tel:${PHONE.replace(/\s/g, '')}`} icon={<PhoneIcon className="w-7 h-7" />} defaultText="Phone Number" hoverText={PHONE} />
                        <ContactInfo href={GITHUB_URL} icon={<GitHubIcon className="w-7 h-7" />} defaultText="GitHub Profile" hoverText="View on GitHub" isExternal />
                        <ContactInfo href={LINKEDIN_URL} icon={<LinkedInIcon className="w-7 h-7" />} defaultText="LinkedIn Profile" hoverText="View on LinkedIn" isExternal />
                    </div>
                </div>
            </div>
        </section>
    );
};

export default Contact;