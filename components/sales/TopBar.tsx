"use client";
import React from "react";
import { TrendingUp } from "lucide-react";

const navLinks = [
    { label: "Why Us", href: "#why-us" },
    { label: "Process", href: "#process" },
    { label: "Results", href: "#results" },
    { label: "FAQs", href: "#faqs" },
];

export function TopBar() {
    return (
        <div style={{
            position: "fixed", top: 0, left: 0, right: 0, zIndex: 50,
            height: "68px",
            backgroundColor: "rgba(5,10,23,0.95)",
            backdropFilter: "blur(16px)",
            borderBottom: "1px solid #1e2a42",
            display: "flex", alignItems: "center",
        }}>
            <div className="section-inner" style={{ width: "100%", display: "flex", alignItems: "center", justifyContent: "space-between" }}>

                {/* Left: Logo */}
                <div style={{ display: "flex", alignItems: "center", gap: "10px", flexShrink: 0 }}>
                    <div style={{ padding: "6px", backgroundColor: "rgba(34,197,94,0.1)", borderRadius: "8px" }}>
                        <TrendingUp style={{ width: "20px", height: "20px", color: "#22c55e" }} strokeWidth={2.5} />
                    </div>
                    <span style={{ fontSize: "20px", fontWeight: 900, letterSpacing: "-0.04em", color: "#ffffff", fontFamily: "var(--font-heading)" }}>
                        DAVRO
                    </span>
                </div>

                {/* Centre: Nav links */}
                <nav style={{ display: "flex", alignItems: "center", gap: "2px", position: "absolute", left: "50%", transform: "translateX(-50%)" }}>
                    {navLinks.map((link) => (
                        <a
                            key={link.href}
                            href={link.href}
                            style={{
                                fontSize: "14px", fontWeight: 600,
                                color: "rgba(255,255,255,0.55)",
                                textDecoration: "none",
                                padding: "6px 18px",
                                borderRadius: "8px",
                                transition: "color 0.15s ease, background-color 0.15s ease",
                            }}
                            onMouseEnter={e => {
                                (e.currentTarget as HTMLAnchorElement).style.color = "#ffffff";
                                (e.currentTarget as HTMLAnchorElement).style.backgroundColor = "rgba(255,255,255,0.07)";
                            }}
                            onMouseLeave={e => {
                                (e.currentTarget as HTMLAnchorElement).style.color = "rgba(255,255,255,0.55)";
                                (e.currentTarget as HTMLAnchorElement).style.backgroundColor = "transparent";
                            }}
                        >
                            {link.label}
                        </a>
                    ))}
                </nav>

                {/* Right: CTA */}
                <button className="btn-cta" style={{
                    flexShrink: 0,
                    backgroundColor: "#22c55e", color: "#000000",
                    fontSize: "14px", fontWeight: 800,
                    fontFamily: "var(--font-heading)",
                    padding: "10px 22px", borderRadius: "8px", border: "none",
                    letterSpacing: "-0.01em", cursor: "pointer",
                }}>
                    Book a Free Call
                </button>

            </div>
        </div>
    );
}
