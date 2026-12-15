import { Link } from 'react-router-dom';
import { hotel, navLinks } from '../data.js';

function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="footer">
      <div className="footer-inner">
        <div className="footer-col">
          <h3>{hotel.name}</h3>
          <p>{hotel.tagline}</p>
          <p>{hotel.address}</p>
        </div>

        <div className="footer-col">
          <h4>Quick Links</h4>
          <ul>
            {navLinks.map((link) => (
              <li key={link.to}>
                <Link to={link.to}>{link.label}</Link>
              </li>
            ))}
          </ul>
        </div>

        <div className="footer-col">
          <h4>Support</h4>
          <ul>
            <li>Phone: {hotel.phone}</li>
            <li>WhatsApp: {hotel.whatsapp}</li>
            <li>Email: {hotel.email}</li>
            <li>24/7 Guest Support</li>
          </ul>
        </div>

        <div className="footer-col">
          <h4>Hotel Policy</h4>
          <ul>
            <li>Check-in: {hotel.checkIn}</li>
            <li>Check-out: {hotel.checkOut}</li>
            <li>Pet Friendly on Request</li>
            <li>Free Cancellation (48 hrs prior)</li>
          </ul>
        </div>
      </div>

      <div className="footer-bottom">
        <p>
          © {year} {hotel.name}. All rights reserved. Bangalore, India.
        </p>
      </div>
    </footer>
  );
}

export default Footer;
