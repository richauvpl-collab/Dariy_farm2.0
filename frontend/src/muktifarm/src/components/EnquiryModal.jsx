import { useEffect, useState } from "react";
import "../css/modal.css";

export default function EnquiryModal({ product, onClose }) {
  const [form, setForm] = useState({ quantity: "", phone: "", message: "" });
  const [errors, setErrors] = useState({});
  const [done, setDone] = useState(false);

  useEffect(() => {
    const onKey = (event) => event.key === "Escape" && onClose();
    document.addEventListener("keydown", onKey);
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = prevOverflow;
    };
  }, [onClose]);

  const update = (key) => (event) => setForm((prev) => ({ ...prev, [key]: event.target.value }));

  const validate = () => {
    const nextErrors = {};
    if (!form.quantity.trim() || !/^[1-9]\d*$/.test(form.quantity.trim())) nextErrors.quantity = "Enter a valid quantity";
    if (!/^\d{10}$/.test(form.phone.replace(/\D/g, ""))) nextErrors.phone = "Enter a valid 10-digit phone number";
    if (!form.message.trim()) nextErrors.message = "Please add a message";
    setErrors(nextErrors);
    return Object.keys(nextErrors).length === 0;
  };

  const submit = (event) => {
    event.preventDefault();
    if (!validate()) return;
    setDone(true);
    setForm({ quantity: "", phone: "", message: "" });
  };

  return (
    <div className="modal-backdrop" onClick={(event) => event.target === event.currentTarget && onClose()}>
      <div className="modal" role="dialog" aria-modal="true" aria-labelledby="enq-title">
        <button className="modal-close" type="button" onClick={onClose} aria-label="Close">×</button>

        {done ? (
          <div className="modal-success">
            <div className="check">✓</div>
            <h3>Enquiry Sent</h3>
            <p className="modal-sub">
              Thank you for your interest in {product}. Our team will contact you shortly.
            </p>
            <button type="button" className="btn-submit" onClick={onClose}>Close</button>
          </div>
        ) : (
          <>
            <div className="modal-header">
              <span className="pill">Product Enquiry</span>
              <h3 id="enq-title">Enquire about {product}</h3>
              <p className="modal-sub">
                Share your details and our team will reach out within a few hours.
              </p>
            </div>

            <form onSubmit={submit} noValidate>
              <div className="field">
                <label>Product Name</label>
                <input value={product} readOnly aria-label="Product Name" />
              </div>

              <div className="field-row">
                <div className="field">
                  <label>Quantity</label>
                  <input
                    type="number"
                    min="1"
                    value={form.quantity}
                    onChange={update("quantity")}
                    placeholder="Number of units"
                    required
                  />
                  {errors.quantity && <div className="err">{errors.quantity}</div>}
                </div>

                <div className="field">
                  <label>Phone Number</label>
                  <input
                    type="tel"
                    value={form.phone}
                    onChange={update("phone")}
                    placeholder="10-digit number"
                    inputMode="tel"
                    required
                  />
                  {errors.phone && <div className="err">{errors.phone}</div>}
                </div>
              </div>

              <div className="field">
                <label>Message</label>
                <textarea
                  rows="4"
                  value={form.message}
                  onChange={update("message")}
                  placeholder="Tell us your request"
                  required
                />
                {errors.message && <div className="err">{errors.message}</div>}
              </div>

              <div className="actions-row">
                <button type="button" className="btn-secondary" onClick={onClose}>Cancel</button>
                <button type="submit" className="btn-submit">Submit Enquiry</button>
              </div>
            </form>
          </>
        )}
      </div>
    </div>
  );
}
