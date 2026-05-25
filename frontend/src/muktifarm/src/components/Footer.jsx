import { Link } from "react-router-dom";

export default function Footer() {
  return (
    <footer className="site-footer">
      <div className="container footer-top">
        <div className="footer-brand">
          <span className="brand-mark">M</span>
          <div>
            <strong>Mukti Dairy Farm</strong>
            <p>Pure dairy, delivered daily from our family pastures.</p>
          </div>
        </div>
        <div className="footer-col">
          <h4>Products</h4>
          <ul>
            <li>Fresh Milk</li>
            <li>Set Curd</li>
            <li>Paneer</li>
            <li>Cheese</li>
          </ul>
        </div>
        <div className="footer-col">
          <h4>Company</h4>
          <ul>
            <li><Link to="/about">About Us</Link></li>
            <li><Link to="/products">Products</Link></li>
            <li><Link to="/contact">Contact</Link></li>
          </ul>
        </div>
        <div className="footer-col">
          <h4>Contact</h4>
          <p>📍 Village Road, Mukti Nagar</p>
          <p>📞 +91 98765 43210</p>
          <p>✉ hello@muktidairy.farm</p>
        </div>
      </div>
      <div className="footer-bottom">
        © {new Date().getFullYear()} Mukti Dairy Farm. Farm-fresh dairy with premium care.
      </div>
    </footer>
  );
}
