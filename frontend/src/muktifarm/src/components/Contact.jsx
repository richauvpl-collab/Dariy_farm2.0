import { useState } from "react";
import contactImage from "../../assets/images/contact/img-1.jpg";

export default function Contact() {
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (event) => {
    event.preventDefault();
    setSubmitted(true);
  };

  return (
    <section className="section contact-section">
      <div className="container contact-grid">
        <div className="contact-copy">
          <p className="eyebrow">Get in touch</p>
          <h2>Questions or farm visits? We’re happy to help.</h2>
          <p>
            Send us a message and our team will respond quickly. Whether you need product details, delivery
            scheduling, or farm tour information, we’re here for you.
          </p>
          <div className="contact-image">
            <img src={contactImage} alt="Contact the farm" />
          </div>
          <div className="contact-details">
            <div>
              <strong>Address</strong>
              <p>Village Road, Mukti Nagar</p>
            </div>
            <div>
              <strong>Phone</strong>
              <p>+91 98765 43210</p>
            </div>
            <div>
              <strong>Email</strong>
              <p>hello@muktidairy.farm</p>
            </div>
          </div>
        </div>
        <div className="contact-form-card">
          <form onSubmit={handleSubmit} className="contact-form">
            <div className="form-row">
              <label htmlFor="name">Your name</label>
              <input id="name" name="name" type="text" placeholder="Enter your name" required />
            </div>
            <div className="form-row">
              <label htmlFor="email">Email address</label>
              <input id="email" name="email" type="email" placeholder="Enter your email" required />
            </div>
            <div className="form-row">
              <label htmlFor="message">Message</label>
              <textarea id="message" name="message" rows="5" placeholder="What can we help with?" required></textarea>
            </div>
            <button type="submit" className="btn btn-primary form-submit">
              Send message
            </button>
            {submitted && <p className="form-success">Thanks! We’ll be in touch soon.</p>}
          </form>
        </div>
      </div>
    </section>
  );
}
