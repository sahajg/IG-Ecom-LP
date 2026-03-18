"use client";
import React, { useState } from "react";
import { ChevronRight } from "lucide-react";

const faqs = [
    {
        question: "We've never done influencer marketing before. Is that a problem?",
        answer: "Not at all, as that is exactly who we built this for. Most of our clients are paid ads operators who've never run an influencer campaign. We handle the entire process end to end. You don't need to know anything about influencer marketing to get results.",
    },
    {
        question: "How does Davro make money if there's no upfront fee?",
        answer: "We operate on a pure revenue share basis. When influencer-driven campaigns generate sales for your brand, we take a percentage of that revenue. If we don't generate sales, we don't get paid. Our incentives are fully aligned with yours.",
    },
    {
        question: "How do you find the right influencers for my brand?",
        answer: "We start with a deep audit of your brand, products, margins, and target customer. From there, we research and vet influencers based on audience demographics, engagement quality, content style, and niche relevance. Every creator we bring to the table has been selected for a specific reason, rather than being pulled from a generic database.",
    },
    {
        question: "What if it doesn't work?",
        answer: "Then you've paid nothing. That's the whole point of the revenue share model. We absorb the risk. We don't get paid unless you make sales, which means we're as invested in the result as you are.",
    },
    {
        question: "How long does it take to see results?",
        answer: "Most clients see their first influencer campaigns go live within 30 to 45 days of onboarding. Revenue typically follows within 60 to 90 days, depending on your product, price point, and the creators we activate. This is not an overnight play, but rather a compounding channel that gets stronger over time.",
    },
    {
        question: "Do I need a big budget to get started?",
        answer: "No. Since there's no retainer or upfront fee, your only cost is the revenue share on actual sales generated. You'll need budget for influencer fees (which we negotiate to protect your margins), but you don't need a massive war chest to start. We structure deals to be ROI-positive from day one.",
    },
    {
        question: "How is this different from just hiring someone in-house?",
        answer: "An in-house hire costs you a fixed salary, benefits, and months of ramp up time, yet provides no guarantee of results. We bring a tested system, existing relationships, and over three years of negotiation experience from day one. And you pay nothing unless we deliver revenue. There's no in-house hire that works on those terms.",
    },
    {
        question: "Is there a long-term contract or lock-in?",
        answer: "No. We don't lock you into long term contracts. We work on a monthly basis because we believe the results should be the reason you stay, not a contract clause. If we're not delivering, you can walk away.",
    },
];

export function FAQ() {
    const [openIndex, setOpenIndex] = useState<number | null>(null);

    const toggle = (idx: number) => {
        setOpenIndex(openIndex === idx ? null : idx);
    };

    return (
        <section id="faqs" style={{ width: "100%", backgroundColor: "#050a17", paddingTop: "100px", paddingBottom: "100px", borderTop: "1px solid #1e2a42" }}>
            <div className="section-inner" style={{ display: "grid", gridTemplateColumns: "1fr 1.6fr", gap: "80px", alignItems: "start" }}>

                {/* Left: Heading */}
                <div style={{ position: "sticky", top: "100px" }}>
                    <h2 style={{
                        fontFamily: "var(--font-heading)",
                        fontSize: "clamp(36px, 4vw, 56px)",
                        fontWeight: 900,
                        color: "#ffffff",
                        lineHeight: 1.1,
                        letterSpacing: "-0.03em",
                        margin: 0,
                    }}>
                        Frequently<br />Asked<br />Questions
                    </h2>
                    <div style={{ width: "48px", height: "3px", backgroundColor: "#22c55e", borderRadius: "2px", marginTop: "24px" }} />
                </div>

                {/* Right: Accordion */}
                <div style={{ display: "flex", flexDirection: "column", gap: "0" }}>
                    {faqs.map((faq, idx) => {
                        const isOpen = openIndex === idx;
                        return (
                            <div
                                key={idx}
                                style={{
                                    borderRadius: "10px",
                                    border: `1px solid ${isOpen ? "rgba(34,197,94,0.35)" : "#1e2a42"}`,
                                    marginBottom: "10px",
                                    backgroundColor: isOpen ? "rgba(34,197,94,0.05)" : "#0e1629",
                                    overflow: "hidden",
                                    transition: "border-color 0.2s ease, background-color 0.2s ease",
                                }}
                            >
                                {/* Question row */}
                                <button
                                    onClick={() => toggle(idx)}
                                    style={{
                                        width: "100%",
                                        display: "flex",
                                        alignItems: "center",
                                        justifyContent: "space-between",
                                        padding: "20px 24px",
                                        background: "none",
                                        border: "none",
                                        cursor: "pointer",
                                        textAlign: "left",
                                        gap: "16px",
                                    }}
                                >
                                    <span style={{
                                        fontSize: "16px",
                                        fontWeight: 600,
                                        color: isOpen ? "#ffffff" : "rgba(255,255,255,0.85)",
                                        lineHeight: 1.4,
                                        flex: 1,
                                    }}>
                                        {faq.question}
                                    </span>
                                    <ChevronRight
                                        style={{
                                            width: "18px", height: "18px",
                                            color: isOpen ? "#22c55e" : "#6b7fa0",
                                            flexShrink: 0,
                                            transform: isOpen ? "rotate(90deg)" : "rotate(0deg)",
                                            transition: "transform 0.25s ease, color 0.2s ease",
                                        }}
                                    />
                                </button>

                                {/* Answer: shown when open */}
                                {isOpen && (
                                    <div style={{ padding: "0 24px 22px 24px" }}>
                                        <p style={{
                                            fontSize: "15px",
                                            fontWeight: 500,
                                            color: "rgba(255,255,255,0.88)",
                                            lineHeight: 1.75,
                                            margin: 0,
                                        }}>
                                            {faq.answer}
                                        </p>
                                    </div>
                                )}
                            </div>
                        );
                    })}
                </div>

            </div>
        </section>
    );
}
