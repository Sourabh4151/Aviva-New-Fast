import React, { useState, useRef, useEffect, useMemo } from "react";
import stateCities from "../data/indian_state_cities.json";
import DownloadBrochureModal from "./DownloadBrochureModal";

// Import assets so Vite bundles them and production URLs work (raw /src/assets/ paths 404 after build).
// Use desktop.jpg or aviva_ds_hero.jpg depending on which file you have in src/assets/.
// import heroImage from "../assets/desktop.jpg";
import heroImage from "../assets/desk.png";
import tickSvg from "../assets/tick.svg";
import freechargeLogo from "../assets/Freecharge-logo.svg";

const INDIAN_STATES = Object.keys(stateCities).sort((a, b) => a.localeCompare(b));

const FORM_FIELD_BORDER =
  "border border-[#E4E4E4] bg-white outline-none focus:outline-none focus:ring-0 focus:border-[#FF681F]";

export default function Hero() {
  const [form, setForm] = useState({ name: "", email: "", state: "", city: "", mobile: "" });
  const [status, setStatus] = useState(null);
  const [errors, setErrors] = useState({});
  const [consent, setConsent] = useState(false);
  const [stateOpen, setStateOpen] = useState(false);
  const [stateSearch, setStateSearch] = useState("");
  const [cityOpen, setCityOpen] = useState(false);
  const [cityHover, setCityHover] = useState(false);
  const [citySearch, setCitySearch] = useState("");
  const stateRef = useRef(null);
  const stateInputRef = useRef(null);
  const cityRef = useRef(null);
  const cityInputRef = useRef(null);
  const filteredStates = useMemo(() => {
    const query = stateSearch.trim().toLowerCase();
    if (!query) return INDIAN_STATES;
    return INDIAN_STATES.filter((s) => s.toLowerCase().includes(query));
  }, [stateSearch]);
  const cityOptions = useMemo(
    () => (form.state ? [...(stateCities[form.state] || [])].sort((a, b) => a.localeCompare(b)) : []),
    [form.state]
  );
  const filteredCities = useMemo(() => {
    const query = citySearch.trim().toLowerCase();
    if (!query) return cityOptions;
    return cityOptions.filter((c) => c.toLowerCase().includes(query));
  }, [cityOptions, citySearch]);
  const [showOtp, setShowOtp] = useState(false);
  const [otpDigits, setOtpDigits] = useState(["", "", "", ""]);
  const otpRefs = useRef([]);
  const [showPopup, setShowPopup] = useState(false);
  const [showBrochureModal, setShowBrochureModal] = useState(false);
  const [otpError, setOtpError] = useState("");
  const [isSendingOtp, setIsSendingOtp] = useState(false);
  const [isVerifyingOtp, setIsVerifyingOtp] = useState(false);

  const otpValue = otpDigits.join("");

  function friendlyBackendError(err) {
    const msg = (err && typeof err === "object" && "message" in err ? err.message : "") || "";
    const lowered = String(msg).toLowerCase();
    const backendDown =
      err?.name === "TypeError" ||
      lowered.includes("failed to fetch") ||
      lowered.includes("networkerror") ||
      lowered.includes("econnrefused") ||
      lowered.includes("load failed");

    if (backendDown) {
      return "Service is temporarily unavailable. Please try again in a moment.";
    }
    return msg || "Something went wrong. Please try again.";
  }

  function setOtpDigit(index, value) {
    const digit = value.replace(/\D/g, "").slice(-1);
    setOtpError("");
    setOtpDigits((prev) => {
      const next = [...prev];
      next[index] = digit;
      return next;
    });

    if (digit && index < otpRefs.current.length - 1) {
      const nextInput = otpRefs.current[index + 1];
      if (nextInput) {
        nextInput.focus();
      }
    }
  }

  function handleChange(e) {
    const { name, value } = e.target;
    setForm({ ...form, [name]: value });
    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: "" }));
    }
  }

  function resolveStateFromSearch(search = stateSearch) {
    const query = search.trim();
    if (!query) return "";
    return INDIAN_STATES.find((s) => s.toLowerCase() === query.toLowerCase()) || "";
  }

  function selectState(stateName) {
    const stateChanged = form.state !== stateName;
    setForm((prev) => ({
      ...prev,
      state: stateName,
      city: stateChanged ? "" : prev.city,
    }));
    if (stateChanged) {
      setCitySearch("");
    }
    setStateSearch(stateName);
    setErrors((prev) => ({ ...prev, state: "", city: stateChanged ? "" : prev.city }));
    setStateOpen(false);
    setCityOpen(false);
  }

  function handleStateBlur() {
    const matched = resolveStateFromSearch();
    if (matched) {
      const stateChanged = form.state !== matched;
      setForm((prev) => ({
        ...prev,
        state: matched,
        city: stateChanged ? "" : prev.city,
      }));
      if (stateChanged) {
        setCitySearch("");
      }
      setStateSearch(matched);
    } else if (form.state) {
      setStateSearch(form.state);
    } else {
      setStateSearch("");
    }
    setStateOpen(false);
  }

  function resolveCityFromSearch(search = citySearch) {
    const query = search.trim();
    if (!query) return "";
    return cityOptions.find((c) => c.toLowerCase() === query.toLowerCase()) || "";
  }

  function selectCity(cityName) {
    setForm((prev) => ({ ...prev, city: cityName }));
    setCitySearch(cityName);
    setErrors((prev) => ({ ...prev, city: "" }));
    setCityOpen(false);
  }

  function handleCityBlur() {
    const matched = resolveCityFromSearch();
    if (matched) {
      setForm((prev) => ({ ...prev, city: matched }));
      setCitySearch(matched);
    } else if (form.city) {
      setCitySearch(form.city);
    } else {
      setCitySearch("");
    }
    setCityOpen(false);
  }

  useEffect(() => {
    function onClickOutside(e) {
      if (stateRef.current && !stateRef.current.contains(e.target)) {
        setStateOpen(false);
      }
      if (cityRef.current && !cityRef.current.contains(e.target)) {
        setCityOpen(false);
      }
    }
    window.addEventListener("pointerdown", onClickOutside);
    return () => window.removeEventListener("pointerdown", onClickOutside);
  }, []);

  async function handleSubmit(e) {
    e.preventDefault();
    // client-side validation (same rules as original Reg.js)
    const { name, email, mobile } = form;
    const resolvedState = form.state?.trim() || resolveStateFromSearch();
    if (resolvedState && resolvedState !== form.state) {
      setForm((prev) => ({ ...prev, state: resolvedState, city: "" }));
      setStateSearch(resolvedState);
      setCitySearch("");
    }
    const state = resolvedState;
    const resolvedCity = form.city?.trim() || resolveCityFromSearch();
    if (resolvedCity && resolvedCity !== form.city) {
      setForm((prev) => ({ ...prev, city: resolvedCity }));
      setCitySearch(resolvedCity);
    }
    const city = resolvedCity;
    const newErrors = {};
    if (!name || !name.trim()) newErrors.name = "Full name is required.";
    if (!state) newErrors.state = "State is required.";
    if (!city) newErrors.city = "City is required.";
    if (!email || !email.trim()) newErrors.email = "Email is required.";
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) newErrors.email = "Invalid email format.";
    if (!mobile || !mobile.trim()) newErrors.mobile = "Mobile number is required.";
    else if (!/^\d{10}$/.test(mobile)) newErrors.mobile = "Mobile must be 10 digits.";
    if (!consent) newErrors.consent = "Please provide consent to be contacted.";

    if (Object.keys(newErrors).length) {
      setErrors(newErrors);
      return;
    }

    setErrors({});
    setIsSendingOtp(true);
    setStatus({ type: "info", message: "Sending OTP..." });

    const baseUrl = import.meta.env.VITE_BASE_URL;
    if (!baseUrl) {
      setStatus({
        type: "error",
        message: "Service is temporarily unavailable. Please try again later.",
      });
      setIsSendingOtp(false);
      setShowOtp(false);
      return;
    }

    // extract UTM params from URL
    const urlParams = new URLSearchParams(window.location.search);
    const utm_source = urlParams.get("utm_source") || "";
    const utm_medium = urlParams.get("utm_medium") || "";
    const utm_campaign = urlParams.get("utm_campaign") || "";
    const utm_term = urlParams.get("utm_term") || "";

    try {
      const res = await fetch(`${baseUrl}/auth/callbackOtp/`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name,
          email,
          state,
          city,
          mobile,
          consent,
          utm_source,
          utm_medium,
          utm_campaign,
          utm_term,
        }),
      });
      const json = await res.json().catch(() => ({}));
      if (res.ok) {
        const alreadyInSystem = json.message && json.message.includes("already in our system");
        if (alreadyInSystem) {
          if (typeof window.gtag === "function") {
            window.gtag("event", "generate_lead", {
              program_name: window.PROGRAM_NAME,
              page_type: "microsite",
            });
          }
          setStatus({ type: "success", message: json.message });
          setShowOtp(false);
        } else {
          setStatus(null);
          setOtpDigits(["", "", "", ""]);
          setShowOtp(true);
        }
      } else {
        setStatus({ type: "error", message: json.error || json.message || "Failed to send OTP" });
        setShowOtp(false);
      }
    } catch (err) {
      setStatus({ type: "error", message: friendlyBackendError(err) });
      setShowOtp(false);
    } finally {
      setIsSendingOtp(false);
    }
  }

  async function verifyOtp(e) {
    e.preventDefault();
    const { mobile } = form;
    if (!otpValue || !/^\d{4}$/.test(otpValue)) {
      setOtpError("OTP must be 4 digits.");
      return;
    }
    setOtpError("");
    setIsVerifyingOtp(true);
    setStatus({ type: "info", message: "Verifying OTP..." });

    const baseUrl = import.meta.env.VITE_BASE_URL;
    if (!baseUrl) {
      setStatus({
        type: "error",
        message: "Service is temporarily unavailable. Please try again later.",
      });
      setIsVerifyingOtp(false);
      setOtpError("Service is temporarily unavailable. Please try again later.");
      return;
    }
    try {
      const res = await fetch(`${baseUrl}/auth/callback/`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ mobile, otp: otpValue }),
      });
      const json = await res.json().catch(() => ({}));
      if (res.ok) {
        if (typeof window.gtag === "function") {
          window.gtag("event", "generate_lead", {
            program_name: window.PROGRAM_NAME,
            page_type: "microsite",
          });
        }
        setStatus({ type: "success", message: json.message || "We will contact you soon." });
        setShowPopup(true);
        setShowOtp(false);
        setOtpDigits(["", "", "", ""]);
      } else {
        setStatus({ type: "error", message: json.message || json.error || "Invalid OTP" });
        setOtpError("Invalid OTP. Please enter the correct OTP.");
      }
    } catch (err) {
      const msg = friendlyBackendError(err);
      setStatus({ type: "error", message: msg });
      setOtpError(msg);
    } finally {
      setIsVerifyingOtp(false);
    }
  }

  function handleClosePopup() {
    setShowPopup(false);
    try {
      window.location.reload();
    } catch {
      // ignore if window not available
    }
  }

  const alreadyInSystem =
    status?.type === "success" &&
    status?.message &&
    status.message.includes("already in our system");

  return (
    <section id="hero" className="relative max-lg:flex max-lg:flex-col max-lg:gap-16 max-lg:bg-[#FAFAFA] max-lg:pb-8">
      {/* Hero background: fixed height on desktop; on mobile grows with content so CTA does not overlap the form. */}
      <div
        className="hero-photo w-full max-lg:min-h-0 max-lg:h-auto min-h-[520px] sm:min-h-[600px] lg:h-[690px] bg-cover bg-no-repeat relative"
        style={{ backgroundImage: `url(${heroImage})` }}
        role="img"
        aria-label="GoldPro Career Program"
      >
        <div
          className="absolute inset-0 max-lg:relative max-lg:inset-auto"
          style={{
            zIndex: 10,
            background:
              "linear-gradient(to bottom, rgba(0, 0, 0, 0), rgba(0, 0, 0, 0.35), rgba(0, 0, 0, 0.8)), linear-gradient(to bottom, rgba(0, 0, 0, 0.35) 0%, rgba(0, 0, 0, 0.5) 85%, rgba(0, 0, 0, 0.85) 95%, rgba(0, 0, 0, 1) 100%)",
          }}
        >
          <div className="hero-container relative max-lg:pb-6">
            {/* Heading: 586×220, gap 8. Logo+badge group is 225×114, gap 16. 32px before the brochure CTA. */}
            <div className="hero-left-adjust absolute left-[120px] top-[272px] flex w-[586px] max-w-[calc(100%-2rem)] min-w-0 flex-col items-start gap-[32px] text-white left-adjust">
              <div className="flex w-full min-w-0 flex-col items-start gap-[12px]">
              <div className="hero-frame-301 flex w-full min-w-0 flex-col items-start gap-[8px]">
                <div className="flex flex-col items-start gap-[16px]">
                  <img
                    src={freechargeLogo}
                    alt="Freecharge Biz by Axis Bank"
                    className="h-[51.61px] w-[160px] shrink-0 object-contain object-left"
                  />
                  <div
                    className="hero-badge inline-flex w-auto items-center justify-center self-start whitespace-nowrap rounded-[100px] border border-[#FF681F] bg-[#FFF0E8] px-[24px] py-[15px] text-center text-[14px] font-semibold leading-[100%] tracking-[0em] text-[#97144D]"
                    style={{ fontFamily: "Montserrat, sans-serif" }}
                  >
                    GoldPro Career Program
                  </div>
                </div>
                <h1
                  className="hero-title w-full text-[40px] font-semibold leading-[52px] tracking-[0em] text-[rgba(255,255,255,1)] lg:flex lg:h-[98px] lg:flex-col lg:justify-center"
                  style={{ fontFamily: "Source Sans 3, sans-serif", fontWeight: 600 }}
                >
                  <span className="lg:block">Start your career in Gold</span>{" "}
                  <span className="lg:block">Loan Banking</span>
                </h1>
              </div>
                <ul className="hero-bullet-list hero-frame-23 flex w-full flex-col gap-[12px] text-[rgba(250,250,250,1)]">
                  <li className="flex items-start gap-2 sm:gap-3">
                    <span className="hero-tick">
                      <img src={tickSvg} alt="" className="hero-tick-icon" />
                    </span>
                    <span
                      className="hero-subtitle text-[14px] font-medium leading-[100%] tracking-[0em] xl:whitespace-nowrap text-[rgba(255,255,255,1)]"
                      style={{ fontFamily: "Source Sans 3, sans-serif", fontWeight: 500 }}
                    >
                      Join as a Gold Loan Relationship Executive with a CTC of ₹3 LPA + Incentive
                    </span>
                  </li>
                  <li className="flex items-start gap-2 sm:gap-3">
                    <span className="hero-tick">
                      <img src={tickSvg} alt="" className="hero-tick-icon" />
                    </span>
                    <span
                      className="text-[14px] font-medium leading-[100%] tracking-[0em] text-[rgba(255,255,255,1)]"
                      style={{ fontFamily: "Source Sans 3, sans-serif", fontWeight: 500 }}
                    >
                      One month online program
                    </span>
                  </li>
                </ul>
              </div>
              <div className="register-btn-wrap max-lg:mb-6 lg:mb-0">
                  <button
                    type="button"
                    className="download-brochure-btn"
                    disabled
                    aria-disabled="true"
                  >
                    Download Brochure
                  </button>
                </div>
            </div>
          </div>
        </div>
      </div>

      {/* Request a Callback form: on mobile it sits below the hero (its own space); on desktop it overlays the hero on the right. z-30 ensures it stays above the hero gradient overlay (z-10) and navbar strip (z-20). */}
      <aside
        id="callback-form"
        className="hero-form-card max-lg:relative max-lg:mx-4 max-lg:mt-0 max-lg:max-w-[calc(100%-2rem)] lg:absolute lg:right-[120px] lg:top-[91px] lg:z-30 w-full lg:w-[415px] lg:max-w-[415px] rounded-[16px] p-[24px] flex flex-col gap-[24px] text-[#1E1E1E] shadow-[0_16px_40px_rgba(0,0,0,0.16)]"
        style={{
          backgroundColor: "rgba(250, 250, 250, 1)",
        }}
      >
        <div>
          <h3
            className="hero-form-title text-[18px] font-semibold leading-[28px] tracking-[0em] text-[#FF681F]"
            style={{ fontFamily: "Montserrat, sans-serif" }}
          >
            Apply Now
          </h3>
          <p
            className="hero-form-subtitle mt-[2px] text-[14px] font-normal leading-[21px] text-[#6B6560]"
            style={{ fontFamily: "Montserrat, sans-serif" }}
          >
            GoldPro Career Program
          </p>
        </div>
        <form
            data-clarity-mask="true"
            onSubmit={(e) => {
              e.preventDefault();
              if (showOtp) verifyOtp(e);
              else handleSubmit(e);
            }}
            className="flex flex-col gap-[13px]"
          >
            {status?.message && !alreadyInSystem && status.type !== "info" && (
              <div
                className={`relative flex items-start gap-2 rounded-[10px] px-4 py-3 shadow-[0_10px_25px_rgba(0,0,0,0.35)] border ${status.type === "error"
                  ? "border-[rgba(248,113,113,0.9)] bg-[rgba(127,29,29,0.98)]"
                  : status.type === "success"
                    ? "border-[rgba(34,197,94,0.35)] bg-gradient-to-r from-[rgba(34,197,94,0.18)] to-[rgba(34,197,94,0.06)]"
                    : "border-[rgba(59,130,246,0.35)] bg-gradient-to-r from-[rgba(59,130,246,0.18)] to-[rgba(59,130,246,0.06)]"
                  }`}
                role={status.type === "error" ? "alert" : "status"}
                aria-live="polite"
              >
                <p className="text-sm font-normal pr-6 flex-1 text-[rgba(250,250,250,0.92)]">
                  {status.message}
                </p>
                <button
                  type="button"
                  onClick={() => setStatus(null)}
                  className="absolute top-3 right-3 w-5 h-5 flex items-center justify-center rounded text-[rgba(250,250,250,0.75)] hover:bg-[rgba(0,0,0,0.35)] transition-colors"
                  aria-label="Dismiss"
                >
                  <span className="text-lg leading-none">×</span>
                </button>
              </div>
            )}
            {alreadyInSystem && (
              <div
                className="relative flex items-start gap-2 rounded-[14px] px-4 py-3 shadow-[0_14px_40px_rgba(0,0,0,0.6)] border border-[rgba(245,158,11,0.9)] bg-gradient-to-r from-[rgba(120,53,15,0.98)] via-[rgba(180,83,9,0.98)] to-[rgba(234,179,8,0.95)]"
                role="alert"
              >
                <p className="text-sm font-normal pr-6 flex-1 text-[rgba(250,250,250,0.92)]">
                  {status.message}
                </p>
                <button
                  type="button"
                  onClick={() => setStatus(null)}
                  className="absolute top-3 right-3 w-5 h-5 flex items-center justify-center rounded text-[rgba(240,185,11,0.9)] hover:bg-[rgba(0,0,0,0.35)] transition-colors"
                  aria-label="Dismiss"
                >
                  <span className="text-lg leading-none">×</span>
                </button>
              </div>
            )}
            <input
              name="name"
              value={form.name}
              onChange={handleChange}
              required
              placeholder="Full Name"
              className="callback-input w-full px-4 h-[50px] rounded-[10px] bg-white border border-[#E4E4E4] outline-none focus:outline-none focus:ring-0 focus:border-[#FF681F]"
            />
            {errors.name && (
              <p className="mt-1 text-[12px] text-red-400">
                {errors.name}
              </p>
            )}
            <input
              name="email"
              value={form.email}
              onChange={handleChange}
              required
              placeholder="Email"
              className="w-full px-4 h-[50px] rounded-[10px] bg-white border border-[#E4E4E4] outline-none focus:outline-none focus:ring-0 focus:border-[#FF681F] callback-input"
            />
            {errors.email && (
              <p className="mt-1 text-[12px] text-red-400">
                {errors.email}
              </p>
            )}
            <div ref={stateRef} className="relative">
              <div className={`custom-select w-full px-4 h-[50px] rounded-[10px] ${FORM_FIELD_BORDER} font-normal text-[14px] flex items-center justify-between gap-2 cursor-text`}>
                <input
                  ref={stateInputRef}
                  type="text"
                  name="state"
                  value={stateSearch}
                  onChange={(e) => {
                    setStateSearch(e.target.value);
                    setStateOpen(true);
                    if (errors.state) {
                      setErrors((prev) => ({ ...prev, state: "" }));
                    }
                  }}
                  onFocus={() => {
                    setStateOpen(true);
                    if (!stateSearch && form.state) {
                      setStateSearch(form.state);
                    }
                  }}
                  onBlur={() => {
                    window.setTimeout(handleStateBlur, 150);
                  }}
                  onKeyDown={(e) => {
                    if (e.key === "Escape") {
                      setStateOpen(false);
                      stateInputRef.current?.blur();
                    } else if (e.key === "Enter" && filteredStates.length === 1) {
                      e.preventDefault();
                      selectState(filteredStates[0]);
                    }
                  }}
                  placeholder="State"
                  autoComplete="off"
                  aria-autocomplete="list"
                  aria-expanded={stateOpen}
                  className="w-full min-w-0 bg-transparent border-0 outline-none focus:outline-none focus:ring-0 text-[14px] text-[#1E1E1E] placeholder:text-[#6B6560]"
                />
                <button
                  type="button"
                  tabIndex={-1}
                  aria-label="Toggle state list"
                  onMouseDown={(e) => e.preventDefault()}
                  onClick={() => {
                    setStateOpen((open) => !open);
                    stateInputRef.current?.focus();
                  }}
                  className="shrink-0"
                >
                  <svg className="h-4 w-4 text-[#6B6560]" viewBox="0 0 20 20" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden>
                    <path d="M6 8L10 12L14 8" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                </button>
              </div>

              {stateOpen && (
                <ul role="listbox" className="custom-options absolute z-50 mt-2 max-h-56 w-full overflow-auto rounded-[10px] border border-[#E4E4E4] bg-white py-2 shadow-[0_12px_32px_rgba(0,0,0,0.12)]">
                  {filteredStates.length > 0 ? (
                    filteredStates.map((s) => (
                      <li
                        key={s}
                        role="option"
                        aria-selected={form.state === s}
                        onMouseDown={(e) => {
                          e.preventDefault();
                          selectState(s);
                        }}
                        className="px-4 py-2 text-[14px] text-[#1E1E1E] hover:bg-[#FFF0E8] cursor-pointer"
                      >
                        {s}
                      </li>
                    ))
                  ) : (
                    <li className="px-4 py-2 text-[14px] text-[#6B6560]">
                      No states found
                    </li>
                  )}
                </ul>
              )}
              {errors.state && (
                <p className="mt-1 text-[12px] text-red-400">
                  {errors.state}
                </p>
              )}
            </div>
            <div ref={cityRef} className="relative">
              <div
                onMouseEnter={() => setCityHover(true)}
                onMouseLeave={() => setCityHover(false)}
                className={`custom-select w-full px-4 h-[50px] rounded-[10px] ${FORM_FIELD_BORDER} font-normal text-[14px] flex items-center justify-between gap-2 ${form.state ? "cursor-text" : "cursor-not-allowed opacity-60"
                  }`}
              >
                {form.state ? (
                  <input
                    ref={cityInputRef}
                    type="text"
                    name="city"
                    value={citySearch}
                    onChange={(e) => {
                      setCitySearch(e.target.value);
                      setCityOpen(true);
                      if (errors.city) {
                        setErrors((prev) => ({ ...prev, city: "" }));
                      }
                    }}
                    onFocus={() => {
                      setCityOpen(true);
                      if (!citySearch && form.city) {
                        setCitySearch(form.city);
                      }
                    }}
                    onBlur={() => {
                      window.setTimeout(handleCityBlur, 150);
                    }}
                    onKeyDown={(e) => {
                      if (e.key === "Escape") {
                        setCityOpen(false);
                        cityInputRef.current?.blur();
                      } else if (e.key === "Enter" && filteredCities.length === 1) {
                        e.preventDefault();
                        selectCity(filteredCities[0]);
                      }
                    }}
                    placeholder="City"
                    autoComplete="off"
                    aria-autocomplete="list"
                    aria-expanded={cityOpen}
                    className="w-full min-w-0 bg-transparent border-0 outline-none focus:outline-none focus:ring-0 text-[14px] text-[#1E1E1E] placeholder:text-[#6B6560]"
                  />
                ) : (
                  <span className="flex-1 text-[14px] text-[#6B6560]">
                    {cityHover ? "Select State First" : "City"}
                  </span>
                )}
                <button
                  type="button"
                  tabIndex={-1}
                  aria-label="Toggle city list"
                  disabled={!form.state}
                  onMouseDown={(e) => e.preventDefault()}
                  onClick={() => {
                    if (!form.state) return;
                    setCityOpen((open) => !open);
                    cityInputRef.current?.focus();
                  }}
                  className="shrink-0 disabled:opacity-60"
                >
                  <svg className="h-4 w-4 text-[#6B6560]" viewBox="0 0 20 20" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden>
                    <path d="M6 8L10 12L14 8" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                </button>
              </div>

              {cityOpen && form.state && (
                <ul role="listbox" className="custom-options absolute z-50 mt-2 max-h-56 w-full overflow-auto rounded-[10px] border border-[#E4E4E4] bg-white py-2 shadow-[0_12px_32px_rgba(0,0,0,0.12)]">
                  {filteredCities.length > 0 ? (
                    filteredCities.map((c) => (
                      <li
                        key={c}
                        role="option"
                        aria-selected={form.city === c}
                        onMouseDown={(e) => {
                          e.preventDefault();
                          selectCity(c);
                        }}
                        className="px-4 py-2 text-[14px] text-[#1E1E1E] hover:bg-[#FFF0E8] cursor-pointer"
                      >
                        {c}
                      </li>
                    ))
                  ) : (
                    <li className="px-4 py-2 text-[14px] text-[#6B6560]">
                      No cities found
                    </li>
                  )}
                </ul>
              )}
              {errors.city && (
                <p className="mt-1 text-[12px] text-red-400">
                  {errors.city}
                </p>
              )}
            </div>
            {!showOtp && (
              <>
                <input
                  name="mobile"
                  value={form.mobile}
                  onChange={handleChange}
                  required
                  placeholder="Mobile Number"
                  className="w-full px-4 h-[50px] rounded-[10px] bg-white border border-[#E4E4E4] outline-none focus:outline-none focus:ring-0 focus:border-[#FF681F] callback-input"
                />
                {errors.mobile && (
                  <p className="mt-1 text-[12px] text-red-400">
                    {errors.mobile}
                  </p>
                )}
                {!alreadyInSystem && (
                  <p className="hero-form-otp-text text-[12px] leading-[18px] font-normal text-[#6B6560]">
                    You’ll receive an OTP on this number for verification
                  </p>
                )}
                <label
                  htmlFor="consent"
                  className="flex items-center gap-2 cursor-pointer select-none"
                >
                  <span className="relative flex h-[8px] w-[8px] shrink-0 items-center justify-center">
                    <input
                      id="consent"
                      type="checkbox"
                      checked={consent}
                      onChange={(e) => {
                        const next = e.target.checked;
                        setConsent(next);
                        if (errors.consent) {
                          setErrors((prev) => ({ ...prev, consent: "" }));
                        }
                      }}
                      className="peer sr-only"
                      aria-invalid={Boolean(errors.consent)}
                    />
                    <span
                      aria-hidden
                      className="pointer-events-none block h-[8px] w-[8px] rounded-[1px] border border-[#1E1E1E] bg-transparent transition-colors duration-150 peer-checked:bg-[#1E1E1E]"
                    />
                  </span>
                  <span className="hero-form-otp-text min-w-0 flex-1 text-[12px] leading-[18px] font-normal text-[#6B6560]">
                    I consent to being contacted by the Crack-ED team on the mobile number provided regarding this program
                  </span>
                </label>
                {errors.consent && (
                  <p className="mt-1 text-[12px] text-red-400">{errors.consent}</p>
                )}
              </>
            )}

            {showOtp && (
              <>
                <p className="hero-form-otp-text text-[12px] leading-[18px] font-normal text-[#6B6560]">
                  Enter OTP sent to your mobile number
                </p>
                <div className="flex gap-2">
                  {[0, 1, 2, 3].map((i) => (
                    <input
                      key={i}
                      type="text"
                      inputMode="numeric"
                      maxLength={1}
                      value={otpDigits[i]}
                      ref={(el) => {
                        otpRefs.current[i] = el;
                      }}
                      onChange={(e) => setOtpDigit(i, e.target.value)}
                      onKeyDown={(e) => {
                        if (e.key === "Backspace" && !otpDigits[i] && i > 0) {
                          const prevInput = otpRefs.current[i - 1];
                          if (prevInput) {
                            prevInput.focus();
                          }
                        }
                      }}
                      className="w-12 h-12 rounded-[10px] bg-white border border-[#E4E4E4] outline-none focus:outline-none focus:ring-0 focus:border-[#FF681F] text-center text-[18px] text-[#1E1E1E] callback-input"
                      aria-label={`OTP digit ${i + 1}`}
                    />
                  ))}
                </div>
                {otpError && (
                  <p className="mt-2 text-[12px] text-red-400">
                    {otpError}
                  </p>
                )}
              </>
            )}
          </form>

        <div className="flex flex-col items-center">
          <button
            type="button"
            onClick={(e) => (showOtp ? verifyOtp(e) : handleSubmit(e))}
            className="otp-btn disabled:cursor-not-allowed disabled:opacity-70"
            disabled={isSendingOtp || isVerifyingOtp}
          >
            {showOtp
              ? isVerifyingOtp
                ? "Verifying..."
                : "Request a callback"
              : isSendingOtp
                ? "Sending OTP..."
                : "Get OTP"}
          </button>
        </div>
      </aside>

      {showPopup && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/70">
          <div className="relative w-[500px] max-w-[90vw] rounded-[26px] shadow-[0_22px_60px_rgba(0,0,0,0.9)] overflow-hidden border border-[rgba(250,250,250,0.18)] bg-gradient-to-b from-[rgba(23,23,23,0.98)] via-[rgba(6,6,6,1)] to-[rgba(23,23,23,0.98)]">
            <button
              type="button"
              onClick={handleClosePopup}
              className="absolute right-5 top-5 text-2xl leading-none text-[rgba(250,250,250,0.6)] hover:text-white"
              aria-label="Close"
            >
              ×
            </button>
            <div className="bg-gradient-to-b from-[rgba(250,250,250,0.06)] to-transparent px-10 pt-12 pb-6 flex justify-center">
              <div className="w-28 h-28 rounded-full bg-[rgba(0,0,0,0.85)] border border-[rgba(250,250,250,0.24)] shadow-[0_16px_40px_rgba(0,0,0,0.8)] flex items-center justify-center">
                <span className="text-5xl text-[#FACC15]">✓</span>
              </div>
            </div>
            <div className="px-10 pb-10 pt-3 text-center">
              <h2 className="text-2xl font-semibold mb-3 text-white">
                Thank you for reaching out!
              </h2>
              <p className="text-[15px] text-[rgba(250,250,250,0.72)] mb-7">
                We’ve received your request. Someone from our team will contact you shortly on your provided mobile number.
              </p>
              <button
                type="button"
                onClick={handleClosePopup}
                className="inline-flex items-center justify-center px-10 py-2.5 rounded-[999px] border border-[rgba(250,250,250,0.85)] bg-white/5 text-white text-sm font-medium hover:bg-white hover:text-black transition-colors"
              >
                Close
              </button>
            </div>
          </div>
        </div>
      )}
      <DownloadBrochureModal
        isOpen={showBrochureModal}
        onClose={() => setShowBrochureModal(false)}
      />
    </section>
  );
}

