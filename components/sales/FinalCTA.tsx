import React from "react";

export function FinalCTA() {
    return (
        <section style={{ width: "100%", backgroundColor: "#080d1b", paddingTop: "120px", paddingBottom: "120px", textAlign: "center", position: "relative", overflow: "hidden", borderTop: "1px solid #1e2a42" }}>
            <div style={{
                position: "absolute", bottom: 0, left: "50%", transform: "translateX(-50%)",
                width: "800px", height: "300px",
                background: "radial-gradient(circle at center, rgba(34,197,94,0.05) 0%, transparent 70%)",
                filter: "blur(60px)", pointerEvents: "none",
            }} />

            <div className="section-inner">
                <h2 style={{
                    fontFamily: "var(--font-heading)",
                    fontSize: "clamp(32px, 5vw, 62px)",
                    fontWeight: 900,
                    lineHeight: 1.2,
                    letterSpacing: "-0.02em",
                    color: "#ffffff",
                    maxWidth: "900px",
                    margin: "0 auto 24px",
                }}>
                    Your Next ₹10L in Monthly Revenue Isn't Coming From Another Ad Campaign
                </h2>

                <p style={{ fontSize: "1.2rem", fontWeight: 500, color: "rgba(255,255,255,0.65)", maxWidth: "700px", margin: "0 auto 48px", lineHeight: 1.65 }}>
                    One call. No commitment. We'll show you exactly how we'd build your influencer system so you can decide if it's worth pursuing.
                </p>

                <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: "16px" }}>
                    <button className="btn-cta" style={{
                        backgroundColor: "#22c55e", color: "#000000",
                        fontSize: "22px", fontWeight: 900,
                        fontFamily: "var(--font-heading)",
                        padding: "24px 72px", borderRadius: "14px", border: "none",
                        boxShadow: "0 20px 40px -10px rgba(34,197,94,0.4)",
                        letterSpacing: "-0.01em",
                    }}>
                        Book a Free Call With Davro
                    </button>
                    <p style={{ fontSize: "14px", color: "#64748B", fontWeight: 600, letterSpacing: "0.05em" }}>
                        No retainer. No upfront fee. We only win when you win.
                    </p>
                </div>
            </div>
        </section>
    );
}
