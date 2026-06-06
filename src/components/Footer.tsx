import React from "react";
import { Instagram, Linkedin, MessageCircle } from "lucide-react";

interface FooterProps {
  onPrivacyClick: () => void;
  onTermsClick: () => void;
}

export default function Footer({ onPrivacyClick, onTermsClick }: FooterProps) {
  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  };

  return (
    <footer 
      id="footer-root"
      className="w-full px-6 md:px-16 py-16 border-t border-white/10 bg-black grid grid-cols-1 md:grid-cols-3 gap-12 items-start"
    >
      {/* Column 1: Brand Registry */}
      <div id="footer-col-1">
        <div className="flex items-center gap-3 mb-4" id="footer-logo-box">
          <span 
            className="font-mono font-bold text-sm text-black bg-white px-2 py-0.5 select-none"
            id="footer-monogram"
          >
            [ CS ]
          </span>
          <span 
            className="font-mono font-normal text-xs tracking-[0.3em] text-white/60 uppercase"
            id="footer-brand"
          >
            CREATIVE STUDIOS
          </span>
        </div>
        
        <p 
          className="font-sans font-normal text-sm text-white/50 max-w-xs leading-relaxed"
          id="footer-desc"
        >
          Premium B2B image architecture and asset telemetry. Independent corporate photography protocols since inception.
        </p>
      </div>

      {/* Column 2: Navigation Map */}
      <div id="footer-col-2">
        <span 
          className="font-mono font-normal text-[10px] tracking-[0.25em] text-white/30 block mb-4 uppercase"
          id="footer-nav-title"
        >
          // NAVIGATION
        </span>
        
        <div className="flex flex-col gap-2 font-mono font-normal text-xs tracking-[0.15em] text-white/50" id="footer-nav-links">
          <button 
            onClick={() => scrollToSection("home")}
            className="hover:text-white transition-colors cursor-pointer text-left bg-transparent border-none p-0 outline-none w-fit"
            id="f-link-home"
          >
            HOME
          </button>
          <button 
            onClick={() => scrollToSection("deployments")}
            className="hover:text-white transition-colors cursor-pointer text-left bg-transparent border-none p-0 outline-none w-fit"
            id="f-link-work"
          >
            WORK / DEPLOYMENTS
          </button>
          <button 
            onClick={() => scrollToSection("services")}
            className="hover:text-white transition-colors cursor-pointer text-left bg-transparent border-none p-0 outline-none w-fit"
            id="f-link-services"
          >
            SERVICES / COMPETENCIES
          </button>
          <button 
            onClick={() => scrollToSection("process")}
            className="hover:text-white transition-colors cursor-pointer text-left bg-transparent border-none p-0 outline-none w-fit"
            id="f-link-process"
          >
            PROCESS TIMELINE
          </button>
          <button 
            onClick={() => scrollToSection("about")}
            className="hover:text-white transition-colors cursor-pointer text-left bg-transparent border-none p-0 outline-none w-fit"
            id="f-link-about"
          >
            ABOUT / FOUNDER
          </button>
        </div>
      </div>

      {/* Column 3: Secure Telecommunications Point */}
      <div id="footer-col-3">
        <span 
          className="font-mono font-normal text-[10px] tracking-[0.25em] text-white/30 block mb-4 uppercase"
          id="footer-contacts-title"
        >
          // TARGET COMMUNICATIONS
        </span>
        
        <div className="flex flex-col gap-2 font-mono font-normal text-xs text-white/50" id="footer-contacts">
          <a 
            href="mailto:creativestudioshk@gmail.com" 
            className="hover:text-white transition-colors w-fit"
            id="f-telephone-mail"
          >
            creativestudioshk@gmail.com
          </a>
          <a 
            href="tel:+85251107644" 
            className="hover:text-white transition-colors w-fit"
            id="f-telephone-tel"
          >
            +852 5110 7644
          </a>
        </div>

        <div className="flex items-center justify-between gap-4 mt-8 pt-4 border-t border-white/5" id="f-copyright-social-row">
          <span 
            className="font-mono text-[9px] tracking-[0.1em] text-white/20 block"
            id="f-copyright"
          >
            © 2026 CREATIVE STUDIOS. ALL RIGHTS RESERVED.
          </span>
          <div className="flex items-center gap-3 animate-pulse-subtle" id="f-social-nodes">
            <a href="https://instagram.com" target="_blank" rel="noopener noreferrer" className="text-white/40 hover:text-white transition-colors" id="f-social-ig">
              <Instagram className="h-4 w-4" />
            </a>
            <a href="https://wa.me/85251107644" target="_blank" rel="noopener noreferrer" className="text-white/40 hover:text-white transition-colors" id="f-social-wa">
              <MessageCircle className="h-4 w-4" />
            </a>
            <a href="https://linkedin.com" target="_blank" rel="noopener noreferrer" className="text-white/40 hover:text-white transition-colors" id="f-social-li">
              <Linkedin className="h-4 w-4" />
            </a>
          </div>
        </div>

        <div className="flex gap-4 font-mono text-[9px] tracking-widest mt-4" id="f-legal-links">
          <button 
            onClick={onPrivacyClick}
            className="hover:text-white transition-colors cursor-pointer bg-transparent border-none p-0 outline-none uppercase font-semibold tracking-widest text-white/30 text-left"
            id="f-privacy-trigger"
          >
            [ PRIVACY PROTOCOLS ]
          </button>
          <button 
            onClick={onTermsClick}
            className="hover:text-white transition-colors cursor-pointer bg-transparent border-none p-0 outline-none uppercase font-semibold tracking-widest text-white/30 text-left"
            id="f-terms-trigger"
          >
            [ TERMS ]
          </button>
        </div>
      </div>
    </footer>
  );
}
