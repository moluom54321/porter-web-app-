import { NavLink } from 'react-router-dom';
import { Truck, Phone, Mail, MapPin, Globe } from 'lucide-react';
import './Footer.css';

export default function Footer() {
  return (
    <footer className="footer">
      <div className="footer__top container">
        {/* Brand */}
        <div className="footer__brand">
          <NavLink to="/" className="footer__logo">
            <Truck size={24} strokeWidth={2.5} />
            <span>Porter</span>
          </NavLink>
          <p className="footer__tagline">
            Professional home moving &amp; logistics services. Safe, reliable and hassle-free.
          </p>
          <div className="footer__socials">
            <a href="#" aria-label="Instagram"><Globe size={18} /></a>
            <a href="#" aria-label="Twitter"><Globe size={18} /></a>
            <a href="#" aria-label="Facebook"><Globe size={18} /></a>
            <a href="#" aria-label="LinkedIn"><Globe size={18} /></a>
          </div>
        </div>

        {/* Company */}
        <div className="footer__col">
          <h4 className="footer__heading">Company</h4>
          <ul>
            <li><NavLink to="/about">About Us</NavLink></li>
            <li><NavLink to="/services">Services</NavLink></li>
            <li><NavLink to="/how-it-works">How It Works</NavLink></li>
            <li><NavLink to="/contact">Contact</NavLink></li>
          </ul>
        </div>

        {/* Resources */}
        <div className="footer__col">
          <h4 className="footer__heading">Resources</h4>
          <ul>
            <li><NavLink to="/moving-guide">Moving Guide</NavLink></li>
            <li><a href="#">Packing Tips</a></li>
            <li><a href="#">FAQs</a></li>
            <li><a href="#">Blog</a></li>
          </ul>
        </div>

        {/* Support */}
        <div className="footer__col">
          <h4 className="footer__heading">Support</h4>
          <ul>
            <li><NavLink to="/contact">Help Center</NavLink></li>
            <li><a href="#">Track Move</a></li>
            <li><a href="#">Privacy Policy</a></li>
            <li><a href="#">Terms of Service</a></li>
          </ul>
        </div>

        {/* CTA */}
        <div className="footer__cta-col">
          <h4 className="footer__heading">Ready to Move?</h4>
          <p>Get a quick estimate for your move today.</p>
          <NavLink to="/book" className="footer__cta-btn">Book a Move</NavLink>
          <div className="footer__contacts">
            <div className="footer__contact-item">
              <Phone size={14} />
              <span>+91 98765 43210</span>
            </div>
            <div className="footer__contact-item">
              <Mail size={14} />
              <span>support@porter.in</span>
            </div>
            <div className="footer__contact-item">
              <MapPin size={14} />
              <span>Pan India Service</span>
            </div>
          </div>
        </div>
      </div>

      <div className="footer__bottom container">
        <p>&copy; {new Date().getFullYear()} Porter. All rights reserved.</p>
        <div className="footer__bottom-links">
          <a href="#">Privacy Policy</a>
          <a href="#">Terms of Service</a>
          <a href="#">Cookie Policy</a>
        </div>
      </div>
    </footer>
  );
}
