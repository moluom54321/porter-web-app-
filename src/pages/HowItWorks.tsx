import { Helmet } from 'react-helmet-async';
import { Link } from 'react-router-dom';
import { motion, useInView, useScroll, useTransform } from 'framer-motion';
import { useRef } from 'react';
import { ArrowRight } from 'lucide-react';
import './HowItWorks.css';

const steps = [
  { num: '01', emoji: '🏠', title: 'Book Your Move', desc: 'Enter your pickup address, destination and move details. Get an instant estimate and confirm your booking online.' },
  { num: '02', emoji: '🤝', title: 'Partner Arrives', desc: 'A vetted, professional delivery partner arrives at your location at the scheduled time — on time, every time.' },
  { num: '03', emoji: '📦', title: 'Items Picked Up', desc: 'Your items are carefully assessed, wrapped and prepared for safe transport by our trained professionals.' },
  { num: '04', emoji: '🔄', title: 'Items Loaded', desc: 'Everything is methodically loaded into the vehicle using protective equipment to prevent any damage.' },
  { num: '05', emoji: '🚛', title: 'Truck Starts Journey', desc: 'Your belongings are on their way. Track the live journey status through our platform in real time.' },
  { num: '06', emoji: '🎯', title: 'Destination Reached', desc: 'The vehicle arrives at your new location. You are notified instantly so you can be ready to receive.' },
  { num: '07', emoji: '📬', title: 'Items Unloaded', desc: 'Your belongings are carefully unloaded, placed exactly where you want them, with care and attention.' },
  { num: '08', emoji: '😊', title: 'Happy Customer', desc: 'Your move is complete. Check off every item, share your feedback and enjoy your new space.' },
];

function AnimatedSection({ children, className = '' }: { children: React.ReactNode; className?: string }) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: '-80px' });
  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 40 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

export default function HowItWorks() {
  const containerRef = useRef(null);

  return (
    <>
      <Helmet>
        <title>How It Works — Porter Moving</title>
        <meta name="description" content="Learn how Porter's 8-step moving process works — from booking to delivery. Professional, simple and stress-free." />
      </Helmet>

      {/* Hero */}
      <section className="hiw-hero">
        <div className="hiw-hero__bg" />
        <div className="container hiw-hero__content">
          <motion.span className="section-badge section-badge--white" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.2 }}>
            The Process
          </motion.span>
          <motion.h1 initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8, delay: 0.3 }}>
            Your Move, Step by Step.
          </motion.h1>
          <motion.p initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8, delay: 0.5 }}>
            We've designed a seamless 8-step process that makes moving simple, transparent and stress-free.
          </motion.p>
          <motion.div className="hiw-hero__cta" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.7 }}>
            <Link to="/book" className="hero__btn-primary">Start Your Move <ArrowRight size={16} /></Link>
          </motion.div>
        </div>

        {/* Route decoration */}
        <svg className="hiw-hero__route" viewBox="0 0 1200 120" preserveAspectRatio="none">
          <motion.path
            d="M0,60 Q300,10 600,60 T1200,60"
            fill="none"
            stroke="rgba(255,255,255,0.08)"
            strokeWidth="2"
            strokeDasharray="10 8"
            initial={{ pathLength: 0 }}
            animate={{ pathLength: 1 }}
            transition={{ duration: 2.5, ease: 'easeOut' }}
          />
        </svg>
      </section>

      {/* Steps Timeline */}
      <section className="section hiw-steps" ref={containerRef}>
        <div className="container">
          <div className="hiw-steps__grid">
            {steps.map((step, i) => (
              <AnimatedSection key={step.num} className={`hiw-step ${i % 2 === 1 ? 'hiw-step--right' : ''}`}>
                <div className="hiw-step__number-col">
                  <div className="hiw-step__emoji">{step.emoji}</div>
                  <motion.div
                    className="hiw-step__number"
                    whileHover={{ scale: 1.08 }}
                  >
                    {step.num}
                  </motion.div>
                  {i < steps.length - 1 && (
                    <motion.div
                      className="hiw-step__vline"
                      initial={{ scaleY: 0 }}
                      whileInView={{ scaleY: 1 }}
                      viewport={{ once: true }}
                      transition={{ duration: 0.8, delay: 0.3 }}
                    />
                  )}
                </div>
                <div className="hiw-step__content">
                  <h2>{step.title}</h2>
                  <p>{step.desc}</p>
                </div>
              </AnimatedSection>
            ))}
          </div>
        </div>
      </section>

      {/* Journey Banner */}
      <section className="hiw-banner">
        <div className="hiw-banner__bg" />
        <div className="container hiw-banner__content">
          <AnimatedSection>
            <div className="hiw-journey-track">
              {['🏠', '→', '📦', '→', '🚛', '→', '🏙️', '→', '😊'].map((item, i) => (
                <motion.span
                  key={i}
                  className={item === '→' ? 'hiw-journey-track__arrow' : 'hiw-journey-track__stop'}
                  initial={{ opacity: 0, scale: 0.5 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.1, duration: 0.4 }}
                >
                  {item}
                </motion.span>
              ))}
            </div>
          </AnimatedSection>
          <AnimatedSection>
            <h2>The Complete Moving Journey</h2>
            <p>Every move is a journey. We're with you at every step.</p>
            <Link to="/book" className="hero__btn-primary" style={{ marginTop: '2rem', display: 'inline-flex', gap: '0.5rem', alignItems: 'center' }}>
              Book a Move <ArrowRight size={16} />
            </Link>
          </AnimatedSection>
        </div>
      </section>
    </>
  );
}
