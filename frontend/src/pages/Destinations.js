/**
 * AtlasVoyage Destinations page.
 *
 * Standalone route page for browsing destinations. Reuses the same design
 * as the landing cards, but lives on its own page so the full site is
 * navigable.
 */
import React from "react";
import DestinationCard from "../components/DestinationCard";

const CARDS = [
  {
    mediaSrc: "/assets/product/dest-1.png",
    countryLabel: "MOROCCO",
    title: "Marrakech",
    rating: "★ 4.9  ·  5 Days",
    price: "From $450",
  },
  {
    mediaSrc: "/assets/product/dest-2.png",
    countryLabel: "GREECE",
    title: "Santorini",
    rating: "★ 4.9  ·  7 Days",
    price: "From $890",
  },
  {
    mediaSrc: "/assets/product/dest-3.png",
    countryLabel: "INDONESIA",
    title: "Ubud",
    rating: "★ 4.8  ·  6 Days",
    price: "From $620",
  },
  {
    mediaSrc: "/assets/product/dest-4.png",
    countryLabel: "MOROCCO",
    title: "The Sahara",
    rating: "★ 5.0  ·  4 Days",
    price: "From $540",
  },
];

export default function Destinations() {
  return (
    <section style={styles.wrap}>
      <span className="eyebrow">YOUR NEXT CHAPTER</span>

      <div style={styles.headRow}>
        <h1 style={styles.title}>Places that move you</h1>
        <a href="/Destinations" style={styles.link}>Explore all destinations &nbsp;↗</a>
      </div>

      <div className="chips">
        <span className="chip active">All</span>
        <span className="chip">Beach</span>
        <span className="chip">Desert</span>
        <span className="chip">Mountains</span>
        <span className="chip">Cultural</span>
      </div>

      <div style={styles.grid}>
        {CARDS.map((card) => (
          <DestinationCard key={card.title} {...card} />
        ))}
      </div>
    </section>
  );
}

const styles = {
  wrap: {
    padding: "38px 20px",
    maxWidth: "1400px",
    margin: "0 auto",
  },
  headRow: {
    display: "flex",
    justifyContent: "space-between",
    alignItems: "flex-start",
    marginTop: "28px",
    marginBottom: "24px",
    gap: "24px",
    flexWrap: "wrap",
  },
  title: {
    fontSize: "42px",
    color: "#0f2942",
    fontWeight: 700,
    letterSpacing: "-0.01em",
    margin: "0",
  },
  link: {
    fontSize: "13px",
    color: "#0f2942",
    textDecoration: "underline",
    whiteSpace: "nowrap",
    flexShrink: 0,
  },
  grid: {
    display: "grid",
    gridTemplateColumns: "repeat(4, 1fr)",
    gap: "20px",
    marginTop: "8px",
  },
};
