"use client";

import { useState, type FormEvent } from "react";
import {
  Calculator,
  CheckCircle2,
  Clock,
  ExternalLink,
  MapPin,
  MessageCircle,
  Phone,
  Send,
  Sparkles,
} from "lucide-react";
import {
  BRAND,
  HOSE_OPTIONS,
  PHONE_LINES,
  SERVICES_LIST,
  TANK_PRESETS,
  buildWhatsAppUrl,
  type Language,
} from "@/data/sampurna-data";
import { playTactileClick } from "@/lib/tactile-sfx";

interface BookingSectionProps {
  lang: Language;
  selectedService: string;
  onServiceChange: (service: string) => void;
  selectedArea: string;
  onAreaChange: (area: string) => void;
  sfxEnabled: boolean;
}

export function BookingSection({
  lang,
  selectedService,
  onServiceChange,
  selectedArea,
  onAreaChange,
  sfxEnabled,
}: BookingSectionProps) {
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [propertyType, setPropertyType] = useState("Independent House");
  const [urgency, setUrgency] = useState<"emergency" | "scheduled">("emergency");
  const [tankId, setTankId] = useState<string>(TANK_PRESETS[1].id);
  const [hoseId, setHoseId] = useState<string>(HOSE_OPTIONS[0].id);
  const [notes, setNotes] = useState("");
  const [error, setError] = useState("");
  const [submittedWaUrl, setSubmittedWaUrl] = useState<string | null>(null);

  const selectedTank =
    TANK_PRESETS.find((t) => t.id === tankId) ?? TANK_PRESETS[1];
  const selectedHose =
    HOSE_OPTIONS.find((h) => h.id === hoseId) ?? HOSE_OPTIONS[0];

  const estMin = selectedTank.baseMin + selectedHose.surcharge;
  const estMax = selectedTank.baseMax + selectedHose.surcharge;

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    const cleanedPhone = phone.replace(/\D/g, "");

    if (!name.trim()) {
      setError(
        lang === "en"
          ? "Please enter your name."
          : "దయచేసి మీ పేరు నమోదు చేయండి."
      );
      return;
    }

    if (cleanedPhone.length < 10) {
      setError(
        lang === "en"
          ? "Please enter a valid 10-digit phone number."
          : "దయచేసి సరైన 10 అంకెల ఫోన్ నంబర్ నమోదు చేయండి."
      );
      return;
    }

    setError("");
    if (sfxEnabled) playTactileClick("relay");

    const summary = [
      `Hello Sampurna Septic Tank!`,
      `Name: ${name.trim()}`,
      `Phone: ${phone.trim()}`,
      `Area: ${selectedArea.trim() || "Hyderabad (Mansoorabad / Press Colony)"}`,
      `Property: ${propertyType}`,
      `Service: ${selectedService || "Septic Tank Cleaning"}`,
      `Tank Size: ${selectedTank.label} (${selectedTank.desc.en})`,
      `Hose Access: ${selectedHose.ft} ft`,
      `Est. Range: ₹${estMin.toLocaleString("en-IN")} – ₹${estMax.toLocaleString("en-IN")}`,
      `Urgency: ${urgency === "emergency" ? "EMERGENCY (ASAP / 10-Min)" : "Scheduled Visit"}`,
      notes.trim() ? `Notes: ${notes.trim()}` : "",
    ]
      .filter(Boolean)
      .join("\n");

    const waUrl = buildWhatsAppUrl(summary);
    setSubmittedWaUrl(waUrl);
  };

  return (
    <section id="contact" className="py-16 sm:py-22 relative scroll-mt-24">
      <div className="sp-hazard-stripe mb-14" aria-hidden="true" />

      <div className="sampurna-container">
        <div className="text-center max-w-2xl mx-auto mb-12">
          <span className="inline-flex items-center gap-2 font-mono text-[11px] font-black uppercase tracking-widest bg-[#dc2626] text-white px-3.5 py-1.5 rounded-md border-2 border-[#0b0f19] shadow-[3px_3px_0_#0b0f19]">
            <Phone className="h-3.5 w-3.5" />
            <span>
              {lang === "en"
                ? "[06] DISPATCH & ESTIMATOR"
                : "సంప్రదించండి & బుకింగ్"}
            </span>
          </span>
          <h2 className="mt-4 font-display text-3xl sm:text-4xl lg:text-[42px] font-black tracking-tight text-[var(--sp-ink)] leading-[1.1]">
            {lang === "en"
              ? "Estimate & Dispatch a Vacuum Tanker Instantly"
              : "నమ్మకమైన సెప్టిక్ ట్యాంక్ క్లీనింగ్ సేవల కోసం సంప్రదించండి"}
          </h2>
          <p className="mt-3 text-base font-medium text-[var(--sp-muted)]">
            {lang === "en"
              ? "Calculate an instant indicative estimate below or call any of our 3 direct Hyderabad hotlines."
              : "తక్షణ సేవ కోసం మా 3 డైరెక్ట్ నంబర్లలో దేనికైనా కాల్ చేయండి లేదా కింది ఫారమ్ ద్వారా వాట్సాప్‌లో వివరాలు పంపండి."}
          </p>
        </div>

        <div className="grid gap-8 lg:grid-cols-12 items-stretch">
          {/* Left Riveted Hotline Console */}
          <div className="lg:col-span-5 flex flex-col">
            <div className="sp-steel-panel p-6 sm:p-7 flex-1 flex flex-col">
              <span className="sp-rivet !absolute top-3 left-3" aria-hidden="true" />
              <span className="sp-rivet !absolute top-3 right-3" aria-hidden="true" />
              <span className="sp-rivet !absolute bottom-3 left-3" aria-hidden="true" />
              <span className="sp-rivet !absolute bottom-3 right-3" aria-hidden="true" />

              <div className="pb-4 border-b border-white/12">
                <p className="font-mono text-[10px] font-black uppercase tracking-widest text-[#facc15]">
                  {lang === "en"
                    ? "DIRECT DISPATCH HOTLINES // 24/7"
                    : "డైరెక్ట్ ఫోన్ నంబర్లు"}
                </p>
                <h3 className="mt-1 font-display text-2xl font-black text-white">
                  {BRAND.nameEn}
                </h3>
                <p className="text-sm font-bold text-[#38bdf8]">
                  {BRAND.nameTe}
                </p>
              </div>

              <div className="mt-5 space-y-3">
                {PHONE_LINES.map((line) => (
                  <div
                    key={line.number}
                    className={`rounded-2xl p-4 border-2 transition-all ${
                      line.isPrimary
                        ? "bg-gradient-to-r from-[#dc2626] to-[#b91c1c] border-[#fca5a5]/70 shadow-[0_10px_24px_-8px_rgba(220,38,38,0.65)]"
                        : "bg-white/8 border-white/15 hover:bg-white/14"
                    }`}
                  >
                    <div className="flex items-center justify-between gap-3">
                      <div className="min-w-0">
                        <p className="text-[11px] font-bold text-white/85 uppercase tracking-wide">
                          {line.label[lang]}
                        </p>
                        <a
                          href={`tel:${line.number}`}
                          className="font-mono text-xl sm:text-2xl font-black tracking-wide text-white hover:text-[#facc15] transition-colors tabular-nums"
                        >
                          {line.display}
                        </a>
                      </div>
                      <a
                        href={`tel:${line.number}`}
                        aria-label={`Call ${line.number}`}
                        onClick={() => sfxEnabled && playTactileClick("relay")}
                        className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#facc15] text-[#0b0f19] border-2 border-[#0b0f19] shadow-[2px_2px_0_#0b0f19] hover:scale-105 transition-transform"
                      >
                        <Phone className="h-5 w-5" />
                      </a>
                    </div>
                  </div>
                ))}
              </div>

              {/* Base Location Card */}
              <div className="mt-5 rounded-2xl bg-white/6 border border-white/12 p-4">
                <div className="flex items-start gap-3">
                  <MapPin className="h-5 w-5 text-[#facc15] shrink-0 mt-0.5" />
                  <div className="flex-1">
                    <p className="font-mono text-[10px] font-bold uppercase tracking-widest text-sky-300">
                      {lang === "en" ? "BASE STATION" : "మా చిరునామా"}
                    </p>
                    <p className="text-sm font-bold text-white mt-0.5">
                      {BRAND.locationFull[lang]}
                    </p>
                    <a
                      href={BRAND.mapsQueryUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="mt-2 inline-flex items-center gap-1.5 font-mono text-[11px] font-bold text-[#38bdf8] hover:text-[#facc15]"
                    >
                      <span>
                        {lang === "en"
                          ? "OPEN IN GOOGLE MAPS"
                          : "గూగుల్ మ్యాప్‌లో చూడండి"}
                      </span>
                      <ExternalLink className="h-3.5 w-3.5" />
                    </a>
                  </div>
                </div>
              </div>

              <div className="mt-auto pt-5">
                <div className="sp-yellow-plate inline-flex w-full items-center justify-center gap-2 px-4 py-3 text-sm font-black">
                  <Sparkles className="h-4 w-4 text-[#dc2626]" />
                  <span>{BRAND.tagline[lang]}</span>
                </div>
              </div>
            </div>
          </div>

          {/* Right Smart Estimator + Instant Booking Form */}
          <div className="lg:col-span-7">
            <div className="sp-card p-6 sm:p-8 h-full">
              <span className="sp-rivet !absolute top-3 left-3" aria-hidden="true" />
              <span className="sp-rivet !absolute top-3 right-3" aria-hidden="true" />

              {/* Header + Urgency Switch */}
              <div className="flex flex-wrap items-center justify-between gap-3 mb-5 pb-4 border-b-2 border-[#0b0f19]/10">
                <div>
                  <h3 className="font-display text-xl sm:text-2xl font-black text-[var(--sp-ink)] flex items-center gap-2">
                    <Calculator className="h-5 w-5 text-[#dc2626]" />
                    <span>
                      {lang === "en"
                        ? "Smart Tanker Dispatch & Estimator"
                        : "వాక్యూమ్ ట్యాంకర్ బుకింగ్ ఫారమ్"}
                    </span>
                  </h3>
                  <p className="text-xs sm:text-sm font-medium text-[var(--sp-muted)] mt-0.5">
                    {lang === "en"
                      ? "Choose tank size & hose reach for an instant WhatsApp-ready quote."
                      : "మీ ట్యాంక్ సైజు & పైప్ పొడవు ఎంచుకోండి — తక్షణ అంచనా పొందండి."}
                  </p>
                </div>

                <div className="sp-well inline-flex p-1 gap-1">
                  <button
                    type="button"
                    onClick={() => {
                      if (sfxEnabled) playTactileClick("switch");
                      setUrgency("emergency");
                    }}
                    className={`inline-flex items-center gap-1.5 rounded-lg px-3 py-1.5 text-xs font-black transition-all ${
                      urgency === "emergency"
                        ? "bg-[#dc2626] text-white shadow-sm"
                        : "text-[var(--sp-muted)] hover:text-[var(--sp-ink)]"
                    }`}
                  >
                    <Clock className="h-3.5 w-3.5" />
                    <span>{lang === "en" ? "10-Min Urgent" : "అత్యవసరం"}</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      if (sfxEnabled) playTactileClick("switch");
                      setUrgency("scheduled");
                    }}
                    className={`rounded-lg px-3 py-1.5 text-xs font-black transition-all ${
                      urgency === "scheduled"
                        ? "bg-[#0b0f19] text-[#facc15] shadow-sm"
                        : "text-[var(--sp-muted)] hover:text-[var(--sp-ink)]"
                    }`}
                  >
                    {lang === "en" ? "Schedule" : "షెడ్యూల్"}
                  </button>
                </div>
              </div>

              {/* Interactive Tank Size & Hose Estimator (Neumorphic + LCD Readout) */}
              {!submittedWaUrl && (
                <div className="mb-6 rounded-2xl bg-[#0c1928] border-2 border-[#0b0f19] p-4 text-white shadow-inner">
                  <div className="flex flex-wrap items-center justify-between gap-3 mb-3">
                    <span className="font-mono text-[10px] font-black uppercase tracking-widest text-[#facc15]">
                      {lang === "en"
                        ? "QUICK ESTIMATE CALCULATOR"
                        : "తక్షణ ధర అంచనా"}
                    </span>
                    <div className="sp-lcd sp-lcd-green rounded-lg px-3 py-1 text-right">
                      <span className="text-[10px] text-slate-400 mr-2 font-sans font-bold uppercase">
                        {lang === "en" ? "EST:" : "అంచనా:"}
                      </span>
                      <span className="text-sm sm:text-base font-black tabular-nums">
                        ₹{estMin.toLocaleString("en-IN")} – ₹
                        {estMax.toLocaleString("en-IN")}
                      </span>
                    </div>
                  </div>

                  <div className="grid gap-3 sm:grid-cols-2">
                    {/* Tank Capacity Selector */}
                    <div>
                      <p className="text-[10px] font-mono uppercase tracking-wider text-sky-300 mb-1.5">
                        {lang === "en" ? "Tank Capacity" : "ట్యాంక్ సామర్థ్యం"}
                      </p>
                      <div className="grid grid-cols-4 gap-1.5">
                        {TANK_PRESETS.map((t) => {
                          const active = tankId === t.id;
                          return (
                            <button
                              key={t.id}
                              type="button"
                              onClick={() => {
                                if (sfxEnabled) playTactileClick("switch");
                                setTankId(t.id);
                              }}
                              className={`rounded-lg py-1.5 px-1 text-center font-mono transition-all border ${
                                active
                                  ? "bg-[#facc15] text-[#0b0f19] border-[#fef08a] font-black"
                                  : "bg-white/8 text-slate-200 border-white/15 hover:bg-white/14 font-bold"
                              }`}
                            >
                              <span className="text-[11px] block leading-tight">
                                {t.capacity}
                              </span>
                              <span className="text-[9px] opacity-80 block">
                                ~{t.cleanMins}m
                              </span>
                            </button>
                          );
                        })}
                      </div>
                    </div>

                    {/* Hose Reach Selector */}
                    <div>
                      <p className="text-[10px] font-mono uppercase tracking-wider text-sky-300 mb-1.5">
                        {lang === "en" ? "Hose Access Length" : "పైప్ పొడవు"}
                      </p>
                      <div className="grid grid-cols-3 gap-1.5">
                        {HOSE_OPTIONS.map((h) => {
                          const active = hoseId === h.id;
                          return (
                            <button
                              key={h.id}
                              type="button"
                              onClick={() => {
                                if (sfxEnabled) playTactileClick("switch");
                                setHoseId(h.id);
                              }}
                              className={`rounded-lg py-1.5 px-1 text-center font-mono transition-all border ${
                                active
                                  ? "bg-[#16a34a] text-white border-[#86efac] font-black"
                                  : "bg-white/8 text-slate-200 border-white/15 hover:bg-white/14 font-bold"
                              }`}
                            >
                              <span className="text-[11px] block leading-tight">
                                {h.ft} ft
                              </span>
                              <span className="text-[9px] opacity-80 block">
                                {h.surcharge === 0
                                  ? "STD"
                                  : `+₹${h.surcharge}`}
                              </span>
                            </button>
                          );
                        })}
                      </div>
                    </div>
                  </div>
                  <p className="mt-2.5 text-[10px] text-slate-400 font-medium">
                    {lang === "en"
                      ? "* Indicative Hyderabad estimate. Final transparent rate confirmed on phone/WhatsApp before dispatch."
                      : "* ఇది సుమారు ధర మాత్రమే. తుది ధర ఫోన్/వాట్సాప్‌లో స్పష్టంగా నిర్ధారిస్తాము."}
                  </p>
                </div>
              )}

              {submittedWaUrl ? (
                <div className="sp-well p-6 sm:p-8 text-center">
                  <span className="mx-auto flex h-16 w-16 items-center justify-center rounded-2xl bg-[#16a34a] text-white border-2 border-[#0b0f19] shadow-[3px_3px_0_#0b0f19]">
                    <CheckCircle2 className="h-9 w-9" />
                  </span>
                  <h4 className="mt-4 font-display text-2xl font-black text-[var(--sp-ink)]">
                    {lang === "en"
                      ? "Dispatch Request Ready!"
                      : "మీ బుకింగ్ వివరాలు సిద్ధంగా ఉన్నాయి!"}
                  </h4>
                  <p className="mt-2 text-sm font-medium text-[var(--sp-muted)] max-w-md mx-auto">
                    {lang === "en"
                      ? "Includes your tank size, hose length, and indicative estimate. Send straight to 81859 99988 on WhatsApp or call us now."
                      : "మీ వివరాలను నేరుగా వాట్సాప్ (81859 99988) ద్వారా పంపడానికి కింది బటన్ నొక్కండి, లేదా తక్షణమే కాల్ చేయండి."}
                  </p>

                  <div className="mt-6 flex flex-wrap items-center justify-center gap-3">
                    <a
                      href={submittedWaUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="sp-btn inline-flex items-center gap-2 bg-[#16a34a] text-white px-6 py-3.5 text-sm sm:text-base font-black"
                    >
                      <MessageCircle className="h-5 w-5" />
                      <span>
                        {lang === "en"
                          ? "Send on WhatsApp Now"
                          : "వాట్సాప్‌లో పంపండి"}
                      </span>
                    </a>
                    <a
                      href={`tel:${BRAND.primaryPhone}`}
                      className="sp-btn inline-flex items-center gap-2 bg-[#dc2626] text-white px-6 py-3.5 text-sm sm:text-base font-black"
                    >
                      <Phone className="h-4 w-4" />
                      <span>
                        {lang === "en" ? "Call 81859 99988" : "కాల్ చేయండి"}
                      </span>
                    </a>
                  </div>

                  <button
                    type="button"
                    onClick={() => setSubmittedWaUrl(null)}
                    className="mt-6 font-mono text-xs font-black uppercase text-[#0284c7] hover:underline"
                  >
                    {lang === "en" ? "← Edit details" : "← వివరాలు మార్చండి"}
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-4" noValidate>
                  <div className="grid gap-4 sm:grid-cols-2">
                    <div>
                      <label
                        htmlFor="booking-name"
                        className="block font-mono text-[11px] font-black uppercase tracking-wider text-[var(--sp-ink)] mb-1.5"
                      >
                        {lang === "en" ? "Your Name *" : "మీ పేరు *"}
                      </label>
                      <input
                        id="booking-name"
                        type="text"
                        required
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        placeholder={
                          lang === "en"
                            ? "e.g., Ramesh Reddy"
                            : "ఉదా: రమేష్ రెడ్డి"
                        }
                        className="sp-input"
                      />
                    </div>

                    <div>
                      <label
                        htmlFor="booking-phone"
                        className="block font-mono text-[11px] font-black uppercase tracking-wider text-[var(--sp-ink)] mb-1.5"
                      >
                        {lang === "en" ? "Mobile Number *" : "ఫోన్ నంబర్ *"}
                      </label>
                      <input
                        id="booking-phone"
                        type="tel"
                        required
                        value={phone}
                        onChange={(e) => setPhone(e.target.value)}
                        placeholder="98480 XXXXX"
                        className="sp-input font-mono tabular-nums"
                      />
                    </div>
                  </div>

                  <div className="grid gap-4 sm:grid-cols-2">
                    <div>
                      <label
                        htmlFor="booking-area"
                        className="block font-mono text-[11px] font-black uppercase tracking-wider text-[var(--sp-ink)] mb-1.5"
                      >
                        {lang === "en" ? "Area / Colony" : "ప్రాంతం / కాలనీ"}
                      </label>
                      <input
                        id="booking-area"
                        type="text"
                        value={selectedArea}
                        onChange={(e) => onAreaChange(e.target.value)}
                        placeholder={
                          lang === "en"
                            ? "Mansoorabad, Press Colony..."
                            : "మన్సూరాబాద్, ప్రెస్ కాలనీ..."
                        }
                        className="sp-input"
                      />
                    </div>

                    <div>
                      <label
                        htmlFor="booking-property"
                        className="block font-mono text-[11px] font-black uppercase tracking-wider text-[var(--sp-ink)] mb-1.5"
                      >
                        {lang === "en" ? "Property Type" : "భవనం రకం"}
                      </label>
                      <select
                        id="booking-property"
                        value={propertyType}
                        onChange={(e) => setPropertyType(e.target.value)}
                        className="sp-input"
                      >
                        <option value="Independent House">
                          {lang === "en"
                            ? "Independent House"
                            : "ఇండిపెండెంట్ ఇల్లు"}
                        </option>
                        <option value="Gated Community Villa">
                          {lang === "en"
                            ? "Gated Community Villa"
                            : "గేటెడ్ విల్లా"}
                        </option>
                        <option value="Apartment Building">
                          {lang === "en"
                            ? "Apartment Building"
                            : "అపార్ట్‌మెంట్"}
                        </option>
                        <option value="Commercial / Office">
                          {lang === "en"
                            ? "Commercial / Office"
                            : "ఆఫీస్ / కమర్షియల్"}
                        </option>
                        <option value="Hostel / Hotel / Function Hall">
                          {lang === "en"
                            ? "Hostel / Hotel / Function Hall"
                            : "హాస్టల్ / హోటల్ / ఫంక్షన్ హాల్"}
                        </option>
                      </select>
                    </div>
                  </div>

                  <div>
                    <label
                      htmlFor="booking-service"
                      className="block font-mono text-[11px] font-black uppercase tracking-wider text-[var(--sp-ink)] mb-1.5"
                    >
                      {lang === "en" ? "Service Needed" : "అవసరమైన సేవ"}
                    </label>
                    <select
                      id="booking-service"
                      value={selectedService}
                      onChange={(e) => onServiceChange(e.target.value)}
                      className="sp-input"
                    >
                      {SERVICES_LIST.map((srv) => (
                        <option key={srv.id} value={srv.title[lang]}>
                          {srv.title[lang]}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label
                      htmlFor="booking-notes"
                      className="block font-mono text-[11px] font-black uppercase tracking-wider text-[var(--sp-ink)] mb-1.5"
                    >
                      {lang === "en"
                        ? "Landmark / Lane Details (Optional)"
                        : "గుర్తు / వీధి వివరాలు (ఐచ్ఛికం)"}
                    </label>
                    <textarea
                      id="booking-notes"
                      rows={2}
                      value={notes}
                      onChange={(e) => setNotes(e.target.value)}
                      placeholder={
                        lang === "en"
                          ? "Nearest landmark, gate width, preferred timing..."
                          : "దగ్గరి గుర్తు, వీధి వెడల్పు, సమయం వివరాలు..."
                      }
                      className="sp-input resize-none"
                    />
                  </div>

                  {error && (
                    <p
                      role="alert"
                      className="rounded-xl bg-[#fee2e2] border-2 border-[#dc2626] px-4 py-2.5 text-xs font-black text-[#991b1b]"
                    >
                      {error}
                    </p>
                  )}

                  <div className="pt-2 flex flex-col sm:flex-row gap-3">
                    <button
                      type="submit"
                      className="sp-btn flex-1 inline-flex items-center justify-center gap-2 bg-[#16a34a] text-white px-6 py-3.5 text-sm sm:text-base font-black uppercase tracking-wide"
                    >
                      <Send className="h-4 w-4" />
                      <span>
                        {lang === "en"
                          ? "Prepare WhatsApp Booking"
                          : "వాట్సాప్ బుకింగ్ సిద్ధం చేయండి"}
                      </span>
                    </button>

                    <a
                      href={`tel:${BRAND.primaryPhone}`}
                      className="sp-btn inline-flex items-center justify-center gap-2 bg-[#0b0f19] text-[#facc15] px-6 py-3.5 text-sm sm:text-base font-black"
                    >
                      <Phone className="h-4 w-4" />
                      <span>
                        {lang === "en" ? "Call Direct" : "డైరెక్ట్ కాల్"}
                      </span>
                    </a>
                  </div>
                </form>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
