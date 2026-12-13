import React from 'react';
import { Heart, Github, Linkedin, Mail } from 'lucide-react';
import { personalInfo } from '../data/mockData';
import BrandLogo from './BrandLogo';

const Footer = () => {
  const currentYear = new Date().getFullYear();

  const quickLinks = [
    { name: 'Work', id: 'projects' },
    { name: 'Skills', id: 'skills' },
    { name: 'Experience', id: 'experience' },
    { name: 'About', id: 'about' },
    { name: 'Contact', id: 'contact' }
  ];

  const scrollToSection = (sectionId) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <footer className="border-t border-border bg-background">
      <div className="mx-auto max-w-7xl px-6 py-12 lg:px-8">
        <div className="mb-10 grid gap-10 md:grid-cols-3">
          <div>
            <BrandLogo size="lg" />
            <p className="mt-4 font-display text-lg font-semibold text-foreground">{personalInfo.fullName}</p>
            <p className="mt-1 text-sm text-muted-foreground">{personalInfo.title}</p>
            <p className="mt-3 max-w-xs text-sm text-muted-foreground">{personalInfo.tagline}</p>
          </div>

          <div>
            <h4 className="font-display text-sm font-bold uppercase tracking-wide text-foreground">Navigate</h4>
            <ul className="mt-4 space-y-2">
              {quickLinks.map((link) => (
                <li key={link.id}>
                  <button
                    type="button"
                    onClick={() => scrollToSection(link.id)}
                    className="text-sm text-muted-foreground transition-colors hover:text-brand"
                  >
                    {link.name}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="font-display text-sm font-bold uppercase tracking-wide text-foreground">Connect</h4>
            <div className="mt-4 space-y-3">
              <a
                href={`mailto:${personalInfo.email}`}
                className="flex items-center gap-2 text-sm text-muted-foreground transition-colors hover:text-brand"
              >
                <Mail size={18} />
                {personalInfo.email}
              </a>
            </div>
            <div className="mt-4 flex gap-3">
              <a
                href={personalInfo.github}
                target="_blank"
                rel="noopener noreferrer"
                className="text-muted-foreground transition-colors hover:text-brand"
                aria-label="GitHub"
              >
                <Github size={20} />
              </a>
              <a
                href={personalInfo.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="text-muted-foreground transition-colors hover:text-brand"
                aria-label="LinkedIn"
              >
                <Linkedin size={20} />
              </a>
            </div>
          </div>
        </div>

        <div className="flex flex-col items-center justify-between gap-4 border-t border-border pt-8 md:flex-row">
          <p className="text-sm text-muted-foreground">
            © {currentYear} {personalInfo.firstName} {personalInfo.lastName}. All rights reserved.
          </p>
          <p className="flex items-center gap-1.5 text-sm text-muted-foreground">
            <span>Built with</span>
            <Heart size={14} className="text-brand" fill="currentColor" aria-hidden />
            <span>React</span>
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
