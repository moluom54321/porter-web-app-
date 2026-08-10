import { useState, useRef, useEffect } from 'react';
import './Chatbot.css';

interface Message {
  id: string;
  role: 'user' | 'bot';
  text: string;
  time: string;
}

/* ─── KNOWLEDGE BASE ─── */
const knowledge: { keywords: string[]; answer: string }[] = [
  {
    keywords: ['booking', 'book', 'kaise', 'how to book', 'kaise karein', 'kaise kare', 'kaise book', 'order', 'appoint'],
    answer: '📦 Booking bahut aasan hai!\n\n1️⃣ Website pe "Book a Move" button dabao\n2️⃣ Pickup aur destination address daalo\n3️⃣ Move type select karo (Home Shifting, Furniture, Office etc.)\n4️⃣ Estimate dekho aur confirm karo\n\n👉 Abhi book karo: /book page pe jao!'
  },
  {
    keywords: ['price', 'pricing', 'cost', 'charge', 'kitna', 'rate', 'paisa', 'amount', 'fees', 'kitne', 'kharcha', 'mehnga', 'sasta', 'budget', 'estimate', 'quotation', 'quote'],
    answer: '💰 Porter ki pricing transparent hai — koi hidden charges nahi!\n\nPrice depend karta hai:\n• 📏 Distance (pickup se destination tak)\n• 📦 Items ka type aur quantity\n• 🚛 Vehicle size (tempo, truck, etc.)\n\n✅ Instant estimate paane ke liye /book page pe jao aur apni details daalo. Free estimate milega!'
  },
  {
    keywords: ['service', 'services', 'kya kya', 'kaunse', 'provide', 'offer', 'available', 'saman', 'shifting', 'transport'],
    answer: '🚛 Porter ke services:\n\n🏠 Home Shifting — Poora ghar shift karein\n🛋️ Furniture Transport — Sofa, bed, table safely\n🏢 Office Relocation — Office ka saman safely\n📍 Local Moving — Same city mein move\n🗺️ Intercity Moving — City se city\n📦 Single-Item Delivery — Ek item bhi pick karenge\n\n👉 Details ke liye /services page dekho!'
  },
  {
    keywords: ['track', 'tracking', 'kahan', 'where', 'status', 'live', 'location', 'kitna door', 'pahunch', 'reach'],
    answer: '📍 Real-Time Tracking available hai!\n\nBooking ke baad aapko live updates milte hain:\n✅ Pickup Confirmed\n📦 Loading ho raha hai\n🚛 Raaste mein hai\n🎯 Almost pahunchne wala hai\n✅ Delivered!\n\nHar step pe aapko notification milega.'
  },
  {
    keywords: ['safe', 'safety', 'damage', 'broken', 'toot', 'insurance', 'care', 'careful', 'handle', 'protect', 'suraksha'],
    answer: '🛡️ Aapka saman bilkul safe hai!\n\n✅ Professional trained delivery partners\n✅ Careful loading & unloading\n✅ Proper packaging support\n✅ Real-time tracking\n✅ Damage protection available\n\nHum har item ko care se handle karte hain!'
  },
  {
    keywords: ['contact', 'phone', 'email', 'call', 'number', 'helpline', 'support', 'complaint', 'baat', 'sampark'],
    answer: '📞 Humse contact karna bahut easy hai!\n\n👉 /contact page pe jao — wahan aap:\n• Phone call kar sakte ho\n• Email bhej sakte ho\n• Contact form fill kar sakte ho\n\nHumari team jaldi se jaldi reply karegi!'
  },
  {
    keywords: ['time', 'kitna time', 'duration', 'kab tak', 'delivery time', 'fast', 'jaldi', 'urgent', 'express', 'same day'],
    answer: '⏰ Delivery time depend karta hai:\n\n🏙️ Local (same city): Same day / Next day\n🗺️ Intercity: 1-3 days (distance ke hisaab se)\n⚡ Express options bhi available hain!\n\nExact time estimate ke liye /book page pe apni details daalo.'
  },
  {
    keywords: ['city', 'cities', 'where', 'area', 'location', 'kahan kahan', 'available', 'delhi', 'mumbai', 'bangalore', 'hyderabad', 'pune', 'chennai', 'kolkata'],
    answer: '🗺️ Porter India ke major cities mein available hai:\n\n🏙️ Delhi NCR\n🏙️ Mumbai\n🏙️ Bangalore\n🏙️ Hyderabad\n🏙️ Pune\n🏙️ Chennai\n🏙️ Kolkata\n🏙️ Aur bhi bahut saare cities!\n\nApna area check karne ke liye /book page pe try karo.'
  },
  {
    keywords: ['vehicle', 'truck', 'tempo', 'gaadi', 'van', 'size', 'capacity', 'kitna saman'],
    answer: '🚛 Multiple vehicle options:\n\n🛺 Mini Tempo — Small items\n🚚 Tempo — Medium load\n🚛 Truck — Full house shifting\n📦 Capacity: 500 kg se 5000+ kg tak\n\nAapke saman ke hisaab se best vehicle suggest hoga booking ke time!'
  },
  {
    keywords: ['cancel', 'refund', 'cancellation', 'band', 'roko', 'stop', 'nahi chahiye'],
    answer: '🔄 Cancellation Policy:\n\n✅ Free cancellation available hai (time limit ke andar)\n✅ Refund process simple hai\n\nCancel karne ke liye humse contact karein: /contact page pe jao.\n\nNote: Exact cancellation terms booking ke time dikhaye jaate hain.'
  },
  {
    keywords: ['payment', 'pay', 'upi', 'cash', 'online', 'card', 'paytm', 'phonepe', 'gpay'],
    answer: '💳 Payment options:\n\n✅ Cash on Delivery\n✅ UPI (GPay, PhonePe, Paytm)\n✅ Debit/Credit Card\n✅ Net Banking\n✅ Wallet\n\nJo method aapko convenient lage, wo use karo!'
  },
  {
    keywords: ['hello', 'hi', 'hey', 'namaste', 'namaskar', 'hlo', 'hii', 'good morning', 'good evening', 'good afternoon'],
    answer: 'Namaste! 🙏 Main Porter ka assistant hoon.\n\nAapki kaise madad kar sakta hoon? Aap mujhse pooch sakte ho:\n\n📦 Booking kaise karein\n💰 Price kitna hai\n🚛 Kaunse services hain\n📍 Tracking kaise karein\n\nYa koi bhi sawaal poochein!'
  },
  {
    keywords: ['thank', 'thanks', 'shukriya', 'dhanyavaad', 'thnx', 'thx', 'ok thanks'],
    answer: 'Shukriya! 🙏😊\n\nKoi aur sawaal ho toh zaroor poochein. Porter hamesha aapki seva mein hai!\n\n👉 Move book karna hai toh /book page pe jao!'
  },
  {
    keywords: ['partner', 'driver', 'delivery boy', 'worker', 'staff', 'kaun aayega'],
    answer: '👨‍💼 Porter ke Delivery Partners:\n\n✅ Professionally trained\n✅ Background verified\n✅ ID proof ke saath aate hain\n✅ Experienced movers\n✅ Polite aur helpful\n\nAapke saman ko care se handle karte hain!'
  },
  {
    keywords: ['furniture', 'sofa', 'bed', 'table', 'almirah', 'wardrobe', 'cupboard', 'fridge', 'washing machine', 'ac'],
    answer: '🛋️ Furniture & Appliance Transport:\n\n✅ Sofa, Bed, Table, Wardrobe\n✅ Fridge, Washing Machine, AC\n✅ Proper packaging & handling\n✅ Loading/unloading included\n\nSingle item bhi pick karte hain! 👉 /book pe jao aur book karo.'
  },
  {
    keywords: ['office', 'corporate', 'business', 'company', 'commercial'],
    answer: '🏢 Office Relocation Service:\n\n✅ Complete office shifting\n✅ IT equipment safe handling\n✅ Furniture disassembly & reassembly\n✅ Minimal downtime\n✅ Weekend shifting available\n\nApne office move ke liye /book page pe jao!'
  },
  {
    keywords: ['packing', 'pack', 'packaging', 'wrap', 'bubble wrap', 'box'],
    answer: '📦 Packing Services:\n\n✅ Bubble wrap for fragile items\n✅ Cardboard boxes provided\n✅ Professional packing\n✅ Labeling for easy identification\n\nBooking ke time packing service add kar sakte ho!'
  },
  {
    keywords: ['about', 'porter kya', 'company', 'kaun hai', 'brand', 'kya hai porter'],
    answer: '🚛 Porter — India\'s Trusted Moving Partner!\n\nPorter professional home moving aur logistics service hai. Hum provide karte hain:\n\n✅ Safe & reliable moving\n✅ Transparent pricing\n✅ Trained delivery partners\n✅ Real-time tracking\n✅ Pan-India coverage\n\nLakho logo ne Porter pe bharosa kiya hai! 💙'
  },
];

/* ─── SMART MATCHING FUNCTION ─── */
function findAnswer(input: string): string {
  const lower = input.toLowerCase().trim();

  let bestMatch = { score: 0, answer: '' };

  for (const item of knowledge) {
    let score = 0;
    for (const kw of item.keywords) {
      if (lower.includes(kw.toLowerCase())) {
        score += kw.length; // longer keyword match = higher score
      }
    }
    if (score > bestMatch.score) {
      bestMatch = { score, answer: item.answer };
    }
  }

  if (bestMatch.score > 0) {
    return bestMatch.answer;
  }

  // Default response
  return '🤔 Yeh sawaal samajh nahi aaya. Aap yeh pooch sakte ho:\n\n📦 "Booking kaise karein?"\n💰 "Price kitna hai?"\n🚛 "Kaunse services hain?"\n📍 "Tracking kaise hogi?"\n📞 "Contact kaise karein?"\n\nYa /contact page pe humse directly baat karo!';
}

/* ─── HELPER FUNCTIONS ─── */
const QUICK_QUESTIONS = [
  '📦 Booking kaise karein?',
  '💰 Kitna charge hoga?',
  '🚛 Kaunse services hain?',
  '📍 Tracking kaise karein?',
];

function getTime() {
  return new Date().toLocaleTimeString('en-IN', { hour: '2-digit', minute: '2-digit' });
}

function saveToOwnerLog(userMsg: string, botReply: string) {
  const log = JSON.parse(localStorage.getItem('porter_chat_log') || '[]');
  log.push({
    id: Date.now(),
    userMessage: userMsg,
    botReply,
    timestamp: new Date().toISOString(),
  });
  localStorage.setItem('porter_chat_log', JSON.stringify(log));
}

export default function Chatbot() {
  const [open, setOpen] = useState(false);
  const [messages, setMessages] = useState<Message[]>([
    {
      id: '0',
      role: 'bot',
      text: 'Namaste! 🙏 Main Porter ka assistant hoon. Aapki kaise madad kar sakta hoon?\n\nNeeche koi bhi button dabao ya apna sawaal likhein!',
      time: getTime(),
    },
  ]);
  const [input, setInput] = useState('');
  const [loading, setLoading] = useState(false);
  const [unread, setUnread] = useState(0);
  const bottomRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (open) {
      setUnread(0);
      setTimeout(() => inputRef.current?.focus(), 300);
    }
  }, [open]);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, loading]);

  function sendMessage(text?: string) {
    const msgText = (text || input).trim();
    if (!msgText || loading) return;

    const userMsg: Message = { id: Date.now().toString(), role: 'user', text: msgText, time: getTime() };
    setMessages(prev => [...prev, userMsg]);
    setInput('');
    setLoading(true);

    // Simulate typing delay for natural feel
    setTimeout(() => {
      const reply = findAnswer(msgText);
      const botMsg: Message = { id: (Date.now() + 1).toString(), role: 'bot', text: reply, time: getTime() };
      setMessages(prev => [...prev, botMsg]);
      saveToOwnerLog(msgText, reply);
      setLoading(false);

      if (!open) setUnread(n => n + 1);
    }, 600 + Math.random() * 800); // 600ms-1400ms typing delay
  }

  return (
    <>
      {/* Floating Button */}
      <button
        id="chatbot-toggle"
        className={`chatbot-fab ${open ? 'chatbot-fab--open' : ''}`}
        onClick={() => setOpen(o => !o)}
        aria-label="Open chat"
      >
        {open ? (
          <svg width="22" height="22" fill="none" stroke="currentColor" strokeWidth="2.5" viewBox="0 0 24 24">
            <line x1="18" y1="6" x2="6" y2="18" /><line x1="6" y1="6" x2="18" y2="18" />
          </svg>
        ) : (
          <svg width="24" height="24" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
            <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z" />
          </svg>
        )}
        {!open && unread > 0 && <span className="chatbot-fab__badge">{unread}</span>}
      </button>

      {/* Chat Window */}
      <div className={`chatbot-window ${open ? 'chatbot-window--open' : ''}`} role="dialog" aria-label="Porter Chat">

        {/* Header */}
        <div className="chatbot-header">
          <div className="chatbot-header__avatar">P</div>
          <div className="chatbot-header__info">
            <span className="chatbot-header__name">Porter Assistant</span>
            <span className="chatbot-header__status">
              <span className="chatbot-header__dot" /> Online — 24/7 Support
            </span>
          </div>
          <button className="chatbot-header__close" onClick={() => setOpen(false)} aria-label="Close">
            <svg width="18" height="18" fill="none" stroke="currentColor" strokeWidth="2.5" viewBox="0 0 24 24">
              <line x1="18" y1="6" x2="6" y2="18" /><line x1="6" y1="6" x2="18" y2="18" />
            </svg>
          </button>
        </div>

        {/* Messages */}
        <div className="chatbot-messages">
          {messages.map(msg => (
            <div key={msg.id} className={`chatbot-msg chatbot-msg--${msg.role}`}>
              {msg.role === 'bot' && <div className="chatbot-msg__avatar">🚛</div>}
              <div className="chatbot-msg__bubble">
                <p>{msg.text}</p>
                <span className="chatbot-msg__time">{msg.time}</span>
              </div>
            </div>
          ))}

          {loading && (
            <div className="chatbot-msg chatbot-msg--bot">
              <div className="chatbot-msg__avatar">🚛</div>
              <div className="chatbot-msg__bubble chatbot-typing">
                <span /><span /><span />
              </div>
            </div>
          )}
          <div ref={bottomRef} />
        </div>

        {/* Quick Questions */}
        {messages.length <= 2 && (
          <div className="chatbot-quick">
            {QUICK_QUESTIONS.map(q => (
              <button key={q} className="chatbot-quick__btn" onClick={() => sendMessage(q)}>
                {q}
              </button>
            ))}
          </div>
        )}

        {/* Input */}
        <form
          className="chatbot-input"
          onSubmit={e => { e.preventDefault(); sendMessage(); }}
        >
          <input
            ref={inputRef}
            type="text"
            id="chatbot-input-field"
            placeholder="Apna sawaal likhein..."
            value={input}
            onChange={e => setInput(e.target.value)}
            disabled={loading}
            autoComplete="off"
          />
          <button type="submit" disabled={!input.trim() || loading} aria-label="Send">
            <svg width="20" height="20" fill="none" stroke="currentColor" strokeWidth="2.2" viewBox="0 0 24 24">
              <line x1="22" y1="2" x2="11" y2="13" />
              <polygon points="22 2 15 22 11 13 2 9 22 2" />
            </svg>
          </button>
        </form>
      </div>
    </>
  );
}
