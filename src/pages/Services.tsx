import { Helmet } from 'react-helmet-async';
import { Link } from 'react-router-dom';
import { motion, useInView } from 'framer-motion';
import { useRef } from 'react';
import { Home, Truck, Building2, MapPin, Route, Package, Check, ArrowRight } from 'lucide-react';
import './Services.css';

const fadeUp: any = {
  hidden: { opacity: 0, y: 40 },
  visible: (i = 0) => ({
    opacity: 1, y: 0,
    transition: { duration: 0.7, delay: i * 0.1, ease: [0.22, 1, 0.36, 1] }
  })
};

function AnimatedSection({ children }: { children: React.ReactNode }) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: '-80px' });
  return <motion.div ref={ref} initial="hidden" animate={inView ? 'visible' : 'hidden'}>{children}</motion.div>;
}

const services = [
  {
    icon: Home, title: 'Home Shifting',
    desc: 'Complete household relocation handled by experienced professionals. From packing to unpacking, we manage every detail.',
    benefits: ['Professional packing', 'Furniture disassembly & reassembly', 'Safe loading & unloading', 'Real-time tracking'],
    color: '#002366',
  },
  {
    icon: Truck, title: 'Furniture Moving',
    desc: 'Safe transportation of heavy and delicate furniture. Sofas, beds, wardrobes, tables — all handled with care.',
    benefits: ['Protective wrapping', 'Specialized equipment', 'Damage-free transit', 'Doorstep delivery'],
    color: '#0056b3',
  },
  {
    icon: Building2, title: 'Office Relocation',
    desc: 'Move your office without disrupting operations. We handle equipment, furniture, and supplies efficiently.',
    benefits: ['Minimal downtime', 'IT equipment handling', 'Systematic labelling', 'After-hours moves available'],
    color: '#1a4299',
  },
  {
    icon: MapPin, title: 'Local Moving',
    desc: 'Efficient within-city moves at transparent, affordable rates. Perfect for apartment or locality shifts.',
    benefits: ['Same-day availability', 'Transparent pricing', 'Quick turnaround', 'City-wide coverage'],
    color: '#002366',
  },
  {
    icon: Route, title: 'Intercity Moving',
    desc: 'Safe and reliable transportation of belongings between cities across India with full accountability.',
    benefits: ['Pan-India coverage', 'GPS tracking', 'Insured transit', 'Door-to-door service'],
    color: '#0056b3',
  },
  {
    icon: Package, title: 'Single-Item Delivery',
    desc: 'Need to move just one item? We handle single large or important items with the same care as full moves.',
    benefits: ['Flexible scheduling', 'Specialized handling', 'Competitive pricing', 'Quick delivery'],
    color: '#1a4299',
  },
];

export default function Services() {
  return (
    <>
      <Helmet>
        <title>Moving Services — Porter</title>
        <meta name="description" content="Explore Porter's complete range of moving services: home shifting, furniture transport, office relocation, local and intercity moving, and single-item delivery." />
      </Helmet>

      {/* Hero */}
      <section className="services-hero">
        <div className="services-hero__bg" />
        <div className="container services-hero__content">
          <motion.span className="section-badge section-badge--white" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.2 }}>
            What We Offer
          </motion.span>
          <motion.h1 initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8, delay: 0.3 }}>
            Moving Solutions Built<br />Around Your Needs.
          </motion.h1>
          <motion.p initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8, delay: 0.5 }}>
            From a single sofa to a complete household — every move deserves professional care.
          </motion.p>
        </div>
      </section>

      {/* Services Grid */}
      <section className="section services-page-section">
        <div className="container">
          <div className="services-page-grid">
            {services.map(({ icon: Icon, title, desc, benefits, color }, i) => (
              <AnimatedSection key={title}>
                <motion.div className="service-page-card" variants={fadeUp} custom={i * 0.1} style={{ '--card-accent': color } as React.CSSProperties}>
                  <div className="service-page-card__header">
                    <div className="service-page-card__icon-wrap">
                      <Icon size={28} strokeWidth={1.8} />
                    </div>
                    <h2 className="service-page-card__title">{title}</h2>
                  </div>
                  <p className="service-page-card__desc">{desc}</p>
                  <ul className="service-page-card__benefits">
                    {benefits.map(b => (
                      <li key={b}>
                        <Check size={14} strokeWidth={3} /> {b}
                      </li>
                    ))}
                  </ul>
                  <Link to="/book" className="service-page-card__cta">
                    Book This Service <ArrowRight size={16} />
                  </Link>
                </motion.div>
              </AnimatedSection>
            ))}
          </div>
        </div>
      </section>

      {/* Bottom CTA */}
      <section className="services-cta">
        <div className="container services-cta__inner">
          <h2>Not Sure Which Service You Need?</h2>
          <p>Tell us about your move and we'll recommend the perfect solution for you.</p>
          <div className="services-cta__btns">
            <Link to="/book" className="hero__btn-primary">Get a Free Estimate <ArrowRight size={16} /></Link>
            <Link to="/contact" className="hero__btn-secondary">Talk to Us</Link>
          </div>
        </div>
      </section>
    </>
  );
}
