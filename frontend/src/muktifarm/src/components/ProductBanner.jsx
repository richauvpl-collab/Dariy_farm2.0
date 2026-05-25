import { Link } from "react-router-dom";
import "../css/product-banner.css";

export default function ProductBanner() {
  return (
    <section className="premium-product-banner">
      {/* Base Background & Soft Organic Gradients */}
      <div className="pb-base-bg"></div>
      <div className="pb-soft-gradient"></div>

      {/* Aesthetic Dairy Product Visuals (Right-side layered composition) */}
      <div className="pb-dairy-composition">
        <div className="dairy-item dairy-milk floating-slow"></div>
        <div className="dairy-item dairy-cheese floating-medium"></div>
        <div className="dairy-item dairy-curd floating-fast"></div>
        <div className="pb-glass-flare"></div>
      </div>

      <div className="container pb-container">
        <div className="pb-minimal-content fade-up">
          <div className="pb-badge">
            <span className="pb-badge-dot"></span>
            Premium Farm Fresh
          </div>
          
          <h1 className="pb-heading">
            Pure Dairy.<br/> Beautifully Crafted.
          </h1>
          
          <p className="pb-description">
            Discover our artisanal range of fresh milk, aged cheeses, paneer, and creamy butter. Ethically raised and organically crafted for the modern table.
          </p>
          
          <div className="pb-actions">
            <Link to="/products" className="pb-btn pb-btn-primary">View Collection</Link>
          </div>
        </div>

        {/* Minimal floating decorative badges for premium feel */}
        <div className="pb-glass-badge glass-1 fade-up-delay">
          <span>🌿 100% Organic</span>
        </div>
        <div className="pb-glass-badge glass-2 fade-up-delay">
          <span>✨ Handcrafted Daily</span>
        </div>
      </div>
    </section>
  );
}
