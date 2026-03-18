import React from "react";

const deliverables = [
    {
        title: "Full influencer research matched to your brand and audience",
        description: "We identify creators whose followers match your buyer persona. Every influencer is vetted for engagement quality, audience demographics, and content relevance before they ever hear from us.",
    },
    {
        title: "Done-for-you outreach to every influencer on the list",
        description: "We handle all communication, including DMs, emails, and follow ups. You never spend a minute chasing creators. We bring qualified, interested influencers to the table.",
    },
    {
        title: "End to end negotiation on rates, deliverables, and timelines",
        description: "We negotiate every deal to protect your margins and maximize ROI. You approve the final terms while we handle the back and forth.",
    },
    {
        title: "Legally reviewed contracts for every partnership",
        description: "Every influencer deal is backed by a proper contract covering deliverables, usage rights, timelines, and payment terms. No handshake deals.",
    },
    {
        title: "Full payment coordination with creators",
        description: "We manage invoicing and payment so the operational burden stays off your plate. Creators get paid on time, and you stay focused on running your business.",
    },
    {
        title: "Real time performance tracking and revenue attribution",
        description: "You get clear reporting on every campaign, including views, clicks, conversions, and sales. We track what's working so we can double down and cut what's not.",
    },
    {
        title: "A managed influencer pipeline that fills itself every month",
        description: "This isn't a one-off campaign. We build a repeatable system that continuously sources, vets, and activates creators so your influencer channel compounds over time.",
    },
    {
        title: "Zero upfront fees as we only get paid when you make sales",
        description: "We operate on a pure revenue share model. No retainers, no fixed fees. If we don't generate revenue for you, we don't make a single rupee. Our incentives are 100% aligned with yours.",
    },
];

export function OfferStack() {
    return (
        <section id="results" style={{ width: "100%", backgroundColor: "#080d1b", paddingTop: "100px", paddingBottom: "100px", borderTop: "1px solid #1e2a42" }}>
            <div className="section-inner" style={{ display: "flex", flexDirection: "column", alignItems: "center" }}>

                <h2 style={{
                    fontFamily: "var(--font-heading)", fontSize: "clamp(28px, 3.5vw, 52px)",
                    fontWeight: 900, color: "#ffffff", textAlign: "center",
                    letterSpacing: "-0.02em", marginBottom: "16px", maxWidth: "800px",
                }}>
                    Here's What You Get
                </h2>
                <p style={{ fontSize: "17px", color: "#6b7fa0", fontWeight: 500, textAlign: "center", marginBottom: "64px", maxWidth: "600px" }}>
                    A complete influencer marketing system built, managed, and optimized entirely on your behalf.
                </p>

                {/* Deliverables list */}
                <div style={{ width: "100%", maxWidth: "860px", display: "flex", flexDirection: "column", gap: "0" }}>
                    {deliverables.map((item, idx) => (
                        <div key={idx} style={{
                            display: "flex",
                            alignItems: "flex-start",
                            gap: "28px",
                            padding: "36px 0",
                            borderBottom: idx < deliverables.length - 1 ? "1px solid #1a2035" : "none",
                        }}>
                            {/* Index number */}
                            <div style={{
                                flexShrink: 0,
                                width: "44px", height: "44px",
                                borderRadius: "12px",
                                backgroundColor: "rgba(34,197,94,0.1)",
                                border: "1px solid rgba(34,197,94,0.25)",
                                display: "flex", alignItems: "center", justifyContent: "center",
                                fontFamily: "var(--font-heading)",
                                fontSize: "15px", fontWeight: 900,
                                color: "#22c55e",
                            }}>
                                {String(idx + 1).padStart(2, "0")}
                            </div>

                            {/* Text */}
                            <div style={{ flex: 1 }}>
                                <p style={{
                                    fontFamily: "var(--font-heading)",
                                    fontSize: "20px", fontWeight: 800,
                                    color: "#ffffff",
                                    marginBottom: "10px",
                                    lineHeight: 1.3,
                                    letterSpacing: "-0.01em",
                                }}>
                                    {item.title}
                                </p>
                                <p style={{
                                    fontSize: "16px", fontWeight: 500,
                                    color: "rgba(255,255,255,0.82)", lineHeight: 1.75,
                                    margin: 0,
                                }}>
                                    {item.description}
                                </p>
                            </div>
                        </div>
                    ))}
                </div>

                {/* Offer highlight + CTA */}
                <div style={{
                    marginTop: "64px",
                    backgroundColor: "rgba(34,197,94,0.06)",
                    border: "1px solid rgba(34,197,94,0.22)",
                    borderRadius: "20px",
                    padding: "32px 40px",
                    textAlign: "center",
                    maxWidth: "700px",
                    width: "100%",
                    marginBottom: "40px",
                }}>
                    <p style={{
                        fontFamily: "var(--font-heading)",
                        fontSize: "22px", fontWeight: 800,
                        color: "#4ade80", margin: 0,
                        letterSpacing: "-0.01em",
                    }}>
                        All of this for ₹0 upfront. We only get paid when you make sales.
                    </p>
                </div>

                <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: "14px" }}>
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
