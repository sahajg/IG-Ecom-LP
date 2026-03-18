import React from "react";
import { X, Check } from "lucide-react";

export function OldVsNew() {
    return (
        <section id="why-us" style={{ width: "100%", backgroundColor: "#080d1b", paddingTop: "100px", paddingBottom: "100px", borderTop: "1px solid #1e2a42" }}>
            <div className="section-inner">
                <h2 style={{
                    fontFamily: "var(--font-heading)", fontSize: "clamp(28px, 3.5vw, 48px)",
                    fontWeight: 900, color: "#ffffff", textAlign: "center",
                    letterSpacing: "-0.02em", marginBottom: "56px",
                }}>
                    Stop Leaving Money on the Table
                </h2>

                <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(300px, 1fr))", gap: "24px" }}>

                    {/* Before Davro */}
                    <div style={{
                        backgroundColor: "rgba(127,29,29,0.2)",
                        border: "1px solid rgba(239,68,68,0.25)",
                        borderTop: "3px solid rgba(239,68,68,0.6)",
                        borderRadius: "20px", padding: "40px",
                        boxShadow: "0 4px 24px rgba(0,0,0,0.3)",
                    }}>
                        <h3 style={{ fontFamily: "var(--font-heading)", fontSize: "24px", fontWeight: 800, color: "#f87171", marginBottom: "28px", letterSpacing: "-0.01em" }}>
                            Before Davro
                        </h3>
                        <ul style={{ display: "flex", flexDirection: "column", gap: "18px", listStyle: "none", padding: 0, margin: 0 }}>
                            {[
                                "CPMs rising every quarter while your margins shrink in lockstep",
                                "One algorithm update away from losing 30% of your revenue overnight",
                                "CAC climbing month over month with no sign of slowing down",
                                "Revenue has plateaued no matter how much more you spend on ads",
                                "100% dependent on Meta and Google with zero diversification",
                            ].map((item, idx) => (
                                <li key={idx} style={{ display: "flex", alignItems: "flex-start", gap: "12px" }}>
                                    <X style={{ width: "18px", height: "18px", color: "#f87171", flexShrink: 0, marginTop: "2px" }} strokeWidth={3} />
                                    <span style={{ fontSize: "16px", color: "rgba(254,202,202,0.85)", fontWeight: 500, lineHeight: 1.55 }}>{item}</span>
                                </li>
                            ))}
                        </ul>
                    </div>

                    {/* After Davro */}
                    <div style={{
                        backgroundColor: "rgba(6,78,59,0.2)",
                        border: "1px solid rgba(34,197,94,0.3)",
                        borderTop: "3px solid rgba(34,197,94,0.6)",
                        borderRadius: "20px", padding: "40px",
                        position: "relative", overflow: "hidden",
                        boxShadow: "0 0 50px -10px rgba(34,197,94,0.12), 0 4px 24px rgba(0,0,0,0.3)",
                    }}>
                        <div style={{
                            position: "absolute", top: 0, right: 0,
                            backgroundColor: "#22c55e",
                            color: "#000000", fontSize: "12px", fontWeight: 900,
                            padding: "6px 20px", borderBottomLeftRadius: "14px",
                            fontFamily: "var(--font-heading)", letterSpacing: "0.08em",
                        }}>
                            Recommended
                        </div>
                        <h3 style={{ fontFamily: "var(--font-heading)", fontSize: "24px", fontWeight: 800, color: "#4ade80", marginBottom: "28px", letterSpacing: "-0.01em" }}>
                            After Davro
                        </h3>
                        <ul style={{ display: "flex", flexDirection: "column", gap: "18px", listStyle: "none", padding: 0, margin: 0 }}>
                            {[
                                "A brand-new revenue channel that doesn't depend on ad spend",
                                "Lower blended CAC as influencer-driven sales compound over time",
                                "Growth that builds on itself because every creator partnership stacks",
                                "A done-for-you system that runs without pulling you away from your business",
                                "A brand built on trust and credibility, not just paid impressions",
                            ].map((item, idx) => (
                                <li key={idx} style={{ display: "flex", alignItems: "flex-start", gap: "12px" }}>
                                    <Check style={{ width: "18px", height: "18px", color: "#4ade80", flexShrink: 0, marginTop: "2px" }} strokeWidth={3} />
                                    <span style={{ fontSize: "16px", color: "#ffffff", fontWeight: 600, lineHeight: 1.55 }}>{item}</span>
                                </li>
                            ))}
                        </ul>
                    </div>

                </div>
            </div>
        </section>
    );
}
