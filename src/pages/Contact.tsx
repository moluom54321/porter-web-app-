import { Helmet } from 'react-helmet-async';
import { Link } from 'react-router-dom';
import { motion, useInView } from 'framer-motion';
import { useRef, useState } from 'react';
import { Phone, Mail, MessageCircle, Truck, MapPin, Send } from 'lucide-react';
import './Contact.css';

function AnimatedSection({ children }: { children: React.ReactNode }) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: '-80px' });
  return (
    <motion.div ref={ref} initial={{ opacity: 0, y: 40 }} animate={inView ? { opacity: 1, y: 0 } : {}} transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}>
      {children}
    </motion.div>
  );
}

const contactOptions = [
  { icon: Phone, label: 'Call Us', value: '+91 98765 43210', sub: 'Mon–Sat, 9AM–8PM', href: 'tel:+919876543210', color: '#002366' },
  { icon: Mail, label: 'Email Us', value: 'support@porter.in', sub: 'We respond within 24hrs', href: 'mailto:support@porter.in', color: '#0056b3' },
  { icon: MessageCircle, label: 'WhatsApp', value: 'Chat with us', sub: 'Quick replies on WhatsApp', href: 'https://wa.me/919876543210', color: '#25D366' },
  { icon: Truck, label: 'Book a Move', value: 'Get a free estimate', sub: 'Book directly online', href: '/book', color: '#1a4299', isNav: true },
];

export default function Contact() {
  const [sent, setSent] = useState(false);
  const [form, setForm] = useState({ name: '', phone: '', email: '', pickup: '', destination: '', message: '' });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSent(true);
  };

  return (
    <>
      <Helmet>
        <title>Contact Porter — Get Help With Your Move</title>
        <meta name="description" content="Get in touch with Porter for help with your move. Call, email, WhatsApp or fill in our contact form." />
      </Helmet>

      {/* Hero */}
      <section className="contact-hero">
        <div className="contact-hero__bg" />
        <div className="container contact-hero__content">
          <motion.span className="section-badge section-badge--white" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.2 }}>Get in Touch</motion.span>
          <motion.h1 initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8, delay: 0.3 }}>
            Need Help With Your Move?
          </motion.h1>
          <motion.p initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.5 }}>
            We're here to help make your move as smooth as possible. Reach out and we'll be in touch quickly.
          </motion.p>
        </div>
      </section>

      {/* Contact Options */}
      <section className="section contact-options-section">
        <div className="container">
          <div className="contact-options-grid">
            {contactOptions.map(({ icon: Icon, label, value, sub, href, color, isNav }) => (
              <AnimatedSection key={label}>
                {isNav ? (
                  <Link to={href} className="contact-option-card" style={{ '--card-color': color } as React.CSSProperties}>
                    <div className="contact-option-card__icon"><Icon size={22} strokeWidth={1.8} /></div>
                    <div className="contact-option-card__info">
                      <span className="contact-option-card__label">{label}</span>
                      <span className="contact-option-card__value">{value}</span>
                      <span className="contact-option-card__sub">{sub}</span>
                    </div>
                  </Link>
                ) : (
                  <a href={href} target="_blank" rel="noreferrer" className="contact-option-card" style={{ '--card-color': color } as React.CSSProperties}>
                    <div className="contact-option-card__icon"><Icon size={22} strokeWidth={1.8} /></div>
                    <div className="contact-option-card__info">
                      <span className="contact-option-card__label">{label}</span>
                      <span className="contact-option-card__value">{value}</span>
                      <span className="contact-option-card__sub">{sub}</span>
                    </div>
                  </a>
                )}
              </AnimatedSection>
            ))}
          </div>
        </div>
      </section>

      {/* Form + Map Visual */}
      <section className="section contact-form-section">
        <div className="container">
          <div className="contact-layout">
            {/* Form */}
            <AnimatedSection>
              <div className="contact-form-card">
                <h2>Send Us an Enquiry</h2>
                <p>Fill in the details below and we'll get back to you within 24 hours.</p>

                {sent ? (
                  <motion.div className="contact-success" initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }}>
                    <span className="contact-success__emoji">✅</span>
                    <h3>Message Received!</h3>
                    <p>Thank you for reaching out. Our team will contact you within 24 hours.</p>
                  </motion.div>
                ) : (
                  <form className="contact-form" onSubmit={handleSubmit}>
                    <div className="contact-form__row">
                      <div className="contact-form__field">
                        <label htmlFor="cf-name">Full Name *</label>
                        <input id="cf-name" type="text" placeholder="Your full name" required value={form.name} onChange={e => setForm({ ...form, name: e.target.value })} />
                      </div>
                      <div className="contact-form__field">
                        <label htmlFor="cf-phone">Mobile Number *</label>
                        <input id="cf-phone" type="tel" placeholder="+91 XXXXX XXXXX" required value={form.phone} onChange={e => setForm({ ...form, phone: e.target.value })} />
                      </div>
                    </div>
                    <div className="contact-form__field">
                      <label htmlFor="cf-email">Email Address</label>
                      <input id="cf-email" type="email" placeholder="you@email.com" value={form.email} onChange={e => setForm({ ...form, email: e.target.value })} />
                    </div>
                    <div className="contact-form__row">
                      <div className="contact-form__field">
                        <label htmlFor="cf-pickup">Pickup Location</label>
                        <div className="contact-form__input-wrap">
                          <MapPin size={14} className="contact-form__icon" />
                          <input id="cf-pickup" type="text" placeholder="Where are you moving from?" value={form.pickup} onChange={e => setForm({ ...form, pickup: e.target.value })} />
                        </div>
                      </div>
                      <div className="contact-form__field">
                        <label htmlFor="cf-dest">Destination</label>
                        <div className="contact-form__input-wrap">
                          <MapPin size={14} className="contact-form__icon contact-form__icon--dest" />
                          <input id="cf-dest" type="text" placeholder="Where are you moving to?" value={form.destination} onChange={e => setForm({ ...form, destination: e.target.value })} />
                        </div>
                      </div>
                    </div>
                    <div className="contact-form__field">
                      <label htmlFor="cf-message">Message</label>
                      <textarea id="cf-message" placeholder="Tell us more about your move..." rows={4} value={form.message} onChange={e => setForm({ ...form, message: e.target.value })} />
                    </div>
                    <button type="submit" className="contact-form__submit">
                      <Send size={16} /> Send Enquiry
                    </button>
                  </form>
                )}
              </div>
            </AnimatedSection>

            {/* Route Visual */}
            <AnimatedSection>
              <div className="contact-visual">
                <div className="contact-visual__inner">
                  <div className="contact-visual__title">We cover all of India</div>
                  <div className="contact-visual__route">
                    {['Delhi', 'Mumbai', 'Bangalore', 'Chennai', 'Kolkata', 'Hyderabad', 'Pune', 'Ahmedabad'].map((city, i) => (
                      <motion.div
                        key={city}
                        className="contact-visual__city"
                        initial={{ opacity: 0, scale: 0 }}
                        whileInView={{ opacity: 1, scale: 1 }}
                        viewport={{ once: true }}
                        transition={{ delay: i * 0.1, duration: 0.4 }}
                      >
                        <div className="contact-visual__city-dot" />
                        <span>{city}</span>
                      </motion.div>
                    ))}
                  </div>
                  <div className="contact-visual__hrs">
                    <div className="contact-visual__hr-item">
                      <span>Mon – Sat</span>
                      <span>9:00 AM – 8:00 PM</span>
                    </div>
                    <div className="contact-visual__hr-item">
                      <span>Sunday</span>
                      <span>10:00 AM – 5:00 PM</span>
                    </div>
                  </div>
                </div>
              </div>
            </AnimatedSection>
          </div>
        </div>
      </section>
    </>
  );
}
