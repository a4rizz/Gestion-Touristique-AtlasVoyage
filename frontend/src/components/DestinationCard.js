/**
 * A single destination or package preview card.
 * Keeps the design consistent across the Destinations, Signature Journeys and
 * landing sections.
 *
 * Props
 *  - mediaSrc: image URL
 *  - countryLabel: short uppercase country name, e.g. "MOROCCO"
 *  - title: place name, e.g. "Marrakech"
 *  - rating: short line like "★ 4.9  ·  5 Days"
 *  - price: starting price line, e.g. "From $450"
 *  - badge: optional highlight line, e.g. "BESTSELLER  ·  PRIVATE JOURNEY"
 */
import React from "react";

export default function DestinationCard({
  mediaSrc,
  countryLabel,
  title,
  rating,
  price,
  badge,
}) {
  return (
    <article className="card" style={styles.wrap}>
      <img
        className="card__media"
        src={mediaSrc}
        alt={title}
        style={styles.image}
      />
      <div className="card__body" style={styles.body}>
        {badge && <span className="tag" style={styles.badge}>{badge}</span>}
        <span className="card__meta">{countryLabel}</span>
        <h2 className="card__title">{title}</h2>
        {rating && <p className="card__desc">{rating}</p>}
        <div style={styles.priceRow}>
          <span className="card__title" style={styles.price}>{price}</span>
        </div>
      </div>
    </article>
  );
}

const styles = {
  wrap: {},
  image: {
    objectFit: "cover",
  },
  body: {
    padding: "16px 20px 18px",
  },
  badge: {
    display: "block",
    marginBottom: "6px",
  },
  priceRow: {
    marginTop: "6px",
  },
  price: {
    fontSize: "15px",
  },
};
