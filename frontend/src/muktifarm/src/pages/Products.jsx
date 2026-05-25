import ProductBanner from "../components/ProductBanner";
import ProductCard from "../components/ProductCard";
import "../css/products.css";
import milkImage from "../../assets/images/products/img-10.png";
import curdImage from "../../assets/images/products/img-11.png";
import paneerImage from "../../assets/images/products/img-12.png";
import cheeseImage from "../../assets/images/products/img-13.png";

const PRODUCTS = [
  { name: "Fresh Cow Milk", emoji: "Milk", description: "Hand-bottled within hours of milking. Creamy, naturally sweet and full of cream.", tags: ["Organic", "Glass Bottled", "Daily"], fresh: true, image: milkImage },
  { name: "Set Curd", emoji: "Curd", description: "Thick, slow-cultured curd made from full-cream milk using traditional methods.", tags: ["Probiotic", "No Additives"], image: curdImage },
  { name: "Farm Paneer", emoji: "Paneer", description: "Soft, fresh paneer made the same morning with just milk and lemon - nothing else.", tags: ["Fresh", "Soft Texture"], fresh: true, image: paneerImage },
  { name: "Farmhouse Cheese", emoji: "Cheese", description: "Aged in our cellar with a rich, earthy character. Perfect for boards and bakes.", tags: ["Aged", "Artisan"], image: cheeseImage },
  { name: "Cultured Butter", emoji: "Butter", description: "Hand-churned, lightly salted butter with the deep golden colour of pasture milk.", tags: ["Hand-churned"] },
  { name: "Ghee", emoji: "Ghee", description: "Slow-simmered bilona ghee with a nutty aroma straight from our kitchen.", tags: ["Bilona", "Aromatic"] },
  { name: "Buttermilk", emoji: "Lassi", description: "Light, refreshing buttermilk lightly spiced - cooling and gut-friendly.", tags: ["Fresh", "Daily"], fresh: true },
  { name: "Sweet Curd", emoji: "Sweet", description: "A traditional sweetened curd dessert, set in clay pots for an earthy aroma.", tags: ["Dessert", "Traditional"] },
];

export default function Products() {
  return (
    <>
      <ProductBanner />

      <section className="section">
        <div className="container">
          <div className="products-grid">
            {PRODUCTS.map((p) => (
              <ProductCard key={p.name} product={p} />
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
