/**
 * AtlasVoyage Plan Your Journey page.
 *
 * Two-part section: a simple FAQ block and a dark call-to-action block with
 * the primary "Plan My Trip" button.
 */
import React from "react";

const FAQS = [
  {
    q: "Can I tailor a journey to my interests?",
    a:
      "Absolutely. Every private journey can be shaped around your pace, passions, and preferred places to stay.",
  },
  {
    q: "What's included in my trip?",
    a:
      "Your itinerary clearly lists stays, experiences, transfers, and meals, so you know exactly what to expect.",
  },
  {
    q: "What if my travel plans change?",
    a:
      "Your specialist will walk you through the flexible options and cancellation terms for your chosen journey.",
  },
];

export default function PlanYourJourney() {
  return (
    <>
      <section style={styles.light}>
        <div style={styles.lightInner}>
          <div style={styles.left}>
            <span className="eyebrow">A LITTLE PEACE OF MIND</span>
            <h1 style={styles.title}>Good questions.<br />Honest answers.</h1>
            <p style={styles.sub}>Our travel specialists are always happy to help.</p>
          </div>

          <div style={styles.faqs}>
            {FAQS.map((item) => (
              <div key={item.q} style={styles.faq}>
                <p style={styles.question}>{item.q}</p>
                <p style={styles.answer}>{item.a}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section style={styles.dark}>
        <div style={styles.darkInner}>
          <div style={styles.darkCopy}>
            <span style={styles.darkEyebrow}>MADE FOR THE WAY YOU TRAVEL</span>
            <h2 style={styles.darkTitle}>Your next great story<br />starts with a conversation.</h2>
            <p style={styles.darkSub}>Tell us what you dream of. We'll take care of the details.</p>
          </div>

          <div style={styles.darkAction}>
            <a href="/PlanYourJourney" className="btn" style={styles.primaryButton}>Plan My Trip &nbsp;↗</a>
            <p style={styles.darkNote}>No obligation. Just inspiration.</p>
          </div>
        </div>
      </section>
    </>
  );
}

const styles = {
  light: {
    background: "#ffffff",
    padding: "38px 20px",
    maxWidth: "1400px",
    margin: "0 auto",
  },
  lightInner: {
    display: "flex",
    gap: "40px",
    alignItems: "flex-start",
    flexWrap: "wrap",
    paddingBottom: "56px",
  },
  left: {
    flex: "0 0 280px",
    display: "flex",
    flexDirection: "column",
    gap: "16px",
  },
  title: {
    fontSize: "38px",
    color: "#0f2942",
    fontWeight: 700,
    lineHeight: 1.15,
    margin: "0",
  },
  sub: {
    fontSize: "14px",
    color: "#65717c",
    margin: "0",
  },
  faqs: {
    flex: "1 1 360px",
    display: "flex",
    flexDirection: "column",
    gap: "20px",
  },
  faq: {
    paddingBottom: "20px",
    borderBottom: "1px solid var(--color-rule)",
  },
  question: {
    fontSize: "17px",
    color: "#0f2942",
    fontWeight: 600,
    margin: "0 0 6px",
  },
  answer: {
    fontSize: "13px",
    color: "#65717c",
    margin: "0",
    lineHeight: 1.5,
  },
  dark: {
    background: "#0f2942",
    color: "#ffffff",
    padding: "36px 20px",
  },
  darkInner: {
    maxWidth: "1400px",
    margin: "0 auto",
    display: "flex",
    gap: "30px",
    alignItems: "center",
    flexWrap: "wrap",
  },
  darkCopy: {
    flex: "1 1 420px",
    display: "flex",
    flexDirection: "column",
    gap: "16px",
  },
  darkEyebrow: {
    color: "#efb29e",
    fontSize: "10px",
    letterSpacing: "0.1em",
    textTransform: "uppercase",
  },
  darkTitle: {
    fontSize: "42px",
    color: "#ffffff",
    fontWeight: 700,
    lineHeight: 1.15,
    width: "492px",
    margin: "0",
  },
  darkSub: {
    fontSize: "13px",
    color: "#d2dce2",
    margin: "0",
  },
  darkAction: {
    flex: "0 0 270px",
    display: "flex",
    flexDirection: "column",
    gap: "10px",
    alignItems: "flex-start",
  },
  primaryButton: {
    width: "100%",
    textAlign: "left",
    padding: "15px 18px",
  },
  darkNote: {
    fontSize: "11px",
    color: "#d2dce2",
    margin: "0",
  },
};
