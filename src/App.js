import React, { useState } from 'react';

const C = {
  primary: '#0f5132', dark: '#052e16', light: '#f0fdf4',
  accent: '#16a34a', border: '#bbf7d0', borderG: '#d1d5db',
  text: '#111827', muted: '#6b7280', white: '#ffffff', bg: '#f9fafb',
};

const inp = {
  width: '100%', padding: '10px 12px',
  border: `1.5px solid ${C.borderG}`, borderRadius: 9,
  fontSize: 14, color: C.text, outline: 'none',
  fontFamily: 'inherit', background: C.white, boxSizing: 'border-box',
};
const sel = { ...inp, cursor: 'pointer' };
const ta  = { ...inp, resize: 'vertical', minHeight: 90 };
const btn = {
  width: '100%', padding: 12, background: C.primary,
  color: '#fff', border: 'none', borderRadius: 10,
  fontSize: 15, fontWeight: 600, cursor: 'pointer',
  fontFamily: 'inherit', marginTop: 8,
};
const lbl = { display: 'block', fontSize: 13, fontWeight: 500, color: C.muted, marginBottom: 5 };
const fg  = { marginBottom: 16 };
const sec = {
  fontSize: 11, fontWeight: 600, color: C.accent,
  textTransform: 'uppercase', letterSpacing: '0.7px',
  margin: '20px 0 12px', paddingBottom: 6,
  borderBottom: `1px solid ${C.border}`,
};
const card = {
  background: C.white, borderRadius: 16,
  border: `1px solid ${C.borderG}`, padding: '36px 32px',
  width: '100%', boxShadow: '0 4px 24px rgba(0,0,0,0.07)',
};

/* Step Bar */
function StepBar({ step }) {
  const steps = ['Register', 'Details', 'Confirmed', 'Services'];
  return (
    <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', marginBottom: 28 }}>
      {steps.map((s, i) => (
        <React.Fragment key={i}>
          <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
            <div style={{
              width: 30, height: 30, borderRadius: '50%',
              display: 'flex', alignItems: 'center', justifyContent: 'center',
              fontSize: 13, fontWeight: 600,
              background: step > i + 1 ? C.accent : step === i + 1 ? C.primary : C.borderG,
              color: step >= i + 1 ? '#fff' : C.muted,
            }}>
              {step > i + 1 ? '✓' : i + 1}
            </div>
            <div style={{ fontSize: 11, color: step === i + 1 ? C.primary : C.muted, fontWeight: step === i + 1 ? 600 : 400, marginTop: 4, whiteSpace: 'nowrap' }}>{s}</div>
          </div>
          {i < steps.length - 1 && (
            <div style={{ width: 40, height: 2, background: step > i + 1 ? C.accent : C.borderG, marginBottom: 16, flexShrink: 0 }} />
          )}
        </React.Fragment>
      ))}
    </div>
  );
}

/* Header */
function Header({ user, onLogout }) {
  return (
    <header style={{ background: C.primary, padding: '0 2rem', height: 60, display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
      <div>
        <div style={{ color: '#fff', fontFamily: "'DM Serif Display',Georgia,serif", fontSize: 22, fontWeight: 400 }}>Arurat Care</div>
        <div style={{ color: 'rgba(255,255,255,0.6)', fontSize: 11 }}>Healthcare Support NGO</div>
      </div>
      {user && (
        <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
          <span style={{ color: 'rgba(255,255,255,0.85)', fontSize: 13 }}>Hello, {user.name}</span>
          <button onClick={onLogout} style={{ background: 'rgba(255,255,255,0.15)', border: '1px solid rgba(255,255,255,0.3)', color: '#fff', borderRadius: 7, padding: '5px 12px', fontSize: 12, cursor: 'pointer', fontFamily: 'inherit' }}>Logout</button>
        </div>
      )}
    </header>
  );
}

/* Footer */
function Footer() {
  return (
    <footer style={{ background: C.dark, color: 'rgba(255,255,255,0.7)', textAlign: 'center', padding: '14px 1rem', fontSize: 13 }}>
      © 2026 Arurat Care NGO &nbsp;|&nbsp; For medical emergencies call <strong style={{ color: '#fff' }}>108</strong>
    </footer>
  );
}

/* PAGE 1 — Auth */
function AuthPage({ onAuth }) {
  const [tab, setTab] = useState('login');
  const [login, setLogin] = useState({ email: '', password: '' });
  const [signup, setSignup] = useState({ name: '', phone: '', email: '', password: '' });
  const [err, setErr] = useState('');

  const doLogin = (e) => {
    e.preventDefault();
    if (!login.email || !login.password) { setErr('Please fill in all fields.'); return; }
    onAuth({ name: login.email.split('@')[0], email: login.email });
  };
  const doSignup = (e) => {
    e.preventDefault();
    if (!signup.name || !signup.phone || !signup.email || !signup.password) { setErr('Please fill in all fields.'); return; }
    onAuth({ name: signup.name, email: signup.email, phone: signup.phone });
  };

  const tabBtn = (active) => ({
    flex: 1, padding: '9px 0', border: 'none', borderRadius: 8, cursor: 'pointer',
    fontSize: 14, fontWeight: active ? 600 : 400, fontFamily: 'inherit',
    background: active ? C.primary : 'transparent', color: active ? '#fff' : C.primary,
  });

  return (
    <div style={{ minHeight: '100vh', background: C.bg, fontFamily: "'DM Sans',system-ui,sans-serif", display: 'flex', flexDirection: 'column' }}>
      <Header />
      <div style={{ flex: 1, display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '40px 1rem' }}>
        <div style={{ ...card, maxWidth: 440 }}>
          <div style={{ fontFamily: "'DM Serif Display',Georgia,serif", fontSize: 26, fontWeight: 400, color: C.primary, marginBottom: 4 }}>
            {tab === 'login' ? 'Welcome back' : 'Create account'}
          </div>
          <div style={{ fontSize: 14, color: C.muted, marginBottom: 22 }}>
            {tab === 'login' ? 'Sign in to access your healthcare portal' : 'Register to access free healthcare support'}
          </div>

          <div style={{ display: 'flex', background: C.light, borderRadius: 10, padding: 4, marginBottom: 22, gap: 4 }}>
            <button style={tabBtn(tab === 'login')} onClick={() => { setTab('login'); setErr(''); }}>Login</button>
            <button style={tabBtn(tab === 'signup')} onClick={() => { setTab('signup'); setErr(''); }}>Sign Up</button>
          </div>

          {err && <div style={{ background: '#fef2f2', border: '1px solid #fca5a5', color: '#b91c1c', borderRadius: 8, padding: '10px 14px', fontSize: 13, marginBottom: 14 }}>{err}</div>}

          {tab === 'login' ? (
            <form onSubmit={doLogin}>
              <div style={fg}><label style={lbl}>Email Address *</label><input style={inp} type="email" placeholder="your@email.com" value={login.email} onChange={e => setLogin(p => ({ ...p, email: e.target.value }))} required /></div>
              <div style={fg}><label style={lbl}>Password *</label><input style={inp} type="password" placeholder="Enter your password" value={login.password} onChange={e => setLogin(p => ({ ...p, password: e.target.value }))} required /></div>
              <button style={btn} type="submit">Login →</button>
              <div style={{ textAlign: 'center', fontSize: 13, color: C.muted, marginTop: 14 }}>
                Don't have an account? <button style={{ background: 'none', border: 'none', color: C.accent, fontWeight: 600, cursor: 'pointer', fontSize: 13, fontFamily: 'inherit', textDecoration: 'underline' }} onClick={() => { setTab('signup'); setErr(''); }}>Sign Up</button>
              </div>
            </form>
          ) : (
            <form onSubmit={doSignup}>
              <div style={fg}><label style={lbl}>Full Name *</label><input style={inp} placeholder="Your full name" value={signup.name} onChange={e => setSignup(p => ({ ...p, name: e.target.value }))} required /></div>
              <div style={fg}><label style={lbl}>Phone Number *</label><input style={inp} type="tel" placeholder="+91 XXXXX XXXXX" value={signup.phone} onChange={e => setSignup(p => ({ ...p, phone: e.target.value }))} required /></div>
              <div style={fg}><label style={lbl}>Email Address *</label><input style={inp} type="email" placeholder="your@email.com" value={signup.email} onChange={e => setSignup(p => ({ ...p, email: e.target.value }))} required /></div>
              <div style={fg}><label style={lbl}>Password *</label><input style={inp} type="password" placeholder="Create a password" value={signup.password} onChange={e => setSignup(p => ({ ...p, password: e.target.value }))} required /></div>
              <button style={btn} type="submit">Create Account →</button>
              <div style={{ textAlign: 'center', fontSize: 13, color: C.muted, marginTop: 14 }}>
                Already have an account? <button style={{ background: 'none', border: 'none', color: C.accent, fontWeight: 600, cursor: 'pointer', fontSize: 13, fontFamily: 'inherit', textDecoration: 'underline' }} onClick={() => { setTab('login'); setErr(''); }}>Login</button>
              </div>
            </form>
          )}
        </div>
      </div>
      <Footer />
    </div>
  );
}

/* PAGE 2 — Patient Form */
function PatientFormPage({ user, onSubmit, onLogout }) {
  const [form, setForm] = useState({ name: user?.name || '', age: '', gender: '', district: '', phone: user?.phone || '', email: user?.email || '', condition: '', urgency: 'routine', message: '' });
  const h = (e) => setForm(p => ({ ...p, [e.target.name]: e.target.value }));

  return (
    <div style={{ minHeight: '100vh', background: C.bg, fontFamily: "'DM Sans',system-ui,sans-serif", display: 'flex', flexDirection: 'column' }}>
      <Header user={user} onLogout={onLogout} />
      <div style={{ flex: 1, display: 'flex', alignItems: 'flex-start', justifyContent: 'center', padding: '32px 1rem 48px' }}>
        <div style={{ ...card, maxWidth: 660 }}>
          <StepBar step={2} />
          <div style={{ fontFamily: "'DM Serif Display',Georgia,serif", fontSize: 26, color: C.primary, marginBottom: 4 }}>Patient Registration</div>
          <div style={{ fontSize: 14, color: C.muted, marginBottom: 4 }}>Fill in the details below. Our team will contact you within 24 hours.</div>

          <form onSubmit={e => { e.preventDefault(); onSubmit(form); }}>
            <div style={sec}>Personal Information</div>
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 16 }}>
              <div style={fg}><label style={lbl}>Full Name *</label><input style={inp} name="name" value={form.name} onChange={h} placeholder="Your full name" required /></div>
              <div style={fg}><label style={lbl}>Age *</label><input style={inp} name="age" type="number" value={form.age} onChange={h} placeholder="Age in years" min="1" max="120" required /></div>
              <div style={fg}><label style={lbl}>Gender *</label>
                <select style={sel} name="gender" value={form.gender} onChange={h} required>
                  <option value="">Select gender</option>
                  <option>Male</option><option>Female</option><option>Other</option><option>Prefer not to say</option>
                </select>
              </div>
              <div style={fg}><label style={lbl}>District / City *</label><input style={inp} name="district" value={form.district} onChange={h} placeholder="Your district or city" required /></div>
            </div>

            <div style={sec}>Contact Details</div>
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 16 }}>
              <div style={fg}><label style={lbl}>Phone Number *</label><input style={inp} name="phone" type="tel" value={form.phone} onChange={h} placeholder="+91 XXXXX XXXXX" required /></div>
              <div style={fg}><label style={lbl}>Email Address</label><input style={inp} name="email" type="email" value={form.email} onChange={h} placeholder="Optional" /></div>
            </div>

            <div style={sec}>Medical Information</div>
            <div style={fg}><label style={lbl}>Primary Condition / Reason for Support *</label><input style={inp} name="condition" value={form.condition} onChange={h} placeholder="e.g. Diabetes follow-up, Mental health support, General checkup" required /></div>
            <div style={fg}>
              <label style={lbl}>Urgency Level</label>
              <div style={{ display: 'flex', gap: 20, flexWrap: 'wrap', marginTop: 6 }}>
                {[{ v: 'routine', l: '🟢 Routine' }, { v: 'soon', l: '🟡 Need help soon' }, { v: 'urgent', l: '🔴 Urgent' }].map(u => (
                  <label key={u.v} style={{ display: 'flex', alignItems: 'center', gap: 7, fontSize: 14, color: C.text, cursor: 'pointer' }}>
                    <input type="radio" name="urgency" value={u.v} checked={form.urgency === u.v} onChange={h} style={{ accentColor: C.primary, width: 16, height: 16 }} />
                    {u.l}
                  </label>
                ))}
              </div>
            </div>
            <div style={fg}><label style={lbl}>Additional Message</label><textarea style={ta} name="message" value={form.message} onChange={h} placeholder="Any additional details or specific requests..." /></div>

            <button style={btn} type="submit">Submit Patient Registration →</button>
          </form>
        </div>
      </div>
      <Footer />
    </div>
  );
}

/* PAGE 3 — Success */
function SuccessPage({ user, formData, onNext, onLogout }) {
  const urgencyLabel = { routine: '🟢 Routine', soon: '🟡 Need help soon', urgent: '🔴 Urgent' };
  return (
    <div style={{ minHeight: '100vh', background: C.bg, fontFamily: "'DM Sans',system-ui,sans-serif", display: 'flex', flexDirection: 'column' }}>
      <Header user={user} onLogout={onLogout} />
      <div style={{ flex: 1, display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '40px 1rem' }}>
        <div style={{ ...card, maxWidth: 500, textAlign: 'center' }}>
          <StepBar step={3} />
          <div style={{ width: 72, height: 72, borderRadius: '50%', background: '#dcfce7', display: 'flex', alignItems: 'center', justifyContent: 'center', margin: '0 auto 20px', fontSize: 36 }}>✅</div>
          <div style={{ fontFamily: "'DM Serif Display',Georgia,serif", fontSize: 26, color: C.primary, marginBottom: 6 }}>Appointment Confirmed!</div>
          <div style={{ fontSize: 14, color: C.muted, marginBottom: 22 }}>
            Thank you, <strong style={{ color: C.primary }}>{formData?.name}</strong>. Your registration has been received.
          </div>
          <div style={{ background: C.light, border: `1px solid ${C.border}`, borderRadius: 12, padding: '16px 20px', textAlign: 'left', marginBottom: 18 }}>
            {[['Condition', formData?.condition], ['Urgency', urgencyLabel[formData?.urgency]], ['Contact', formData?.phone], ['District', formData?.district]].map(([k, v]) => (
              <div key={k} style={{ display: 'flex', justifyContent: 'space-between', padding: '6px 0', borderBottom: `1px solid ${C.border}`, fontSize: 14 }}>
                <span style={{ color: C.muted }}>{k}</span>
                <span style={{ color: C.text, fontWeight: 500 }}>{v}</span>
              </div>
            ))}
          </div>
          <div style={{ background: '#fffbeb', border: '1px solid #fcd34d', borderRadius: 10, padding: '10px 14px', fontSize: 13, color: '#92400e', marginBottom: 22 }}>
            📞 Our team will contact you within <strong>24 hours</strong> at {formData?.phone}
          </div>
          <button style={btn} onClick={onNext}>Explore Our Services →</button>
        </div>
      </div>
      <Footer />
    </div>
  );
}

/* PAGE 4 — Services */
function ServicesPage({ user, onLogout }) {
  const services = [
    { icon: '🏥', title: 'Free Consultations', text: 'Access general physician consultations at zero cost through our NGO network.' },
    { icon: '🧠', title: 'Mental Health Support', text: 'Counselling sessions with trained professionals for emotional well-being.' },
    { icon: '🌾', title: 'Rural Outreach', text: 'Mobile medical camps and door-to-door health screenings in underserved areas.' },
    { icon: '💊', title: 'Medicine Assistance', text: 'Subsidised or free essential medicines for registered patients below poverty line.' },
    { icon: '🩺', title: 'Preventive Care', text: 'Vaccination drives, nutrition guidance, and chronic disease management programs.' },
    { icon: '📞', title: '24/7 Helpline', text: 'Call our support line anytime. For emergencies, always call 108 immediately.' },
  ];
  return (
    <div style={{ minHeight: '100vh', background: C.bg, fontFamily: "'DM Sans',system-ui,sans-serif", display: 'flex', flexDirection: 'column' }}>
      <Header user={user} onLogout={onLogout} />
      <div style={{ flex: 1, padding: '40px 1.5rem 48px' }}>
        <div style={{ maxWidth: 820, margin: '0 auto' }}>
          <StepBar step={4} />
          <div style={{ fontFamily: "'DM Serif Display',Georgia,serif", fontSize: 30, color: C.primary, marginBottom: 6 }}>Our Services</div>
          <div style={{ fontSize: 14, color: C.muted, marginBottom: 28 }}>Arurat Care provides accessible, compassionate healthcare to communities in need.</div>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(230px, 1fr))', gap: 20 }}>
            {services.map((s, i) => (
              <div key={i} style={{ background: C.white, border: `1px solid ${C.border}`, borderRadius: 14, padding: '22px 20px' }}>
                <div style={{ fontSize: 32, marginBottom: 10 }}>{s.icon}</div>
                <div style={{ fontWeight: 600, fontSize: 15, color: C.primary, marginBottom: 6 }}>{s.title}</div>
                <div style={{ fontSize: 13, color: C.muted, lineHeight: 1.65 }}>{s.text}</div>
              </div>
            ))}
          </div>
          <div style={{ marginTop: 32, background: C.primary, borderRadius: 14, padding: '28px 32px', color: '#fff', display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: 16 }}>
            <div>
              <div style={{ fontFamily: "'DM Serif Display',Georgia,serif", fontSize: 20, marginBottom: 4 }}>Need immediate help?</div>
              <div style={{ fontSize: 14, opacity: 0.85 }}>Call our 24/7 helpline or reach the national emergency service</div>
            </div>
            <div style={{ background: '#fff', color: C.primary, borderRadius: 10, padding: '10px 24px', fontWeight: 700, fontSize: 20 }}>📞 108</div>
          </div>
        </div>
      </div>
      <Footer />
    </div>
  );
}

/* ROOT */
export default function App() {
  const [page, setPage] = useState('auth');
  const [user, setUser] = useState(null);
  const [formData, setFormData] = useState(null);

  if (page === 'auth')    return <AuthPage onAuth={u => { setUser(u); setPage('form'); }} />;
  if (page === 'form')    return <PatientFormPage user={user} onSubmit={d => { setFormData(d); setPage('success'); }} onLogout={() => { setUser(null); setPage('auth'); }} />;
  if (page === 'success') return <SuccessPage user={user} formData={formData} onNext={() => setPage('services')} onLogout={() => { setUser(null); setPage('auth'); }} />;
  if (page === 'services')return <ServicesPage user={user} onLogout={() => { setUser(null); setPage('auth'); }} />;
  return null;
}
