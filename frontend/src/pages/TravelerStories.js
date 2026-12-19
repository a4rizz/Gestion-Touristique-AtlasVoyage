/**
 * AtlasVoyage Traveler Stories page.
 *
 * Trailing social-proof section with a rating banner and a grid of
 * traveler testimonials.
 */
import React from "react";

const STORIES = [
  {
    text: "The kind of trip you couldn't plan on your own. Our guide made Morocco feel like visiting an old friend.",
    author: "Sophie & James",
    detail: "A private journey through Morocco",
  },
  {
    text: "Every little detail was considered. Beautiful stays, incredible food, and time to simply be there.",
    author: "Olivia M.",
    detail: "A slow escape to the Greek islands",
  },
  {
    text: "We came home with more than photographs. The people we met were the real highlight of our journey.",
    author: "Daniel & Maya",
    detail: "Nine unforgettable days in Bali",
  },
];

export default function TravelerStories() {
  return (
    <section style={styles.wrap}>
      <span className="eyebrow">THE MEMORIES SAY IT ALL</span>
      <h1 style={styles.title}>A world of happy travelers</h1>
      <p style={styles.rating}>★★★★★  4.9/5 from our community of curious travelers</p>

      <div style={styles.grid}>
        {STORIES.map((item) => (
          <article style={styles.card} key={item.author}>
            <span style={styles.stars}>★★★★★</span>
            <p style={styles.quote}>&ldquo;{item.text}&rdquo;</p>
            <div style={styles.byLine}>
              <span style={styles.author}>{item.author}</span>
              <span style={styles.detail}>{item.detail}</span>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}

const styles = {
  wrap: {
    background: "#ffffff",
    padding: "40px 20px",
    maxWidth: "1400px",
    margin: "0 auto",
  },
  title: {
    fontSize: "42px",
    color: "#0f2942",
    fontWeight: 700,
    margin: "22px 0 0",
  },
  rating: {
    fontSize: "14px",
    color: "#65717c",
    margin: "10px 0 0",
  },
  grid: {
    display: "grid",
    gridTemplateColumns: "repeat(3, 1fr)",
    gap: "20px",
    marginTop: "32px",
  },
  card: {
    background: "#ffffff",
    border: "1px solid var(--color-rule)",
    borderRadius: "14px",
    padding: "24px 28px",
    display: "flex",
    flexDirection: "column",
    gap: "16px",
  },
  stars: {
    color: "#a74632",
    fontSize: "14px",
    letterSpacing: "2px",
  },
  quote: {
    fontSize: "22px",
    color: "#0f2942",
    lineHeight: 1.4,
    margin: "0 0 4px",
    fontStyle: "normal",
  },
  byLine: {
    display: "flex",
    flexDirection: "column",
    gap: "2px",
    marginTop: "4px",
  },
  author: {
    fontSize: "13px",
    color: "#0f2942",
    fontWeight: 600,
  },
  detail: {
    fontSize: "11px",
    color: "#65717c",
  },
};
