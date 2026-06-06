import React, { useState, useEffect } from "react";
import { X } from "lucide-react";

interface NavbarProps {
  onIntakeClick: () => void;
  currentView: "client" | "admin";
  onViewChange: (view: "client" | "admin") => void;
}

export default function Navbar({ onIntakeClick, currentView, onViewChange }: NavbarProps) {
  const [showToast, setShowToast] = useState(false);

  const scrollToSection = (id: string) => {
    if (currentView !== "client") {
      onViewChange("client");
      setTimeout(() => {
        const element = document.getElementById(id);
        if (element) {
          element.scrollIntoView({ behavior: "smooth", block: "start" });
        }
      }, 100);
    } else {
      const element = document.getElementById(id);
      if (element) {
        element.scrollIntoView({ behavior: "smooth", block: "start" });
      }
    }
  };

  useEffect(() => {
    if (showToast) {
      const timer = setTimeout(() => {
        setShowToast(false);
      }, 5000);
      return () => clearTimeout(timer);
    }
  }, [showToast]);

  return (
    <>
      <nav 
        id="navbar-root"
        className="sticky top-0 z-50 bg-black/90 backdrop-blur-md border-b border-white/10 w-full px-6 md:px-16 py-4 flex justify-between items-center"
      >
        {/* Brand & Monogram Left */}
        <div className="flex items-center gap-4">
          <div 
            onClick={() => scrollToSection("home")}
            className="font-mono font-bold text-sm text-black bg-white px-2 py-0.5 select-none cursor-pointer tracking-wider whitespace-nowrap"
            id="brand-monogram"
          >
            [ CS ]
          </div>
          
          <div 
            onClick={() => scrollToSection("home")}
            className="font-mono font-normal text-xs tracking-[0.35em] text-white/80 hover:text-white transition-colors duration-200 hidden sm:block cursor-pointer whitespace-nowrap"
            id="brand-mark"
          >
            CREATIVE STUDIOS
          </div>
        </div>

        {/* Anchor Cluster Middle */}
        <div className="flex items-center gap-6 md:gap-8" id="nav-links">
          <button
            onClick={() => scrollToSection("home")}
            className="font-mono font-normal text-[11px] md:text-xs tracking-[0.2em] text-white/60 hover:text-white transition-colors duration-200 cursor-pointer bg-transparent border-none outline-none"
            id="nav-link-home"
          >
            HOME
          </button>
          <button
            onClick={() => scrollToSection("deployments")}
            className="font-mono font-normal text-[11px] md:text-xs tracking-[0.2em] text-white/60 hover:text-white transition-colors duration-200 cursor-pointer bg-transparent border-none outline-none"
            id="nav-link-work"
          >
            WORK
          </button>
          <button
            onClick={() => scrollToSection("services")}
            className="font-mono font-normal text-[11px] md:text-xs tracking-[0.2em] text-white/60 hover:text-white transition-colors duration-200 cursor-pointer bg-transparent border-none outline-none"
            id="nav-link-services"
          >
            SERVICES
          </button>
          <button
            onClick={() => scrollToSection("process")}
            className="font-mono font-normal text-[11px] md:text-xs tracking-[0.2em] text-white/60 hover:text-white transition-colors duration-200 cursor-pointer bg-transparent border-none outline-none"
            id="nav-link-process"
          >
            PROCESS
          </button>
          <button
            onClick={() => scrollToSection("about")}
            className="font-mono font-normal text-[11px] md:text-xs tracking-[0.2em] text-white/60 hover:text-white transition-colors duration-200 cursor-pointer bg-transparent border-none outline-none"
            id="nav-link-about"
          >
            ABOUT
          </button>
        </div>

        {/* Gateway CTAs Right */}
        <div className="flex items-center gap-4 relative" id="nav-actions">
          
          <button
            onClick={() => {
              if (currentView !== "client") {
                onViewChange("client");
                setTimeout(() => {
                  onIntakeClick();
                }, 100);
              } else {
                onIntakeClick();
              }
            }}
            className="font-mono font-normal text-xs tracking-[0.2em] text-black bg-white px-4 py-2 hover:bg-white/90 transition-all duration-200 cursor-pointer"
            id="btn-initiate-intake-nav"
          >
            → INITIATE INTAKE
          </button>

          <span
            onClick={() => onViewChange("admin")}
            className="font-mono text-xs text-white/20 hover:text-white transition-colors cursor-pointer ml-4 select-none"
            id="hidden-admin-trigger"
            title="Secure System Node"
          >
            //
          </span>
        </div>
      </nav>

      {/* Styled Luxury Notification Toast */}
      {showToast && (
        <div 
          className="fixed bottom-6 right-6 z-50 max-w-sm w-full bg-black border border-white/20 p-5 shadow-2xl transition-all duration-300 animate-in fade-in slide-in-from-bottom-5"
          id="dock-access-toast"
        >
          <div className="flex justify-between items-start mb-2">
            <span className="font-mono text-[9px] tracking-widest text-red-500 font-bold">
              SECURITY ERROR // RESTRICTED ACCESS
            </span>
            <button 
              onClick={() => setShowToast(false)} 
              className="text-white/40 hover:text-white cursor-pointer"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
          <p className="font-sans font-light text-xs text-white/70 leading-relaxed">
            Secure client dock tunnels are strictly restricted to verified Hong Kong institutional IP ranges. Contact administration for cryptographic key provisioning.
          </p>
        </div>
      )}
    </>
  );
}
