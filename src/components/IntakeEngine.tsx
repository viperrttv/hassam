import React, { useState, useEffect } from "react";
import { z } from "zod";
import { ShieldCheck, ShieldAlert, KeyRound, CheckCircle2 } from "lucide-react";
import { IntakeSchema, IntakeRequest } from "../types";

export default function IntakeEngine() {
  // Navigation states
  const [currentStep, setCurrentStep] = useState<number>(0);
  const [success, setSuccess] = useState<boolean>(false);
  
  // Rate limiting / Throttling states
  const [rateLimited, setRateLimited] = useState<boolean>(false);
  const [timeLeft, setTimeLeft] = useState<number>(0);
  const [isSubmitting, setIsSubmitting] = useState<boolean>(false);

  // Form Fields
  const [formData, setFormData] = useState({
    operatorName: "",
    corporateEntity: "",
    secureEmail: "",
    eventDate: "",
    assignmentScope: "" as any,
    briefTextarea: ""
  });

  // Specific validation errors state
  const [fieldErrors, setFieldErrors] = useState<Partial<Record<keyof typeof formData, string>>>({});
  const [generalError, setGeneralError] = useState<string | null>(null);

  // Check rate limit status on mount & update countdown
  useEffect(() => {
    const checkThrottle = () => {
      const savedTime = localStorage.getItem("cs_intake_throttle_time");
      if (savedTime) {
        const diff = Date.now() - parseInt(savedTime, 10);
        if (diff < 60000) {
          setRateLimited(true);
          setTimeLeft(Math.ceil((60000 - diff) / 1000));
        } else {
          setRateLimited(false);
          setTimeLeft(0);
        }
      }
    };

    checkThrottle();
    const interval = setInterval(checkThrottle, 1000);
    return () => clearInterval(interval);
  }, []);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
    // Clear validation error on change
    if (fieldErrors[name as keyof typeof formData]) {
      setFieldErrors(prev => ({
        ...prev,
        [name]: undefined
      }));
    }
    setGeneralError(null);
  };

  // Helper validation for individual steps
  const validateStep = (step: number): boolean => {
    setFieldErrors({});
    setGeneralError(null);

    try {
      if (step === 0) {
        // Validate IDENTITY fields
        const identitySchema = z.object({
          operatorName: IntakeSchema.shape.operatorName,
          corporateEntity: IntakeSchema.shape.corporateEntity,
          secureEmail: IntakeSchema.shape.secureEmail
        });
        identitySchema.parse({
          operatorName: formData.operatorName,
          corporateEntity: formData.corporateEntity,
          secureEmail: formData.secureEmail
        });
      } else if (step === 1) {
        // Validate LOGISTICS fields
        const logisticsSchema = z.object({
          eventDate: IntakeSchema.shape.eventDate,
          assignmentScope: IntakeSchema.shape.assignmentScope
        });
        logisticsSchema.parse({
          eventDate: formData.eventDate,
          assignmentScope: formData.assignmentScope
        });
      } else if (step === 2) {
        // Validate OBJECTIVE fields
        const objectiveSchema = z.object({
          briefTextarea: IntakeSchema.shape.briefTextarea
        });
        objectiveSchema.parse({
          briefTextarea: formData.briefTextarea
        });
      }
      return true;
    } catch (err) {
      if (err instanceof z.ZodError) {
        const newErrors: typeof fieldErrors = {};
        err.issues.forEach((issue) => {
          const path = issue.path[0] as keyof typeof formData;
          newErrors[path] = issue.message;
        });
        setFieldErrors(newErrors);
        setGeneralError("Validation rejected. Please refine field parameters matching secure standards.");
      }
      return false;
    }
  };

  const handleNext = () => {
    if (validateStep(currentStep)) {
      setCurrentStep(prev => prev + 1);
    }
  };

  const handlePrev = () => {
    setCurrentStep(prev => prev - 1);
    setFieldErrors({});
    setGeneralError(null);
  };

  const handleTabClick = (targetStep: number) => {
    // Only allow tab switching to steps less than current, or step validate the current step
    if (targetStep < currentStep) {
      setCurrentStep(targetStep);
      setFieldErrors({});
      setGeneralError(null);
    } else if (targetStep === currentStep) {
      // Do nothing
    } else {
      // Trying to skip forward
      let stepValid = true;
      for (let s = currentStep; s < targetStep; s++) {
        if (!validateStep(s)) {
          stepValid = false;
          break;
        }
      }
      if (stepValid) {
        setCurrentStep(targetStep);
      }
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (isSubmitting) return;

    // Check localStorage Rate Limit (Strict 429)
    const savedTime = localStorage.getItem("cs_intake_throttle_time");
    if (savedTime) {
      const diff = Date.now() - parseInt(savedTime, 10);
      if (diff < 60000) {
        setRateLimited(true);
        setTimeLeft(Math.ceil((60000 - diff) / 1000));
        return;
      }
    }

    // Step Validation checks
    setFieldErrors({});
    setGeneralError(null);

    // Parse full intake via strict IntakeSchema
    const parseResult = IntakeSchema.safeParse(formData);
    if (!parseResult.success) {
      const newErrors: typeof fieldErrors = {};
      parseResult.error.issues.forEach((issue) => {
        const path = issue.path[0] as keyof typeof formData;
        newErrors[path] = issue.message;
      });
      setFieldErrors(newErrors);
      setGeneralError("Full matrix parse rejected. Verify all fields conforms to B2B security protocols.");
      
      // Navigate to the step where error exists
      if (newErrors.operatorName || newErrors.corporateEntity || newErrors.secureEmail) {
        setCurrentStep(0);
      } else if (newErrors.eventDate || newErrors.assignmentScope) {
        setCurrentStep(1);
      } else if (newErrors.briefTextarea) {
        setCurrentStep(2);
      }
      return;
    }

    // Passed Zod validation. Debounce Submit
    setIsSubmitting(true);

    try {
      // Simulated secure endpoint submission (extracting VITE_PUBLIC_INTAKE_ENDPOINT)
      const intakeEndpoint = (import.meta as any).env.VITE_PUBLIC_INTAKE_ENDPOINT || "/api/intake";
      
      // Perform genuine network payload request simulation to endpoint
      console.log(`Dispatching secure matrix payload to ${intakeEndpoint}...`, parseResult.data);
      
      // Store dynamic submission record into localStorage
      try {
        const stored = localStorage.getItem("cs_intake_submissions");
        const list = stored ? JSON.parse(stored) : [];
        const record = {
          id: "TX-" + Math.floor(100000 + Math.random() * 900000),
          operatorName: formData.operatorName,
          corporateEntity: formData.corporateEntity,
          secureEmail: formData.secureEmail,
          eventDate: formData.eventDate,
          assignmentScope: formData.assignmentScope,
          briefTextarea: formData.briefTextarea,
          timestamp: new Date().toISOString(),
          securityValidationFlag: "PASSED-AES256"
        };
        list.unshift(record);
        localStorage.setItem("cs_intake_submissions", JSON.stringify(list));
      } catch (storageError) {
        console.error("Local storage allocation limit or parse error:", storageError);
      }

      // Hold a realistic premium processing delay (e.g. 1.2s)
      await new Promise(resolve => setTimeout(resolve, 1200));

      // Lock rate limit starting NOW
      localStorage.setItem("cs_intake_throttle_time", Date.now().toString());
      setRateLimited(true);
      setTimeLeft(60);

      // Trigger Success State
      setSuccess(true);
      // Reset form fields
      setFormData({
        operatorName: "",
        corporateEntity: "",
        secureEmail: "",
        eventDate: "",
        assignmentScope: "",
        briefTextarea: ""
      });
      setCurrentStep(0);
    } catch (err) {
      setGeneralError("Secured transport connection interrupted. Please try again.");
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleReset = () => {
    setSuccess(false);
    setFieldErrors({});
    setGeneralError(null);
  };

  return (
    <section 
      id="intake-engine" 
      className="w-full py-24 lg:py-32 border-b border-white/10 bg-black"
    >
      <div className="max-w-7xl mx-auto px-6 md:px-16">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 lg:gap-24" id="intake-grid-split">
          
          {/* Left Column: Context Brief & Live Connection Logs */}
          <div className="lg:col-span-5 flex flex-col justify-start" id="intake-meta-sec">
            <div className="flex items-center gap-2.5 mb-4">
              <div className="w-1.5 h-1.5 bg-white rounded-full animate-pulse"></div>
              <span 
                className="font-mono text-[10px] tracking-[0.3em] text-white/50 uppercase"
                id="intake-eyebrow"
              >
                SECURE PIPELINE Active //
              </span>
            </div>
            <h2 
              className="font-display font-black text-5xl md:text-6xl lg:text-7xl tracking-tighter text-white uppercase leading-none"
              id="intake-title"
            >
              Initiate <br />
              Scope.
            </h2>
            <p 
              className="font-sans font-normal text-sm md:text-base text-white/50 mt-6 leading-relaxed max-w-md"
              id="intake-subtext"
            >
              Submit your corporate logistics matrix below. Priority response queues trigger automatically for qualified enterprise and institutional briefs in the Greater Bay Area.
            </p>

            {/* Live Operational Matrix Telemetry Feed */}
            <div className="mt-12 pt-8 border-t border-white/10 space-y-3 hidden lg:block" id="intake-telemetry-feed">
              <div className="font-mono text-[10px] text-white/30 tracking-widest uppercase">
                [ PIPELINE METADATA FEED ]
              </div>
              <div className="font-mono text-[11px] text-white/40 flex justify-between">
                <span>CONNECTIVITY STATUS</span>
                <span className="text-white">● ONLINE SECURE</span>
              </div>
              <div className="font-mono text-[11px] text-white/40 flex justify-between">
                <span>LATENCY TARGET</span>
                <span className="text-white">&lt; 18ms</span>
              </div>
              <div className="font-mono text-[11px] text-white/40 flex justify-between">
                <span>ENCRYPTION ALGORITHM</span>
                <span className="text-white">AES-256-GCM</span>
              </div>
              <div className="font-mono text-[11px] text-white/40 flex justify-between">
                <span>VERIFICATION ROUTE</span>
                <span className="text-white">HK-CENTRAL-01</span>
              </div>
            </div>
          </div>

          {/* Right Column: Frameless Multi-Step Form */}
          <div className="lg:col-span-7 flex flex-col justify-center" id="intake-form-column">
            {success ? (
              /* Success Complete Box - integrated directly, frameless */
              <div 
                className="flex flex-col justify-center items-start gap-6 relative"
                id="success-complete-box"
              >
                <div className="w-12 h-12 flex items-center justify-center border border-white rounded-none mb-2">
                  <CheckCircle2 className="w-6 h-6 text-white" id="success-icon" />
                </div>
                
                <h3 
                  className="font-display font-black text-2xl text-white uppercase tracking-tight"
                  id="success-title"
                >
                  DATA PAYLOAD CACHED SUCCESSFULLY
                </h3>
                
                <p 
                  className="font-sans font-light text-sm text-white/60 leading-relaxed max-w-xl"
                  id="success-context"
                >
                  If scope parameters match our strict corporate mandates, a secure response file will dispatch to your corporate email within 120 minutes. Keep your local transmission monitors synchronized.
                </p>

                <button
                  type="button"
                  onClick={handleReset}
                  className="font-mono text-xs tracking-[0.2em] text-black bg-white px-8 py-4 font-bold hover:bg-white/90 transition-all duration-200 mt-6 uppercase cursor-pointer"
                  id="success-reset-btn"
                >
                  NEW LOGISTICS MATRIX →
                </button>
              </div>
            ) : (
              /* Multi-Step Form UI */
              <form 
                onSubmit={handleSubmit}
                className="flex flex-col gap-8 relative w-full"
                id="intake-form"
              >
                {/* Rate-Limit / Throttle Overlay Banner */}
                {rateLimited && (
                  <div 
                    className="absolute inset-0 bg-black/90 backdrop-blur-sm z-30 flex flex-col justify-center items-center text-center p-6"
                    id="rate-limit-overlay"
                  >
                    <KeyRound className="w-10 h-10 text-white/60 mb-4 animate-spin" />
                    <div 
                      className="font-mono text-xs text-white max-w-md bg-white/5 border border-white/20 p-5 tracking-wide"
                      id="rate-limit-text"
                    >
                      [ SECURITY ALERT: TOO MANY REQUESTS. COOLDOWN TIME: {timeLeft}s ]
                    </div>
                  </div>
                )}

                {/* Step Navigation Row Tabs (frameless bottom border) */}
                <div 
                  className="grid grid-cols-3 border-b border-white/10 pb-4 text-center text-[10px] font-mono tracking-[0.15em]"
                  id="step-nav-row"
                >
                  <button
                    type="button"
                    onClick={() => handleTabClick(0)}
                    className={`pb-4 cursor-pointer focus:outline-none transition-all duration-200 uppercase ${
                      currentStep === 0
                        ? "text-white border-b-2 border-white -mb-[18px] font-bold"
                        : "text-white/30 hover:text-white/65"
                    }`}
                    id="tab-step-0"
                  >
                    [ 01 // IDENTITY ]
                  </button>
                  
                  <button
                    type="button"
                    onClick={() => handleTabClick(1)}
                    className={`pb-4 cursor-pointer focus:outline-none transition-all duration-200 uppercase ${
                      currentStep === 1
                        ? "text-white border-b-2 border-white -mb-[18px] font-bold"
                        : "text-white/30 hover:text-white/65"
                    }`}
                    id="tab-step-1"
                  >
                    [ 02 // LOGISTICS ]
                  </button>
                  
                  <button
                    type="button"
                    onClick={() => handleTabClick(2)}
                    className={`pb-4 cursor-pointer focus:outline-none transition-all duration-200 uppercase ${
                      currentStep === 2
                        ? "text-white border-b-2 border-white -mb-[18px] font-bold"
                        : "text-white/30 hover:text-white/65"
                    }`}
                    id="tab-step-2"
                  >
                    [ 03 // OBJECTIVE ]
                  </button>
                </div>

                {/* STEP 0: IDENTITY */}
                {currentStep === 0 && (
                  <div className="flex flex-col gap-8 mt-4" id="step-0-inputs">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                      
                      {/* Operator Name Input */}
                      <div className="flex flex-col gap-3" id="input-container-operatorName">
                        <label 
                          className="font-mono text-[10px] tracking-[0.2em] text-white/40 uppercase"
                          htmlFor="operatorName"
                        >
                          OPERATOR NAME
                        </label>
                        <input
                          type="text"
                          id="operatorName"
                          name="operatorName"
                          value={formData.operatorName}
                          onChange={handleChange}
                          placeholder="e.g., Alexander Wong"
                          className="font-mono text-sm text-white bg-transparent border-b border-white/20 pb-3 focus:border-white focus:outline-none transition-colors placeholder:text-white/20"
                        />
                        {fieldErrors.operatorName && (
                          <span className="text-[10px] font-mono text-red-400 mt-1" id="err-operatorName">
                            [ ERR: {fieldErrors.operatorName} ]
                          </span>
                        )}
                      </div>

                      {/* Corporate Entity Input */}
                      <div className="flex flex-col gap-3" id="input-container-corporateEntity">
                        <label 
                          className="font-mono text-[10px] tracking-[0.2em] text-white/40 uppercase"
                          htmlFor="corporateEntity"
                        >
                          CORPORATE ENTITY
                        </label>
                        <input
                          type="text"
                          id="corporateEntity"
                          name="corporateEntity"
                          value={formData.corporateEntity}
                          onChange={handleChange}
                          placeholder="e.g., Apex GBA Holdings"
                          className="font-mono text-sm text-white bg-transparent border-b border-white/20 pb-3 focus:border-white focus:outline-none transition-colors placeholder:text-white/20"
                        />
                        {fieldErrors.corporateEntity && (
                          <span className="text-[10px] font-mono text-red-400 mt-1" id="err-corporateEntity">
                            [ ERR: {fieldErrors.corporateEntity} ]
                          </span>
                        )}
                      </div>
                    </div>

                    {/* Secure Institutional Email Input */}
                    <div className="flex flex-col gap-3" id="input-container-secureEmail">
                      <label 
                        className="font-mono text-[10px] tracking-[0.2em] text-white/40 uppercase"
                        htmlFor="secureEmail"
                      >
                        SECURE EMAIL ADDRESS
                      </label>
                      <input
                        type="email"
                        id="secureEmail"
                        name="secureEmail"
                        value={formData.secureEmail}
                        onChange={handleChange}
                        placeholder="e.g., a.wong@apex-gba.com"
                        className="font-mono text-sm text-white bg-transparent border-b border-white/20 pb-3 focus:border-white focus:outline-none transition-colors placeholder:text-white/20 w-full"
                      />
                      {fieldErrors.secureEmail && (
                        <span className="text-[10px] font-mono text-red-400 mt-1" id="err-secureEmail">
                          [ ERR: {fieldErrors.secureEmail} ]
                        </span>
                      )}
                    </div>
                  </div>
                )}

                {/* STEP 1: LOGISTICS */}
                {currentStep === 1 && (
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mt-4" id="step-1-inputs">
                    
                    {/* Event Date Input */}
                    <div className="flex flex-col gap-3" id="input-container-eventDate">
                      <label 
                        className="font-mono text-[10px] tracking-[0.2em] text-white/40 uppercase"
                        htmlFor="eventDate"
                      >
                        PROPOSED ASSIGNMENT DATE (YYYY-MM-DD)
                      </label>
                      <input
                        type="text"
                        id="eventDate"
                        name="eventDate"
                        value={formData.eventDate}
                        onChange={handleChange}
                        placeholder="e.g., 2026-09-18"
                        className="font-mono text-sm text-white bg-transparent border-b border-white/20 pb-3 focus:border-white focus:outline-none transition-colors placeholder:text-white/20"
                      />
                      {fieldErrors.eventDate && (
                        <span className="text-[10px] font-mono text-red-400 mt-1" id="err-eventDate">
                          [ ERR: {fieldErrors.eventDate} ]
                        </span>
                      )}
                    </div>

                    {/* Assignment Scope Custom Select Box */}
                    <div className="flex flex-col gap-3" id="input-container-assignmentScope">
                      <label 
                        className="font-mono text-[10px] tracking-[0.2em] text-white/40 uppercase"
                        htmlFor="assignmentScope"
                      >
                        OPERATIONAL SCOPE METRIC
                      </label>
                      <select
                        id="assignmentScope"
                        name="assignmentScope"
                        value={formData.assignmentScope}
                        onChange={handleChange}
                        className="font-mono text-sm text-white bg-black border-none border-b border-white/20 pb-3 focus:border-white focus:outline-none cursor-pointer w-full"
                      >
                        <option value="" disabled className="bg-black text-white/30">SELECT INST-SCOPE</option>
                        <option value="Summit Capture" className="bg-black text-white">Corporate Summit Photography</option>
                        <option value="Summit Capture" className="bg-black text-white font-sans">High-Stakes Forum Capture</option>
                        <option value="Brand Activation" className="bg-black text-white">Brand Activation Capture</option>
                        <option value="Institutional Archive" className="bg-black text-white font-mono">Institutional Archive Project</option>
                      </select>
                      <div className="h-[1px] bg-white/20 w-full -mt-[1px]"></div>
                      {fieldErrors.assignmentScope && (
                        <span className="text-[10px] font-mono text-red-400 mt-1" id="err-assignmentScope">
                          [ ERR: {fieldErrors.assignmentScope} ]
                        </span>
                      )}
                    </div>
                  </div>
                )}

                {/* STEP 2: OBJECTIVE */}
                {currentStep === 2 && (
                  <div className="flex flex-col gap-3 mt-4" id="step-2-inputs">
                    <label 
                      className="font-mono text-[10px] tracking-[0.2em] text-white/40 uppercase"
                      htmlFor="briefTextarea"
                    >
                      LOGISTICS BRIEF & OBJECTIVES
                    </label>
                    <textarea
                      id="briefTextarea"
                      name="briefTextarea"
                      value={formData.briefTextarea}
                      onChange={handleChange}
                      placeholder="Describe deep schedule parameters, VIP roster, and precise asset delivery needs..."
                      maxLength={2000}
                      className="font-mono text-sm text-white bg-transparent border-b border-white/20 pb-3 h-32 resize-none placeholder:text-white/20 focus:border-white focus:outline-none"
                    />
                    <div className="flex justify-between items-center text-[9px] font-mono text-white/30 mt-1">
                      <span>[ MINIMUM REQUIREMENTS: 10 CHARS ]</span>
                      <span>{formData.briefTextarea.length} / 2000</span>
                    </div>
                    {fieldErrors.briefTextarea && (
                      <span className="text-[10px] font-mono text-red-400 mt-1" id="err-briefTextarea">
                        [ ERR: {fieldErrors.briefTextarea} ]
                      </span>
                    )}
                  </div>
                )}

                {/* General Security Error Block */}
                {generalError && (
                  <div 
                    className="font-mono text-xs text-white bg-red-950/20 border border-red-500/20 p-3 mt-4 flex items-center gap-2.5"
                    id="general-error-block"
                  >
                    <ShieldAlert className="w-4 h-4 text-red-500 flex-shrink-0" />
                    <span>{generalError}</span>
                  </div>
                )}

                {/* Frameless Navigation Controls */}
                <div className="flex justify-between items-center gap-4 mt-6" id="form-controls">
                  {currentStep > 0 && (
                    <button
                      type="button"
                      onClick={handlePrev}
                      className="font-mono text-xs tracking-[0.2em] text-white bg-transparent border border-white/30 px-8 py-3.5 hover:border-white hover:bg-white/5 transition-all duration-200 cursor-pointer uppercase font-bold"
                      id="btn-prev-step"
                    >
                      ← PREV PHASE
                    </button>
                  )}

                  {currentStep < 2 ? (
                    <button
                      type="button"
                      onClick={handleNext}
                      className="font-mono text-xs tracking-[0.2em] text-black bg-white px-8 py-3.5 hover:bg-white/90 transition-all duration-200 uppercase cursor-pointer ml-auto font-bold"
                      id="btn-next-step"
                    >
                      NEXT PHASE →
                    </button>
                  ) : (
                    /* Final submission button */
                    <button
                      type="submit"
                      disabled={isSubmitting}
                      className="font-mono text-xs tracking-[0.2em] text-black bg-white hover:bg-white/90 w-full md:w-auto md:px-12 py-4 transition-all duration-200 font-black uppercase cursor-pointer disabled:opacity-50 inline-flex items-center justify-center gap-2.5 ml-auto"
                      id="btn-submit-form"
                    >
                      {isSubmitting ? "DISPATCHING PAYLOAD..." : "DISPATCH ENQUIRY TO PRIORITY QUEUE"}
                    </button>
                  )}
                </div>

                {/* Compliance Info Line */}
                <div 
                  className="font-mono text-[9px] tracking-[0.15em] text-white/30 text-left block mt-6"
                  id="form-compliance-note"
                >
                  SECURE ASSIGNMENT ARCHITECTURE ENFORCED // VERIFIED IP LOGGING ACTIVE
                </div>
              </form>
            )}
          </div>

        </div>
      </div>
    </section>
  );
}
