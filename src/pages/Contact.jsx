import { useState } from 'react';
import PageHero from '../components/PageHero.jsx';
import { hotel, faqs } from '../data.js';

function Contact() {
  const [submitted, setSubmitted] = useState(false);

  function handleSubmit(e) {
    e.preventDefault();
    setSubmitted(true);
  }

  return (
    <>
      <PageHero
        title="Contact & Support"
        subtitle="We're here for you, 24/7"
        image="https://picsum.photos/seed/contact-hero/1600/600"
      />

      <section className="section">
        <div className="contact-grid">
          <div className="contact-info">
            <h2 className="section-title">Get in Touch</h2>
            <ul className="feature-list">
              <li>Address: {hotel.address}</li>
              <li>Phone: {hotel.phone}</li>
              <li>WhatsApp: {hotel.whatsapp}</li>
              <li>Email: {hotel.email}</li>
              <li>Reception: 24/7 Guest Support Desk</li>
            </ul>

            <div className="map-placeholder">Map: {hotel.address}</div>
          </div>

          <form className="contact-form" onSubmit={handleSubmit}>
            <h2 className="section-title">Send Us a Message</h2>
            <label>
              Full Name
              <input type="text" name="name" required placeholder="Your name" />
            </label>
            <label>
              Email
              <input type="email" name="email" required placeholder="you@example.com" />
            </label>
            <label>
              Phone
              <input type="tel" name="phone" placeholder="+91 XXXXX XXXXX" />
            </label>
            <label>
              Subject
              <select name="subject" defaultValue="Reservation">
                <option>Reservation</option>
                <option>Room Service / Dining</option>
                <option>Transport / Pickup-Drop</option>
                <option>Billing & Pricing</option>
                <option>Feedback / Complaint</option>
                <option>Other</option>
              </select>
            </label>
            <label>
              Message
              <textarea name="message" rows={4} placeholder="How can we help?" required />
            </label>
            <button type="submit" className="btn btn-primary">
              Submit
            </button>
            {submitted && (
              <p className="form-success">Thank you! Our support team will reach out shortly.</p>
            )}
          </form>
        </div>
      </section>

      <section className="section section-alt">
        <h2 className="section-title">Frequently Asked Questions</h2>
        <div className="faq-list">
          {faqs.map((item) => (
            <details key={item.q} className="faq-item">
              <summary>{item.q}</summary>
              <p>{item.a}</p>
            </details>
          ))}
        </div>
      </section>
    </>
  );
}

export default Contact;
