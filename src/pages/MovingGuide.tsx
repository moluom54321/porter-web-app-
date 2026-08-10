import { Helmet } from 'react-helmet-async';
import { motion, useInView } from 'framer-motion';
import { useRef } from 'react';
import { ClipboardList, Package, Truck, Home } from 'lucide-react';
import './MovingGuide.css';

const sections = [
  {
    icon: ClipboardList,
    title: 'Before Moving',
    color: '#002366',
    tips: [
      { title: 'Make a Checklist', body: 'Create a comprehensive list of everything you own. This helps you stay organized and ensures nothing gets lost during the move.' },
      { title: 'Sort Unnecessary Items', body: 'Donate, sell or discard items you no longer need. The less you move, the easier and cheaper the process.' },
      { title: 'Pack Fragile Belongings Early', body: 'Start packing delicate items like crockery, glassware and electronics at least a week before moving day.' },
      { title: 'Label Every Box', body: 'Label each box with its contents and which room it belongs to. Color-coded labels are even better.' },
    ]
  },
  {
    icon: Package,
    title: 'Packing Tips',
    color: '#0056b3',
    tips: [
      { title: 'Use Strong Boxes', body: 'Heavy items need double-walled boxes. Don\'t overload — keep boxes under 20 kg for easy handling.' },
      { title: 'Protect Fragile Items', body: 'Wrap breakables in bubble wrap or clothing. Fill empty spaces with newspaper to prevent shifting.' },
      { title: 'Separate Important Documents', body: 'Keep Aadhaar, passport, property papers, and financial documents in a clearly marked, personal bag.' },
      { title: 'Pack Room by Room', body: 'Packing one room at a time keeps things organized and makes unpacking at your new home much easier.' },
    ]
  },
  {
    icon: Truck,
    title: 'Moving Day',
    color: '#1a4299',
    tips: [
      { title: 'Keep Essentials Accessible', body: 'Pack a separate bag with phone charger, medicines, important documents, water and snacks for moving day.' },
      { title: 'Confirm Pickup Details', body: 'Verify the time, address and contact details with your Porter partner a day before moving day.' },
      { title: 'Check Items Before Loading', body: 'Do a walkthrough of your home before the truck leaves to ensure nothing important is left behind.' },
      { title: 'Stay Available', body: 'Be reachable by phone throughout moving day so the team can reach you for any clarifications.' },
    ]
  },
  {
    icon: Home,
    title: 'After Delivery',
    color: '#002366',
    tips: [
      { title: 'Check Delivered Items', body: 'Inspect all your belongings before signing off. Check for any damage or missing items immediately.' },
      { title: 'Unpack Room by Room', body: 'Prioritize the kitchen and bedrooms first. Take your time with the rest — you don\'t need to do it all at once.' },
      { title: 'Report Issues Quickly', body: 'If you find any damage or discrepancy, report it to Porter support within 24 hours for the fastest resolution.' },
      { title: 'Leave a Review', body: 'Your feedback helps other customers and helps our delivery partners improve their service.' },
    ]
  },
];

function AnimatedSection({ children }: { children: React.ReactNode }) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: '-80px' });
  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 40 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
    >
      {children}
    </motion.div>
  );
}

export default function MovingGuide() {
  return (
    <>
      <Helmet>
        <title>Moving Guide — Porter</title>
        <meta name="description" content="Porter's complete moving guide: tips for packing, moving day, and settling into your new home." />
      </Helmet>

      {/* Hero */}
      <section className="guide-hero">
        <div className="guide-hero__bg" />
        <div className="container guide-hero__content">
          <motion.span className="section-badge section-badge--white" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.2 }}>
            Resources
          </motion.span>
          <motion.h1 initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8, delay: 0.3 }}>
            Your Complete Moving Guide
          </motion.h1>
          <motion.p initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.5 }}>
            Expert tips to make your move smoother — from first box to final unpack.
          </motion.p>
        </div>
      </section>

      {/* Guide Sections */}
      {sections.map((section, si) => (
        <section key={section.title} className={`section guide-section ${si % 2 === 1 ? 'guide-section--alt' : ''}`}>
          <div className="container">
            <AnimatedSection>
              <div className="guide-section__header" style={{ '--section-color': section.color } as React.CSSProperties}>
                <div className="guide-section__icon-wrap">
                  <section.icon size={26} strokeWidth={1.8} />
                </div>
                <h2>{section.title}</h2>
              </div>
            </AnimatedSection>

            <div className="guide-tips-grid">
              {section.tips.map((tip, i) => (
                <AnimatedSection key={tip.title}>
                  <motion.div
                    className="guide-tip-card"
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: i * 0.1, duration: 0.6 }}
                    whileHover={{ y: -4, boxShadow: '0 12px 36px rgba(0,0,0,0.1)' }}
                  >
                    <div className="guide-tip-card__num" style={{ color: section.color }}>
                      {String(i + 1).padStart(2, '0')}
                    </div>
                    <h3>{tip.title}</h3>
                    <p>{tip.body}</p>
                  </motion.div>
                </AnimatedSection>
              ))}
            </div>
          </div>
        </section>
      ))}
    </>
  );
}
