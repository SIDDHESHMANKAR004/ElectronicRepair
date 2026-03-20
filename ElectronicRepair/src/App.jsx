import { useState, useEffect, useRef } from 'react';
import './App.css';

// ── SEO: inject all meta tags + schema into <head> ──────────────────────────
function SEOHead() {
  useEffect(() => {
    // Title
    document.title =
      'Prathamesh Electronic & Services | Fridge & Washing Machine Repair in Kothrud, Pune';

    const setMeta = (attrs) => {
      const sel = Object.entries(attrs)
        .filter(([k]) => k !== 'content')
        .map(([k, v]) => `[${k}="${v}"]`)
        .join('');
      let el = document.querySelector(`meta${sel}`);
      if (!el) { el = document.createElement('meta'); document.head.appendChild(el); }
      Object.entries(attrs).forEach(([k, v]) => el.setAttribute(k, v));
    };

    const setLink = (attrs) => {
      const sel = `link[rel="${attrs.rel}"]`;
      let el = document.querySelector(sel);
      if (!el) { el = document.createElement('link'); document.head.appendChild(el); }
      Object.entries(attrs).forEach(([k, v]) => el.setAttribute(k, v));
    };

    // Primary SEO
    setMeta({ name: 'description', content: 'Best refrigerator, washing machine & microwave repair service in Kothrud, Pune. 5★ rated, open 24/7. Expert appliance repair at honest prices. Call Prathamesh Electronic now!' });
    setMeta({ name: 'keywords', content: 'fridge repair Pune, refrigerator repair Kothrud, washing machine repair Pune, microwave repair Pune, appliance repair near me, compressor replacement Pune, Prathamesh Electronic, repair service Kothrud, home appliance repair Pune' });
    setMeta({ name: 'author', content: 'Prathamesh Electronic & Services' });
    setMeta({ name: 'robots', content: 'index, follow' });
    setMeta({ name: 'googlebot', content: 'index, follow' });
    setLink({ rel: 'canonical', href: 'https://prathameshelectronic.in/' });

    // Geo
    setMeta({ name: 'geo.region', content: 'IN-MH' });
    setMeta({ name: 'geo.placename', content: 'Kothrud, Pune, Maharashtra, India' });
    setMeta({ name: 'geo.position', content: '18.5074;73.8077' });
    setMeta({ name: 'ICBM', content: '18.5074, 73.8077' });

    // Open Graph
    setMeta({ property: 'og:type', content: 'website' });
    setMeta({ property: 'og:url', content: 'https://prathameshelectronic.in/' });
    setMeta({ property: 'og:title', content: 'Prathamesh Electronic — Best Appliance Repair in Kothrud, Pune ⭐5.0' });
    setMeta({ property: 'og:description', content: 'Refrigerator, Washing Machine & Microwave repair in Kothrud, Pune. 5-star rated, open 24/7, honest pricing.' });
    setMeta({ property: 'og:image', content: 'https://prathameshelectronic.in/og-image.jpg' });
    setMeta({ property: 'og:locale', content: 'en_IN' });
    setMeta({ property: 'og:site_name', content: 'Prathamesh Electronic & Services' });
    setMeta({ property: 'og:see_also', content: 'https://maps.app.goo.gl/EzRBPBDL5hap2GFc9' });
    setLink({ rel: 'me', href: 'https://maps.app.goo.gl/EzRBPBDL5hap2GFc9' });

    // Twitter
    setMeta({ name: 'twitter:card', content: 'summary_large_image' });
    setMeta({ name: 'twitter:title', content: 'Prathamesh Electronic — Appliance Repair Kothrud, Pune' });
    setMeta({ name: 'twitter:description', content: 'Refrigerator, Washing Machine & Microwave repair. 5★ rated, open 24/7, honest pricing.' });

    // Schema — LocalBusiness
    const injectSchema = (id, data) => {
      let el = document.getElementById(id);
      if (!el) { el = document.createElement('script'); el.id = id; el.type = 'application/ld+json'; document.head.appendChild(el); }
      el.textContent = JSON.stringify(data);
    };

    injectSchema('schema-local', {
      '@context': 'https://schema.org',
      '@type': 'LocalBusiness',
      '@id': 'https://prathameshelectronic.in/',
      name: 'Prathamesh Electronic & Services',
      alternateName: 'प्रथमेश इलेक्ट्रॉनिक',
      description: 'Expert refrigerator, washing machine and microwave repair service in Kothrud, Pune. Open 24 hours, 7 days a week.',
      url: 'https://prathameshelectronic.in/',
      telephone: '+91-9823233766',
      email: 'prathameshelectronic@gmail.com',
      priceRange: '₹₹',
      currenciesAccepted: 'INR',
      paymentAccepted: 'Cash, UPI, Google Pay, PhonePe',
      address: { '@type': 'PostalAddress', streetAddress: 'Police Chowky, near Kishkindanagar, Kishkinda Nagar', addressLocality: 'Kothrud', addressRegion: 'Maharashtra', postalCode: '411038', addressCountry: 'IN' },
      geo: { '@type': 'GeoCoordinates', latitude: 18.5074, longitude: 73.8077 },
      openingHoursSpecification: [{ '@type': 'OpeningHoursSpecification', dayOfWeek: ['Monday','Tuesday','Wednesday','Thursday','Friday','Saturday','Sunday'], opens: '00:00', closes: '23:59' }],
      aggregateRating: { '@type': 'AggregateRating', ratingValue: '5.0', reviewCount: '34', bestRating: '5', worstRating: '1' },
      sameAs: ['https://maps.app.goo.gl/EzRBPBDL5hap2GFc9'],
      areaServed: [{ '@type': 'City', name: 'Pune' }, { '@type': 'Neighborhood', name: 'Kothrud' }, { '@type': 'Neighborhood', name: 'Warje' }, { '@type': 'Neighborhood', name: 'Karve Nagar' }, { '@type': 'Neighborhood', name: 'Erandwane' }, { '@type': 'Neighborhood', name: 'Bavdhan' }],
    });

    injectSchema('schema-faq', {
      '@context': 'https://schema.org',
      '@type': 'FAQPage',
      mainEntity: [
        { '@type': 'Question', name: 'Where is Prathamesh Electronic located?', acceptedAnswer: { '@type': 'Answer', text: 'Police Chowky, near Kishkindanagar, Kothrud, Pune, Maharashtra 411038.' } },
        { '@type': 'Question', name: 'What appliances does Prathamesh Electronic repair?', acceptedAnswer: { '@type': 'Answer', text: 'Refrigerators, washing machines (front & top load), microwave ovens, compressor replacements.' } },
        { '@type': 'Question', name: 'Is Prathamesh Electronic open 24 hours?', acceptedAnswer: { '@type': 'Answer', text: 'Yes, open 24 hours a day, 7 days a week including Sundays and holidays.' } },
        { '@type': 'Question', name: 'Do you offer same-day appliance repair in Kothrud?', acceptedAnswer: { '@type': 'Answer', text: 'Yes! Call in the morning and we typically complete the repair the same day.' } },
      ],
    });
  }, []);

  return null;
}

// ── DATA ─────────────────────────────────────────────────────────────────────
const MAPS_URL = 'https://maps.app.goo.gl/EzRBPBDL5hap2GFc9';
const PHONE    = 'tel:+919823233766';
const WA_URL   = 'https://wa.me/919823233766?text=Hello%20Prathamesh%2C%20I%20need%20appliance%20repair%20help';

const SERVICES = [
  { icon: '🧊', title: 'Refrigerator Repair',    desc: 'Compressor issues, freezer not cooling, water leakage, ice build-up — all models and brands serviced.',                          featured: true },
  { icon: '🫧', title: 'Washing Machine Repair',  desc: 'Drum not rotating, front & top load issues, PCB replacement, spin cycle faults — diagnosed & fixed fast.',                     featured: false },
  { icon: '📡', title: 'Microwave Repair',         desc: 'Not heating, turntable issues, door problems and electrical faults — quick turnaround, same day service.',                      featured: false },
  { icon: '⚙️', title: 'Compressor Replacement',  desc: 'Specialised in compressor diagnostics and replacement at a fraction of brand service center costs.',                            featured: false },
  { icon: '🔍', title: 'Accurate Diagnosis',       desc: 'Get a second opinion before paying brand center prices. We provide honest, transparent assessments.',                           featured: false },
  { icon: '🛡️', title: 'Maintenance Service',     desc: 'Preventive cleaning and maintenance tips to extend the life of all your home appliances.',                                      featured: false },
];

const WHY_ITEMS = [
  { icon: '⚡', title: 'Same-Day Rapid Response',       desc: 'Call in the morning, get your appliance repaired by afternoon. No long wait times.' },
  { icon: '💰', title: 'Save vs Brand Service Centers', desc: 'One customer saved ₹4,000+ on a washing machine PCB repair compared to the brand centre.' },
  { icon: '🤝', title: 'Honest & Transparent',          desc: 'No hidden charges, no unnecessary repairs. Prathamesh is known for trustworthy service.' },
  { icon: '🕐', title: '24/7 Availability',             desc: "Appliance emergencies don't follow a schedule. We're available around the clock." },
];

const REVIEWS = [
  { initials: 'SM', name: 'Siddhesh Mankar',  meta: '1 week ago · Google',        text: 'Prathamesh services Best for Refrigerator repair! I had a compressor problem, they solved it well. Reliable and trustworthy service. Definitely recommend!' },
  { initials: 'SS', name: 'Sachin Saste',     meta: '2 months ago · Local Guide', text: 'Really happy with the service! The electrician was polite, very knowledgeable, and fixed both my fridge and washing machine in no time. He even gave tips on maintenance. Definitely recommending to friends and family!' },
  { initials: 'RS', name: 'Raj Sharma',       meta: '1 week ago · Local Guide',   text: 'Whirlpool service centre said PCB is defective and would cost ₹5,300. Prathamesh Services simply replaced a small component for much less. Saved a lot of money!' },
  { initials: 'AA', name: 'Abhi Amrale',      meta: '2 months ago · Google',      text: 'Such a great experience! They made my fridge work perfectly. I am very happy with their work. They did my job without any kind of disruption. His work experience is very good 😊' },
  { initials: 'MN', name: 'Madhuri Nirmal',   meta: '2 weeks ago · Google',       text: 'Prathamesh is very honest & helpful. My fridge freezer was leaking water everywhere. Prathamesh solved the problem quickly — now the fridge is working perfectly. 5 stars!' },
  { initials: 'SP', name: 'S. P. P.',         meta: '2 months ago · Local Guide', text: 'Very good service at reasonable price. Prompt, accurate diagnosis. Very polite and no nonsense working. All kinds of repairs of Washing machine, Microwave and fridges are done.' },
  { initials: 'AJ', name: 'Anjana Jori',      meta: '2 weeks ago · Google',       text: 'I found the contact number on Google. Prathamesh answered my call in the morning and by afternoon he came for an inspection. Very responsive and professional service!' },
  { initials: 'OM', name: 'Omkar More',       meta: '1 week ago · Google',        text: 'Prathamesh Services provides top-notch refrigerator repair. They offer timely maintenance and prioritize excellent customer service. Highly recommend their expertise and responsiveness.' },
];

const FAQS = [
  { q: 'Where are you located in Pune?',                        a: 'Police Chowky, near Kishkindanagar, Kothrud, Pune 411038. We also travel to Warje, Karve Nagar, Erandwane, Bavdhan and surrounding areas.' },
  { q: 'Which appliances do you repair?',                       a: 'We repair refrigerators (all brands), washing machines (front load & top load), microwave ovens, and specialise in compressor replacements.' },
  { q: 'Are you really open 24 hours?',                         a: 'Yes! We are available 24 hours, 7 days a week including Sundays and public holidays. Call anytime.' },
  { q: 'Is same-day repair possible?',                          a: 'Yes. Call in the morning and we typically arrive and complete the repair the same day in Kothrud and nearby areas of Pune.' },
  { q: 'Are your prices cheaper than brand service centers?',   a: 'Yes — significantly. One of our customers was quoted ₹5,300 by Whirlpool\'s service centre. We fixed it for much less. No hidden charges, transparent pricing every time.' },
  { q: 'Do you offer a warranty on repairs?',                   a: 'Yes, we stand behind our work. We provide warranty on parts replaced and labour. Ask us about warranty coverage when you book.' },
];

const MARQUEE_ITEMS = ['Refrigerator Repair','Washing Machine Repair','Microwave Repair','Compressor Replacement','Drum Repair','PCB Diagnosis','24/7 Emergency Service'];

// ── SCROLL REVEAL HOOK ───────────────────────────────────────────────────────
function useScrollReveal() {
  useEffect(() => {
    const io = new IntersectionObserver(
      (entries) => entries.forEach((e) => { if (e.isIntersecting) e.target.classList.add('visible'); }),
      { threshold: 0.08, rootMargin: '0px 0px -40px 0px' }
    );
    document.querySelectorAll('.reveal').forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, []);
}

// ── CUSTOM CURSOR HOOK ───────────────────────────────────────────────────────
function useCustomCursor() {
  const curRef  = useRef(null);
  const ringRef = useRef(null);

  useEffect(() => {
    if (!window.matchMedia('(pointer:fine)').matches) return;

    const move = (e) => {
      if (curRef.current)  { curRef.current.style.left  = e.clientX + 'px'; curRef.current.style.top  = e.clientY + 'px'; }
      if (ringRef.current) { ringRef.current.style.left = e.clientX + 'px'; ringRef.current.style.top = e.clientY + 'px'; }
    };
    document.addEventListener('mousemove', move);

    const grow = () => { if (curRef.current) { curRef.current.style.width = curRef.current.style.height = '20px'; curRef.current.style.background = '#fff'; } };
    const shrink = () => { if (curRef.current) { curRef.current.style.width = curRef.current.style.height = '12px'; curRef.current.style.background = 'var(--yellow)'; } };
    document.querySelectorAll('a,button,.service-card,.review-card').forEach((el) => {
      el.addEventListener('mouseenter', grow);
      el.addEventListener('mouseleave', shrink);
    });

    return () => document.removeEventListener('mousemove', move);
  }, []);

  return { curRef, ringRef };
}

// ── REVIEWS AUTO-SCROLL HOOK ─────────────────────────────────────────────────
function useReviewScroll() {
  const scrollRef = useRef(null);

  useEffect(() => {
    const sc = scrollRef.current;
    if (!sc) return;
    let timer, dragging = false, sx = 0, ss = 0;

    const startAuto = () => {
      timer = setInterval(() => {
        if (dragging) return;
        if (sc.scrollLeft + sc.clientWidth >= sc.scrollWidth - 4) sc.scrollLeft = 0;
        else sc.scrollLeft += 1;
      }, 20);
    };
    startAuto();

    const pause  = () => clearInterval(timer);
    const resume = () => startAuto();

    sc.addEventListener('mouseenter', pause);
    sc.addEventListener('mouseleave', resume);

    const onMD = (e) => { dragging = true; sx = e.clientX; ss = sc.scrollLeft; sc.style.userSelect = 'none'; };
    const onMM = (e) => { if (dragging) sc.scrollLeft = ss - (e.clientX - sx); };
    const onMU = ()  => { dragging = false; sc.style.userSelect = ''; };

    sc.addEventListener('mousedown', onMD);
    document.addEventListener('mousemove', onMM);
    document.addEventListener('mouseup', onMU);

    const onTS = (e) => { clearInterval(timer); sx = e.touches[0].clientX; ss = sc.scrollLeft; };
    const onTM = (e) => { sc.scrollLeft = ss - (e.touches[0].clientX - sx); };
    const onTE = ()  => { setTimeout(startAuto, 1800); };

    sc.addEventListener('touchstart', onTS, { passive: true });
    sc.addEventListener('touchmove',  onTM, { passive: true });
    sc.addEventListener('touchend',   onTE);

    return () => {
      clearInterval(timer);
      sc.removeEventListener('mouseenter', pause);
      sc.removeEventListener('mouseleave', resume);
      sc.removeEventListener('mousedown', onMD);
      document.removeEventListener('mousemove', onMM);
      document.removeEventListener('mouseup', onMU);
      sc.removeEventListener('touchstart', onTS);
      sc.removeEventListener('touchmove', onTM);
      sc.removeEventListener('touchend', onTE);
    };
  }, []);

  return scrollRef;
}

// ── NAVBAR ───────────────────────────────────────────────────────────────────
function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);

  const closeMenu = () => {
    setMenuOpen(false);
    document.body.style.overflow = '';
  };

  const toggleMenu = () => {
    const next = !menuOpen;
    setMenuOpen(next);
    document.body.style.overflow = next ? 'hidden' : '';
  };

  return (
    <>
      {/* Mobile Drawer */}
      <div className={`mobile-menu${menuOpen ? ' open' : ''}`}>
        <a href="#services" className="mob-link" onClick={closeMenu}>Services</a>
        <a href="#why"      className="mob-link" onClick={closeMenu}>Why Us</a>
        <a href="#reviews"  className="mob-link" onClick={closeMenu}>Reviews</a>
        <a href="#contact"  className="mob-link" onClick={closeMenu}>Contact</a>
        <a href={PHONE}     className="mob-cta mob-link" onClick={closeMenu}>📞 Call Now</a>
      </div>

      <nav>
        <a href="#" className="nav-logo">
          <span className="logo-box">PE</span> Prathamesh Electronic
        </a>
        <div className="nav-links">
          <a href="#services">Services</a>
          <a href="#why">Why Us</a>
          <a href="#reviews">Reviews</a>
          <a href="#contact">Contact</a>
        </div>
        <a href={PHONE} className="nav-cta">📞 Call Now</a>
        <button className={`hamburger${menuOpen ? ' open' : ''}`} onClick={toggleMenu} aria-label="Toggle menu">
          <span /><span /><span />
        </button>
      </nav>
    </>
  );
}

// ── HERO ─────────────────────────────────────────────────────────────────────
function Hero() {
  return (
    <section className="hero">
      <div className="bgc bgc1" />
      <div className="bgc bgc2" />
      <div className="hero-grid">
        {/* Left */}
        <div className="hero-left">
          <div className="hero-badge">
            <span className="hero-badge-dot" />
            Open 24 Hours · Pune's #1 Choice
          </div>
          <h1>
            Expert Home<br />
            <span className="accent">Appliance Repair</span>
            <span className="marathi">प्रथमेश इलेक्ट्रॉनिक सेवा</span>
          </h1>
          <p className="hero-desc">
            Fast, reliable repairs for your fridge, washing machine &amp; microwave.
            Serving Kothrud, Pune with honest pricing and guaranteed workmanship.
          </p>
          <div className="hero-actions">
            <a href={PHONE} className="btn-primary">📞 Book Repair Now →</a>
            <a href="#reviews" className="btn-secondary">See Reviews</a>
          </div>
          <div className="hero-stats">
            <div className="stat"><div className="stat-num">5.0<span>★</span></div><div className="stat-label">Google Rating</div></div>
            <div className="stat"><div className="stat-num">34<span>+</span></div><div className="stat-label">5-Star Reviews</div></div>
            <div className="stat"><div className="stat-num">24<span>/7</span></div><div className="stat-label">Available</div></div>
          </div>
        </div>

        {/* Right Visual */}
        <div className="hero-visual">
          <div className="hero-card-main">
            <div className="rating-display">
              <div className="rating-number">5.0</div>
              <div>
                <div className="stars">★★★★★</div>
                <div className="review-count">Based on 34 Google Reviews</div>
              </div>
            </div>
            <div className="open-badge">
              <span className="open-badge-dot" />
              Open 24 Hours
            </div>
            <div className="service-tags">
              <span className="tag">🧊 Fridge Repair</span>
              <span className="tag">🫧 Washing Machine</span>
              <span className="tag">📡 Microwave</span>
              <span className="tag">⚡ Electrician</span>
            </div>
          </div>
          <div className="hero-cards-row">
            <div className="mini-card"><div className="icon">🔧</div><div className="mlabel">Same Day</div><div className="mval">Service</div></div>
            <div className="mini-card"><div className="icon">💰</div><div className="mlabel">Honest</div><div className="mval">Pricing</div></div>
            <div className="mini-card"><div className="icon">✅</div><div className="mlabel">Guaranteed</div><div className="mval">Work</div></div>
          </div>
        </div>
      </div>
    </section>
  );
}

// ── MARQUEE ──────────────────────────────────────────────────────────────────
function Marquee() {
  const doubled = [...MARQUEE_ITEMS, ...MARQUEE_ITEMS];
  return (
    <div className="marquee-strip">
      <div className="marquee-inner">
        {doubled.map((item, i) => (
          <span key={i}>{item}<span className="dot"> ✦ </span></span>
        ))}
      </div>
    </div>
  );
}

// ── SERVICES ─────────────────────────────────────────────────────────────────
function Services() {
  return (
    <section className="services-bg" id="services">
      <div className="section-inner">
        <div className="section-label reveal">What We Fix</div>
        <h2 className="reveal d1">Expert Repairs for<br />Every Appliance</h2>
        <p className="section-sub reveal d2">
          From compressor replacements to PCB diagnosis — we fix it right the first time, at a fair price.
        </p>
        <div className="services-grid">
          {SERVICES.map((s, i) => (
            <div key={i} className={`service-card reveal${s.featured ? ' featured' : ''}${i % 3 === 1 ? ' d1' : i % 3 === 2 ? ' d2' : ''}`}>
              <div className="s-icon">{s.icon}</div>
              <h3>{s.title}</h3>
              <p>{s.desc}</p>
              <div className="s-arrow">→</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

// ── WHY US ───────────────────────────────────────────────────────────────────
function WhyUs() {
  return (
    <section id="why">
      <div className="section-inner">
        <div className="why-grid">
          <div>
            <div className="section-label reveal">Why Choose Us</div>
            <h2 className="reveal d1">Trusted by Hundreds<br />in Kothrud, Pune</h2>
            <p className="section-sub reveal d2">
              Real people, real reviews. No overcharging, no unnecessary part replacements — just honest, expert repairs.
            </p>
            <div className="why-list">
              {WHY_ITEMS.map((item, i) => (
                <div key={i} className={`why-item reveal${i > 0 ? ` d${i}` : ''}`}>
                  <div className="why-icon">{item.icon}</div>
                  <div><h4>{item.title}</h4><p>{item.desc}</p></div>
                </div>
              ))}
            </div>
          </div>

          {/* Contact Card */}
          <div className="why-visual reveal d2" id="contact">
            <a href={MAPS_URL} target="_blank" rel="noopener noreferrer" className="map-placeholder">
              <div className="map-icon">📍</div>
              <strong>Prathamesh Electronic &amp; Services</strong>
              <p>Police Chowky, near Kishkindanagar,<br />Kothrud, Pune, Maharashtra 411038</p>
              <div className="map-open-btn">Open in Google Maps →</div>
            </a>
            <div className="contact-items">
              <div className="contact-item"><span className="ci">🕐</span><div><div className="ct">Working Hours</div><div className="cv">Open 24 Hours, 7 Days</div></div></div>
              <div className="contact-item"><span className="ci">📍</span><div><div className="ct">Service Area</div><div className="cv">Kothrud, Pune &amp; nearby areas</div></div></div>
              <div className="contact-item"><span className="ci">⭐</span><div><div className="ct">Google Rating</div><div className="cv">5.0 / 5.0 — 34 Reviews</div></div></div>
              <div className="contact-item"><span className="ci">🔧</span><div><div className="ct">Specialities</div><div className="cv">Fridge · Washing Machine · Microwave</div></div></div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

// ── REVIEWS ──────────────────────────────────────────────────────────────────
function Reviews() {
  const scrollRef = useReviewScroll();

  return (
    <section className="reviews-bg" id="reviews">
      <div className="section-inner">
        <div className="section-label reveal">Customer Reviews</div>
        <h2 className="reveal d1">What Our Customers Say</h2>
        <p className="section-sub reveal d2">100% genuine Google reviews from verified customers across Pune.</p>
      </div>

      <div className="reviews-outer">
        <div className="reviews-scroll reveal" ref={scrollRef} id="revScroll">
          {REVIEWS.map((r, i) => (
            <div key={i} className="review-card">
              <div className="quote">"</div>
              <p className="review-text">{r.text}</p>
              <div className="review-footer">
                <div className="review-avatar">{r.initials}</div>
                <div>
                  <div className="review-name">{r.name}</div>
                  <div className="review-stars">★★★★★</div>
                  <div className="review-meta">{r.meta}</div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      <div className="rating-summary-bar reveal">
        <div className="rsi">
          <div className="rsi-icon">⭐</div>
          <div className="rsi-txt">
            <div className="rsi-title">5.0 out of 5 — 34 Reviews on Google</div>
            <div className="rsi-sub">Every single review is a 5-star. Consistently rated the best in Kothrud, Pune.</div>
          </div>
          <a href={MAPS_URL} target="_blank" rel="noopener noreferrer" className="rsi-btn">View on Google Maps →</a>
        </div>
      </div>
    </section>
  );
}

// ── FAQ ───────────────────────────────────────────────────────────────────────
function FAQ() {
  const [openIndex, setOpenIndex] = useState(null);

  const toggle = (i) => setOpenIndex(openIndex === i ? null : i);

  return (
    <section id="faq" style={{ background: 'var(--dark2)' }}>
      <div className="section-inner">
        <div className="section-label reveal">FAQ</div>
        <h2 className="reveal d1">Frequently Asked<br />Questions</h2>
        <p className="section-sub reveal d2">Quick answers to what people commonly search before booking a repair.</p>
        <div className="faq-list reveal d1">
          {FAQS.map((item, i) => (
            <div key={i} className={`faq-item${openIndex === i ? ' open' : ''}`}>
              <button className="faq-q" onClick={() => toggle(i)}>
                <span>{item.q}</span>
                <span className="faq-icon">+</span>
              </button>
              <div className="faq-a">{item.a}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

// ── CTA ───────────────────────────────────────────────────────────────────────
function CTA() {
  return (
    <section className="cta-section">
      <div className="cta-box reveal">
        <div className="section-label" style={{ textAlign: 'center' }}>Get In Touch</div>
        <h2>Appliance Not Working?<br />We'll Fix It Today.</h2>
        <p className="section-sub" style={{ margin: '14px auto 36px' }}>
          Don't wait for days — call Prathamesh now and get same-day repair service across Kothrud, Pune.
        </p>
        <div className="cta-actions">
          <a href={PHONE} className="btn-yellow">📞 Call Now — We're Open 24/7</a>
          <a href={MAPS_URL} target="_blank" rel="noopener noreferrer" className="btn-secondary">📍 Get Directions</a>
        </div>
      </div>
    </section>
  );
}

// ── FOOTER ────────────────────────────────────────────────────────────────────
function Footer() {
  return (
    <footer>
      <div className="footer-inner">
        <div className="footer-brand">
          <div className="logo-text">Prathamesh Electronic</div>
          <div className="footer-marathi">प्रथमेश इलेक्ट्रॉनिक सेवा</div>
          <p>Trusted appliance repair service in Kothrud, Pune. Fridges, washing machines and microwaves repaired with expertise and honesty.</p>
        </div>
        <div className="footer-col">
          <h5>Services</h5>
          <a href="#services">Refrigerator Repair</a>
          <a href="#services">Washing Machine Repair</a>
          <a href="#services">Microwave Repair</a>
          <a href="#services">Compressor Replacement</a>
          <a href="#services">Appliance Maintenance</a>
        </div>
        <div className="footer-col">
          <h5>Location</h5>
          <a href={MAPS_URL} target="_blank" rel="noopener noreferrer">Police Chowky, Kishkindanagar</a>
          <a href={MAPS_URL} target="_blank" rel="noopener noreferrer">Kothrud, Pune 411038</a>
          <a href={MAPS_URL} target="_blank" rel="noopener noreferrer">Maharashtra, India</a>
          <a href={MAPS_URL} target="_blank" rel="noopener noreferrer" className="footer-yellow-link">Open 24 Hours ●</a>
        </div>
        <div className="footer-col">
          <h5>Areas We Serve</h5>
          <a href="#">Kothrud, Pune</a>
          <a href="#">Warje</a>
          <a href="#">Karve Nagar</a>
          <a href="#">Erandwane</a>
          <a href="#">Bavdhan</a>
          <a href="#">Paud Road</a>
        </div>
      </div>
      <div className="footer-bottom">
        <span>© 2025 Prathamesh Electronic &amp; Services, Pune | Fridge Repair · Washing Machine Repair · Microwave Repair Kothrud</span>
        <span className="footer-rating">⭐ 5.0 Rating · 34 Reviews · Open 24/7</span>
      </div>
    </footer>
  );
}

// ── APP (ROOT) ────────────────────────────────────────────────────────────────
export default function App() {
  const { curRef, ringRef } = useCustomCursor();
  useScrollReveal();

  return (
    <>
      <SEOHead />

      {/* Custom cursor */}
      <div className="cursor"      ref={curRef}  id="cursor" />
      <div className="cursor-ring" ref={ringRef} id="cursorRing" />

      {/* WhatsApp FAB */}
      <a href={WA_URL} className="fab-wa" target="_blank" rel="noopener noreferrer" aria-label="Chat on WhatsApp">
        <svg viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
          <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
        </svg>
      </a>

      {/* Call FAB */}
      <a href={PHONE} className="fab-call" aria-label="Call Now">📞</a>

      <Navbar />
      <Hero />
      <Marquee />
      <Services />
      <WhyUs />
      <Reviews />
      <FAQ />
      <CTA />
      <Footer />
    </>
  );
}