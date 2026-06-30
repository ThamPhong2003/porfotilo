import ParticleCanvas from './ParticleCanvas'
import useTypewriter from '../hooks/useTypewriter'
import './Hero.css'

const badges = ['ReactJS', 'NextJS', 'NodeJS', 'NestJS', 'Docker']
const roles = ['Fullstack Developer', 'ReactJS Specialist', 'NodeJS Engineer', 'UI/UX Enthusiast']

export default function Hero() {
  const typedRole = useTypewriter(roles)

  return (
    <section id="hero" className="hero">
      <div className="hero-container">

        {/* LEFT — avatar */}
        <div className="hero-left animate-fade-up delay-1">
          <div className="hero-avatar-wrap">
            <div className="hero-avatar-ring" />
            <div className="hero-avatar-ring ring-2" />
            <img
              src="/banner.jpg"
              alt="Tham Lap Phong"
              className="hero-avatar-img"
            />
            <span className="hero-avatar-badge">
              <span className="badge-dot" /> Sẵn sàng làm việc
            </span>
          </div>
        </div>

        {/* RIGHT — info */}
        <div className="hero-right">
          <p className="hero-greeting animate-fade-up delay-2">Xin chào, tôi là 👋</p>
          <h1 className="hero-name">Tham Lap Phong</h1>
          <h2 className="hero-title animate-fade-up delay-3">
            <span className="title-highlight">{typedRole}</span>
            <span className="typing-cursor" aria-hidden="true">|</span>
          </h2>
          <p className="hero-desc animate-fade-up delay-4">
            Tôi xây dựng những ứng dụng web hiện đại, hiệu năng cao từ Frontend đến Backend
            với hơn <strong>2 năm kinh nghiệm</strong> thực chiến.
          </p>

          <div className="hero-badges animate-fade-up delay-4">
            {badges.map(b => (
              <span key={b} className="hero-badge">{b}</span>
            ))}
          </div>

          <div className="hero-actions animate-fade-up delay-5">
            <a href="#projects" className="btn btn-primary">Xem dự án →</a>
            <a href="#contact" className="btn btn-outline">Liên hệ tôi</a>
            <a href="/cv.pdf" className="btn btn-ghost" download>
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" style={{ width: '16px', height: '16px' }}>
                <path d="M21 15v4a2 2 0 01-2 2H5a2 2 0 01-2-2v-4" /><polyline points="7 10 12 15 17 10" /><line x1="12" y1="15" x2="12" y2="3" />
              </svg>
              Tải CV
            </a>
          </div>

          <div className="hero-socials animate-fade-up delay-5">
            <a href="https://github.com/ThamPhong2003" target="_blank" rel="noreferrer" className="social-link" title="GitHub">
              <svg viewBox="0 0 24 24" fill="currentColor"><path d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.531 1.032 1.531 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z" /></svg>
            </a>
            <a href="https://www.linkedin.com/in/thamphong2003/" target="_blank" rel="noreferrer" className="social-link" title="LinkedIn">
              <svg viewBox="0 0 24 24" fill="currentColor"><path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 01-2.063-2.065 2.064 2.064 0 112.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" /></svg>
            </a>
            <a href="mailto:luvazr26@gmail.com" className="social-link" title="Email">
              <svg viewBox="0 0 24 24" fill="currentColor"><path d="M20 4H4c-1.1 0-2 .9-2 2v12c0 1.1.9 2 2 2h16c1.1 0 2-.9 2-2V6c0-1.1-.9-2-2-2zm0 4l-8 5-8-5V6l8 5 8-5v2z" /></svg>
            </a>
          </div>
        </div>
      </div>

      <div className="hero-scroll" aria-hidden="true">
        <div className="scroll-dot" />
        <span>Cuộn xuống</span>
      </div>

      <div className="hero-bg" aria-hidden="true">
        <ParticleCanvas />
        <div className="blob blob-1" />
        <div className="blob blob-2" />
        <div className="blob blob-3" />
      </div>
    </section>
  )
}
