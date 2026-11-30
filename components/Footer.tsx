
import Link from "next/link";

import {
  MapPin,
  Phone,
  Mail,
} from "lucide-react";

import {
  FaInstagram,
  FaFacebookF,
  FaLinkedinIn,
} from "react-icons/fa";

export default function Footer() {
  return (
    <footer className="footer">
      <div className="footer-container">

        {/* Brand */}
        <div className="footer-brand">
          <Link href="/" className="footer-logo">
            NOSOWILD
          </Link>

          <p>
            Find your wild.
            <br />
            Curated treks, wild escapes, and unforgettable journeys.
          </p>

          <div className="footer-socials">
            <Link
              href="https://www.instagram.com/"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Instagram"
            >
              <FaInstagram />
            </Link>

            <Link
              href="https://www.facebook.com/"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Facebook"
            >
              <FaFacebookF />
            </Link>

            <Link
              href="https://www.linkedin.com/"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="LinkedIn"
            >
              <FaLinkedinIn />
            </Link>
          </div>
        </div>

        {/* Explore */}
        <div className="footer-links">
          <h3>Explore</h3>

          <Link href="/">Home</Link>
          <Link href="/adventures">Adventures</Link>
          <Link href="/destinations">Destinations</Link>
          <Link href="/about">About Us</Link>
          <Link href="/contact">Contact</Link>
        </div>

        {/* Contact */}
        <div className="footer-contact">
          <h3>Get in Touch</h3>

          <p>
            <MapPin size={18} />
            <span>Jaipur, Rajasthan, India</span>
          </p>

          <p>
            <Phone size={18} />
            <a href="tel:+919XXXXXXXXX">
              +91 9XXXXXXXXX
            </a>
          </p>

          <p>
            <Mail size={18} />
            <a href="mailto:hello@nosowild.com">
              hello@nosowild.com
            </a>
          </p>
        </div>
      </div>

      {/* Footer Bottom */}
      <div className="footer-bottom">
        <p>
          © {new Date().getFullYear()} Nosowild. All rights reserved.
        </p>

        <p>Made for the wild.</p>
      </div>
    </footer>
  );
}
