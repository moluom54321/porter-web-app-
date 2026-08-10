import { Helmet } from 'react-helmet-async';
import { Link } from 'react-router-dom';
import { motion, useInView } from 'framer-motion';
import { useRef } from 'react';
import { ArrowRight, Target, Cpu, Heart, Shield, Eye, Users } from 'lucide-react';
import './About.css';

const fadeUp: any = {
  hidden: { opacity: 0, y: 40 },
  visible: (i = 0) => ({
    opacity: 1, y: 0,
    transition: { duration: 0.7, delay: i * 0.12, ease: [0.22, 1, 0.36, 1] }
  })
};

function AnimatedSection({ children, className = '' }: { children: React.ReactNode; className?: string }) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: '-80px' });
  return (
    <motion.div ref={ref} initial="hidden" animate={inView ? 'visible' : 'hidden'} className={className}>
      {children}
    </motion.div>
  );
}

const values = [
  { icon: Shield, title: 'Reliability', desc: 'We show up when we say we will, every single time.' },
  { icon: Heart, title: 'Safety', desc: 'Your belongings are treated with the same care as our own.' },
  { icon: Eye, title: 'Transparency', desc: 'No hidden costs. No surprises. Just honest service.' },
  { icon: Users, title: 'Customer First', desc: 'Every decision we make is centered around your experience.' },
];

export default function About() {
  return (
    <>
      <Helmet>
        <title>About Porter — Moving Made Simpler</title>
        <meta name="description" content="Learn about Porter's mission to make home moving and logistics simpler, safer, and more accessible across India." />
      </Helmet>

      {/* Hero */}
      <section className="about-hero">
        <div className="about-hero__bg" />
        <div className="container about-hero__content">
          <motion.span className="section-badge section-badge--white" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.2 }}>
            Our Story
          </motion.span>
          <motion.h1 variants={fadeUp} custom={1} initial="hidden" animate="visible">
            Moving Made Simpler.
          </motion.h1>
          <motion.p variants={fadeUp} custom={2} initial="hidden" animate="visible">
            Porter connects customers with professional logistics and moving services — making transportation simpler, safer and more convenient for everyone.
          </motion.p>
        </div>
      </section>

      {/* Mission */}
      <section className="section about-mission">
        <div className="container">
          <div className="about-mission__grid">
            <AnimatedSection>
              <motion.div className="about-mission__text" variants={fadeUp} custom={0}>
                <span className="section-badge">Our Mission</span>
                <h2>Make Moving Simple and Accessible</h2>
                <p>
                  Moving is one of life's most stressful events. We built Porter to change that. Our mission is to make every move — whether across the street or across the country — a smooth, stress-free experience that anyone can access.
                </p>
                <p>
                  By connecting customers with professional delivery partners through a simple digital platform, we eliminate the complexity, uncertainty, and frustration that traditionally comes with moving.
                </p>
                <Link to="/services" className="btn-primary" style={{ marginTop: '1.5rem', display: 'inline-flex', gap: '0.5rem', alignItems: 'center' }}>
                  Explore Our Services <ArrowRight size={16} />
                </Link>
              </motion.div>
            </AnimatedSection>
            <AnimatedSection>
              <motion.div className="about-mission__visual" variants={fadeUp} custom={1}>
                <div className="about-mission__card">
                  <div className="about-mission__stat">
                    <span className="about-mission__stat-num">10K+</span>
                    <span className="about-mission__stat-label">Successful Moves</span>
                  </div>
                  <div className="about-mission__stat">
                    <span className="about-mission__stat-num">50+</span>
                    <span className="about-mission__stat-label">Cities Covered</span>
                  </div>
                  <div className="about-mission__stat">
                    <span className="about-mission__stat-num">98%</span>
                    <span className="about-mission__stat-label">Happy Customers</span>
                  </div>
                  <div className="about-mission__stat">
                    <span className="about-mission__stat-num">500+</span>
                    <span className="about-mission__stat-label">Partner Network</span>
                  </div>
                </div>
              </motion.div>
            </AnimatedSection>
          </div>
        </div>
      </section>

      {/* Approach */}
      <section className="section about-approach">
        <div className="container">
          <AnimatedSection>
            <motion.div className="section-header section-header--light" variants={fadeUp} custom={0}>
              <span className="section-badge section-badge--white">Our Approach</span>
              <h2>Technology Meets Human Excellence</h2>
              <p>We combine cutting-edge logistics technology with a vetted network of professional delivery partners.</p>
            </motion.div>
          </AnimatedSection>
          <div className="about-approach__cards">
            {[
              { icon: Cpu, title: 'Smart Technology', desc: 'Our platform intelligently matches your move requirements with the right partner at the right time.' },
              { icon: Users, title: 'Professional Partners', desc: 'Every delivery partner is carefully vetted, trained, and equipped to handle your belongings with care.' },
              { icon: Target, title: 'Efficient Logistics', desc: 'Optimized routes, real-time tracking and seamless coordination make every move efficient.' },
            ].map(({ icon: Icon, title, desc }, i) => (
              <AnimatedSection key={title}>
                <motion.div className="about-approach__card" variants={fadeUp} custom={i * 0.15}>
                  <div className="about-approach__card-icon"><Icon size={26} strokeWidth={1.8} /></div>
                  <h3>{title}</h3>
                  <p>{desc}</p>
                </motion.div>
              </AnimatedSection>
            ))}
          </div>
        </div>
      </section>

      {/* Timeline */}
      <section className="section about-timeline">
        <div className="container">
          <AnimatedSection>
            <motion.div className="section-header" variants={fadeUp} custom={0}>
              <span className="section-badge">How It Flows</span>
              <h2>From Pickup to Delivery</h2>
            </motion.div>
          </AnimatedSection>
          <div className="about-timeline__track">
            {['Pickup Confirmed', 'Items Loaded', 'In Transit', 'Delivered'].map((stage, i) => (
              <AnimatedSection key={stage}>
                <motion.div className="about-timeline__step" variants={fadeUp} custom={i * 0.15}>
                  <div className="about-timeline__step-num">{String(i + 1).padStart(2, '0')}</div>
                  <div className="about-timeline__step-label">{stage}</div>
                  {i < 3 && (
                    <motion.div
                      className="about-timeline__step-line"
                      initial={{ scaleX: 0 }}
                      whileInView={{ scaleX: 1 }}
                      viewport={{ once: true }}
                      transition={{ duration: 0.8, delay: i * 0.2 }}
                    />
                  )}
                </motion.div>
              </AnimatedSection>
            ))}
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="section about-values">
        <div className="container">
          <AnimatedSection>
            <motion.div className="section-header" variants={fadeUp} custom={0}>
              <span className="section-badge">Our Values</span>
              <h2>What We Stand For</h2>
            </motion.div>
          </AnimatedSection>
          <div className="about-values__grid">
            {values.map(({ icon: Icon, title, desc }, i) => (
              <AnimatedSection key={title}>
                <motion.div className="about-values__card" variants={fadeUp} custom={i * 0.12}>
                  <div className="about-values__card-icon"><Icon size={24} strokeWidth={1.8} /></div>
                  <h3>{title}</h3>
                  <p>{desc}</p>
                </motion.div>
              </AnimatedSection>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
