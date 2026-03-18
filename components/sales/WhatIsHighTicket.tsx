import React from "react";
import { Check } from "lucide-react";

const benefits = [
    "You're spending more on Meta and Google ads every month but your ROAS keeps shrinking",
    "Your CAC has been climbing for over six months and you're running out of levers to pull",
    "Revenue has plateaued and no amount of ad spend seems to break through the ceiling",
    "You know you need a new acquisition channel but don't have the bandwidth to figure one out",
    "You've thought about influencer marketing but have no idea where to start or who to trust",
    "You're tired of being one algorithm update away from your revenue dropping 30% overnight",
];

export function WhatIsHighTicket() {
    return (
        <section style={{ width: "100%", backgroundColor: "#050a17", paddingTop: "100px", paddingBottom: "100px", borderTop: "1px solid #1e2a42" }}>
            <div className="section-inner" style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(300px, 1fr))", gap: "64px", alignItems: "center" }}>

                {/* Left Column */}
                <div>
                    <h2 style={{
                        fontFamily: "var(--font-heading)", fontSize: "clamp(30px, 3.5vw, 48px)",
                        fontWeight: 900, color: "#ffffff", letterSpacing: "-0.02em",
                        lineHeight: 1.2, marginBottom: "16px",
                    }}>
                        This is for you if
                    </h2>
                    {/* Qualification badge */}
                    <div style={{ display: "inline-flex", alignItems: "center", gap: "8px", backgroundColor: "rgba(234,179,8,0.1)", border: "1px solid rgba(234,179,8,0.3)", borderRadius: "999px", padding: "6px 16px", marginBottom: "28px" }}>
                        <div style={{ width: "7px", height: "7px", borderRadius: "50%", backgroundColor: "#facc15" }} />
                        <span style={{ fontSize: "12px", fontWeight: 700, color: "#facc15", letterSpacing: "0.12em" }}>
                            Sound familiar? Keep reading.
                        </span>
                    </div>
                    <div style={{ display: "flex", flexDirection: "column", gap: "18px", fontSize: "17px", color: "rgba(255,255,255,0.88)", lineHeight: 1.7, fontWeight: 500 }}>
                        <p>You're an ecom founder whose growth has stalled. Ads are getting more expensive, margins are thinning, and you're stuck on the same playbook that got you here.</p>
                        <p>You don't need another agency running the same Meta campaigns. You need a revenue channel that doesn't live and die by CPMs.</p>
                    </div>
                </div>

                {/* Right Column: Checklist Card */}
                <div style={{
                    backgroundColor: "#0e1629",
                    border: "1px solid #1e2a42",
                    borderRadius: "24px",
                    padding: "40px",
                    boxShadow: "0 32px 64px -16px rgba(0,0,0,0.6), 0 0 0 1px rgba(34,197,94,0.04)",
                }}>
                    <h3 style={{ fontFamily: "var(--font-heading)", fontSize: "22px", fontWeight: 800, color: "#ffffff", marginBottom: "28px", letterSpacing: "-0.01em" }}>
                        If Any of This Hits Home
                    </h3>
                    <ul style={{ display: "flex", flexDirection: "column", gap: "18px", listStyle: "none", padding: 0, margin: 0 }}>
                        {benefits.map((benefit, index) => (
                            <li key={index} style={{ display: "flex", alignItems: "flex-start", gap: "14px" }}>
                                <div style={{ backgroundColor: "rgba(34,197,94,0.12)", padding: "5px", borderRadius: "8px", flexShrink: 0, marginTop: "2px" }}>
                                    <Check style={{ width: "15px", height: "15px", color: "#22c55e" }} strokeWidth={3} />
                                </div>
                                <span style={{ fontSize: "16px", color: "rgba(255,255,255,0.88)", fontWeight: 600, lineHeight: 1.5 }}>{benefit}</span>
                            </li>
                        ))}
                    </ul>
                </div>

            </div>
        </section>
    );
}
