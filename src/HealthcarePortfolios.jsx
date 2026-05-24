import { useState } from 'react'

const cards = [
  {
    badge: 'GYNAC',
    title: 'Gynac',
    description: "Focused formulations supporting women's healthcare, nutrition, wellness, and lifecycle care.",
    accent: '#c06090',
    variant: 'women',
  },
  {
    badge: 'ORTHO & MOBILITY',
    title: 'Orthopaedic Care',
    description: 'Portfolio support for bone health, joint care, mobility, and recovery-focused needs.',
    accent: '#1a4878',
    variant: 'ortho',
  },
  {
    badge: 'EVERYDAY CARE',
    title: 'General Medicine',
    description: 'Everyday healthcare formulations aligned with physician-led primary and preventive care.',
    accent: '#186868',
    variant: 'general',
  },
]

function PortfolioSvg({ variant }) {
  if (variant === 'ortho') {
    return (
      <svg viewBox="0 0 560 210" preserveAspectRatio="xMidYMid slice" width="100%" height="100%" role="img" aria-label="Orthopaedic Care pharmacy product flatlay">
        <rect x="0" y="0" width="560" height="210" fill="#d4ecf8" />
        <rect x="28" y="18" width="96" height="17" rx="4" fill="#2080a8" opacity="0.16" />
        <rect x="142" y="18" width="76" height="17" rx="4" fill="#1a4878" opacity="0.14" />
        <rect x="236" y="18" width="126" height="17" rx="4" fill="#2080a8" opacity="0.15" />
        <rect x="382" y="18" width="70" height="17" rx="4" fill="#1a4878" opacity="0.14" />
        <rect x="470" y="18" width="62" height="17" rx="4" fill="#2080a8" opacity="0.15" />
        <rect x="0" y="120" width="560" height="2" fill="#ffffff" opacity="0.86" />
        <rect x="0" y="122" width="560" height="88" fill="#ffffff" opacity="0.28" />
        <ellipse cx="30" cy="148" rx="22" ry="8" fill="#65b99b" transform="rotate(-22 30 148)" />
        <ellipse cx="42" cy="168" rx="18" ry="7" fill="#7bc8aa" transform="rotate(24 42 168)" />
        <ellipse cx="528" cy="145" rx="24" ry="8" fill="#65b99b" transform="rotate(22 528 145)" />
        <ellipse cx="540" cy="166" rx="18" ry="7" fill="#7bc8aa" transform="rotate(-24 540 166)" />
        <ellipse cx="82" cy="50" rx="26" ry="7" fill="#1a4878" />
        <rect x="56" y="50" width="52" height="122" rx="8" fill="#1a4878" />
        <rect x="72" y="92" width="20" height="6" rx="2" fill="#ffffff" />
        <rect x="79" y="85" width="6" height="20" rx="2" fill="#ffffff" />
        <ellipse cx="163" cy="36" rx="35" ry="8" fill="#2080a8" opacity="0.78" />
        <rect x="128" y="36" width="70" height="150" rx="7" fill="#f2f8fc" />
        <rect x="142" y="82" width="42" height="46" rx="6" fill="#d4ecf8" />
        <path d="M152 104h22M163 93v22" stroke="#1a4878" strokeWidth="5" strokeLinecap="round" />
        <rect x="230" y="69" width="156" height="30" rx="7" fill="#1a4878" />
        <text x="250" y="89" fill="#ffffff" fontFamily="Arial, sans-serif" fontSize="12" fontWeight="700">GLUCOSAMINE</text>
        <rect x="238" y="104" width="156" height="30" rx="7" fill="#2080a8" />
        <text x="257" y="124" fill="#ffffff" fontFamily="Arial, sans-serif" fontSize="12" fontWeight="700">CHONDROITIN</text>
        <rect x="246" y="139" width="156" height="30" rx="7" fill="#6bb9dc" />
        <text x="273" y="159" fill="#ffffff" fontFamily="Arial, sans-serif" fontSize="12" fontWeight="700">COLLAGEN</text>
        <rect x="404" y="54" width="54" height="118" rx="9" fill="#2080a8" />
        <ellipse cx="431" cy="54" rx="27" ry="7" fill="#1a4878" />
        <path d="M416 92h30M431 78v31" stroke="#ffffff" strokeWidth="5" strokeLinecap="round" />
        <rect x="472" y="96" width="34" height="75" rx="8" fill="#f2f8fc" />
        <ellipse cx="489" cy="96" rx="17" ry="5" fill="#1a4878" />
        <rect x="512" y="82" width="32" height="90" rx="8" fill="#2080a8" />
        <ellipse cx="528" cy="82" rx="16" ry="5" fill="#1a4878" />
        <circle cx="87" cy="184" r="7" fill="#ffffff" />
        <circle cx="111" cy="178" r="6" fill="#2080a8" />
        <circle cx="421" cy="184" r="7" fill="#ffffff" />
        <circle cx="446" cy="178" r="6" fill="#1a4878" />
        <rect x="206" y="178" width="68" height="14" rx="5" fill="#ffffff" opacity="0.9" />
        <rect x="219" y="181" width="10" height="8" rx="2" fill="#2080a8" opacity="0.58" />
        <rect x="238" y="181" width="10" height="8" rx="2" fill="#2080a8" opacity="0.58" />
        <rect x="257" y="181" width="10" height="8" rx="2" fill="#2080a8" opacity="0.58" />
      </svg>
    )
  }

  if (variant === 'general') {
    return (
      <svg viewBox="0 0 560 210" preserveAspectRatio="xMidYMid slice" width="100%" height="100%" role="img" aria-label="General Medicine pharmacy product flatlay">
        <rect x="0" y="0" width="560" height="210" fill="#d0f0ec" />
        <rect x="28" y="18" width="96" height="17" rx="4" fill="#28a89a" opacity="0.16" />
        <rect x="142" y="18" width="76" height="17" rx="4" fill="#186868" opacity="0.14" />
        <rect x="236" y="18" width="126" height="17" rx="4" fill="#28a89a" opacity="0.15" />
        <rect x="382" y="18" width="70" height="17" rx="4" fill="#186868" opacity="0.14" />
        <rect x="470" y="18" width="62" height="17" rx="4" fill="#28a89a" opacity="0.15" />
        <rect x="0" y="120" width="560" height="2" fill="#ffffff" opacity="0.86" />
        <rect x="0" y="122" width="560" height="88" fill="#ffffff" opacity="0.28" />
        <ellipse cx="30" cy="148" rx="22" ry="8" fill="#68b88f" transform="rotate(-22 30 148)" />
        <ellipse cx="42" cy="168" rx="18" ry="7" fill="#7dcca6" transform="rotate(24 42 168)" />
        <ellipse cx="528" cy="145" rx="24" ry="8" fill="#68b88f" transform="rotate(22 528 145)" />
        <ellipse cx="540" cy="166" rx="18" ry="7" fill="#7dcca6" transform="rotate(-24 540 166)" />
        <ellipse cx="82" cy="50" rx="26" ry="7" fill="#186868" />
        <rect x="56" y="50" width="52" height="122" rx="8" fill="#186868" />
        <circle cx="82" cy="96" r="18" fill="#ffffff" opacity="0.95" />
        <path d="M72 96h20M82 86v20" stroke="#28a89a" strokeWidth="5" strokeLinecap="round" />
        <ellipse cx="163" cy="36" rx="35" ry="8" fill="#28a89a" opacity="0.78" />
        <rect x="128" y="36" width="70" height="150" rx="7" fill="#f2f8fc" />
        <rect x="142" y="82" width="42" height="46" rx="6" fill="#d0f0ec" />
        <path d="M153 102h22M164 91v22" stroke="#186868" strokeWidth="5" strokeLinecap="round" />
        <rect x="230" y="69" width="156" height="30" rx="7" fill="#186868" />
        <text x="249" y="89" fill="#ffffff" fontFamily="Arial, sans-serif" fontSize="12" fontWeight="700">PARACETAMOL</text>
        <rect x="238" y="104" width="156" height="30" rx="7" fill="#28a89a" />
        <text x="283" y="124" fill="#ffffff" fontFamily="Arial, sans-serif" fontSize="12" fontWeight="700">ANTACID</text>
        <rect x="246" y="139" width="156" height="30" rx="7" fill="#70cfc4" />
        <text x="269" y="159" fill="#ffffff" fontFamily="Arial, sans-serif" fontSize="12" fontWeight="700">ANTIHISTAMINE</text>
        <rect x="404" y="54" width="54" height="118" rx="9" fill="#28a89a" />
        <ellipse cx="431" cy="54" rx="27" ry="7" fill="#186868" />
        <circle cx="431" cy="96" r="17" fill="#ffffff" opacity="0.95" />
        <path d="M421 96h20M431 86v20" stroke="#186868" strokeWidth="5" strokeLinecap="round" />
        <rect x="472" y="96" width="34" height="75" rx="8" fill="#f2f8fc" />
        <ellipse cx="489" cy="96" rx="17" ry="5" fill="#186868" />
        <rect x="512" y="82" width="32" height="90" rx="8" fill="#28a89a" />
        <ellipse cx="528" cy="82" rx="16" ry="5" fill="#186868" />
        <circle cx="87" cy="184" r="7" fill="#ffffff" />
        <circle cx="111" cy="178" r="6" fill="#28a89a" />
        <circle cx="421" cy="184" r="7" fill="#ffffff" />
        <circle cx="446" cy="178" r="6" fill="#186868" />
        <rect x="206" y="178" width="68" height="14" rx="5" fill="#ffffff" opacity="0.9" />
        <rect x="219" y="181" width="10" height="8" rx="2" fill="#28a89a" opacity="0.58" />
        <rect x="238" y="181" width="10" height="8" rx="2" fill="#28a89a" opacity="0.58" />
        <rect x="257" y="181" width="10" height="8" rx="2" fill="#28a89a" opacity="0.58" />
      </svg>
    )
  }

  return (
    <svg viewBox="0 0 560 210" preserveAspectRatio="xMidYMid slice" width="100%" height="100%" role="img" aria-label="Women's Health pharmacy product flatlay">
      <rect x="0" y="0" width="560" height="210" fill="#e8f0f7" />
      <rect x="28" y="18" width="96" height="17" rx="4" fill="#c06090" opacity="0.16" />
      <rect x="142" y="18" width="76" height="17" rx="4" fill="#1a5a7a" opacity="0.14" />
      <rect x="236" y="18" width="126" height="17" rx="4" fill="#c06090" opacity="0.15" />
      <rect x="382" y="18" width="70" height="17" rx="4" fill="#1a5a7a" opacity="0.14" />
      <rect x="470" y="18" width="62" height="17" rx="4" fill="#c06090" opacity="0.15" />
      <rect x="0" y="120" width="560" height="2" fill="#ffffff" opacity="0.86" />
      <rect x="0" y="122" width="560" height="88" fill="#ffffff" opacity="0.28" />
      <ellipse cx="30" cy="148" rx="22" ry="8" fill="#68b88f" transform="rotate(-22 30 148)" />
      <ellipse cx="42" cy="168" rx="18" ry="7" fill="#7dcca6" transform="rotate(24 42 168)" />
      <ellipse cx="528" cy="145" rx="24" ry="8" fill="#68b88f" transform="rotate(22 528 145)" />
      <ellipse cx="540" cy="166" rx="18" ry="7" fill="#7dcca6" transform="rotate(-24 540 166)" />
      <ellipse cx="82" cy="50" rx="26" ry="7" fill="#c06090" />
      <rect x="56" y="50" width="52" height="122" rx="8" fill="#c06090" />
      <rect x="68" y="91" width="28" height="40" rx="5" fill="#ffffff" opacity="0.92" />
      <ellipse cx="163" cy="36" rx="35" ry="8" fill="#c06090" opacity="0.78" />
      <rect x="128" y="36" width="70" height="150" rx="7" fill="#f2f8fc" />
      <rect x="142" y="82" width="42" height="46" rx="6" fill="#e8f0f7" />
      <path d="M151 103h24M156 114h14" stroke="#c06090" strokeWidth="5" strokeLinecap="round" />
      <rect x="230" y="69" width="156" height="30" rx="7" fill="#3a8ab0" />
      <text x="272" y="89" fill="#ffffff" fontFamily="Arial, sans-serif" fontSize="12" fontWeight="700">FOLIC ACID</text>
      <rect x="238" y="104" width="156" height="30" rx="7" fill="#5aaac8" />
      <text x="277" y="124" fill="#ffffff" fontFamily="Arial, sans-serif" fontSize="12" fontWeight="700">IRON FORTE</text>
      <rect x="246" y="139" width="156" height="30" rx="7" fill="#78c0d8" />
      <text x="278" y="159" fill="#ffffff" fontFamily="Arial, sans-serif" fontSize="12" fontWeight="700">CALCIUM D3</text>
      <rect x="404" y="54" width="54" height="118" rx="9" fill="#1a5a7a" />
      <ellipse cx="431" cy="54" rx="27" ry="7" fill="#153f5b" />
      <path d="M416 95c8-12 20 12 30 0M416 112c8-12 20 12 30 0" stroke="#ffffff" strokeWidth="4" strokeLinecap="round" fill="none" />
      <rect x="472" y="96" width="34" height="75" rx="8" fill="#c06090" />
      <ellipse cx="489" cy="96" rx="17" ry="5" fill="#9d4371" />
      <rect x="512" y="82" width="32" height="90" rx="8" fill="#1a5a7a" />
      <ellipse cx="528" cy="82" rx="16" ry="5" fill="#153f5b" />
      <circle cx="87" cy="184" r="7" fill="#ffffff" />
      <circle cx="111" cy="178" r="6" fill="#c06090" />
      <circle cx="421" cy="184" r="7" fill="#ffffff" />
      <circle cx="446" cy="178" r="6" fill="#1a5a7a" />
      <rect x="206" y="178" width="68" height="14" rx="5" fill="#ffffff" opacity="0.9" />
      <rect x="219" y="181" width="10" height="8" rx="2" fill="#c06090" opacity="0.58" />
      <rect x="238" y="181" width="10" height="8" rx="2" fill="#c06090" opacity="0.58" />
      <rect x="257" y="181" width="10" height="8" rx="2" fill="#c06090" opacity="0.58" />
    </svg>
  )
}

export default function HealthcarePortfolios() {
  const [hoveredCard, setHoveredCard] = useState(null)

  return (
    <section style={styles.section}>
      <div style={styles.inner}>
        <header style={styles.header}>
          <p style={styles.eyebrow}>THERAPY DIVISIONS</p>
          <h1 style={styles.heading}>Focused Healthcare Portfolios</h1>
          <p style={styles.subtitle}>
            Therapy-focused product portfolios designed for doctors, clinics, hospitals, pharmacies,
            distributors, and healthcare professionals.
          </p>
        </header>

        <div style={styles.grid}>
          {cards.map((card, index) => {
            const isHovered = hoveredCard === index

            return (
              <article
                key={card.title}
                style={{
                  ...styles.card,
                  transform: isHovered ? 'translateY(-6px)' : 'translateY(0)',
                  boxShadow: isHovered ? '0 24px 54px rgba(6, 22, 43, 0.14)' : '0 12px 30px rgba(6, 22, 43, 0.06)',
                }}
                onMouseEnter={() => setHoveredCard(index)}
                onMouseLeave={() => setHoveredCard(null)}
              >
                <div style={styles.imageSlot}>
                  <PortfolioSvg variant={card.variant} />
                </div>

                <div style={styles.cardContent}>
                  <div style={styles.cardTopline}>
                    <span style={styles.badge}>{card.badge}</span>
                    <span style={styles.arrow} aria-hidden="true">↗</span>
                  </div>

                  <h2 style={styles.cardTitle}>{card.title}</h2>
                  <p style={styles.description}>{card.description}</p>

                  <button
                    type="button"
                    style={{
                      ...styles.button,
                      backgroundColor: isHovered ? card.accent : '#06162b',
                    }}
                  >
                    View Products →
                  </button>
                </div>
              </article>
            )
          })}
        </div>
      </div>
    </section>
  )
}

const styles = {
  section: {
    background: '#f5f7fa',
    padding: '92px 20px',
    fontFamily: '"DM Sans", Arial, sans-serif',
  },
  inner: {
    maxWidth: '1180px',
    margin: '0 auto',
  },
  header: {
    maxWidth: '760px',
    margin: '0 auto',
    textAlign: 'center',
  },
  eyebrow: {
    margin: 0,
    color: '#0f766e',
    fontSize: '12px',
    fontWeight: 800,
    letterSpacing: '0.22em',
  },
  heading: {
    margin: '14px 0 0',
    color: '#06162b',
    fontSize: 'clamp(34px, 5vw, 52px)',
    lineHeight: 1.05,
    fontWeight: 800,
  },
  subtitle: {
    margin: '20px auto 0',
    maxWidth: '690px',
    color: '#64748b',
    fontSize: '17px',
    lineHeight: 1.75,
  },
  grid: {
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))',
    gap: '24px',
    marginTop: '52px',
  },
  card: {
    overflow: 'hidden',
    background: '#ffffff',
    borderRadius: '20px',
    border: '1.5px solid #e4eaf0',
    transition: 'transform 240ms ease, box-shadow 240ms ease',
  },
  imageSlot: {
    height: '210px',
    overflow: 'hidden',
    borderTopLeftRadius: '20px',
    borderTopRightRadius: '20px',
  },
  cardContent: {
    padding: '26px',
  },
  cardTopline: {
    display: 'flex',
    alignItems: 'flex-start',
    justifyContent: 'space-between',
    gap: '16px',
  },
  badge: {
    display: 'inline-flex',
    alignItems: 'center',
    borderRadius: '999px',
    background: '#e5f6f3',
    color: '#0f766e',
    padding: '6px 11px',
    fontSize: '10px',
    fontWeight: 800,
    letterSpacing: '0.12em',
  },
  arrow: {
    display: 'grid',
    placeItems: 'center',
    width: '34px',
    height: '34px',
    borderRadius: '999px',
    background: '#f8fafc',
    color: '#475569',
    fontSize: '18px',
    fontWeight: 800,
  },
  cardTitle: {
    margin: '22px 0 0',
    color: '#06162b',
    fontSize: '22px',
    lineHeight: 1.2,
    fontWeight: 800,
  },
  description: {
    margin: '12px 0 0',
    color: '#64748b',
    fontSize: '15px',
    lineHeight: 1.7,
  },
  button: {
    width: '100%',
    marginTop: '28px',
    border: 0,
    borderRadius: '12px',
    padding: '15px 18px',
    background: '#06162b',
    color: '#ffffff',
    fontFamily: 'inherit',
    fontSize: '14px',
    fontWeight: 800,
    cursor: 'pointer',
    transition: 'background-color 240ms ease',
  },
}
