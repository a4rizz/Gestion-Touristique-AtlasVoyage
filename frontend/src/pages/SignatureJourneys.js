/**
 * AtlasVoyage Signature Journeys page.
 *
 * Standalone packages page with the "Expertly crafted, entirely yours" section.
 * Each card shows an image, a badge, title, itinerary, length, and price.
 */
import React from "react";

const PACKAGES = [
  {
    mediaSrc: "/assets/product/pkg-1.png",
    countryLabel: "BESTSELLER  ·  PRIVATE JOURNEY",
    title: "Morocco, beyond the ordinary",
    rating: "Marrakech · Atlas Mountains · Sahara",
    price: "From $1,450 / person",
    detailLabel: "8 days / 7 nights   ·   Handpicked stays",
  },
  {
    mediaSrc: "/assets/product/pkg-2.png",
    countryLabel: "SMALL GROUP  ·  CULTURAL ESCAPE",
    title: "The art of slow island living",
    rating: "Athens · Santorini · Naxos",
    price: "From $2,190 / person",
    detailLabel: "10 days / 9 nights   ·   Handpicked stays",
  },
  {
    mediaSrc: "/assets/product/pkg-3.png",
    countryLabel: "SMALL GROUP  ·  CULTURAL ESCAPE",
    title: "Bali, in perfect balance",
    rating: "Ubud · Sidemen · Uluwatu",
    price: "From $1,780 / person",
    detailLabel: "9 days / 8 nights   ·   Handpicked stays",
  },
];

export default function SignatureJourneys() {
  return (
    <section style={styles.wrap}>
      <span className="eyebrow">EXPERTLY CRAFTED, ENTIRELY YOURS</span>

      <div style={styles.headRow}>
        <h1 style={styles.title}>Your journey, beautifully arranged</h1>
        <a href="/SignatureJourneys" style={styles.link}>View all packages &nbsp;↗</a>
      </div>

      <div style={styles.grid}>
        {PACKAGES.map((pkg) => (
          <article className="card" key={pkg.title} style={styles.card}>
            <img
              className="card__media"
              src={pkg.mediaSrc}
              alt={pkg.title}
              style={styles.image}
            />
            <div className="card__body">
              <span className="tag">{pkg.countryLabel}</span>
              <h2 className="card__title" style={{ width: "250px" }}>{pkg.title}</h2>
              <p className="card__desc">{pkg.rating}</p>
              <p className="card__desc" style={{ fontSize: "11px" }}>{pkg.detailLabel}</p>
              <div style={styles.priceRow}>
                <span style={styles.price}>{pkg.price}</span>
                <a href="/PlanYourJourney" style={styles.detail}>Details &nbsp;↗</a>
              </div>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}

const styles = {
  wrap: {
    background: "var(--color-sand)",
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
    gridTemplateColumns: "repeat(3, 1fr)",
    gap: "20px",
  },
  card: {},
  image: {
    aspectRatio: "3 / 2",
    objectFit: "cover",
    width: "100%",
  },
  priceRow: {
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    marginTop: "14px",
    paddingTop: "10px",
    borderTop: "1px solid var(--color-rule)",
  },
  price: {
    fontSize: "12px",
    color: "#0f2942",
    fontWeight: 600,
  },
  detail: {
    fontSize: "12px",
    color: "#0f2942",
    textDecoration: "underline",
    fontWeight: 600,
  },
};
