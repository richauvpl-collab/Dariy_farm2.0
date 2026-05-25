import "../css/products.css";
import defaultProductImage from "../../assets/images/bar.png";

const productVisuals = {
  "Fresh Cow Milk": { label: "Milk", fill: "#f7f9f0", accent: "#547d4c", shape: "bottle" },
  "Set Curd": { label: "Curd", fill: "#fbf7ed", accent: "#8b8a5b", shape: "bowl" },
  "Farm Paneer": { label: "Paneer", fill: "#fbf7ee", accent: "#7a7b54", shape: "cubes" },
  "Farmhouse Cheese": { label: "Cheese", fill: "#f6efe1", accent: "#736146", shape: "wedge" },
  "Cultured Butter": { label: "Butter", fill: "#fbf1d8", accent: "#b28f44", shape: "butter" },
  "Ghee": { label: "Ghee", fill: "#faf0d1", accent: "#9c7a40", shape: "jar" },
  "Buttermilk": { label: "Lassi", fill: "#f4f9f0", accent: "#5c8b65", shape: "glass" },
  "Sweet Curd": { label: "Sweet", fill: "#fff2e3", accent: "#a47e59", shape: "pot" },
};

export default function ProductCard({ product }) {
  const visuals = productVisuals[product.name] || {
    label: "Dairy",
    fill: "#f2f7ef",
    accent: "#9fd6a8",
    shape: "bottle",
  };

  return (
    <article className="product-card" style={{ "--card-fill": visuals.fill, "--card-accent": visuals.accent }}>
      <div className="product-thumb">
        <span className={`product-badge ${product.fresh ? "fresh" : "organic"}`}>
          {product.fresh ? "Fresh" : "Organic"}
        </span>
        <span className="product-chip">{visuals.label}</span>
        <span className={`product-shape product-shape--${visuals.shape}`} />
        <img className="product-image" src={product.image || defaultProductImage} alt={product.name} loading="lazy" />
      </div>
      <div className="product-body">
        <h3>{product.name}</h3>
        <p>{product.description}</p>
        <div className="product-tags">
          {product.tags.map((t) => (
            <span key={t} className="product-tag">{t}</span>
          ))}
        </div>
      </div>
    </article>
  );
}
