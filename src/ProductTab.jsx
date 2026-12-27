import Product from "./Product";

const PRODUCTS = [
  {
    id: "studio-headphones",
    title: "Studio ANC Headphones",
    category: "Audio",
    badge: "Bestseller",
    description: "Balanced wireless acoustics with hybrid noise cancellation and 48-hour battery.",
    price: 12999,
    mrp: 16999,
    rating: 4.8,
    icon: "headphones",
    swatches: [
      { name: "Cobalt", hex: "#2563eb" },
      { name: "Graphite", hex: "#334155" },
      { name: "Sage", hex: "#059669" },
    ],
  },
  {
    id: "chrono-smartwatch",
    title: "Pulse Chrono Watch",
    category: "Wearable",
    badge: "New Drop",
    description: "Crisp OLED dial with heart-rate tracking, GPS routes, and 7-day everyday power.",
    price: 8999,
    mrp: 11999,
    rating: 4.7,
    icon: "watch",
    swatches: [
      { name: "Teal", hex: "#0d9488" },
      { name: "Rose", hex: "#e11d48" },
      { name: "Slate", hex: "#475569" },
    ],
  },
  {
    id: "compact-camera",
    title: "Luma Snap Camera",
    category: "Creator",
    badge: "Limited",
    description: "Pocket-sized 4K vlog camera with fast autofocus, flip screen, and crisp low-light shots.",
    price: 29999,
    mrp: 35999,
    rating: 4.9,
    icon: "camera",
    swatches: [
      { name: "Amber", hex: "#d97706" },
      { name: "Indigo", hex: "#4f46e5" },
      { name: "Charcoal", hex: "#1e293b" },
    ],
  },
  {
    id: "mech-keyboard",
    title: "KeyFlow 75% Mechanical",
    category: "Desk Setup",
    badge: "Staff Pick",
    description: "Hot-swappable tactile switches with gasket mount acoustics and wireless tri-mode.",
    price: 6499,
    mrp: 8499,
    rating: 4.8,
    icon: "keyboard",
    swatches: [
      { name: "Violet", hex: "#7c3aed" },
      { name: "Ocean", hex: "#0284c7" },
      { name: "Forest", hex: "#059669" },
    ],
  },
  {
    id: "portable-speaker",
    title: "EchoCube Mini Speaker",
    category: "Audio",
    badge: "Compact",
    description: "360° room-filling sound in an IP67 splash-proof body designed for travel & desks.",
    price: 4499,
    mrp: 5999,
    rating: 4.6,
    icon: "speaker",
    swatches: [
      { name: "Coral", hex: "#e11d48" },
      { name: "Sky", hex: "#0ea5e9" },
      { name: "Emerald", hex: "#059669" },
    ],
  },
  {
    id: "creator-dock",
    title: "PodStudio USB Hub",
    category: "Accessory",
    badge: "Essential",
    description: "Minimal 8-in-1 aluminum desktop hub with 4K HDMI, SD reader, and 100W pass-through.",
    price: 3499,
    mrp: 4999,
    rating: 4.7,
    icon: "hub",
    swatches: [
      { name: "Steel", hex: "#475569" },
      { name: "Royal", hex: "#2563eb" },
      { name: "Copper", hex: "#c2410c" },
    ],
  },
];

function ProductTab({ showTree, wishlist, bag, onToggleLike, onAddToBag }) {
  return (
    <section className={`product-tab-wrap${showTree ? " show-tree" : ""}`} aria-label="Product showcase">
      {showTree && <span className="tree-label tree-label--tab">&lt;ProductTab /&gt;</span>}
      <div className="product-grid">
        {PRODUCTS.map((product) => (
          <Product
            key={product.id}
            {...product}
            liked={wishlist.includes(product.id)}
            inBag={Boolean(bag[product.id])}
            showTree={showTree}
            onToggleLike={() => onToggleLike(product.id, product.title)}
            onAddToBag={(colorName) => onAddToBag(product.id, product.title, colorName)}
          />
        ))}
      </div>
    </section>
  );
}

export default ProductTab;
