/**
 * AtlasVoyage Experiences page.
 *
 * Full-bleed image strip with the "More than a destination" framing copy.
 * Reuses the same brand voice as the landing, but on its own route.
 */
import React from "react";

export default function Experiences() {
  return (
    <section style={styles.wrap}>
      <span className="eyebrow">MORE THAN A DESTINATION</span>
      <h1 style={styles.title}>Don't just see it. Feel it.</h1>
      <p style={styles.intro}>
        Go beyond the guidebook, with experiences rooted in real connection.
      </p>

      <div style={styles.strip}>
        <img
          src="/assets/product/exp-1.png"
          alt="Mountain experience"
          style={styles.panel}
        />
        <img
          src="/assets/product/exp-2.png"
          alt="Coastal experience"
          style={styles.panel}
        />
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
    fontSize: "44px",
    color: "#0f2942",
    fontWeight: 700,
    margin: "22px 0 0",
    maxWidth: "1100px",
  },
  intro: {
    fontSize: "15px",
    color: "#65717c",
    margin: "16px 0 0",
    maxWidth: "900px",
  },
  strip: {
    display: "flex",
    gap: "20px",
    marginTop: "40px",
    flexWrap: "wrap",
  },
  panel: {
    flex: "1 1 0",
    minHeight: "390px",
    width: "100%",
    objectFit: "cover",
    borderRadius: "20px",
  },
};
