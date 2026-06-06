/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from "react";
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import MatricesBand from "./components/MatricesBand";
import Portfolio from "./components/Portfolio";
import Services from "./components/Services";
import ProtocolTimeline from "./components/ProtocolTimeline";
import AboutAgency from "./components/AboutAgency";
import Testimonials from "./components/Testimonials";
import IntakeEngine from "./components/IntakeEngine";
import Footer from "./components/Footer";
import AdminDashboard from "./components/AdminDashboard";

const initialCMSState = {
  categories: ["SUMMIT ARCHIVE", "BRAND ACTIVATION", "CORPORATE FORUM"],
  hero: {
    badge: "HONG KONG — GREATER BAY AREA",
    headline: "WE CAPTURE IT. COMPROMISE NOTHING.",
    subtext: "Creative Studios is an elite registered B2B multimedia agency. We deploy precision capture teams for institutional assignments, corporate summits, and luxury brand deployments across Hong Kong and the Greater Bay Area.",
    ctaPrimary: "INITIATE DEPLOYMENT →",
    ctaSecondary: "VIEW ARCHIVE →"
  },
  stats: [
    { id: 1, value: "60+", label: "ENTERPRISE SUMMITS COVERED" },
    { id: 2, value: "48-HR", label: "SLA ASSET DELIVERY WINDOW" },
    { id: 3, value: "100%", label: "ON-TIME DELIVERY RECORD" },
    { id: 4, value: "ZERO-FRICTION", label: "HANDOFF PROTOCOL" }
  ],
  deployments: [
    { 
      id: 1, 
      category: "SUMMIT ARCHIVE", 
      year: "2026", 
      title: "GBA Fintech Summit 2026", 
      extracts: "412 RAW EXTRACTS", 
      description: "Full visual telemetry of a 3-day corporate summit across multiple keynotes.", 
      coverImage: "https://images.unsplash.com/photo-1540575467063-178a50c2df87?q=80&w=2000",
      imageUrl: "https://images.unsplash.com/photo-1540575467063-178a50c2df87?q=80&w=2000",
      galleryImages: [
        "https://images.unsplash.com/photo-1540575467063-178a50c2df87?q=80&w=2000",
        "https://images.unsplash.com/photo-1511578314322-379afb476865?q=80&w=2000",
        "https://images.unsplash.com/photo-1475721027785-f74eccf877e2?q=80&w=2000"
      ],
      location: "Hong Kong Convention Centre"
    },
    { 
      id: 2, 
      category: "BRAND ACTIVATION", 
      year: "2026", 
      title: "Cartier GBA Gala Activation", 
      extracts: "185 CHROMATIC ENTRIES", 
      description: "High-contrast luxury deployment capturing VIP arrival dynamics and key keynotes.", 
      coverImage: "https://images.unsplash.com/photo-1523170335258-f5ed11844a49?q=80&w=2000",
      imageUrl: "https://images.unsplash.com/photo-1523170335258-f5ed11844a49?q=80&w=2000",
      galleryImages: [
        "https://images.unsplash.com/photo-1523170335258-f5ed11844a49?q=80&w=2000",
        "https://images.unsplash.com/photo-1492684223066-81342ee5ff30?q=80&w=2000",
        "https://images.unsplash.com/photo-1516450360452-9312f5e86fc7?q=80&w=2000"
      ],
      location: "K11 Musea Penthouse"
    }
  ],
  agency: {
    founderName: "Hassam Muhammad",
    founderTitle: "CHIEF MEDIA ARCHITECT & FOUNDER",
    founderBio: "An 18-year-old student-entrepreneur based in Hong Kong and the GBA. Hassam has navigated demanding corporate simulations—including institutional workflows inside the J.P. Morgan experience framework—to master strict executive expectations. Proficient in integrating AI-assisted delivery structures for rapid visual orchestration.",
    founderImageUrl: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?q=80&w=1000&auto=format&fit=crop",
    paragraph1: "Creative Studios functions at the absolute intersection of systematic automation and institutional media execution. Headquartered in Hong Kong and expanding operational footprints across Macau and the Greater Bay Area, we replace standard freelancing volatility with corporate precision.",
    paragraph2: "By isolating our delivery framework from consumer-level market clutter, we maintain an agile, dedicated pipeline capable of extracting critical assets in fast-paced international summits.",
    metrics: [
      { key: "OPERATIONAL HQ", val: "HONG KONG" },
      { key: "TERM AVAILABILITY", val: "HYBRID/REMOTE" },
      { key: "SUMMER DISPATCH", val: "FULL DISPATCH" }
    ]
  },
  testimonials: [
    {
      id: 1,
      quote: "The operational execution speed of Creative Studios is unmatched. Hassam delivered hundreds of perfectly color-graded corporate photography archives from our GBA Summit within 36 hours. This level of professional discipline is highly rare.",
      author: "Director of Corporate Communications",
      context: "Global Institutional Forum / APAC Division"
    },
    {
      id: 2,
      quote: "The media architecture they produced for our brand activation redefined our presentation baseline. Precise telemetry, zero-friction handoff, absolute consistency.",
      author: "Senior Brand Director",
      context: "Cartier GBA / Luxury Strategy Unit"
    }
  ],
  legal: {
    privacyPolicyTitle: "DATA PRIVACY & ASSET SECUREMENT PROTOCOL",
    privacyPolicyContent: "Creative Studios adheres strictly to enterprise visual telemetry protections. All raw client photography, data extractions, and metadata logs gathered across Hong Kong and the GBA jurisdictions are processed through locked local cache environments. No image data is shared, sold, or aggregated into machine learning platforms. Asset pipelines are securely cleared 30 days post-handoff.",
    termsTitle: "TERMS OF INSTITUTIONAL ENGAGEMENT",
    termsContent: "All agency deployments require written corporate validation briefs. Creative Studios explicitly operates as a B2B visual infrastructure provider. We maintain an uncompromising refusal framework regarding consumer-grade market actions (e.g., retail portraits, weddings). Standard project retention requires compliance with our 48-hour SLA delivery timeline matrices."
  }
};

export default function App() {
  const [currentView, setCurrentView] = useState<"client" | "admin">("client");
  const [isAdminAuthenticated, setIsAdminAuthenticated] = useState(false);
  const [passwordInput, setPasswordInput] = useState("");
  const [loginError, setLoginError] = useState(false);
  const [showPrivacyModal, setShowPrivacyModal] = useState(false);
  const [activeLegalModal, setActiveLegalModal] = useState<"privacy" | "terms" | null>(null);
  
  const [websiteContent, setWebsiteContent] = useState(() => {
    try {
      if (typeof window !== "undefined" && typeof localStorage !== "undefined") {
        const stored = localStorage.getItem("cs_website_content");
        if (stored) {
          const parsed = JSON.parse(stored);
          if (!parsed.categories) {
            parsed.categories = initialCMSState.categories;
          }
          if (!parsed.testimonials) {
            if (parsed.testimonial) {
              parsed.testimonials = [{ id: 1, ...parsed.testimonial }];
            } else {
              parsed.testimonials = initialCMSState.testimonials;
            }
          }
          if (parsed.deployments) {
            parsed.deployments = parsed.deployments.map((d: any) => ({
              ...d,
              coverImage: d.coverImage || d.imageUrl || "https://images.unsplash.com/photo-1540575467063-178a50c2df87?q=80&w=2000",
              galleryImages: d.galleryImages || [d.coverImage || d.imageUrl || "https://images.unsplash.com/photo-1540575467063-178a50c2df87?q=80&w=2000"]
            }));
          }
          return parsed;
        }
      }
    } catch (e) {
      console.error("Error reading websiteContent from localStorage:", e);
    }
    return initialCMSState;
  });

  useEffect(() => {
    try {
      if (typeof window !== "undefined" && typeof localStorage !== "undefined") {
        localStorage.setItem("cs_website_content", JSON.stringify(websiteContent));
      }
    } catch (e) {
      console.error("Error writing websiteContent to localStorage:", e);
    }
  }, [websiteContent]);

  useEffect(() => {
    try {
      if (typeof window !== "undefined" && typeof sessionStorage !== "undefined") {
        const acknowledged = sessionStorage.getItem("cs_privacy_acknowledged");
        if (!acknowledged) {
          setShowPrivacyModal(true);
        }
      } else {
        setShowPrivacyModal(true);
      }
    } catch (e) {
      console.error(e);
    }
  }, []);

  const handleAcknowledgePrivacy = () => {
    try {
      if (typeof window !== "undefined" && typeof sessionStorage !== "undefined") {
        sessionStorage.setItem("cs_privacy_acknowledged", "true");
      }
    } catch (e) {
      console.error(e);
    }
    setShowPrivacyModal(false);
  };

  const handleResetState = () => {
    setWebsiteContent(initialCMSState);
    try {
      if (typeof window !== "undefined" && typeof localStorage !== "undefined") {
        localStorage.setItem("cs_website_content", JSON.stringify(initialCMSState));
      }
    } catch (e) {
      console.error("Error resetting websiteContent:", e);
    }
  };

  const handleIntakeScroll = () => {
    const element = document.getElementById("intake-engine");
    if (element) {
      element.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  };

  const handleExploreScroll = () => {
    const element = document.getElementById("deployments");
    if (element) {
      element.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  };

  return (
    <div className="min-h-screen bg-black text-white font-sans selection:bg-white selection:text-black antialiased">
      {/* Global Navigation Bar */}
      <Navbar 
        onIntakeClick={handleIntakeScroll} 
        currentView={currentView}
        onViewChange={setCurrentView}
      />

      {/* Main Content Sections: vertical, borderless, full-bleed cinematic stacking layout */}
      {currentView === "client" ? (
        <main id="main-content" className="flex flex-col w-full bg-black min-h-screen">
          
          {/* 1. Hero Luxury Gateway */}
          <Hero 
            onExploreClick={handleExploreScroll} 
            onIntakeClick={handleIntakeScroll} 
            content={websiteContent.hero}
          />

          {/* 2. Divider Stats Band */}
          <MatricesBand stats={websiteContent.stats} />

          {/* 3. Portfolio Case-Study Dynamic Grid Matrix */}
          <Portfolio deployments={websiteContent.deployments} />

          {/* 4. Competencies Blueprint */}
          <Services />

          {/* 5. Process Protocol Line */}
          <ProtocolTimeline />

          {/* 6. Agency Context Narrative & Executive Founder Grid */}
          <AboutAgency agency={websiteContent.agency} />

          {/* 7. Executive Testimonials Log */}
          <Testimonials testimonials={websiteContent.testimonials} />

          {/* 8. Minimalist Enquiry Stepper Intake Interface */}
          <IntakeEngine />

        </main>
      ) : !isAdminAuthenticated ? (
        <div 
          className="min-h-screen bg-black flex flex-col justify-center items-center px-6 py-8 relative"
          id="admin-login-gateway"
        >
          <button
            onClick={() => setCurrentView("client")}
            className="absolute top-8 left-8 font-mono text-[10px] tracking-[0.25em] text-white/40 hover:text-white transition-colors cursor-pointer bg-transparent border-none outline-none"
            id="btn-login-exit"
          >
            ← BACK TO CLIENT SITE
          </button>

          <form 
            onSubmit={(e) => {
              e.preventDefault();
              const validPasscode = "CS-2026";
              if (passwordInput === validPasscode) {
                setIsAdminAuthenticated(true);
                setLoginError(false);
              } else {
                setLoginError(true);
              }
            }}
            className="w-full max-w-sm flex flex-col space-y-6 animate-in fade-in zoom-in-95 duration-200"
            id="login-form"
          >
            <div className="space-y-2">
              <span className="font-mono text-[9px] tracking-[0.3em] text-red-500 block uppercase" id="login-eyebrow">
                // ACCESS RESTRICTED // ENTER SYSTEM CODES
              </span>
              <h1 className="font-display font-black text-xl tracking-wider text-white uppercase" id="login-title">
                CMS Secure Authentication Link
              </h1>
            </div>

            <div className="relative">
              <input 
                type="password"
                value={passwordInput}
                onChange={(e) => {
                  setPasswordInput(e.target.value);
                  if (loginError) setLoginError(false);
                }}
                placeholder="[ ENTER SECURITY PASSPHRASE ]"
                className={`w-full bg-black border ${loginError ? 'border-red-500' : 'border-white/10'} px-4 py-3.5 text-center font-mono text-xs tracking-widest text-white focus:outline-none focus:border-white/40 transition-all placeholder:text-white/20`}
                id="login-password-field"
                autoFocus
              />
              {loginError && (
                <div 
                  className="mt-2 text-center font-mono text-[9px] tracking-[0.2em] text-red-500/70"
                  id="login-error-msg"
                >
                  * AUTH_DEC_FAIL: INVALID CRYPTOGRAPHIC TOKEN
                </div>
              )}
            </div>

            <button 
              type="submit"
              className="w-full font-mono text-xs tracking-[0.25em] text-black bg-white py-4 hover:bg-neutral-200 text-center font-bold uppercase transition-all duration-200 cursor-pointer border-none outline-none"
              id="btn-login-submit"
            >
              DECRYPT & ENTER
            </button>
          </form>
        </div>
      ) : (
        <AdminDashboard 
          onReturnToClient={() => {
            setCurrentView("client");
            setIsAdminAuthenticated(false);
            setPasswordInput("");
          }} 
          websiteContent={websiteContent}
          onContentChange={setWebsiteContent}
          onReset={handleResetState}
        />
      )}

      {/* Corporate Global Footer */}
      <Footer 
        onPrivacyClick={() => setActiveLegalModal("privacy")}
        onTermsClick={() => setActiveLegalModal("terms")}
      />

      {/* 第一加载：First-Load Luxury Compliance Ingress Modal */}
      {showPrivacyModal && (
        <div 
          className="fixed inset-0 z-[100] flex items-center justify-center bg-black/95 backdrop-blur-md p-4 animate-in fade-in duration-300"
          id="privacy-ingress-overlay"
        >
          <div 
            className="w-full max-w-xl bg-black border border-white/20 p-8 flex flex-col justify-between text-left shadow-2xl animate-in zoom-in-95 duration-300"
            id="privacy-ingress-container"
          >
            <div>
              <span className="font-mono text-[9px] tracking-[0.3em] text-white/40 block mb-2 uppercase" id="privacy-ingress-eyebrow">
                // STAGE 01 // LEGAL INGRESS VALIDATION
              </span>
              <h2 className="font-display font-black text-xl md:text-2xl tracking-tight text-white mb-4 uppercase" id="privacy-ingress-title">
                {websiteContent.legal?.privacyPolicyTitle || "DATA PRIVACY & ASSET SECUREMENT PROTOCOL"}
              </h2>
              <p className="font-sans text-xs md:text-sm text-white/60 leading-relaxed mb-8" id="privacy-ingress-content">
                {websiteContent.legal?.privacyPolicyContent || "Creative Studios adheres strictly to enterprise visual telemetry protections."}
              </p>
            </div>
            <button
              onClick={handleAcknowledgePrivacy}
              className="w-full font-mono text-xs tracking-[0.25em] text-black bg-white py-4 hover:bg-neutral-200 text-center font-bold uppercase transition-all cursor-pointer outline-none border-none"
              id="btn-acknowledge-privacy"
            >
              ACKNOWLEDGE & COMPLY
            </button>
          </div>
        </div>
      )}

      {/* 页脚弹出：Footer Triggered Dynamic Legal Modal Overlays */}
      {activeLegalModal && (
        <div 
          className="fixed inset-0 z-[90] flex items-center justify-center bg-black/90 backdrop-blur-sm p-4 animate-in fade-in duration-200"
          id="footer-legal-overlay"
        >
          <div 
            className="w-full max-w-xl bg-black border border-white/10 p-8 flex flex-col text-left relative shadow-xl"
            id="footer-legal-container"
          >
            <div className="mb-6">
              <span className="font-mono text-[9px] tracking-[0.3em] text-indigo-400 block mb-2 uppercase" id="legal-overlay-eyebrow">
                {activeLegalModal === "privacy" ? "// DIRECTIVE SECURE SECURED DIRECT" : "// TERMS OF ENGAGEMENT REGISTRY"}
              </span>
              <h2 className="font-display font-black text-xl md:text-2xl tracking-tight text-white mb-4 uppercase" id="legal-overlay-title">
                {activeLegalModal === "privacy" 
                  ? (websiteContent.legal?.privacyPolicyTitle || "DATA PRIVACY PROTOCOL")
                  : (websiteContent.legal?.termsTitle || "TERMS OF ENGAGEMENT")}
              </h2>
              <p className="font-sans text-xs md:text-sm text-white/60 leading-relaxed" id="legal-overlay-content">
                {activeLegalModal === "privacy" 
                  ? (websiteContent.legal?.privacyPolicyContent || "Privacy content loading...")
                  : (websiteContent.legal?.termsContent || "Terms content loading...")}
              </p>
            </div>
            <button
              onClick={() => setActiveLegalModal(null)}
              className="w-full font-mono text-xs tracking-[0.25em] text-black bg-white py-4 hover:bg-neutral-200 text-center font-bold uppercase transition-all cursor-pointer h-12"
              id="btn-close-legal-modal"
            >
              [ DISMISS SECURE OVERLAY ]
            </button>
          </div>
        </div>
      )}
    </div>
  );
}

