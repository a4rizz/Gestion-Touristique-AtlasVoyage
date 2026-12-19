/**
 * AtlasVoyage page shell.
 * Wraps each routed page with the shared header, the page body from props,
 * and a consistent footer.
 */
import React from "react";
import AtlasHeader from "./Layout";

export default function PageShell({ children }) {
  return (
    <>
      <AtlasHeader />
      <main style={styles.main}>{children}</main>
      <footer style={styles.footer}>
        <div style={styles.footerInner}>
          <div style={styles.footerBrand}>
            <span style={styles.footerLogo}>AtlasVoyage</span>
            <p style={styles.footerTagline}>
              For the places that move you. For the people you meet along the way.
            </p>
            <p style={styles.footerTagline}>Thoughtful travel. Lasting connections.</p>
          </div>

          <div style={styles.footerLinks}>
            <div style={styles.linkGroup}>
              <span style={styles.linkGroupTitle}>Explore</span>
              <span>Destinations</span>
              <span>Experiences</span>
              <span>Packages</span>
              <span>Our story</span>
            </div>
            <div style={styles.linkGroup}>
              <span style={styles.linkGroupTitle}>We're here to help</span>
              <span>Contact us</span>
              <span>Travel FAQs</span>
              <span>Booking terms</span>
              <span>Privacy policy</span>
            </div>
          </div>

          <div style={styles.newsletter}>
            <p style={styles.newsletterTitle}>A little wanderlust, delivered.</p>
            <p style={styles.newsletterSub}>New places, stories, and journeys. In your inbox.</p>
            <div style={styles.newsletterForm}>
              <span style={styles.newsletterLabel}>Your email address</span>
              <span style={styles.newsletterButton}>Join &nbsp;→</span>
            </div>
            <p style={styles.newsletterLegal}>
              By subscribing, you agree to our privacy policy.
            </p>
          </div>
        </div>

        <div style={styles.footerBottom}>
          <p style={styles.footerCopy}>© 2026 AtlasVoyage. All rights reserved.</p>
          <p style={styles.footerSocial}>Instagram &nbsp;·&nbsp; Pinterest &nbsp;·&nbsp; Facebook</p>
        </div>
      </footer>
    </>
  );
}

const styles = {
  main: {
    minHeight: "80vh",
  },
  footer: {
    background: "var(--color-navy)",
    color: "#cad4dd",
    paddingTop: "40px",
  },
  footerInner: {
    maxWidth: "1400px",
    margin: "0 auto",
    padding: "0 20px 40px",
    display: "grid",
    gridTemplateColumns: "1fr 1fr 1fr",
    gap: "40px",
    alignItems: "start",
  },
  footerBrand: {
    display: "flex",
    flexDirection: "column",
    gap: "10px",
  },
  footerLogo: {
    fontSize: "28px",
    color: "#ffffff",
    fontWeight: 700,
    letterSpacing: "-0.02em",
  },
  footerTagline: {
    fontSize: "13px",
    color: "#cad4dd",
    margin: "4px 0 0",
  },
  footerLinks: {
    display: "flex",
    gap: "36px",
    flexWrap: "wrap",
  },
  linkGroup: {
    display: "flex",
    flexDirection: "column",
    gap: "6px",
    fontSize: "12px",
    color: "#cad4dd",
  },
  linkGroupTitle: {
    fontSize: "13px",
    color: "#ffffff",
    fontWeight: 600,
    marginBottom: "4px",
  },
  newsletter: {
    display: "flex",
    flexDirection: "column",
    gap: "10px",
  },
  newsletterTitle: {
    fontSize: "20px",
    color: "#ffffff",
    fontWeight: 600,
  },
  newsletterSub: {
    fontSize: "11px",
    color: "#cad4dd",
  },
  newsletterForm: {
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    background: "#203d55",
    borderRadius: "8px",
    padding: "10px 14px",
  },
  newsletterLabel: {
    fontSize: "11px",
    color: "#cad4dd",
  },
  newsletterButton: {
    fontSize: "11px",
    color: "#ffffff",
    fontWeight: 600,
  },
  newsletterLegal: {
    fontSize: "9px",
    color: "#cad4dd",
    margin: "0",
  },
  footerBottom: {
    maxWidth: "1400px",
    margin: "0 auto",
    padding: "20px 20px 0",
    display: "flex",
    justifyContent: "space-between",
    flexWrap: "wrap",
    gap: "8px",
  },
  footerCopy: {
    fontSize: "10px",
    color: "#cad4dd",
    margin: "0",
  },
  footerSocial: {
    fontSize: "11px",
    color: "#cad4dd",
    margin: "0",
  },
};
