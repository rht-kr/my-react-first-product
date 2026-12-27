import { useState } from "react";
import ProductTab from "./ProductTab";
import "./App.css";

function App() {
  const [showTree, setShowTree] = useState(false);
  const [wishlist, setWishlist] = useState([]);
  const [bag, setBag] = useState({});
  const [toast, setToast] = useState("");

  const notify = (message) => {
    setToast(message);
    window.setTimeout(() => {
      setToast((current) => (current === message ? "" : current));
    }, 2000);
  };

  const handleToggleLike = (id, title) => {
    setWishlist((prev) => {
      const exists = prev.includes(id);
      notify(exists ? `Removed ${title} from saved` : `Saved ${title} to wishlist`);
      return exists ? prev.filter((item) => item !== id) : [...prev, id];
    });
  };

  const handleAddToBag = (id, title, colorName) => {
    setBag((prev) => ({ ...prev, [id]: (prev[id] || 0) + 1 }));
    notify(`Added ${title} (${colorName}) to bag`);
  };

  const bagCount = Object.values(bag).reduce((sum, qty) => sum + qty, 0);

  return (
    <div className={`page-shell${showTree ? " show-tree" : ""}`}>
      {showTree && <span className="tree-label tree-label--app">&lt;App /&gt;</span>}

      <header className="hero">
        <div className="hero__brand">
          <div className="brand-mark" aria-hidden="true">
            UI
          </div>
          <div>
            <span className="eyebrow">REACT COMPONENT ARCHITECTURE</span>
            <h1>My First React Product</h1>
            <p>
              Structuring clean, reusable <code>&lt;Product /&gt;</code> cards inside{" "}
              <code>&lt;ProductTab /&gt;</code> with live color swatches, wishlist, and bag state.
            </p>
          </div>
        </div>

        <div className="hero__actions">
          <button
            type="button"
            className={`pill-btn${showTree ? " is-active" : ""}`}
            onClick={() => setShowTree((prev) => !prev)}
            aria-pressed={showTree}
          >
            {showTree ? "Hide Component Tree" : "Inspect Component Tree"}
          </button>

          <div className="pill-btn" aria-label={`Saved items: ${wishlist.length}`}>
            <span>Saved</span>
            <span className="counter-chip counter-chip--heart">{wishlist.length}</span>
          </div>

          <div className="pill-btn" aria-label={`Items in bag: ${bagCount}`}>
            <span>Bag</span>
            <span className="counter-chip">{bagCount}</span>
          </div>
        </div>
      </header>

      {showTree && (
        <div className="tree-legend" role="note">
          <span>Component Hierarchy:</span>
          <span className="tree-pill tree-pill--app">&lt;App /&gt;</span>
          <span>→</span>
          <span className="tree-pill tree-pill--tab">&lt;ProductTab /&gt;</span>
          <span>→</span>
          <span className="tree-pill tree-pill--card">&lt;Product /&gt; × 6</span>
        </div>
      )}

      <ProductTab
        showTree={showTree}
        wishlist={wishlist}
        bag={bag}
        onToggleLike={handleToggleLike}
        onAddToBag={handleAddToBag}
      />

      <footer className="page-footer">
        <p>
          Built with React 19 &amp; Vite by{" "}
          <a href="https://professional-portfolio-one-mauve.vercel.app" target="_blank" rel="noreferrer">
            Rohit Kumar
          </a>
        </p>
        <p>
          <a href="https://github.com/rht-kr/my-react-first-product" target="_blank" rel="noreferrer">
            View Source on GitHub
          </a>
        </p>
      </footer>

      {toast && (
        <div className="toast" role="status" aria-live="polite">
          {toast}
        </div>
      )}
    </div>
  );
}

export default App;
