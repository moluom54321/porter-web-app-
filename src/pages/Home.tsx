import { Helmet } from 'react-helmet-async';
import { Link } from 'react-router-dom';
import { motion, useInView } from 'framer-motion';
import { useRef, useState } from 'react';
import {
  Home as HomeIcon, Truck, Building2, MapPin, Route, Package,
  ArrowRight, ChevronRight, CheckCircle2, Shield, Star, Clock, Zap
} from 'lucide-react';
import './Home.css';

const fadeUp: any = {
  hidden: { opacity: 0, y: 40 },
  visible: (i = 0) => ({
    opacity: 1, y: 0,
    transition: { duration: 0.7, delay: i * 0.12, ease: [0.22, 1, 0.36, 1] }
  })
};

const services = [
  { icon: HomeIcon, title: 'Home Shifting', desc: 'Move household belongings safely from one home to another with expert care.' },
  { icon: Truck, title: 'Furniture Transport', desc: 'Transport sofas, beds, tables, wardrobes and other large items securely.' },
  { icon: Building2, title: 'Office Relocation', desc: 'Move office furniture, equipment and supplies without disrupting operations.' },
  { icon: MapPin, title: 'Local Moving', desc: 'Move belongings swiftly within the same city at transparent rates.' },
  { icon: Route, title: 'Intercity Moving', desc: 'Transport belongings safely between cities across India.' },
  { icon: Package, title: 'Single-Item Delivery', desc: 'Move individual large or important items with dedicated care.' },
];

const steps = [
  { num: '01', title: 'Book', desc: 'Enter your pickup and destination details online in minutes.' },
  { num: '02', title: 'Pickup', desc: 'A professional delivery partner arrives at your doorstep on time.' },
  { num: '03', title: 'Move', desc: 'Your belongings are carefully loaded and transported.' },
  { num: '04', title: 'Deliver', desc: 'Your belongings arrive safely at the destination.' },
];

const features = [
  { icon: Shield, title: 'Safe Handling', desc: 'Your belongings are handled carefully throughout every step of the journey.' },
  { icon: Star, title: 'Professional Partners', desc: 'Reliable and vetted delivery partners with proven track records.' },
  { icon: CheckCircle2, title: 'Transparent Pricing', desc: 'No hidden fees. Clear and straightforward pricing from the start.' },
  { icon: Zap, title: 'Real-Time Journey', desc: 'Know the exact progress of your move at every moment.' },
  { icon: Clock, title: 'Reliable Delivery', desc: 'On-time delivery designed for a smooth moving experience.' },
];

const trackingStages = [
  { label: 'Pickup Confirmed', icon: '📍' },
  { label: 'Loading', icon: '📦' },
  { label: 'On the Way', icon: '🚛' },
  { label: 'Arriving', icon: '🎯' },
  { label: 'Delivered', icon: '✅' },
];

const storyFrames = [
  { emoji: '🏠', label: 'House', sub: 'Your current home' },
  { emoji: '📦', label: 'Pickup', sub: 'Partner arrives' },
  { emoji: '🔄', label: 'Loading', sub: 'Items packed' },
  { emoji: '🚛', label: 'In Transit', sub: 'Journey begins' },
  { emoji: '🗺️', label: 'Journey', sub: 'On the road' },
  { emoji: '🏙️', label: 'Destination', sub: 'Almost there' },
  { emoji: '📬', label: 'Unloading', sub: 'Items delivered' },
  { emoji: '😊', label: 'Happy Customer', sub: 'Move complete!' },
];

function AnimatedSection({ children, className = '' }: { children: React.ReactNode; className?: string }) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: '-80px' });
  return (
    <motion.div
      ref={ref}
      initial="hidden"
      animate={inView ? 'visible' : 'hidden'}
      className={className}
    >
      {children}
    </motion.div>
  );
}

export default function Home() {
  const [activeStage, setActiveStage] = useState(2);
  const [moveType, setMoveType] = useState('');

  return (
    <>
      <Helmet>
        <title>Porter — Professional Home Moving &amp; Logistics Services</title>
        <meta name="description" content="Porter provides professional home shifting, furniture transport, office relocation and intercity moving services across India. Book your move today." />
      </Helmet>

      {/* ─── HERO ─── */}
      <section className="hero">
        {/* Background video layer */}
        <div className="hero__video-layer">
          <video
            className="hero__video"
            src="/videos/hero-bg.mp4"
            autoPlay
            muted
            loop
            playsInline
            poster=""
            preload="auto"
          />
          <div className="hero__overlay" />
          <div className="hero__gradient" />
        </div>

        {/* Animated route SVG decoration */}
        <svg className="hero__route-line" viewBox="0 0 800 200" preserveAspectRatio="none">
          <motion.path
            d="M0,100 C200,100 200,50 400,50 C600,50 600,150 800,100"
            fill="none"
            stroke="rgba(255,255,255,0.15)"
            strokeWidth="2"
            strokeDasharray="8 6"
            initial={{ pathLength: 0, opacity: 0 }}
            animate={{ pathLength: 1, opacity: 1 }}
            transition={{ duration: 2, delay: 1, ease: 'easeOut' }}
          />
        </svg>

        {/* Hero Content */}
        <div className="hero__content container">
          <motion.span
            className="hero__badge"
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            🚛 India's Trusted Moving Partner
          </motion.span>

          <motion.h1
            className="hero__heading"
            variants={fadeUp}
            custom={1}
            initial="hidden"
            animate="visible"
          >
            Move Anything.<br />
            Anywhere.<br />
            <span className="hero__heading-accent">Hassle-Free.</span>
          </motion.h1>

          <motion.p
            className="hero__subtext"
            variants={fadeUp}
            custom={2}
            initial="hidden"
            animate="visible"
          >
            Professional pickup, transportation and delivery services designed to make moving simple, safe and stress-free.
          </motion.p>

          <motion.div
            className="hero__btns"
            variants={fadeUp}
            custom={3}
            initial="hidden"
            animate="visible"
          >
            <Link to="/book" className="hero__btn-primary">
              Book a Move <ArrowRight size={18} />
            </Link>
            <Link to="/services" className="hero__btn-secondary">
              Explore Services
            </Link>
          </motion.div>

          <motion.div
            className="hero__trust"
            variants={fadeUp}
            custom={4}
            initial="hidden"
            animate="visible"
          >
            <span className="hero__trust-item">
              <span className="hero__trust-dot hero__trust-dot--pickup" />
              Pickup
            </span>
            <motion.div
              className="hero__trust-line"
              initial={{ scaleX: 0 }}
              animate={{ scaleX: 1 }}
              transition={{ duration: 1, delay: 1.8 }}
            />
            <span className="hero__trust-item">
              <span className="hero__trust-dot hero__trust-dot--move" />
              Move
            </span>
            <motion.div
              className="hero__trust-line"
              initial={{ scaleX: 0 }}
              animate={{ scaleX: 1 }}
              transition={{ duration: 1, delay: 2 }}
            />
            <span className="hero__trust-item">
              <span className="hero__trust-dot hero__trust-dot--deliver" />
              Deliver
            </span>
          </motion.div>
        </div>

        {/* Scroll indicator */}
        <motion.div
          className="hero__scroll"
          animate={{ y: [0, 10, 0] }}
          transition={{ repeat: Infinity, duration: 2 }}
        >
          <div className="hero__scroll-dot" />
        </motion.div>
      </section>

      {/* ─── QUICK BOOKING CARD ─── */}
      <section className="booking-card-section">
        <div className="container">
          <motion.div
            className="booking-card"
            initial={{ opacity: 0, y: 60 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.5, ease: [0.22, 1, 0.36, 1] }}
          >
            <h2 className="booking-card__title">Where are you moving?</h2>
            <form className="booking-card__form" onSubmit={e => { e.preventDefault(); window.location.href = '/book'; }}>
              <div className="booking-card__fields">
                <div className="booking-card__field">
                  <label htmlFor="pickup">Pickup Location</label>
                  <div className="booking-card__input-wrap">
                    <MapPin size={16} className="booking-card__icon" />
                    <input id="pickup" type="text" placeholder="Enter pickup address" />
                  </div>
                </div>
                <div className="booking-card__route-indicator">
                  <div className="booking-card__route-dot" />
                  <motion.div
                    className="booking-card__route-track"
                    animate={{ scaleY: [1, 1.1, 1] }}
                    transition={{ repeat: Infinity, duration: 2 }}
                  />
                  <div className="booking-card__route-dot booking-card__route-dot--dest" />
                </div>
                <div className="booking-card__field">
                  <label htmlFor="destination">Destination</label>
                  <div className="booking-card__input-wrap">
                    <MapPin size={16} className="booking-card__icon booking-card__icon--dest" />
                    <input id="destination" type="text" placeholder="Enter destination address" />
                  </div>
                </div>
                <div className="booking-card__field">
                  <label htmlFor="move-type">Move Type</label>
                  <div className="booking-card__input-wrap">
                    <select id="move-type" value={moveType} onChange={e => setMoveType(e.target.value)}>
                      <option value="">Select move type</option>
                      <option value="home">Home Shifting</option>
                      <option value="furniture">Furniture</option>
                      <option value="office">Office Relocation</option>
                      <option value="single">Single Item</option>
                    </select>
                  </div>
                </div>
              </div>
              <button type="submit" className="booking-card__submit">
                Get Estimate <ArrowRight size={18} />
              </button>
            </form>
          </motion.div>
        </div>
      </section>

      {/* ─── SERVICES ─── */}
      <section className="section services-section">
        <div className="container">
          <AnimatedSection>
            <motion.div className="section-header" variants={fadeUp} custom={0}>
              <span className="section-badge">Our Services</span>
              <h2>Everything You Need to Move</h2>
              <p>Comprehensive logistics solutions tailored to every type of move</p>
            </motion.div>
          </AnimatedSection>

          <div className="services-grid">
            {services.map(({ icon: Icon, title, desc }, i) => (
              <AnimatedSection key={title}>
                <motion.div className="service-card" variants={fadeUp} custom={i * 0.1}>
                  <div className="service-card__icon-wrap">
                    <Icon size={26} strokeWidth={1.8} />
                  </div>
                  <h3 className="service-card__title">{title}</h3>
                  <p className="service-card__desc">{desc}</p>
                  <Link to="/services" className="service-card__link">
                    Learn More <ArrowRight size={16} />
                  </Link>
                </motion.div>
              </AnimatedSection>
            ))}
          </div>
        </div>
      </section>

{/* ─── NEW VIDEO SECTION ─── */}


      {/* ─── HOW IT WORKS ─── */}
      <section className="section journey-section">
        <div className="container">
          <AnimatedSection>
            <motion.div className="section-header section-header--light" variants={fadeUp} custom={0}>
              <span className="section-badge section-badge--white">Process</span>
              <h2>From Your Door to Your New Destination</h2>
              <p>Four simple steps to a stress-free move</p>
            </motion.div>
          </AnimatedSection>

          <div className="journey-steps">
            {steps.map((step, i) => (
              <AnimatedSection key={step.num}>
                <motion.div className="journey-step" variants={fadeUp} custom={i * 0.15}>
                  <div className="journey-step__num">{step.num}</div>
                  <h3 className="journey-step__title">{step.title}</h3>
                  <p className="journey-step__desc">{step.desc}</p>
                  {i < steps.length - 1 && (
                    <div className="journey-step__connector">
                      <motion.div
                        className="journey-step__connector-line"
                        initial={{ scaleX: 0 }}
                        whileInView={{ scaleX: 1 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.8, delay: i * 0.2 }}
                      />
                      <motion.div
                        className="journey-step__truck"
                        animate={{ x: ['0%', '100%', '0%'] }}
                        transition={{ repeat: Infinity, duration: 3, ease: 'easeInOut', delay: i * 0.5 }}
                      >
                        🚛
                      </motion.div>
                    </div>
                  )}
                </motion.div>
              </AnimatedSection>
            ))}
          </div>
        </div>
      </section>

      {/* ─── LIVE TRACKING VISUAL ─── */}
      <section className="section tracking-section">
        <div className="container">
          <div className="tracking-layout">
            <AnimatedSection>
              <motion.div className="tracking-text" variants={fadeUp} custom={0}>
                <span className="section-badge">Live Journey</span>
                <h2>Know Where Your Move Is — At All Times</h2>
                <p>Our real-time status system keeps you in the loop from pickup to delivery. Every step is tracked, every update is instant.</p>
                <Link to="/book" className="btn-primary">
                  Start Your Move <ArrowRight size={16} />
                </Link>
              </motion.div>
            </AnimatedSection>

            <AnimatedSection>
              <motion.div className="tracking-widget" variants={fadeUp} custom={1}>
                <div className="tracking-widget__header">
                  <span className="tracking-widget__label">LIVE MOVE STATUS</span>
                  <span className="tracking-widget__live-dot" />
                </div>
                <div className="tracking-stages">
                  {trackingStages.map((stage, i) => (
                    <button
                      key={stage.label}
                      className={`tracking-stage ${i === activeStage ? 'tracking-stage--active' : ''} ${i < activeStage ? 'tracking-stage--done' : ''}`}
                      onClick={() => setActiveStage(i)}
                    >
                      <div className="tracking-stage__icon">{stage.icon}</div>
                      <div className="tracking-stage__info">
                        <span className="tracking-stage__label">{stage.label}</span>
                        {i === activeStage && (
                          <motion.span
                            className="tracking-stage__status"
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                          >
                            Current
                          </motion.span>
                        )}
                      </div>
                      {i < trackingStages.length - 1 && (
                        <div className={`tracking-stage__line ${i < activeStage ? 'tracking-stage__line--done' : ''}`} />
                      )}
                    </button>
                  ))}
                </div>
              </motion.div>
            </AnimatedSection>
          </div>
        </div>
      </section>

      {/* ─── SECOND VIDEO SECTION ─── */}
      <section className="video2-section">
        <div className="video2-section__video-wrap">
          <video
            className="video2-section__video"
            src="/videos/journey-bg.mp4"
            autoPlay
            muted
            loop
            playsInline
            preload="auto"
          />
          <div className="video2-section__overlay" />
        </div>
        <div className="container video2-section__content">
          <AnimatedSection>
            <motion.div variants={fadeUp} custom={0}>
              <span className="section-badge section-badge--white">Watch Us Work</span>
              <h2>Professional Moving, Every Single Time</h2>
              <p>Our trained delivery partners handle your belongings with care from start to finish — loading, transporting and unloading with precision.</p>
              <Link to="/how-it-works" className="hero__btn-secondary" style={{ marginTop: '1.5rem', display: 'inline-flex' }}>
                See How It Works <ChevronRight size={18} />
              </Link>
            </motion.div>
          </AnimatedSection>
        </div>
      </section>

      {/* ─── CINEMATIC STORY ─── */}
      <section className="section story-section">
        <div className="container">
          <AnimatedSection>
            <motion.div className="section-header" variants={fadeUp} custom={0}>
              <span className="section-badge">The Journey</span>
              <h2>Your Complete Moving Story</h2>
            </motion.div>
          </AnimatedSection>

          <div className="story-frames">
            {storyFrames.map((frame, i) => (
              <AnimatedSection key={frame.label}>
                <motion.div
                  className="story-frame"
                  variants={fadeUp}
                  custom={i * 0.08}
                  whileHover={{ y: -8, scale: 1.03 }}
                  transition={{ duration: 0.3 }}
                >
                  <div className="story-frame__emoji">{frame.emoji}</div>
                  <div className="story-frame__label">{frame.label}</div>
                  <div className="story-frame__sub">{frame.sub}</div>
                  {i < storyFrames.length - 1 && <div className="story-frame__arrow">→</div>}
                </motion.div>
              </AnimatedSection>
            ))}
          </div>
        </div>
      </section>

      {/* ─── WHY CHOOSE US ─── */}
      <section className="section features-section">
        <div className="container">
          <AnimatedSection>
            <motion.div className="section-header section-header--light" variants={fadeUp} custom={0}>
              <span className="section-badge section-badge--white">Why Porter</span>
              <h2>Built on Trust, Driven by Care</h2>
            </motion.div>
          </AnimatedSection>
          <div className="features-grid">
            {features.map(({ icon: Icon, title, desc }, i) => (
              <AnimatedSection key={title}>
                <motion.div className="feature-card" variants={fadeUp} custom={i * 0.1}>
                  <div className="feature-card__icon">
                    <Icon size={24} strokeWidth={1.8} />
                  </div>
                  <h3>{title}</h3>
                  <p>{desc}</p>
                </motion.div>
              </AnimatedSection>
            ))}
          </div>
        </div>
      </section>

      {/* ─── FINAL CTA ─── */}
      <section className="cta-section">
        <div className="cta-section__bg" />
        <div className="container cta-section__content">
          <AnimatedSection>
            <motion.div variants={fadeUp} custom={0} className="cta-section__inner">
              <span className="cta-section__route-line">
                ─────── <span className="cta-section__pin">📍</span>
              </span>
              <h2>Ready to Move?</h2>
              <p>Tell us where you're moving from and where you're going. We'll help you take care of the rest.</p>
              <div className="cta-section__btns">
                <Link to="/book" className="hero__btn-primary">
                  Book Your Move <ArrowRight size={18} />
                </Link>
                <Link to="/contact" className="hero__btn-secondary">
                  Contact Us
                </Link>
              </div>
            </motion.div>
          </AnimatedSection>
        </div>
      </section>
    </>
  );
}
