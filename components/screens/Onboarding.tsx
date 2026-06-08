"use client";
import { useState } from "react";
import { ArrowRight } from "lucide-react";

const slides = [
  {
    bg1: "#DDD8FF", bg2: "#C8C0FF",
    icon: (
      <svg width="42" height="42" viewBox="0 0 42 42" fill="none">
        <circle cx="21" cy="21" r="12" fill="none" stroke="white" strokeWidth="2.5"/>
        <path d="M21 9V5M21 37v-4M9 21H5M37 21h-4M13.1 13.1l-2.8-2.8M30.9 28.9l2.8 2.8M13.1 28.9l-2.8 2.8M30.9 13.1l2.8-2.8" stroke="white" strokeWidth="2.5" strokeLinecap="round"/>
        <circle cx="21" cy="21" r="4" fill="white"/>
      </svg>
    ),
    title: "Discover great food nearby",
    subtitle: "Browse top restaurants, view menus, and find your next favorite meal in minutes.",
  },
  {
    bg1: "#C8D8FF", bg2: "#B8C8F8",
    icon: (
      <svg width="42" height="42" viewBox="0 0 42 42" fill="none">
        <path d="M8 28h4l2-9 4 5 3-7 3 11h8" stroke="white" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"/>
        <circle cx="31" cy="32" r="3.5" stroke="white" strokeWidth="2.5"/>
        <circle cx="15" cy="32" r="3.5" stroke="white" strokeWidth="2.5"/>
        <path d="M8 28H6a2 2 0 0 1-2-2V18" stroke="white" strokeWidth="2.5" strokeLinecap="round"/>
      </svg>
    ),
    title: "Order delivery with confidence",
    subtitle: "Customize items, track orders, and reorder your go-to meals with one tap.",
  },
  {
    bg1: "#C4ECD8", bg2: "#A8E0C4",
    icon: (
      <svg width="42" height="42" viewBox="0 0 42 42" fill="none">
        <rect x="11" y="11" width="20" height="20" rx="2.5" stroke="white" strokeWidth="2.5"/>
        <rect x="13.5" y="13.5" width="6" height="6" fill="white"/>
        <rect x="22.5" y="13.5" width="6" height="6" fill="white"/>
        <rect x="13.5" y="22.5" width="6" height="6" fill="white"/>
        <rect x="23.5" y="23.5" width="2" height="2" fill="white"/>
        <rect x="26.5" y="23.5" width="2" height="5" fill="white"/>
        <rect x="23.5" y="26.5" width="2" height="2" fill="white"/>
      </svg>
    ),
    title: "Pay in-store with QR + earn cashback",
    subtitle: "Scan to pay at restaurants and get 20% cashback when you pay with Yum Credits.",
  },
];

export default function Onboarding({ onDone }: { onDone: () => void }) {
  const [step, setStep] = useState(0);
  const slide = slides[step];
  const isLast = step === slides.length - 1;

  return (
    <div className="screen" style={{ background: "white", display: "flex", flexDirection: "column" }}>
      {/* Status bar spacer */}
      <div style={{ height: 59 }} />

      {/* Header */}
      <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", padding: "0 24px" }}>
        <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
          <svg width="32" height="32" viewBox="0 0 100 100" fill="none">
            <rect width="100" height="100" rx="22" fill="#6B7AE8"/>
            <text x="50" y="66" textAnchor="middle" fontFamily="Pacifico, cursive" fontSize="38" fill="white">yum</text>
          </svg>
          <span style={{ fontWeight: 800, fontSize: 20, letterSpacing: -0.3 }}>Yum</span>
        </div>
        <button
          onClick={onDone}
          style={{ background: "none", border: "none", color: "var(--text-secondary)", fontSize: 15, fontWeight: 600, cursor: "pointer", padding: "8px 0" }}
        >
          Skip
        </button>
      </div>

      {/* Illustration */}
      <div style={{ margin: "28px 24px 0", borderRadius: 28, overflow: "hidden", height: 264, background: slide.bg1, position: "relative", flexShrink: 0 }}>
        <div style={{ position: "absolute", width: 220, height: 220, borderRadius: "50%", background: slide.bg2, top: -60, left: -50, opacity: 0.7 }} />
        <div style={{ position: "absolute", width: 170, height: 170, borderRadius: "50%", background: slide.bg2, bottom: -40, right: -30, opacity: 0.5 }} />
        <div style={{ position: "absolute", inset: 0, display: "flex", alignItems: "center", justifyContent: "center" }}>
          <div style={{ width: 88, height: 88, borderRadius: "50%", background: "var(--primary)", display: "flex", alignItems: "center", justifyContent: "center", boxShadow: "0 8px 32px rgba(107,108,242,0.4)" }}>
            {slide.icon}
          </div>
        </div>
      </div>

      {/* Text */}
      <div style={{ padding: "32px 24px 0", flex: 1 }}>
        <h1 style={{ fontSize: 27, fontWeight: 800, lineHeight: 1.2, margin: "0 0 12px", letterSpacing: -0.5 }}>
          {slide.title}
        </h1>
        <p style={{ fontSize: 15, color: "var(--text-secondary)", lineHeight: 1.65, margin: 0 }}>
          {slide.subtitle}
        </p>
      </div>

      {/* Bottom */}
      <div style={{ padding: "36px 24px 48px", flexShrink: 0 }}>
        <div style={{ display: "flex", gap: 6, marginBottom: 28 }}>
          {slides.map((_, i) => (
            <div key={i} className={`dot${i === step ? " active" : ""}`} />
          ))}
        </div>
        <button className="btn-primary" onClick={() => (isLast ? onDone() : setStep(step + 1))}>
          {isLast ? "Get started" : "Next"}
          <ArrowRight size={18} />
        </button>
      </div>
    </div>
  );
}
