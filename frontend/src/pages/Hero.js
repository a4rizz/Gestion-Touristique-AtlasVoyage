/**
 * AtlasVoyage landing hero.
 *
 * Top narrative section of the site: a short tagline, the main headline,
 * the intro paragraph, and the sticky search bar with destination, dates,
 * guests, and the "Explore" action.
 */
import React from "react";
import DestinationCard from "../components/DestinationCard";

export default function Hero() {
  return (
    <>
      {/* ---------- Hero narrative ---------- */}
      <section style={styles.heroBackground}>
        <div style={styles.heroContent}>
          <span style={styles.eyebrow}>GO FURTHER. FEEL CLOSER.</span>
          <h1 style={styles.headline}>Discover Hidden Gems &amp; Unforgettable Journeys</h1>
          <p style={styles.intro}>
            Extraordinary places. Genuine connections. Thoughtfully crafted journeys that stay with you long after you return.
          </p>
          <a href="/Destinations" style={styles.link}>Find your kind of adventure &nbsp;↗</a>
        </div>

        <div style={styles.postcard}>
          <span style={styles.postcardLabel}>POSTCARD FROM ITALY</span>
          <p style={styles.postcardTitle}>The timeless Amalfi Coast</p>
        </div>

        {/* ---------- Search bar ---------- */}
        <div style={styles.searchBar}>
          <div style={styles.searchField}>
            <span style={styles.searchLabel}>Destination</span>
            <span style={styles.searchPlaceholder}>Where would you like to go?</span>
          </div>
          <div style={styles.searchField}>
            <span style={styles.searchLabel}>Check-in / Check-out Dates</span>
            <span style={styles.searchPlaceholder}>Add your travel dates</span>
          </div>
          <div style={styles.searchField}>
            <span style={styles.searchLabel}>Guests</span>
            <span style={styles.searchPlaceholder}>2 travelers</span>
          </div>
          <button className="btn" style={styles.searchButton}>Explore &nbsp;↗</button>
        </div>
      </section>

      {/* ---------- Featured destinations ---------- */}
      <section className="section section--padded">
        <div style={styles.sectionWrap}>
          <span className="eyebrow">YOUR NEXT CHAPTER</span>

          <div style={styles.sectionHead}>
            <h2 style={styles.sectionTitle}>Places that move you</h2>
            <a href="/Destinations" style={styles.sectionLink}>Explore all destinations &nbsp;↗</a>
          </div>

          <div className="chips" style={styles.filterRow}>
            <span className="chip active">All</span>
            <span className="chip">Beach</span>
            <span className="chip">Desert</span>
            <span className="chip">Mountains</span>
            <span className="chip">Cultural</span>
          </div>

          <div style={styles.grid}>
            <DestinationCard
              mediaSrc="/assets/product/hero-1.png"
              countryLabel="MOROCCO"
              title="Marrakech"
              rating="★ 4.9  ·  5 Days"
              price="From $450"
            />
            <DestinationCard
              mediaSrc="/assets/product/hero-2.png"
              countryLabel="GREECE"
              title="Santorini"
              rating="★ 4.9  ·  7 Days"
              price="From $890"
            />
            <DestinationCard
              mediaSrc="/assets/product/hero-3.png"
              countryLabel="INDONESIA"
              title="Ubud"
              rating="★ 4.8  ·  6 Days"
              price="From $620"
            />
            <DestinationCard
              mediaSrc="/assets/product/hero-4.png"
              countryLabel="MOROCCO"
              title="The Sahara"
              rating="★ 5.0  ·  4 Days"
              price="From $540"
            />
          </div>
        </div>
      </section>
    </>
  );
}

const styles = {
  heroBackground: {
    position: "relative",
    background: "linear-gradient(180deg, #0f2942cc, #0f294212)",
    overflow: "hidden",
  },
  heroContent: {
    position: "relative",
    padding: "89px 120px 0",
    color: "#ffffff",
    maxWidth: "1400px",
    margin: "0 auto",
  },
  eyebrow: {
    fontSize: "11px",
    letterSpacing: "0.1em",
    marginRight: "530px",
    display: "block",
  },
  headline: {
    fontSize: "66px",
    lineHeight: 1.05,
    fontWeight: 700,
    width: "745px",
    margin: "22px 0 0",
  },
  intro: {
    fontSize: "17px",
    color: "#ffffff",
    width: "515px",
    marginTop: "22px",
    opacity: 0.9,
  },
  link: {
    fontSize: "13px",
    color: "#ffffff",
    marginTop: "22px",
    textDecoration: "underline",
    display: "inline-block",
  },
  postcard: {
    padding: "0 120px",
    marginTop: "80px",
  },
  postcardLabel: {
    fontSize: "10px",
    color: "#ffffff",
    opacity: 0.8,
  },
  postcardTitle: {
    fontSize: "20px",
    color: "#ffffff",
    margin: "4px 0 0",
  },
  searchBar: {
    position: "absolute",
    left: "0",
    right: "0",
    bottom: "32px",
    margin: "0 auto",
    width: "100%",
    maxWidth: "1400px",
    display: "flex",
    alignItems: "center",
    background: "#ffffff",
    borderRadius: "20px",
    padding: "16px 20px",
    gap: "22px",
    boxShadow: "0 10px 30px rgba(15, 41, 66, 0.1)",
  },
  searchField: {
    flex: "1 1 0",
    display: "flex",
    flexDirection: "column",
    gap: "4px",
  },
  searchLabel: {
    fontSize: "11px",
    color: "#65717c",
    letterSpacing: "0.04em",
    textTransform: "uppercase",
  },
  searchPlaceholder: {
    fontSize: "14px",
    color: "#0f2942",
  },
  searchButton: {
    minWidth: "120px",
    flexShrink: 0,
  },
  sectionWrap: {
    maxWidth: "1400px",
    margin: "0 auto",
    padding: "0 20px",
  },
  sectionHead: {
    display: "flex",
    justifyContent: "space-between",
    alignItems: "flex-start",
    marginTop: "28px",
    marginBottom: "24px",
  },
  sectionTitle: {
    fontSize: "42px",
    color: "#0f2942",
    fontWeight: 700,
    letterSpacing: "-0.01em",
  },
  sectionLink: {
    fontSize: "13px",
    color: "#0f2942",
    textDecoration: "underline",
    whiteSpace: "nowrap",
  },
  filterRow: {
    marginBottom: "32px",
  },
  grid: {
    display: "grid",
    gridTemplateColumns: "repeat(4, 1fr)",
    gap: "20px",
  },
};
