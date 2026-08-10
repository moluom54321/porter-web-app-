import { Helmet } from 'react-helmet-async';
import { motion, AnimatePresence } from 'framer-motion';
import { useState } from 'react';
import { ArrowRight, ArrowLeft, Check } from 'lucide-react';
import './Book.css';

type FormData = {
  name: string; phone: string; pickupAddress: string; pickupCity: string;
  destAddress: string; destCity: string;
  moveType: string; date: string; itemCount: string; notes: string;
};

const initialForm: FormData = {
  name: '', phone: '', pickupAddress: '', pickupCity: '',
  destAddress: '', destCity: '',
  moveType: '', date: '', itemCount: '', notes: '',
};

const steps = ['Pickup', 'Destination', 'Details', 'Confirm'];

const slideVariants = {
  enter: (dir: number) => ({ opacity: 0, x: dir > 0 ? 60 : -60 }),
  center: { opacity: 1, x: 0 },
  exit: (dir: number) => ({ opacity: 0, x: dir > 0 ? -60 : 60 }),
};

export default function Book() {
  const [step, setStep] = useState(0);
  const [dir, setDir] = useState(1);
  const [form, setForm] = useState<FormData>(initialForm);
  const [submitted, setSubmitted] = useState(false);

  const goNext = () => { setDir(1); setStep(s => s + 1); };
  const goPrev = () => { setDir(-1); setStep(s => s - 1); };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  const set = (field: keyof FormData) => (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) =>
    setForm(f => ({ ...f, [field]: e.target.value }));

  return (
    <>
      <Helmet>
        <title>Book a Move — Porter</title>
        <meta name="description" content="Book your home or office move with Porter. Fast, easy and transparent." />
      </Helmet>

      <section className="book-page">
        <div className="book-page__bg" />

        <div className="container book-page__inner">
          {/* Header */}
          <div className="book-page__header">
            <motion.span className="section-badge section-badge--white" initial={{ opacity: 0 }} animate={{ opacity: 1 }}>Book a Move</motion.span>
            <motion.h1 initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }}>
              Let's Get You Moving
            </motion.h1>
          </div>

          {/* Progress */}
          {!submitted && (
            <div className="book-progress">
              {steps.map((s, i) => (
                <div key={s} className={`book-progress__step ${i <= step ? 'book-progress__step--done' : ''} ${i === step ? 'book-progress__step--active' : ''}`}>
                  <div className="book-progress__bubble">
                    {i < step ? <Check size={14} strokeWidth={3} /> : i + 1}
                  </div>
                  <span className="book-progress__label">{s}</span>
                  {i < steps.length - 1 && (
                    <motion.div
                      className="book-progress__line"
                      initial={{ scaleX: 0 }}
                      animate={{ scaleX: i < step ? 1 : 0 }}
                      transition={{ duration: 0.4 }}
                    />
                  )}
                </div>
              ))}
            </div>
          )}

          {/* Card */}
          <div className="book-card">
            {submitted ? (
              <motion.div className="book-success" initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }}>
                <motion.div
                  className="book-success__icon"
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  transition={{ delay: 0.2, type: 'spring', stiffness: 200 }}
                >
                  ✅
                </motion.div>
                <h2>Your Move Request Has Been Received.</h2>
                <p>Our team will reach out to <strong>{form.phone}</strong> within a few hours to confirm your booking and share the final estimate.</p>
                <div className="book-success__details">
                  <div><span>From</span><strong>{form.pickupCity}</strong></div>
                  <div className="book-success__arrow">→</div>
                  <div><span>To</span><strong>{form.destCity}</strong></div>
                </div>
                <button className="book-restart" onClick={() => { setSubmitted(false); setStep(0); setForm(initialForm); }}>
                  Book Another Move
                </button>
              </motion.div>
            ) : (
              <AnimatePresence mode="wait" custom={dir}>
                <motion.form
                  key={step}
                  custom={dir}
                  variants={slideVariants}
                  initial="enter"
                  animate="center"
                  exit="exit"
                  transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
                  className="book-form"
                  onSubmit={step === 3 ? handleSubmit : (e) => { e.preventDefault(); goNext(); }}
                >
                  {/* Step 1: Pickup */}
                  {step === 0 && (
                    <div className="book-step">
                      <h2>Step 1 — Pickup Details</h2>
                      <p>Where are we picking up your belongings?</p>
                      <div className="book-form__grid">
                        <div className="book-form__field">
                          <label htmlFor="bk-name">Full Name *</label>
                          <input id="bk-name" type="text" placeholder="Your full name" required value={form.name} onChange={set('name')} />
                        </div>
                        <div className="book-form__field">
                          <label htmlFor="bk-phone">Phone Number *</label>
                          <input id="bk-phone" type="tel" placeholder="+91 XXXXX XXXXX" required value={form.phone} onChange={set('phone')} />
                        </div>
                        <div className="book-form__field book-form__field--full">
                          <label htmlFor="bk-pickup-addr">Pickup Address *</label>
                          <input id="bk-pickup-addr" type="text" placeholder="House / Flat no., Street, Area" required value={form.pickupAddress} onChange={set('pickupAddress')} />
                        </div>
                        <div className="book-form__field">
                          <label htmlFor="bk-pickup-city">Pickup City *</label>
                          <input id="bk-pickup-city" type="text" placeholder="City name" required value={form.pickupCity} onChange={set('pickupCity')} />
                        </div>
                      </div>
                    </div>
                  )}

                  {/* Step 2: Destination */}
                  {step === 1 && (
                    <div className="book-step">
                      <h2>Step 2 — Destination</h2>
                      <p>Where are your belongings going?</p>
                      <div className="book-form__grid">
                        <div className="book-form__field book-form__field--full">
                          <label htmlFor="bk-dest-addr">Destination Address *</label>
                          <input id="bk-dest-addr" type="text" placeholder="House / Flat no., Street, Area" required value={form.destAddress} onChange={set('destAddress')} />
                        </div>
                        <div className="book-form__field">
                          <label htmlFor="bk-dest-city">Destination City *</label>
                          <input id="bk-dest-city" type="text" placeholder="City name" required value={form.destCity} onChange={set('destCity')} />
                        </div>
                      </div>
                    </div>
                  )}

                  {/* Step 3: Move Details */}
                  {step === 2 && (
                    <div className="book-step">
                      <h2>Step 3 — Move Details</h2>
                      <p>Tell us a bit more so we can give you an accurate estimate.</p>
                      <div className="book-form__grid">
                        <div className="book-form__field">
                          <label htmlFor="bk-type">Move Type *</label>
                          <select id="bk-type" required value={form.moveType} onChange={set('moveType')}>
                            <option value="">Select move type</option>
                            <option value="home">Home Shifting</option>
                            <option value="furniture">Furniture</option>
                            <option value="office">Office Relocation</option>
                            <option value="single">Single Item</option>
                            <option value="other">Other</option>
                          </select>
                        </div>
                        <div className="book-form__field">
                          <label htmlFor="bk-date">Moving Date *</label>
                          <input id="bk-date" type="date" required value={form.date} onChange={set('date')} min={new Date().toISOString().split('T')[0]} />
                        </div>
                        <div className="book-form__field">
                          <label htmlFor="bk-items">Approx. Number of Items</label>
                          <input id="bk-items" type="number" placeholder="e.g. 20" value={form.itemCount} onChange={set('itemCount')} min="1" />
                        </div>
                        <div className="book-form__field book-form__field--full">
                          <label htmlFor="bk-notes">Additional Instructions</label>
                          <textarea id="bk-notes" placeholder="Any special requirements, fragile items, access issues, etc." rows={3} value={form.notes} onChange={set('notes')} />
                        </div>
                      </div>
                    </div>
                  )}

                  {/* Step 4: Confirm */}
                  {step === 3 && (
                    <div className="book-step">
                      <h2>Step 4 — Confirm Your Move</h2>
                      <p>Review your details and submit your move request.</p>
                      <div className="book-confirm">
                        <div className="book-confirm__row"><span>Name</span><strong>{form.name}</strong></div>
                        <div className="book-confirm__row"><span>Phone</span><strong>{form.phone}</strong></div>
                        <div className="book-confirm__row"><span>From</span><strong>{form.pickupAddress}, {form.pickupCity}</strong></div>
                        <div className="book-confirm__row"><span>To</span><strong>{form.destAddress}, {form.destCity}</strong></div>
                        <div className="book-confirm__row"><span>Move Type</span><strong style={{ textTransform: 'capitalize' }}>{form.moveType}</strong></div>
                        <div className="book-confirm__row"><span>Date</span><strong>{form.date}</strong></div>
                        {form.itemCount && <div className="book-confirm__row"><span>Items</span><strong>{form.itemCount}</strong></div>}
                        {form.notes && <div className="book-confirm__row book-confirm__row--full"><span>Notes</span><strong>{form.notes}</strong></div>}
                      </div>
                    </div>
                  )}

                  {/* Navigation */}
                  <div className="book-form__nav">
                    {step > 0 && (
                      <button type="button" className="book-form__back" onClick={goPrev}>
                        <ArrowLeft size={16} /> Back
                      </button>
                    )}
                    <button type="submit" className="book-form__next">
                      {step === 3 ? 'Get Moving Estimate' : 'Continue'}
                      <ArrowRight size={16} />
                    </button>
                  </div>
                </motion.form>
              </AnimatePresence>
            )}
          </div>
        </div>
      </section>
    </>
  );
}
