import { useEffect } from 'react'
import './App.css'
import eryImg from './assets/ery.png'
import logoImg from './assets/logo.webp'
import dep1 from './assets/depoimento1.png'
import dep2 from './assets/depoimento2.png'
import dep3 from './assets/depoimento3.png'
import dep5 from './assets/depoimento5.png'
import dep6 from './assets/depoimento6.png'
import depVideo from './assets/depoimento-video.mp4'
import depVideoThumb from './assets/thumb.png'
import depVideo2 from './assets/depoimento.mp4'

// ─── Constantes ────────────────────────────────────────────────────────────────
const WA_NUMBER  = '5513981227147'
const WA_MESSAGE = 'Olá,%20gostaria%20de%20agendar%20uma%20avaliação%20de%20saúde%20capilar'
const WA_URL     = `https://wa.me/${WA_NUMBER}?text=${WA_MESSAGE}`

// Dispara eventos de conversão em todos os pixels configurados
function trackConversion() {
  if (typeof window === 'undefined') return
  window.dataLayer?.push({ event: 'whatsapp_click', event_category: 'CTA', event_label: 'WhatsApp' })
  window.fbq?.('track', 'Contact')
  window.gtag?.('event', 'conversion', { send_to: 'AW-CONVERSION_ID/CONVERSION_LABEL' })
}

// ─── App ───────────────────────────────────────────────────────────────────────
export default function App() {
  // Scroll reveal via IntersectionObserver
  useEffect(() => {
    const obs = new IntersectionObserver(
      (entries) => entries.forEach(e => e.isIntersecting && e.target.classList.add('in-view')),
      { threshold: 0.12 }
    )
    document.querySelectorAll('.animate, .treatment-card').forEach(el => obs.observe(el))
    return () => obs.disconnect()
  }, [])

  return (
    <div className="page">

      {/* ── Botão flutuante WhatsApp ────────────────────────────────── */}
      <a
        href={WA_URL}
        onClick={trackConversion}
        className="wa-float"
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Agendar pelo WhatsApp"
      >
        <WhatsAppIcon />
        <span>WhatsApp</span>
      </a>

      {/* ═══════════════════════════════════════════════════════════════
          HERO
      ══════════════════════════════════════════════════════════════════ */}
      <section className="hero" aria-label="Apresentação">
        <div className="hero-bg" aria-hidden="true">
          <div className="hero-bg-leaf"><BotanicalLeaf /></div>
          <div className="hero-bg-circle" />
        </div>

        <div className="container hero-content">
          <p className="hero-eyebrow animate">Santos · SP</p>

          <h1 className="hero-title animate">
            Especialista em<br />
            <em>Saúde Capilar</em><br />
            em Santos.
          </h1>

          <p className="hero-sub animate">
            Recupere a saúde dos seus fios com uma abordagem humanizada
            e integrativa. Tratamentos personalizados para queda de cabelo,
            sem cortes e sem cirurgias.
          </p>

          <a
            href={WA_URL}
            onClick={trackConversion}
            className="btn btn-primary animate"
            target="_blank"
            rel="noopener noreferrer"
          >
            <WhatsAppIcon size={18} />
            Agendar Avaliação
          </a>
        </div>
      </section>

      {/* ═══════════════════════════════════════════════════════════════
          AUTORIDADE — Especialista Ery Santos
      ══════════════════════════════════════════════════════════════════ */}
      <section className="authority" aria-label="Sobre a especialista">
        <div className="container authority-grid">

          {/* Foto — substitua o conteúdo de .photo-placeholder por <img> real */}
          <div className="photo-wrap animate authority-eyebrow" style={{ transitionDelay: '0.05s' }}>
            <div className="photo-placeholder" aria-label="Foto de Ery Santos com jaleco">            
                <img src={eryImg} alt="Ery Santos, especialista em saúde capilar" />                
            </div>
          </div>

          <div className="authority-info">
            <span className="section-tag animate" style={{ transitionDelay: '0.1s' }}>
              Conheça a Especialista
            </span>
            <h2 className="section-title animate" style={{ transitionDelay: '0.18s' }}>
              Ery Santos
            </h2>
            <p className="authority-text animate" style={{ transitionDelay: '0.27s' }}>
              Referência em Tricologia Integrativa em Santos. Com foco em acolhimento,
              utilizamos protocolos que unem ciência e bem-estar para tratar a saúde
              do seu couro cabeludo.
            </p>

            <ul className="certs animate" style={{ transitionDelay: '0.37s' }} aria-label="Certificações">
              <li className="cert">
                <span className="cert-label">Terapia Capilar</span>
                <span className="cert-code">ABTM 1031-19</span>
              </li>
              <li className="cert">
                <span className="cert-label">Tricologia</span>
                <span className="cert-code">CRT 50693</span>
              </li>
              <li className="cert">
                <span className="cert-label">Biomedicina</span>
                <span className="cert-code">CRBM 62210</span>
              </li>
            </ul>
          </div>

        </div>
      </section>

      {/* ═══════════════════════════════════════════════════════════════
          TRATAMENTOS — Oceano Azul
      ══════════════════════════════════════════════════════════════════ */}
      <section className="treatments" aria-label="Tratamentos">
        <div className="container">
          <div className="treatments-header">
            <span className="section-tag animate">Diferencial</span>
            <h2 className="section-title animate" style={{ transitionDelay: '0.1s' }}>
              Tratamentos Avançados<br />e Não Invasivos.
            </h2>
            <p className="treatments-note animate" style={{ transitionDelay: '0.2s' }}>
              Sem cortes · Sem cirurgias
            </p>
          </div>

          <div className="treatments-grid" role="list">
            <TreatmentCard
              icon={<LaserIcon />}
              title="Laserterapia Capilar"
              desc="Tecnologia de ponta para estimular o crescimento e fortalecer os fios desde a raiz."
            />
            <TreatmentCard
              icon={<AuricIcon />}
              title="Auriculoterapia"
              desc="Abordagem integrativa para equilibrar o organismo e auxiliar no controle da queda."
            />
            <TreatmentCard
              icon={<ProtocolIcon />}
              title="Protocolos Personalizados"
              desc="Avaliação detalhada para identificar a causa real do problema capilar."
            />
          </div>
        </div>
      </section>

      {/* ═══════════════════════════════════════════════════════════════
          PROVA SOCIAL — Galeria de Depoimentos
      ══════════════════════════════════════════════════════════════════ */}
      <section className="social-proof" aria-label="Depoimentos de clientes">
        <div className="container">
          <div className="sp-header animate">
            <span className="section-tag">Depoimentos</span>
            <h2 className="section-title">Resultados que<br /><em>falam por si.</em></h2>
          </div>

          <div className="sp-grid">

            {/* ─ Left: mosaic gallery ─ */}
            <div className="sp-gallery">
              <div className="sp-col sp-col-a">
                <div className="depoi-card dc-1 animate" style={{ transitionDelay: '0.08s' }}>
                  <img src={dep1} alt="Depoimento de cliente 1" loading="lazy" />
                </div>
                <div className="depoi-card dc-3 animate" style={{ transitionDelay: '0.24s' }}>
                  <img src={dep3} alt="Depoimento de cliente 3" loading="lazy" />
                </div>
                <div className="depoi-card dc-5 animate" style={{ transitionDelay: '0.4s' }}>
                  <img src={dep5} alt="Depoimento de cliente 5" loading="lazy" />
                </div>
              </div>
              <div className="sp-col sp-col-b">
                <div className="depoi-card dc-2 animate" style={{ transitionDelay: '0.16s' }}>
                  <img src={dep2} alt="Depoimento de cliente 2" loading="lazy" />
                </div>
                <div className="depoi-card dc-6 animate" style={{ transitionDelay: '0.4s' }}>
                  <img src={dep6} alt="Depoimento de cliente 6" loading="lazy" />
                </div>
              </div>
            </div>

            {/* ─ Video 1 ─ */}
            <div className="sp-video-col animate" style={{ transitionDelay: '0.12s' }}>
              <div className="sp-video-wrap sp-video-wrap--1">
                <div className="sp-video-ring" aria-hidden="true" />
                <video
                  controls
                  playsInline
                  preload="metadata"
                  poster={depVideoThumb}
                  className="sp-video"
                  aria-label="Depoimento em vídeo 1"
                >
                  <source src={depVideo} type="video/mp4" />
                </video>
              </div>
            </div>

            {/* ─ Video 2 ─ */}
            <div className="sp-video-col animate" style={{ transitionDelay: '0.22s' }}>
              <div className="sp-video-wrap sp-video-wrap--2">
                <video
                  controls
                  playsInline
                  preload="metadata"
                  className="sp-video"
                  aria-label="Depoimento em vídeo 2"
                >
                  {/* TODO: replace with second video file */}
                  <source src={depVideo2} type="video/mp4" />
                </video>
              </div>
            </div>

            {/* ─ Note below both videos ─ */}
            <p className="sp-video-note animate" style={{ transitionDelay: '0.32s' }}>
              Assista ao depoimento de clientes que recuperaram não só o cabelo, mas a autoestima.
            </p>

          </div>
        </div>
      </section>

      {/* ═══════════════════════════════════════════════════════════════
          RODAPÉ
      ══════════════════════════════════════════════════════════════════ */}
      <footer className="footer" role="contentinfo">
        <div className="container footer-inner">
          <div className="footer-brand">
            <img src={logoImg} alt="Ery Santos — Especialista em Saúde Capilar" className="footer-logo" />
          </div>

          <address>
            Rua São Paulo, 41, conj 912<br />
            Vila Belmiro — Santos, SP<br />
            <a href="tel:+5513981227147">(13) 98122-7147</a>
          </address>

        </div>

        <div className="container">
          <p className="footer-copy">
            Desenvolvido por <a href='https://iblanco.com.br'>Iblanco</a>
          </p>
        </div>
      </footer>

    </div>
  )
}

// ─── Componentes ───────────────────────────────────────────────────────────────
function TreatmentCard({ icon, title, desc }) {
  return (
    <article className="treatment-card" role="listitem">
      <div className="card-icon" aria-hidden="true">{icon}</div>
      <h3>{title}</h3>
      <p>{desc}</p>
    </article>
  )
}

// ─── Ícones SVG ────────────────────────────────────────────────────────────────
function WhatsAppIcon({ size = 20 }) {
  return (
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor"
      width={size} height={size} aria-hidden="true">
      <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
    </svg>
  )
}

function BotanicalLeaf() {
  return (
    <svg viewBox="0 0 480 640" fill="none" xmlns="http://www.w3.org/2000/svg">
      <path d="M240 620 C420 440 460 220 240 20 C20 220 60 440 240 620Z"
        fill="#005d00" opacity="0.05" />
      <path d="M240 620 C380 460 430 260 240 60 C50 260 100 460 240 620Z"
        fill="#005d00" opacity="0.04" />
      <path d="M240 620 C340 480 400 300 240 100 C80 300 140 480 240 620Z"
        fill="#d3b396" opacity="0.07" />
      <line x1="240" y1="620" x2="240" y2="20"
        stroke="#005d00" strokeWidth="1" opacity="0.1" />
      {/* Veias laterais */}
      {[0.3, 0.45, 0.6, 0.75].map((t, i) => {
        const y = 620 - t * 600
        return (
          <g key={i} opacity="0.08">
            <line x1="240" y1={y} x2={240 + 80 + i * 12} y2={y - 40}
              stroke="#005d00" strokeWidth="0.8" />
            <line x1="240" y1={y} x2={240 - 80 - i * 12} y2={y - 40}
              stroke="#005d00" strokeWidth="0.8" />
          </g>
        )
      })}
    </svg>
  )
}

function LaserIcon() {
  return (
    <svg viewBox="0 0 48 48" fill="none" xmlns="http://www.w3.org/2000/svg" width="42" height="42">
      <circle cx="24" cy="24" r="9" stroke="currentColor" strokeWidth="1.8" />
      <circle cx="24" cy="24" r="3" fill="currentColor" />
      {[
        [24, 4, 24, 11], [24, 37, 24, 44],
        [4, 24, 11, 24], [37, 24, 44, 24],
        [9.5, 9.5, 14.9, 14.9], [33.1, 33.1, 38.5, 38.5],
        [38.5, 9.5, 33.1, 14.9], [14.9, 33.1, 9.5, 38.5],
      ].map(([x1, y1, x2, y2], i) => (
        <line key={i} x1={x1} y1={y1} x2={x2} y2={y2}
          stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
      ))}
    </svg>
  )
}

function AuricIcon() {
  return (
    <svg viewBox="0 0 48 48" fill="none" xmlns="http://www.w3.org/2000/svg" width="42" height="42">
      <path d="M24 10 C24 10 12 18 12 28 C12 34.6 17.4 40 24 40 C30.6 40 36 34.6 36 28 C36 18 24 10 24 10Z"
        stroke="currentColor" strokeWidth="1.8" strokeLinejoin="round" />
      <line x1="24" y1="40" x2="24" y2="46"
        stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
      <circle cx="24" cy="26" r="3" fill="currentColor" />
      <path d="M18 22 Q21 20 24 22 Q27 24 30 22"
        stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" opacity="0.5" />
    </svg>
  )
}

function ProtocolIcon() {
  return (
    <svg viewBox="0 0 48 48" fill="none" xmlns="http://www.w3.org/2000/svg" width="42" height="42">
      <rect x="8" y="6" width="32" height="36" rx="4"
        stroke="currentColor" strokeWidth="1.8" />
      <line x1="16" y1="16" x2="32" y2="16"
        stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
      <line x1="16" y1="22" x2="30" y2="22"
        stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
      <line x1="16" y1="28" x2="26" y2="28"
        stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
      <path d="M28 32 L30 35 L35 28"
        stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  )
}
