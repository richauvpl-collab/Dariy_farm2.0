import CowScene from "./CowScene";
import "../css/about-banner.css";



export default function AboutBanner() {
  return (
    <section className="mf-page-banner mf-about-banner">
      <CowScene variant="about" />
      <div className="container mf-banner-content">
        <span className="mf-banner-kicker">About Mukti</span>
        <h1>Our Story Begins With Pure Milk</h1>
        <p>
          Three generations of dairy care, healthy open fields, and a simple
          promise: milk should be fresh, traceable, and honestly made.
        </p>
      </div>
    </section>
  );
}
