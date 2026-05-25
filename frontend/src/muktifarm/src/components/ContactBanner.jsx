import "../css/contact-banner.css";

export default function ContactBanner() {
  return (
    <section className="mf-page-banner mf-contact-banner">
      {/* Soft dark overlay gradient for text readability */}
      <div className="cb-overlay-gradient"></div>
      <div className="cb-sunlight-glow"></div>

      <div className="container mf-banner-content fade-up">
        <span className="mf-banner-kicker cb-kicker">Get in Touch</span>
        <h1 className="cb-heading">Visit Our Farm, Or Drop Us a Line</h1>
        <p>
          Come by for a peaceful farm visit, ask about daily delivery, or send
          us a message. Our gate is always open during farm hours.
        </p>
      </div>
    </section>
  );
}
