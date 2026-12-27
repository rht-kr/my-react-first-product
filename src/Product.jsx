import { useState } from "react";
import "./Product.css";

function ProductIcon({ type }) {
  if (type === "headphones") {
    return (
      <svg viewBox="0 0 120 120" fill="none" aria-hidden="true">
        <path d="M26 62 C26 36 40 20 60 20 C80 20 94 36 94 62" stroke="currentColor" strokeWidth="6" strokeLinecap="round" />
        <rect x="20" y="56" width="18" height="36" rx="9" fill="currentColor" fillOpacity="0.2" stroke="currentColor" strokeWidth="3.5" />
        <rect x="82" y="56" width="18" height="36" rx="9" fill="currentColor" fillOpacity="0.2" stroke="currentColor" strokeWidth="3.5" />
      </svg>
    );
  }
  if (type === "watch") {
    return (
      <svg viewBox="0 0 120 120" fill="none" aria-hidden="true">
        <rect x="46" y="12" width="28" height="20" rx="5" fill="currentColor" fillOpacity="0.18" stroke="currentColor" strokeWidth="2.5" />
        <rect x="46" y="88" width="28" height="20" rx="5" fill="currentColor" fillOpacity="0.18" stroke="currentColor" strokeWidth="2.5" />
        <rect x="34" y="30" width="52" height="60" rx="14" fill="#0f172a" stroke="currentColor" strokeWidth="3.5" />
        <path d="M60 46 V60 L70 66" stroke="currentColor" strokeWidth="3.5" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    );
  }
  if (type === "camera") {
    return (
      <svg viewBox="0 0 120 120" fill="none" aria-hidden="true">
        <path d="M42 36 L48 26 H72 L78 36" stroke="currentColor" strokeWidth="3" strokeLinejoin="round" />
        <rect x="18" y="36" width="84" height="54" rx="12" fill="currentColor" fillOpacity="0.14" stroke="currentColor" strokeWidth="3.5" />
        <circle cx="60" cy="63" r="18" fill="#ffffff" stroke="currentColor" strokeWidth="3.5" />
        <circle cx="60" cy="63" r="8" fill="currentColor" fillOpacity="0.3" stroke="currentColor" strokeWidth="2.5" />
      </svg>
    );
  }
  if (type === "keyboard") {
    return (
      <svg viewBox="0 0 120 120" fill="none" aria-hidden="true">
        <rect x="12" y="36" width="96" height="48" rx="10" fill="currentColor" fillOpacity="0.14" stroke="currentColor" strokeWidth="3.2" />
        <rect x="22" y="47" width="10" height="8" rx="2" fill="currentColor" />
        <rect x="37" y="47" width="10" height="8" rx="2" fill="currentColor" />
        <rect x="52" y="47" width="10" height="8" rx="2" fill="currentColor" />
        <rect x="67" y="47" width="10" height="8" rx="2" fill="currentColor" />
        <rect x="82" y="47" width="16" height="8" rx="2" fill="currentColor" />
        <rect x="22" y="62" width="14" height="8" rx="2" fill="currentColor" />
        <rect x="40" y="62" width="38" height="8" rx="2" fill="currentColor" />
        <rect x="82" y="62" width="16" height="8" rx="2" fill="currentColor" />
      </svg>
    );
  }
  if (type === "speaker") {
    return (
      <svg viewBox="0 0 120 120" fill="none" aria-hidden="true">
        <rect x="34" y="16" width="52" height="88" rx="14" fill="currentColor" fillOpacity="0.14" stroke="currentColor" strokeWidth="3.5" />
        <circle cx="60" cy="42" r="10" stroke="currentColor" strokeWidth="3" />
        <circle cx="60" cy="76" r="16" fill="currentColor" fillOpacity="0.18" stroke="currentColor" strokeWidth="3.5" />
        <circle cx="60" cy="76" r="5" fill="currentColor" />
      </svg>
    );
  }
  return (
    <svg viewBox="0 0 120 120" fill="none" aria-hidden="true">
      <rect x="28" y="20" width="64" height="80" rx="12" fill="currentColor" fillOpacity="0.14" stroke="currentColor" strokeWidth="3.5" />
      <rect x="38" y="32" width="44" height="36" rx="6" stroke="currentColor" strokeWidth="2.5" />
      <circle cx="60" cy="84" r="5" fill="currentColor" />
    </svg>
  );
}

const formatINR = (value) =>
  new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency: "INR",
    maximumFractionDigits: 0,
  }).format(value);

function Product({
  title,
  category,
  description,
  price,
  mrp,
  rating,
  badge,
  icon,
  swatches,
  liked,
  inBag,
  showTree,
  onToggleLike,
  onAddToBag,
}) {
  const [selectedColor, setSelectedColor] = useState(swatches[0].hex);
  const selectedName = swatches.find((s) => s.hex === selectedColor)?.name || "";

  return (
    <article
      className={`product-card${showTree ? " show-tree" : ""}`}
      style={{ "--swatch": selectedColor }}
    >
      {showTree && <span className="tree-label tree-label--card">&lt;Product /&gt;</span>}

      <div className="product-card__media">
        {badge && <span className="product-tag">{badge}</span>}
        <button
          type="button"
          className={`wish-btn${liked ? " is-liked" : ""}`}
          onClick={onToggleLike}
          aria-pressed={liked}
          aria-label={liked ? `Remove ${title} from wishlist` : `Save ${title} to wishlist`}
        >
          {liked ? "♥" : "♡"}
        </button>
        <div className="product-art">
          <ProductIcon type={icon} />
        </div>
      </div>

      <div className="product-card__body">
        <div className="product-card__meta">
          <span className="product-category">{category}</span>
          <span className="product-rating">★ {rating.toFixed(1)}</span>
        </div>

        <h2 className="product-card__title">{title}</h2>
        <p className="product-card__desc">{description}</p>

        <div className="swatch-row">
          <span className="swatch-label">Color: {selectedName}</span>
          {swatches.map((swatch) => (
            <button
              key={swatch.hex}
              type="button"
              className={`swatch${selectedColor === swatch.hex ? " is-selected" : ""}`}
              style={{ backgroundColor: swatch.hex }}
              onClick={() => setSelectedColor(swatch.hex)}
              title={swatch.name}
              aria-label={`Select ${swatch.name}`}
            />
          ))}
        </div>
      </div>

      <div className="product-card__footer">
        <div className="price-box">
          <strong>{formatINR(price)}</strong>
          {mrp > price && <span>{formatINR(mrp)}</span>}
        </div>
        <button
          type="button"
          className={`add-btn${inBag ? " is-added" : ""}`}
          onClick={() => onAddToBag(selectedName)}
        >
          {inBag ? "✓ Added" : "Add to Bag"}
        </button>
      </div>
    </article>
  );
}

export default Product;
