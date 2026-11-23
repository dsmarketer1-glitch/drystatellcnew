import React, { useState, useRef, useEffect } from 'react';
import emailjs from '@emailjs/browser';

// --- EmailJS config (reuses the same service, public key, and template as
// the Contact Us form so leads land in the same inbox). ---
const EMAILJS_SERVICE_ID = 'service_e1ugpf3';
const EMAILJS_PUBLIC_KEY = 'oy9zG3K10fg8umT6L';
const EMAILJS_TEMPLATE_ID = 'template_r2i68b6'; // shared "Contact Us" template

const PHONE = '214-785-1130';
const PHONE_HREF = 'tel:2147851130';

const SERVICE_OPTIONS = [
  'Water Damage Restoration',
  'Fire & Smoke Damage',
  'Flood Damage',
  'Storm Damage',
  'Sewage Cleanup',
  'Reconstruction',
  'Water Removal',
  'Content Cleaning',
  'Air Duct Cleaning',
  'Carpet Cleaning',
  'Tile & Grout Cleaning',
  'Other / Not sure',
];

function ChatWidget() {
  const [open, setOpen] = useState(false);
  const [started, setStarted] = useState(false);
  // phase: name | phone | emergency | service | address | emergencyEnd | done
  const [phase, setPhase] = useState('name');
  const [messages, setMessages] = useState([]);
  const [draft, setDraft] = useState('');
  const [serviceSel, setServiceSel] = useState('');
  const [data, setData] = useState({ name: '', phone: '', emergency: null, service: '', address: '' });
  const scrollRef = useRef(null);

  // Kick off the conversation the first time the panel is opened.
  useEffect(() => {
    if (open && !started) {
      setStarted(true);
      setMessages([
        { from: 'bot', text: "Hi there! 👋 I'm the DryState Assistant. I'll help you get fast restoration help." },
        { from: 'bot', text: "First, what's your name?" },
      ]);
      setPhase('name');
    }
  }, [open, started]);

  // Auto-scroll to the newest message.
  useEffect(() => {
    if (scrollRef.current) scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
  }, [messages, phase, open]);

  const pushBot = (text) => setMessages((m) => [...m, { from: 'bot', text }]);
  const pushUser = (text) => setMessages((m) => [...m, { from: 'user', text }]);

  const sendLead = (lead) => {
    // Map chatbot data onto the shared Contact Us template's variable names.
    const params = {
      full_name: lead.name,
      phone: lead.phone,
      email: 'Not provided (via chatbot)',
      service_type: lead.service,
      emergency: lead.emergency ? 'YES — EMERGENCY' : 'No',
      address: lead.address || 'Not provided (emergency call-in)',
      source: 'Website Chatbot',
      message: 'Submitted via the website chatbot.',
    };
    emailjs
      .send(EMAILJS_SERVICE_ID, EMAILJS_TEMPLATE_ID, params, { publicKey: EMAILJS_PUBLIC_KEY })
      .catch((err) => console.error('[ChatWidget] lead email failed', err));
  };

  const delay = (fn) => setTimeout(fn, 350);

  const submitText = () => {
    const val = draft.trim();
    if (!val) return;
    pushUser(val);
    setDraft('');

    if (phase === 'name') {
      const nd = { ...data, name: val };
      setData(nd);
      delay(() => {
        pushBot(`Thanks, ${val}! What's the best phone number to reach you?`);
        setPhase('phone');
      });
    } else if (phase === 'phone') {
      const digits = val.replace(/\D/g, '');
      if (digits.length < 10) {
        delay(() => pushBot("That doesn't look like a complete number. Please enter a 10-digit phone number."));
        return;
      }
      const nd = { ...data, phone: val };
      setData(nd);
      delay(() => {
        pushBot('Is this an emergency?');
        setPhase('emergency');
      });
    } else if (phase === 'address') {
      const nd = { ...data, address: val };
      setData(nd);
      sendLead(nd);
      delay(() => {
        pushBot(
          `Thank you, ${nd.name}! ✅ We've received your request and our team will reach out shortly at ${nd.phone}. ` +
            `If you need help sooner, call us anytime at ${PHONE}.`
        );
        setPhase('done');
      });
    }
  };

  const chooseEmergency = (isEmergency) => {
    pushUser(isEmergency ? "Yes, it's an emergency" : 'No, not urgent');
    const nd = { ...data, emergency: isEmergency };
    setData(nd);
    delay(() => {
      pushBot('What type of service do you need?');
      setPhase('service');
    });
  };

  const submitService = () => {
    if (!serviceSel) return;
    pushUser(serviceSel);
    const nd = { ...data, service: serviceSel };
    setData(nd);
    if (nd.emergency) {
      sendLead(nd);
      delay(() => {
        pushBot(
          "This sounds urgent. The fastest way to get help is to call us right now — our crews are on standby 24/7 across DFW."
        );
        setPhase('emergencyEnd');
      });
    } else {
      delay(() => {
        pushBot("Got it. What's the property address where service is needed?");
        setPhase('address');
      });
    }
  };

  const onKeyDown = (e) => {
    if (e.key === 'Enter') {
      e.preventDefault();
      submitText();
    }
  };

  const textPhase = phase === 'name' || phase === 'phone' || phase === 'address';
  const placeholder =
    phase === 'name' ? 'Type your name…' : phase === 'phone' ? 'Your phone number…' : 'Property address…';

  return (
    <div className="dschat">
      {/* Launcher bubble */}
      {!open && (
        <button className="dschat-launcher" onClick={() => setOpen(true)} aria-label="Open chat">
          <span className="material-symbols-outlined">chat</span>
          <span className="dschat-launcher-label">Need help?</span>
        </button>
      )}

      {/* Panel */}
      {open && (
        <div className="dschat-panel" role="dialog" aria-label="DryState Assistant chat">
          <div className="dschat-header">
            <div className="dschat-header-id">
              <div className="dschat-avatar">
                <span className="material-symbols-outlined">support_agent</span>
              </div>
              <div>
                <div className="dschat-title">DryState Assistant</div>
                <div className="dschat-status"><span className="dschat-dot" /> Online · replies instantly</div>
              </div>
            </div>
            <button className="dschat-close" onClick={() => setOpen(false)} aria-label="Close chat">
              <span className="material-symbols-outlined">close</span>
            </button>
          </div>

          <div className="dschat-body" ref={scrollRef}>
            {messages.map((m, i) => (
              <div key={i} className={`dschat-msg dschat-msg-${m.from}`}>
                {m.text}
              </div>
            ))}

            {phase === 'emergencyEnd' && (
              <a href={PHONE_HREF} className="dschat-callbtn" onClick={() => pushUser('Calling now…')}>
                <span className="material-symbols-outlined">call</span>
                Call {PHONE} now
              </a>
            )}
          </div>

          {/* Input area changes per step */}
          <div className="dschat-input">
            {textPhase && (
              <div className="dschat-textrow">
                <input
                  type={phase === 'phone' ? 'tel' : 'text'}
                  value={draft}
                  onChange={(e) => setDraft(e.target.value)}
                  onKeyDown={onKeyDown}
                  placeholder={placeholder}
                  autoFocus
                />
                <button onClick={submitText} aria-label="Send">
                  <span className="material-symbols-outlined">send</span>
                </button>
              </div>
            )}

            {phase === 'emergency' && (
              <div className="dschat-choices">
                <button className="dschat-choice dschat-choice-danger" onClick={() => chooseEmergency(true)}>
                  Yes, it's an emergency
                </button>
                <button className="dschat-choice" onClick={() => chooseEmergency(false)}>
                  No, not urgent
                </button>
              </div>
            )}

            {phase === 'service' && (
              <div className="dschat-textrow">
                <select value={serviceSel} onChange={(e) => setServiceSel(e.target.value)}>
                  <option value="">Select a service…</option>
                  {SERVICE_OPTIONS.map((s) => (
                    <option key={s} value={s}>
                      {s}
                    </option>
                  ))}
                </select>
                <button onClick={submitService} aria-label="Continue" disabled={!serviceSel}>
                  <span className="material-symbols-outlined">arrow_forward</span>
                </button>
              </div>
            )}

            {(phase === 'done' || phase === 'emergencyEnd') && (
              <div className="dschat-footnote">Powered by DryState Restoration · 24/7 Emergency Response</div>
            )}
          </div>
        </div>
      )}
    </div>
  );
}

export default ChatWidget;
