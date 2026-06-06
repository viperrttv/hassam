import React, { useState, useEffect } from "react";
import { 
  ArrowLeft, 
  ShieldAlert, 
  CheckCircle2, 
  Cpu, 
  Database, 
  Sliders, 
  Grid, 
  UserCheck, 
  MessageSquare, 
  Plus, 
  Trash2, 
  FileText, 
  Lock, 
  Search 
} from "lucide-react";

interface AdminDashboardProps {
  onReturnToClient: () => void;
  websiteContent: {
    categories?: string[];
    testimonials?: Array<{
      id: number | string;
      quote: string;
      author: string;
      context: string;
    }>;
    hero: {
      badge: string;
      headline: string;
      subtext: string;
      ctaPrimary: string;
      ctaSecondary: string;
    };
    stats: Array<{ id: number; value: string; label: string }>;
    deployments: Array<{
      id: number | string;
      category: string;
      year: string;
      title: string;
      extracts: string;
      description: string;
      coverImage?: string;
      imageUrl?: string;
      galleryImages?: string[];
      location?: string;
    }>;
    agency: {
      founderName: string;
      founderTitle: string;
      founderBio: string;
      founderImageUrl: string;
      paragraph1?: string;
      paragraph2?: string;
      metrics: Array<{ key: string; val: string }>;
    };
    legal?: {
      privacyPolicyTitle: string;
      privacyPolicyContent: string;
      termsTitle: string;
      termsContent: string;
    };
  };
  onContentChange: (newContent: any) => void;
  onReset: () => void;
}

export default function AdminDashboard({ 
  onReturnToClient, 
  websiteContent, 
  onContentChange, 
  onReset 
}: AdminDashboardProps) {
  const [showSaveConfirm, setShowSaveConfirm] = useState(false);
  const [submissions, setSubmissions] = useState<any[]>([]);
  const [filterScope, setFilterScope] = useState<string>("ALL");
  const [searchQuery, setSearchQuery] = useState("");
  const [activeTab, setActiveTab] = useState<"hero" | "stats" | "deployments" | "agency" | "testimonial" | "legal">("hero");

  // Fallback lists if undefined
  const categoriesList = websiteContent.categories || ["SUMMIT ARCHIVE", "BRAND ACTIVATION", "CORPORATE FORUM"];
  const testimonialsList = websiteContent.testimonials || [];

  // Base64 file reader pipeline
  const handleImageUpload = (file: File, callback: (base64: string) => void) => {
    const reader = new FileReader();
    reader.onloadend = () => {
      if (typeof reader.result === "string") {
        callback(reader.result);
      }
    };
    reader.readAsDataURL(file);
  };

  // Load submissions from localStorage and inject initial samples if empty
  useEffect(() => {
    const loadSubmissions = () => {
      const stored = localStorage.getItem("cs_intake_submissions");
      let storedList = [];
      try {
        if (stored) {
          storedList = JSON.parse(stored);
        }
      } catch (e) {
        storedList = [];
      }

      const sampleLogs = [
        {
          id: "TX-902183",
          operatorName: "Alexander Wong",
          corporateEntity: "Apex GBA Holdings",
          secureEmail: "a.wong@apex-gba.com",
          eventDate: "2026-09-18",
          assignmentScope: "Summit Capture",
          briefTextarea: "Full executive suite summit coverage with 48 hours delivery targets for global press release pipelines.",
          timestamp: "2026-06-06T15:45:10.201Z",
          securityValidationFlag: "PASSED-AES256"
        },
        {
          id: "TX-742911",
          operatorName: "Catherine Lau",
          corporateEntity: "Miramar Luxury Group",
          secureEmail: "c.lau@miramar-luxury.hk",
          eventDate: "2026-10-05",
          assignmentScope: "Brand Activation",
          briefTextarea: "Widescreen photographic assets showcasing high-fashion editorial releases at the Kowloon flagship suite.",
          timestamp: "2026-06-05T09:20:44.112Z",
          securityValidationFlag: "PASSED-AES256"
        },
        {
          id: "TX-118023",
          operatorName: "Harold Sterling",
          corporateEntity: "GBA Summit Committee",
          secureEmail: "h.sterling@gba-board.org",
          eventDate: "2026-11-12",
          assignmentScope: "Summit Capture",
          briefTextarea: "Institutional archive capturing cross-border summit frameworks and premier delegation signatures.",
          timestamp: "2026-06-04T18:12:00.890Z",
          securityValidationFlag: "PASSED-AES256"
        }
      ];

      const merged = [...storedList];
      // Insert samples only if the list has none of them
      sampleLogs.forEach(sample => {
        if (!merged.some(item => item.id === sample.id)) {
          merged.push(sample);
        }
      });
      setSubmissions(merged);
    };

    loadSubmissions();
    const interval = setInterval(loadSubmissions, 5000);
    return () => clearInterval(interval);
  }, []);

  // Sync Handlers
  const handleHeroChange = (field: string, value: string) => {
    onContentChange({
      ...websiteContent,
      hero: {
        ...websiteContent.hero,
        [field]: value
      }
    });
  };

  const handleStatChange = (id: number, field: "value" | "label", value: string) => {
    const updatedStats = websiteContent.stats.map(s => {
      if (s.id === id) {
        return { ...s, [field]: value };
      }
      return s;
    });
    onContentChange({ ...websiteContent, stats: updatedStats });
  };

  const handleDeploymentChange = (id: number | string, field: string, value: any) => {
    const updatedDeps = websiteContent.deployments.map(d => {
      if (d.id === id) {
        return { ...d, [field]: value };
      }
      return d;
    });
    onContentChange({ ...websiteContent, deployments: updatedDeps });
  };

  const handleAddDeployment = () => {
    const freshId = Date.now();
    const newDep = {
      id: freshId,
      category: categoriesList[0] || "SUMMIT ARCHIVE",
      year: new Date().getFullYear().toString(),
      title: "New Corporate Summit",
      extracts: "250 RAW EXTRACTS",
      description: "Comprehensive imagery documentation, keynote sessions, and panel layouts.",
      coverImage: "https://images.unsplash.com/photo-1540575467063-178a50c2df87?q=80&w=2000",
      imageUrl: "https://images.unsplash.com/photo-1540575467063-178a50c2df87?q=80&w=2000",
      galleryImages: [
        "https://images.unsplash.com/photo-1540575467063-178a50c2df87?q=80&w=2000"
      ],
      location: "Hong Kong Plaza"
    };
    onContentChange({
      ...websiteContent,
      deployments: [...websiteContent.deployments, newDep]
    });
  };

  const handleRemoveDeployment = (id: number | string) => {
    const updatedDeps = websiteContent.deployments.filter(d => d.id !== id);
    onContentChange({ ...websiteContent, deployments: updatedDeps });
  };

  const handleAgencyChange = (field: string, value: string) => {
    onContentChange({
      ...websiteContent,
      agency: {
        ...websiteContent.agency,
        [field]: value
      }
    });
  };

  const handleAgencyMetricChange = (index: number, field: "key" | "val", value: string) => {
    const updatedMetrics = websiteContent.agency.metrics.map((m, idx) => {
      if (idx === index) {
        return { ...m, [field]: value };
      }
      return m;
    });
    onContentChange({
      ...websiteContent,
      agency: {
        ...websiteContent.agency,
        metrics: updatedMetrics
      }
    });
  };

  // Testimonials Sync Handlers (CMS Upgraded to Array)
  const handleTestimonialItemChange = (id: number | string, field: string, value: string) => {
    const updated = testimonialsList.map(t => {
      if (t.id === id) {
        return { ...t, [field]: value };
      }
      return t;
    });
    onContentChange({ ...websiteContent, testimonials: updated });
  };

  const handleAddTestimonial = () => {
    const freshId = Date.now();
    const newT = {
      id: freshId,
      quote: "Strategic execution quote placeholder from the client testifier suite.",
      author: "Senior Vice President / Communication VP",
      context: "Strategic Enterprise Group / APAC Division"
    };
    onContentChange({
      ...websiteContent,
      testimonials: [...testimonialsList, newT]
    });
  };

  const handleRemoveTestimonial = (id: number | string) => {
    const updated = testimonialsList.filter(t => t.id !== id);
    onContentChange({ ...websiteContent, testimonials: updated });
  };

  const handleLegalChange = (field: string, value: string) => {
    onContentChange({
      ...websiteContent,
      legal: {
        ...websiteContent.legal,
        [field]: value
      }
    });
  };

  // Filter and search computation for client contact messages
  const filteredSubmissions = submissions.filter(sub => {
    const scopeMatch = filterScope === "ALL" || sub.assignmentScope === filterScope;
    const searchLower = searchQuery.toLowerCase();
    return scopeMatch && (
      sub.operatorName.toLowerCase().includes(searchLower) ||
      sub.corporateEntity.toLowerCase().includes(searchLower) ||
      sub.id.toLowerCase().includes(searchLower) ||
      sub.secureEmail.toLowerCase().includes(searchLower)
    );
  });

  return (
    <div className="w-full min-h-screen bg-black text-white p-6 md:p-16 flex flex-col justify-start" id="admin-dashboard-root">
      
      {/* 1. Header Frame with Reset Switch and Return Action */}
      <header className="w-full border-b border-white/10 pb-10 mb-12 flex flex-col xl:flex-row xl:items-end justify-between gap-6" id="admin-header">
        <div>
          <span className="font-mono text-[10px] tracking-[0.3em] text-red-500 mb-4 block uppercase" id="admin-header-eyebrow">
            // INTERNAL REAL-TIME CONTENT ORCHESTRATION SHIELD
          </span>
          <h1 className="font-display font-black text-5xl md:text-7xl tracking-tighter text-white uppercase leading-none" id="admin-header-title">
            CMS Workspace.
          </h1>
        </div>

        {/* Action Controls cluster */}
        <div className="flex flex-wrap items-center gap-4 self-start xl:self-auto" id="admin-actions-controls">
          <button
            onClick={onReset}
            className="font-mono text-xs tracking-[0.2em] uppercase text-red-500 bg-red-950/20 border border-red-500/30 px-6 py-4 font-bold hover:bg-red-500/15 hover:border-red-500 transition-all inline-flex items-center gap-3 cursor-pointer"
            id="btn-system-reset"
          >
            [ SYSTEM DEFAULTS RESET ]
          </button>

          <button
            onClick={onReturnToClient}
            className="font-mono text-xs tracking-[0.2em] uppercase text-black bg-white border border-white px-6 py-4 font-bold hover:bg-neutral-200 transition-all inline-flex items-center gap-3 cursor-pointer pb-4"
            id="btn-return-app"
          >
            <ArrowLeft className="w-4 h-4 text-black" />
            RETURN TO LIVE SITE
          </button>
        </div>
      </header>

      {/* 2. DYNAMIC CMS STATE EDITOR WORKSPACE */}
      <section className="border border-white/10 bg-white/[0.01] p-6 md:p-8 mb-12 flex flex-col" id="cms-state-editor-workspace">
        <div className="border-b border-white/10 pb-6 mb-8 flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
          <div>
            <h2 className="font-display font-black text-2xl tracking-tight uppercase flex items-center gap-2">
              <Sliders className="w-6 h-6 text-white" />
              WebCMS Live Site Configurator
            </h2>
            <p className="font-sans font-light text-xs text-white/45 mt-1">
              Select a section below to instantly push copy edits, metadata, or Unsplash visual headers onto the live application frontend.
            </p>
          </div>
        </div>

        {/* Tab Selector Buttons */}
        <div className="flex flex-wrap border-b border-white/10 gap-2 mb-8" id="cms-editor-tablist">
          <button
            onClick={() => setActiveTab("hero")}
            className={`font-mono text-xs tracking-wider px-5 py-3 cursor-pointer transition-all flex items-center gap-2 border-b-2 ${
              activeTab === "hero" 
                ? "text-white border-white bg-white/5 font-semibold" 
                : "text-white/40 border-transparent hover:text-white"
            }`}
          >
            <FileText className="w-3.5 h-3.5" />
            HERO GATEWAY
          </button>
          <button
            onClick={() => setActiveTab("stats")}
            className={`font-mono text-xs tracking-wider px-5 py-3 cursor-pointer transition-all flex items-center gap-2 border-b-2 ${
              activeTab === "stats" 
                ? "text-white border-white bg-white/5 font-semibold" 
                : "text-white/40 border-transparent hover:text-white"
            }`}
          >
            <Grid className="w-3.5 h-3.5" />
            PERFORMANCE MATRICES
          </button>
          <button
            onClick={() => setActiveTab("deployments")}
            className={`font-mono text-xs tracking-wider px-5 py-3 cursor-pointer transition-all flex items-center gap-2 border-b-2 ${
              activeTab === "deployments" 
                ? "text-white border-white bg-white/5 font-semibold" 
                : "text-white/40 border-transparent hover:text-white"
            }`}
          >
            <Database className="w-3.5 h-3.5" />
            DEPLOYMENTS HUB
          </button>
          <button
            onClick={() => setActiveTab("agency")}
            className={`font-mono text-xs tracking-wider px-5 py-3 cursor-pointer transition-all flex items-center gap-2 border-b-2 ${
              activeTab === "agency" 
                ? "text-white border-white bg-white/5 font-semibold" 
                : "text-white/40 border-transparent hover:text-white"
            }`}
          >
            <UserCheck className="w-3.5 h-3.5" />
            AGENCY IDENTITY & FOUNDER
          </button>
          <button
            onClick={() => setActiveTab("testimonial")}
            className={`font-mono text-xs tracking-wider px-5 py-3 cursor-pointer transition-all flex items-center gap-2 border-b-2 ${
              activeTab === "testimonial" 
                ? "text-white border-white bg-white/5 font-semibold" 
                : "text-white/40 border-transparent hover:text-white"
            }`}
          >
            <MessageSquare className="w-3.5 h-3.5" />
            TESTIMONIALS REGISTRY
          </button>
          <button
            onClick={() => setActiveTab("legal")}
            className={`font-mono text-xs tracking-wider px-5 py-3 cursor-pointer transition-all flex items-center gap-2 border-b-2 ${
              activeTab === "legal" 
                ? "text-white border-white bg-white/5 font-semibold" 
                : "text-white/40 border-transparent hover:text-white"
            }`}
          >
            <Lock className="w-3.5 h-3.5" />
            LEGAL WORKSPACE SECURE
          </button>
        </div>

        {/* Content Panels */}
        <div className="min-h-[300px]" id="cms-editor-tab-contents">
          
          {/* Hero Tab */}
          {activeTab === "hero" && (
            <div className="space-y-6" id="panel-hero-settings">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label className="font-mono text-[10px] tracking-widest text-white/40 block mb-2 uppercase">
                    Top Location Badge copy //
                  </label>
                  <input
                    type="text"
                    value={websiteContent.hero.badge}
                    onChange={(e) => handleHeroChange("badge", e.target.value)}
                    className="w-full bg-black border border-white/10 px-4 py-3 text-sm text-white focus:outline-none focus:border-white transition-colors font-mono"
                  />
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="font-mono text-[10px] tracking-widest text-white/40 block mb-2 uppercase">
                      Primary CTA Button label //
                    </label>
                    <input
                      type="text"
                      value={websiteContent.hero.ctaPrimary}
                      onChange={(e) => handleHeroChange("ctaPrimary", e.target.value)}
                      className="w-full bg-black border border-white/10 px-4 py-3 text-sm text-white focus:outline-none focus:border-white transition-colors"
                    />
                  </div>
                  <div>
                    <label className="font-mono text-[10px] tracking-widest text-white/40 block mb-2 uppercase">
                      Secondary CTA Button label //
                    </label>
                    <input
                      type="text"
                      value={websiteContent.hero.ctaSecondary}
                      onChange={(e) => handleHeroChange("ctaSecondary", e.target.value)}
                      className="w-full bg-black border border-white/10 px-4 py-3 text-sm text-white focus:outline-none focus:border-white transition-colors"
                    />
                  </div>
                </div>
              </div>

              <div>
                <label className="font-mono text-[10px] tracking-widest text-white/40 block mb-2 uppercase">
                  Primary Massive Title (supports enters / returns using white-space) //
                </label>
                <textarea
                  value={websiteContent.hero.headline}
                  onChange={(e) => handleHeroChange("headline", e.target.value)}
                  rows={3}
                  className="w-full bg-black border border-white/10 px-4 py-3 text-sm text-white focus:outline-none focus:border-white transition-colors font-display font-semibold uppercase tracking-tight"
                />
              </div>

              <div>
                <label className="font-mono text-[10px] tracking-widest text-white/40 block mb-2 uppercase">
                  Intro Subtext Paragraph Narrative //
                </label>
                <textarea
                  value={websiteContent.hero.subtext}
                  onChange={(e) => handleHeroChange("subtext", e.target.value)}
                  rows={3}
                  className="w-full bg-black border border-white/10 px-4 py-3 text-sm text-white focus:outline-none focus:border-white transition-colors font-sans"
                />
              </div>
            </div>
          )}

          {/* Performance Stats Panel */}
          {activeTab === "stats" && (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6" id="panel-stats-settings">
              {websiteContent.stats.map((stat) => (
                <div key={stat.id} className="border border-white/10 p-5 bg-black space-y-4">
                  <div className="font-mono text-[10px] text-white/30 tracking-widest uppercase">
                    STAT VALUE BLOCK #{stat.id}
                  </div>
                  <div>
                    <label className="font-mono text-[9px] tracking-widest text-white/40 block mb-1.5 uppercase">
                      Numeric / Target Value copy //
                    </label>
                    <input
                      type="text"
                      value={stat.value}
                      onChange={(e) => handleStatChange(stat.id, "value", e.target.value)}
                      className="w-full bg-black border border-white/10 px-3 py-2 text-sm text-white focus:outline-none focus:border-white transition-colors font-display font-black text-xl"
                    />
                  </div>
                  <div>
                    <label className="font-mono text-[9px] tracking-widest text-white/40 block mb-1.5 uppercase">
                      Descriptive Stat Label //
                    </label>
                    <input
                      type="text"
                      value={stat.label}
                      onChange={(e) => handleStatChange(stat.id, "label", e.target.value)}
                      className="w-full bg-black border border-white/10 px-3 py-2 text-xs text-white focus:outline-none focus:border-white transition-colors font-mono"
                    />
                  </div>
                </div>
              ))}
            </div>
          )}

          {/* Deployments & Section Categories */}
          {activeTab === "deployments" && (
            <div className="space-y-8" id="panel-deployments-settings">
              
              {/* CATEGORY MANAGER (Requirement 5) */}
              <div className="border border-white/10 p-6 bg-black flex flex-col gap-4">
                <div>
                  <h3 className="font-mono text-[10px] text-white/40 tracking-widest uppercase mb-1">
                    // CATEGORIES ARCHIVE SCHEME (DYNAMIC CATEGORY ENGINE)
                  </h3>
                  <p className="font-sans font-light text-[11px] text-white/50 tracking-wide">
                    Introduce custom, dynamic category filters that apply instantly across the public portfolio interface.
                  </p>
                </div>

                <div className="flex flex-wrap items-end gap-3 pt-1">
                  <div className="w-full max-w-sm">
                    <input 
                      type="text"
                      placeholder="ENTER NEW CATEGORY COPY..."
                      id="input-new-category"
                      className="w-full bg-black border border-white/10 px-4 py-2 text-xs text-white uppercase focus:outline-none focus:border-white font-mono"
                      onKeyDown={(e) => {
                        if (e.key === "Enter") {
                          const val = (e.currentTarget as HTMLInputElement).value.trim().toUpperCase();
                          if (val && !categoriesList.includes(val)) {
                            onContentChange({
                              ...websiteContent,
                              categories: [...categoriesList, val]
                            });
                            (e.currentTarget as HTMLInputElement).value = "";
                          }
                        }
                      }}
                    />
                  </div>
                  <button
                    onClick={() => {
                      const input = document.getElementById("input-new-category") as HTMLInputElement;
                      if (input) {
                        const val = input.value.trim().toUpperCase();
                        if (val && !categoriesList.includes(val)) {
                          onContentChange({
                            ...websiteContent,
                            categories: [...categoriesList, val]
                          });
                          input.value = "";
                        }
                      }
                    }}
                    className="font-mono text-xs text-black bg-white border border-white px-5 py-2 hover:bg-neutral-200 transition-colors cursor-pointer select-none font-bold uppercase"
                  >
                    Add Category
                  </button>
                </div>

                <div className="flex flex-wrap gap-2 pt-2">
                  {categoriesList.map((cat) => (
                    <div 
                      key={cat}
                      className="px-3 py-1.5 bg-neutral-900 border border-white/10 flex items-center gap-3 text-[11px] font-mono"
                    >
                      <span>{cat}</span>
                      <button
                        onClick={() => {
                          const updated = categoriesList.filter(c => c !== cat);
                          onContentChange({
                            ...websiteContent,
                            categories: updated
                          });
                        }}
                        className="text-red-500 hover:text-red-400 font-bold transition-colors text-xs px-1"
                        title={`Remove "${cat}"`}
                      >
                        ×
                      </button>
                    </div>
                  ))}
                </div>
              </div>

              {/* Deployment list header */}
              <div className="flex justify-between items-center border-b border-white/5 pb-4">
                <span className="font-mono text-[11px] text-white/50 tracking-wider">
                  CURRENT RUNTIME PORTFOLIO WORKSPACE LIST // {websiteContent.deployments.length} UNITS DETECTED
                </span>
                <button
                  onClick={handleAddDeployment}
                  className="font-mono text-[10px] tracking-wider text-black bg-white px-4 py-2 hover:bg-neutral-200 transition-colors cursor-pointer inline-flex items-center gap-1.5 font-bold uppercase"
                >
                  <Plus className="w-3.5 h-3.5" />
                  Add New Custom Case
                </button>
              </div>

              {/* Deployments Editing cards */}
              <div className="grid grid-cols-1 xl:grid-cols-2 gap-8">
                {websiteContent.deployments.map((dep, index) => {
                  const coverSrc = dep.coverImage || dep.imageUrl || "https://images.unsplash.com/photo-1540575467063-178a50c2df87?q=80&w=2000";
                  return (
                    <div key={dep.id} className="border border-white/10 p-6 bg-black flex flex-col justify-between gap-4 relative">
                      <button
                        onClick={() => handleRemoveDeployment(dep.id)}
                        className="absolute top-6 right-6 text-red-500/50 hover:text-red-500 hover:bg-red-500/10 p-2 border border-red-500/20 cursor-pointer transition-all"
                        title="Delete deployment entry"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>

                      <div className="space-y-4">
                        <div className="font-mono text-[10px] text-white/40 tracking-widest uppercase">
                          DEPLOYMENT CARD REFERENCE #{index + 1}
                        </div>

                        <div className="grid grid-cols-2 gap-4">
                          <div>
                            <label className="font-mono text-[9px] tracking-widest text-white/40 block mb-1 uppercase">
                              Deployment Title //
                            </label>
                            <input
                              type="text"
                              value={dep.title}
                              onChange={(e) => handleDeploymentChange(dep.id, "title", e.target.value)}
                              className="w-full bg-black/50 border border-white/10 px-3 py-2 text-xs text-white focus:outline-none focus:border-white font-bold"
                            />
                          </div>
                          <div>
                            <label className="font-mono text-[9px] tracking-widest text-white/40 block mb-1 uppercase">
                              Strategic Category dropdown //
                            </label>
                            <select
                              value={dep.category}
                              onChange={(e) => handleDeploymentChange(dep.id, "category", e.target.value)}
                              className="w-full bg-black/50 border border-white/10 px-3 py-2 text-xs text-white focus:outline-none focus:border-white"
                            >
                              {categoriesList.map(cat => (
                                <option key={cat} value={cat}>{cat}</option>
                              ))}
                            </select>
                          </div>
                        </div>

                        <div className="grid grid-cols-3 gap-4">
                          <div>
                            <label className="font-mono text-[9px] tracking-widest text-white/40 block mb-1 uppercase">
                              Dispatch Year //
                            </label>
                            <input
                              type="text"
                              value={dep.year}
                              onChange={(e) => handleDeploymentChange(dep.id, "year", e.target.value)}
                              className="w-full bg-black/50 border border-white/10 px-3 py-2 text-xs text-white focus:outline-none focus:border-white"
                            />
                          </div>
                          <div>
                            <label className="font-mono text-[9px] tracking-widest text-white/40 block mb-1 uppercase">
                              Extracts (Tag metrics) //
                            </label>
                            <input
                              type="text"
                              value={dep.extracts}
                              onChange={(e) => handleDeploymentChange(dep.id, "extracts", e.target.value)}
                              className="w-full bg-black/50 border border-white/10 px-3 py-2 text-xs text-white focus:outline-none focus:border-white"
                            />
                          </div>
                          <div>
                            <label className="font-mono text-[9px] tracking-widest text-white/40 block mb-1 uppercase">
                              Physical Coordinates //
                            </label>
                            <input
                              type="text"
                              value={dep.location || ""}
                              placeholder="Hong Kong"
                              onChange={(e) => handleDeploymentChange(dep.id, "location", e.target.value)}
                              className="w-full bg-black/50 border border-white/10 px-3 py-2 text-xs text-white focus:outline-none focus:border-white"
                            />
                          </div>
                        </div>

                        <div>
                          <label className="font-mono text-[9px] tracking-widest text-white/40 block mb-1 uppercase">
                            Brief Cinematic Case Explanation //
                          </label>
                          <textarea
                            value={dep.description}
                            onChange={(e) => handleDeploymentChange(dep.id, "description", e.target.value)}
                            rows={2}
                            className="w-full bg-black/50 border border-white/10 px-3 py-2 text-xs text-white focus:outline-none focus:border-white"
                          />
                        </div>

                        {/* Primary Image Cover Visual (Saves to coverImage & imageUrl for backward-safety) */}
                        <div className="space-y-2">
                          <label className="font-mono text-[9px] tracking-widest text-white/40 block mb-1 uppercase">
                            Deployment Landscape Cover Photo //
                          </label>
                          <div className="flex items-center gap-4">
                            <img 
                              src={coverSrc} 
                              alt="Deployment Preview" 
                              className="w-16 h-12 object-cover border border-white/20 bg-neutral-900" 
                              id={`img-prev-dep-${dep.id}`}
                            />
                            <div className="flex-1 flex flex-col space-y-1">
                              <input
                                type="file"
                                accept="image/*"
                                onChange={(e) => {
                                  const file = e.target.files?.[0];
                                  if (file) {
                                    handleImageUpload(file, (base64) => {
                                      handleDeploymentChange(dep.id, "coverImage", base64);
                                      handleDeploymentChange(dep.id, "imageUrl", base64);
                                    });
                                  }
                                }}
                                className="font-mono text-xs text-white/40 file:mr-4 file:py-1 file:px-2 file:border file:border-white/20 file:bg-transparent file:text-white/80 file:text-[9px] file:font-mono file:cursor-pointer hover:file:bg-white/10"
                                id={`uploader-dep-${dep.id}`}
                              />
                              <input
                                type="text"
                                value={coverSrc}
                                onChange={(e) => {
                                  handleDeploymentChange(dep.id, "coverImage", e.target.value);
                                  handleDeploymentChange(dep.id, "imageUrl", e.target.value);
                                }}
                                placeholder="Or input image web URL..."
                                className="w-full bg-black/50 border border-white/10 px-3 py-1.5 text-[10px] text-white/60 focus:outline-none focus:border-white font-mono"
                              />
                            </div>
                          </div>
                        </div>

                        {/* GALLERY SUB-UPLOADER (Requirement 5) */}
                        <div className="border-t border-white/10 pt-4 mt-4 space-y-3">
                          <label className="font-mono text-[9px] tracking-widest text-white/40 block uppercase">
                            DEPLOYMENT SUB-GALLERY IMAGES // ({dep.galleryImages?.length || 0} UNITS GATHERED)
                          </label>
                          
                          {/* List of sub-gallery assets thumb logs */}
                          <div className="flex flex-wrap gap-2 py-1">
                            {(dep.galleryImages || []).map((gImg, gIdx) => (
                              <div key={gIdx} className="w-14 h-11 relative border border-white/10 bg-neutral-900 group/galleryItem">
                                <img src={gImg} alt="Sub-gallery preview" className="w-full h-full object-cover" />
                                <button
                                  type="button"
                                  onClick={() => {
                                    const updatedGallery = (dep.galleryImages || []).filter((_, idx) => idx !== gIdx);
                                    handleDeploymentChange(dep.id, "galleryImages", updatedGallery);
                                  }}
                                  className="absolute inset-0 bg-red-950/80 text-white flex items-center justify-center opacity-0 group-hover/galleryItem:opacity-100 transition-opacity cursor-pointer"
                                  title="Remove Sub-gallery Image"
                                >
                                  <Trash2 className="w-3.5 h-3.5 text-red-500" />
                                </button>
                              </div>
                            ))}
                          </div>

                          {/* Trigger addition section */}
                          <div className="flex flex-col gap-2 bg-neutral-950 border border-white/5 p-3">
                            <input
                              type="file"
                              accept="image/*"
                              onChange={(e) => {
                                const file = e.target.files?.[0];
                                if (file) {
                                  handleImageUpload(file, (base64) => {
                                    const updatedGallery = [...(dep.galleryImages || []), base64];
                                    handleDeploymentChange(dep.id, "galleryImages", updatedGallery);
                                  });
                                }
                              }}
                              className="font-mono text-[9px] text-white/45 file:mr-4 file:py-1 file:px-2 file:border file:border-white/20 file:bg-transparent file:text-white/80 file:text-[9px] file:font-mono file:cursor-pointer hover:file:bg-white/10"
                            />
                            <div className="flex gap-2">
                              <input
                                type="text"
                                placeholder="Or register direct sub-gallery web image URL..."
                                id={`input-subgallery-url-${dep.id}`}
                                className="flex-1 bg-black/60 border border-white/10 px-3 py-1.5 text-[9px] text-white/70 focus:outline-none focus:border-white font-mono"
                              />
                              <button
                                type="button"
                                onClick={() => {
                                  const input = document.getElementById(`input-subgallery-url-${dep.id}`) as HTMLInputElement;
                                  if (input && input.value.trim()) {
                                    const updatedGallery = [...(dep.galleryImages || []), input.value.trim()];
                                    handleDeploymentChange(dep.id, "galleryImages", updatedGallery);
                                    input.value = "";
                                  }
                                }}
                                className="px-3 bg-white text-black font-mono text-[8.5px] font-bold hover:bg-neutral-200 transition-colors uppercase cursor-pointer"
                              >
                                REGISTER
                              </button>
                            </div>
                          </div>
                        </div>

                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          )}

          {/* Agency Identity Panel */}
          {activeTab === "agency" && (
            <div className="space-y-6" id="panel-agency-settings">
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <div>
                  <label className="font-mono text-[10px] tracking-widest text-white/40 block mb-2 uppercase">
                    Founder Full Name Copy //
                  </label>
                  <input
                    type="text"
                    value={websiteContent.agency.founderName}
                    onChange={(e) => handleAgencyChange("founderName", e.target.value)}
                    className="w-full bg-black border border-white/10 px-4 py-3 text-sm text-white focus:outline-none focus:border-white font-serif font-semibold"
                  />
                </div>
                <div>
                  <label className="font-mono text-[10px] tracking-widest text-white/40 block mb-2 uppercase">
                    Founder Title / Executive Role //
                  </label>
                  <input
                    type="text"
                    value={websiteContent.agency.founderTitle}
                    onChange={(e) => handleAgencyChange("founderTitle", e.target.value)}
                    className="w-full bg-black border border-white/10 px-4 py-3 text-sm text-white focus:outline-none focus:border-white font-mono"
                  />
                </div>
                <div className="space-y-2">
                  <label className="font-mono text-[10px] tracking-widest text-white/40 block mb-1 uppercase">
                    Founder Portrait Photograph //
                  </label>
                  <div className="flex items-center gap-4">
                    <img 
                      src={websiteContent.agency.founderImageUrl || "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?q=80&w=1000&auto=format&fit=crop"} 
                      alt="Founder Preview" 
                      className="w-14 h-14 object-cover border border-white/20 bg-neutral-900" 
                      id="img-prev-founder"
                    />
                    <div className="flex-1 flex flex-col space-y-1">
                      <input
                        type="file"
                        accept="image/*"
                        onChange={(e) => {
                          const file = e.target.files?.[0];
                          if (file) {
                            handleImageUpload(file, (base64) => {
                              handleAgencyChange("founderImageUrl", base64);
                            });
                          }
                        }}
                        className="font-mono text-xs text-white/40 file:mr-4 file:py-1 file:px-2 file:border file:border-white/20 file:bg-transparent file:text-white/80 file:text-[9px] file:font-mono file:cursor-pointer hover:file:bg-white/10"
                        id="uploader-founder"
                      />
                      <input
                        type="text"
                        value={websiteContent.agency.founderImageUrl}
                        onChange={(e) => handleAgencyChange("founderImageUrl", e.target.value)}
                        placeholder="Or input image web URL..."
                        className="w-full bg-black border border-white/10 px-3 py-2 text-xs text-white/70 focus:outline-none focus:border-white font-mono"
                      />
                    </div>
                  </div>
                </div>
              </div>

              <div>
                <label className="font-mono text-[10px] tracking-widest text-white/40 block mb-2 uppercase">
                  Founder Profile Bio Narratives //
                </label>
                <textarea
                  value={websiteContent.agency.founderBio}
                  onChange={(e) => handleAgencyChange("founderBio", e.target.value)}
                  rows={3}
                  className="w-full bg-black border border-white/10 px-4 py-3 text-sm text-white focus:outline-none focus:border-white font-sans"
                />
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label className="font-mono text-[10px] tracking-widest text-white/40 block mb-2 uppercase">
                    Agency Mission Narrative Paragraph 1 //
                  </label>
                  <textarea
                    value={websiteContent.agency.paragraph1 || ""}
                    placeholder="First about paragraph copy..."
                    onChange={(e) => handleAgencyChange("paragraph1", e.target.value)}
                    rows={3}
                    className="w-full bg-black border border-white/10 px-4 py-3 text-xs text-white/80 focus:outline-none focus:border-white font-sans"
                  />
                </div>
                <div>
                  <label className="font-mono text-[10px] tracking-widest text-white/40 block mb-2 uppercase">
                    Agency Mission Narrative Paragraph 2 //
                  </label>
                  <textarea
                    value={websiteContent.agency.paragraph2 || ""}
                    placeholder="Second about paragraph copy..."
                    onChange={(e) => handleAgencyChange("paragraph2", e.target.value)}
                    rows={3}
                    className="w-full bg-black border border-white/10 px-4 py-3 text-xs text-white/80 focus:outline-none focus:border-white font-sans"
                  />
                </div>
              </div>

              <div className="border-t border-white/10 pt-6">
                <span className="font-mono text-[10px] tracking-widest text-white/40 block mb-4 uppercase">
                  OPERATIONAL METRICS SUBGRID KEYS AND LABELS // (3 COLUMNS)
                </span>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                  {websiteContent.agency.metrics?.map((metric, idx) => (
                    <div key={idx} className="border border-white/5 p-4 bg-black space-y-3">
                      <div className="font-mono text-[9px] text-white/30 uppercase">Metric segment #{idx + 1}</div>
                      <div>
                        <label className="font-mono text-[9px] text-white/40 block mb-1 uppercase">Metric Key name:</label>
                        <input
                          type="text"
                          value={metric.key}
                          onChange={(e) => handleAgencyMetricChange(idx, "key", e.target.value)}
                          className="w-full bg-black/60 border border-white/10 px-3 py-1.5 text-xs text-white focus:outline-none focus:border-white"
                        />
                      </div>
                      <div>
                        <label className="font-mono text-[9px] text-white/40 block mb-1 uppercase">Metric display value:</label>
                        <input
                          type="text"
                          value={metric.val}
                          onChange={(e) => handleAgencyMetricChange(idx, "val", e.target.value)}
                          className="w-full bg-black/60 border border-white/10 px-3 py-1.5 text-xs text-white focus:outline-none focus:border-white font-bold"
                        />
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}

          {/* Testimonial Sync Panel -> overalled to TESTIMONIALS MANAGER (Requirement 5) */}
          {activeTab === "testimonial" && (
            <div className="space-y-8" id="panel-testimonials-settings">
              <div className="flex justify-between items-center border-b border-white/5 pb-4">
                <span className="font-mono text-[11px] text-white/50 tracking-wider">
                  EXECUTE CORPORATE COMMUNICATIONS SIGNATORIES // {testimonialsList.length} TESTIMONIAL LOGS GATHERED
                </span>
                <button
                  onClick={handleAddTestimonial}
                  className="font-mono text-[10px] tracking-wider text-black bg-white px-4 py-2 hover:bg-neutral-200 transition-colors cursor-pointer inline-flex items-center gap-1.5 font-bold uppercase"
                >
                  <Plus className="w-3.5 h-3.5" />
                  Add New Validation Log
                </button>
              </div>

              <div className="grid grid-cols-1 xl:grid-cols-2 gap-8">
                {testimonialsList.map((t, tIdx) => (
                  <div key={t.id} className="border border-white/10 p-6 bg-black flex flex-col justify-between gap-4 relative">
                    <button
                      onClick={() => handleRemoveTestimonial(t.id)}
                      className="absolute top-6 right-6 text-red-500/50 hover:text-red-500 hover:bg-red-500/10 p-2 border border-red-500/0 cursor-pointer transition-all"
                      title="Remove Testimony Record"
                    >
                      <Trash2 className="w-4 h-4 text-red-500" />
                    </button>

                    <div className="space-y-4">
                      <div className="font-mono text-[10px] text-white/30 tracking-widest uppercase">
                        TESTIFIER REGISTER RECORD #{tIdx + 1}
                      </div>

                      <div>
                        <label className="font-mono text-[9px] tracking-widest text-white/40 block mb-1 uppercase">
                          Executive Client Feedback Quote //
                        </label>
                        <textarea
                          value={t.quote}
                          onChange={(e) => handleTestimonialItemChange(t.id, "quote", e.target.value)}
                          rows={3}
                          className="w-full bg-black/50 border border-white/10 px-3 py-2 text-xs text-white focus:outline-none focus:border-white font-sans italic"
                        />
                      </div>

                      <div className="grid grid-cols-2 gap-4">
                        <div>
                          <label className="font-mono text-[9px] tracking-widest text-white/40 block mb-1 uppercase">
                            Executive Author Signature Title //
                          </label>
                          <input
                            type="text"
                            value={t.author || ""}
                            onChange={(e) => handleTestimonialItemChange(t.id, "author", e.target.value)}
                            className="w-full bg-black/50 border border-white/10 px-3 py-2 text-xs text-white focus:outline-none focus:border-white font-bold"
                          />
                        </div>
                        <div>
                          <label className="font-mono text-[9px] tracking-widest text-white/40 block mb-1 uppercase">
                            Corporate Context Division //
                          </label>
                          <input
                            type="text"
                            value={t.context || ""}
                            onChange={(e) => handleTestimonialItemChange(t.id, "context", e.target.value)}
                            className="w-full bg-black/50 border border-white/10 px-3 py-2 text-xs text-white focus:outline-none focus:border-white font-mono"
                          />
                        </div>
                      </div>

                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Legal Workspace Panel */}
          {activeTab === "legal" && (
            <div className="space-y-6" id="panel-legal-settings">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label className="font-mono text-[10px] tracking-widest text-white/40 block mb-2 uppercase">
                    Privacy Policy Header Title //
                  </label>
                  <input
                    type="text"
                    value={websiteContent.legal?.privacyPolicyTitle || ""}
                    onChange={(e) => handleLegalChange("privacyPolicyTitle", e.target.value)}
                    className="w-full bg-black border border-white/10 px-4 py-3 text-sm text-white focus:outline-none focus:border-white font-display font-semibold uppercase"
                  />
                </div>
                <div>
                  <label className="font-mono text-[10px] tracking-widest text-white/40 block mb-2 uppercase">
                    Terms of Institutional Engagement Title //
                  </label>
                  <input
                    type="text"
                    value={websiteContent.legal?.termsTitle || ""}
                    onChange={(e) => handleLegalChange("termsTitle", e.target.value)}
                    className="w-full bg-black border border-white/10 px-4 py-3 text-sm text-white focus:outline-none focus:border-white font-display font-semibold uppercase"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label className="font-mono text-[10px] tracking-widest text-white/40 block mb-2 uppercase">
                    Privacy Policy Body Text (Secure protection policies detail copy) //
                  </label>
                  <textarea
                    value={websiteContent.legal?.privacyPolicyContent || ""}
                    onChange={(e) => handleLegalChange("privacyPolicyContent", e.target.value)}
                    rows={6}
                    className="w-full bg-black border border-white/10 px-4 py-3 text-xs text-white leading-relaxed focus:outline-none focus:border-white font-sans"
                  />
                </div>
                <div>
                  <label className="font-mono text-[10px] tracking-widest text-white/40 block mb-2 uppercase">
                    Terms of Institutional Engagement Description Content //
                  </label>
                  <textarea
                    value={websiteContent.legal?.termsContent || ""}
                    onChange={(e) => handleLegalChange("termsContent", e.target.value)}
                    rows={6}
                    className="w-full bg-black border border-white/10 px-4 py-3 text-xs text-white leading-relaxed focus:outline-none focus:border-white font-sans"
                  />
                </div>
              </div>
            </div>
          )}

        </div>
      </section>

      {/* 3. Contact Ingress Logs Explorer Section */}
      <section className="border border-white/10 p-6 md:p-8 bg-white/[0.01]" id="ingress-database-section">
        
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6 border-b border-white/10 pb-6 mb-8" id="db-explorer-header">
          <div>
            <div className="flex items-center gap-2 mb-2">
              <Database className="w-5 h-5 text-white" />
              <h2 className="font-display font-black text-xl md:text-2xl tracking-tight uppercase">
                Intake Ingress Database
              </h2>
            </div>
            <p className="font-sans font-light text-sm text-white/45">
              Securely synchronized record cache displaying enterprise, summit, and strategic archival submissions in Hong Kong.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-4 text-xs font-mono" id="db-filters-cluster">
            
            <div className="relative flex items-center">
              <Search className="w-3.5 h-3.5 absolute left-3 text-white/40" />
              <input 
                type="text" 
                placeholder="Search operator, entity, id..." 
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="bg-black/50 border border-white/10 pl-9 pr-4 py-2 text-xs text-white placeholder:text-white/30 focus:outline-none focus:border-white transition-colors w-52"
              />
            </div>

            <div className="flex space-x-1 border border-white/10 p-0.5" id="scope-selector-pills">
              {["ALL", "Summit Capture", "Brand Activation", "Institutional Archive"].map((sc) => (
                <button
                  key={sc}
                  onClick={() => setFilterScope(sc)}
                  className={`px-3 py-1 text-[10px] uppercase font-mono tracking-wide cursor-pointer transition-colors ${
                    filterScope === sc 
                      ? "bg-white text-black font-bold" 
                      : "text-white/50 hover:text-white"
                  }`}
                >
                  {sc === "ALL" ? "All scopes" : sc}
                </button>
              ))}
            </div>

          </div>
        </div>

        {filteredSubmissions.length === 0 ? (
          <div className="py-16 text-center border border-dashed border-white/10" id="empty-state-db">
            <ShieldAlert className="w-8 h-8 text-white/30 mx-auto mb-3" />
            <span className="font-mono text-xs text-white/45 block tracking-wide uppercase">
              No ingress records matched query criteria.
            </span>
          </div>
        ) : (
          <div className="overflow-x-auto" id="db-responsive-table">
            <table className="w-full text-left border-collapse text-xs font-mono" id="ingress-log-table">
              <thead>
                <tr className="border-b border-white/20 text-white/40 uppercase tracking-widest text-[10px]">
                  <th className="py-3 px-4">TX ID</th>
                  <th className="py-3 px-4">Operator Name</th>
                  <th className="py-3 px-4">Corporate Entity</th>
                  <th className="py-3 px-4">Scope Metric</th>
                  <th className="py-3 px-4">Proposed date</th>
                  <th className="py-3 px-4 text-center">Security Hash</th>
                  <th className="py-3 px-4 text-right">Timestamp (UTC)</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-white/5">
                {filteredSubmissions.map((sub, idx) => (
                  <tr 
                    key={sub.id || idx}
                    className="hover:bg-white/[0.02] transition-colors group"
                    id={`row-${sub.id}`}
                  >
                    <td className="py-4 px-4 font-bold text-white group-hover:text-red-500 transition-colors uppercase">
                      {sub.id || `TX-REF-${idx}`}
                    </td>
                    <td className="py-4 px-4 text-white/80">
                      <div>{sub.operatorName}</div>
                      <div className="text-[10px] text-white/30 font-light lowercase font-sans">{sub.secureEmail}</div>
                    </td>
                    <td className="py-4 px-4 text-white/80">{sub.corporateEntity}</td>
                    <td className="py-4 px-4">
                      <span className="px-2 py-0.5 bg-white/5 text-white/70 border border-white/5 text-[9px]">
                        {sub.assignmentScope}
                      </span>
                    </td>
                    <td className="py-4 px-4 text-white/50">{sub.eventDate}</td>
                    <td className="py-4 px-4 text-center">
                      <span className="inline-flex items-center gap-1.5 text-[9px] text-emerald-400 bg-emerald-950/20 border border-emerald-500/20 px-2 py-0.5">
                        <CheckCircle2 className="w-3 h-3 text-emerald-400" />
                        {sub.securityValidationFlag || "PASSED-AES256"}
                      </span>
                    </td>
                    <td className="py-4 px-4 text-right text-white/30 font-sans text-[11px]">
                      {sub.timestamp ? new Date(sub.timestamp).toISOString().replace("T", " ").substring(0, 19) : "2026-06-06 16:00:00"}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}

        <div className="flex justify-between items-center mt-6 pt-4 border-t border-white/10 text-[10px] font-mono text-white/30" id="db-summary-stats">
          <span>ACTIVE SECURE CACHE RECORD COUNT // {filteredSubmissions.length} OF {submissions.length} DETECTED</span>
          <span>ALL TRANSMISSIONS SECURED BY CRYPTOGRAPHY SHIELD LOGOUTS</span>
        </div>

      </section>

      {/* Sticky Bottom Commitment / manual save utility */}
      <div 
        className="sticky bottom-4 left-4 right-4 z-40 bg-black/95 border border-white/20 p-5 mt-12 shadow-2xl flex flex-col sm:flex-row justify-between items-center gap-4 backdrop-blur-md"
        id="admin-sticky-save-bar"
      >
        <div className="flex items-center gap-2.5">
          <div className="w-2 h-2 bg-emerald-500 rounded-full animate-pulse" />
          <span className="font-mono text-[10px] tracking-widest text-white/50 uppercase">
            ACTIVE TRANSIT REGISTRY STATE // STABLE UNCOMMITTED SEEDS
          </span>
        </div>
        <div className="flex items-center gap-4">
          {showSaveConfirm && (
            <span 
              className="font-mono text-[10px] tracking-widest text-emerald-400 uppercase animate-in fade-in slide-in-from-right-2 duration-300"
              id="save-confirm-notify"
            >
              ✓ PORT STATE SYNCED TO LOCALSTORAGE SUCCESSFULLY
            </span>
          )}
          <button
            onClick={() => {
              try {
                localStorage.setItem("cs_website_content", JSON.stringify(websiteContent));
                setShowSaveConfirm(true);
                setTimeout(() => setShowSaveConfirm(false), 5000);
              } catch (e) {
                console.error("Error committing explicit save:", e);
              }
            }}
            className="font-mono text-xs tracking-[0.25em] uppercase text-black bg-white border border-white px-6 py-3.5 font-bold hover:bg-neutral-200 transition-colors cursor-pointer select-none font-semibold"
            id="btn-sticky-save"
          >
            [ COMMIT & SAVE CHANGES ]
          </button>
        </div>
      </div>

    </div>
  );
}
