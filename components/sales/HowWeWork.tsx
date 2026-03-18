import React from "react";

const steps = [
    {
        number: "01",
        title: "Brand and Product Audit",
        description: "We start by understanding your brand, your products, your margins, and your customer. We figure out exactly which influencer profiles will drive revenue for your specific business using actual sales metrics instead of vanity ones.",
    },
    {
        number: "02",
        title: "Influencer Research and Vetting",
        description: "We build a pipeline of influencers who match your brand, your price point, and your target customer. Every creator is vetted for engagement quality, audience demographics, and content fit. No guesswork.",
    },
    {
        number: "03",
        title: "Outreach and Reply Management",
        description: "We reach out to influencers on your behalf and manage every reply. Follow ups, scheduling, and interest qualification are all handled. You never touch a DM or an email.",
    },
    {
        number: "04",
        title: "Negotiation and Deal Structuring",
        description: "We negotiate every deal to protect your margins and maximize ROI. You approve the final terms while we handle the back and forth. Our goal is to structure deals that protect your margins and maximise ROI instead of just getting content posted.",
    },
    {
        number: "05",
        title: "Contracts and Payments",
        description: "We handle the full contract lifecycle including drafting, review, signing, and payment coordination. Everything is locked down before a single piece of content goes live.",
    },
    {
        number: "06",
        title: "Campaign Launch and Performance Tracking",
        description: "Once content is live, we track every metric that matters, like views, clicks, conversions, and revenue attribution. You get clear reporting on what's working and what we're scaling next.",
    },
];

export function HowWeWork() {
    return (
        <section id="process" style={{ width: "100%", backgroundColor: "#050a17", paddingTop: "100px", paddingBottom: "100px", borderTop: "1px solid #1e2a42" }}>
            <div className="section-inner">

                {/* Header */}
                <div style={{ textAlign: "center", marginBottom: "72px" }}>
                    <p style={{ fontSize: "12px", fontWeight: 700, letterSpacing: "0.18em", color: "#22c55e", marginBottom: "14px", textTransform: "uppercase" }}>
                        The Process
                    </p>
                    <h2 style={{
                        fontFamily: "var(--font-heading)", fontSize: "clamp(28px, 3.5vw, 48px)",
                        fontWeight: 900, color: "#ffffff",
                        letterSpacing: "-0.02em", marginBottom: "16px", lineHeight: 1.15,
                    }}>
                        How We Work
                    </h2>
                    <p style={{ fontSize: "18px", fontWeight: 500, color: "#6b7fa0", maxWidth: "520px", margin: "0 auto", lineHeight: 1.6 }}>
                        From audit to live campaign in 6 steps. You stay focused on your business while we handle the rest.
                    </p>
                </div>

                {/* Steps: 2-column grid */}
                <div style={{
                    display: "grid",
                    gridTemplateColumns: "repeat(auto-fit, minmax(320px, 1fr))",
                    gap: "2px",
                    backgroundColor: "#1a2035",
                    borderRadius: "24px",
                    overflow: "hidden",
                    border: "1px solid #1e2a42",
                }}>
                    {steps.map((step, idx) => (
                        <div key={idx} style={{
                            backgroundColor: "#080d1b",
                            padding: "40px",
                            display: "flex",
                            flexDirection: "column",
                            gap: "16px",
                            position: "relative",
                            transition: "background-color 0.2s ease",
                        }}>
                            {/* Step number */}
                            <span style={{
                                fontFamily: "var(--font-heading)",
                                fontSize: "13px", fontWeight: 900,
                                color: "#22c55e",
                                letterSpacing: "0.12em",
                            }}>
                                {step.number}:
                            </span>
                            {/* Title */}
                            <h3 style={{
                                fontFamily: "var(--font-heading)",
                                fontSize: "20px", fontWeight: 800,
                                color: "#ffffff",
                                letterSpacing: "-0.01em",
                                lineHeight: 1.3,
                                margin: 0,
                            }}>
                                {step.title}
                            </h3>
                            {/* Description */}
                            <p style={{
                                fontSize: "15px", fontWeight: 500,
                                color: "rgba(255,255,255,0.82)", lineHeight: 1.75, margin: 0,
                            }}>
                                {step.description}
                            </p>
                        </div>
                    ))}
                </div>

                {/* CTA */}
                <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: "12px", marginTop: "56px" }}>
                    <button className="btn-cta" style={{
                        backgroundColor: "#22c55e", color: "#000000",
                        fontSize: "20px", fontWeight: 800,
                        fontFamily: "var(--font-heading)",
                        padding: "22px 64px", borderRadius: "14px", border: "none",
                        boxShadow: "0 20px 40px -10px rgba(34,197,94,0.35)",
                        letterSpacing: "-0.01em",
                    }}>
                        Book a Free Call With Davro
                    </button>
                    <p style={{ fontSize: "13px", color: "rgba(255,255,255,0.55)", fontWeight: 600, margin: 0 }}>
                        No retainer · No upfront fee · We only win when you win
                    </p>
                </div>

            </div>
        </section>
    );
}
