import { useState } from 'react'
import useScrollReveal from '../hooks/useScrollReveal'
import './Contact.css'

const WEBHOOK_URL =
  'https://discord.com/api/webhooks/1521405112734584852/2wtrRLVfCIf71gccYCxxfseTP2xNZ98dJJ495sbIts5g0YZMzh4549Fu0B4snD1RoA--'

async function sendToDiscord({ name, email, message }) {
  const now = new Date().toLocaleString('vi-VN', { timeZone: 'Asia/Ho_Chi_Minh' })
  await fetch(WEBHOOK_URL, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      embeds: [
        {
          title: '📬 Liên hệ mới từ Portfolio',
          color: 0x16a34a,
          fields: [
            { name: '👤 Tên',     value: name,    inline: true },
            { name: '📧 Email',   value: email,   inline: true },
            { name: '💬 Tin nhắn', value: message },
          ],
          footer: { text: `Portfolio · ${now}` },
        },
      ],
    }),
  })
}

export default function Contact() {
  const [form, setForm]       = useState({ name: '', email: '', message: '' })
  const [status, setStatus]   = useState('idle') // idle | loading | success | error
  const leftRef  = useScrollReveal()
  const rightRef = useScrollReveal()

  const handleChange = e => setForm({ ...form, [e.target.name]: e.target.value })

  const handleSubmit = async e => {
    e.preventDefault()
    setStatus('loading')
    try {
      await sendToDiscord(form)
      setStatus('success')
      setForm({ name: '', email: '', message: '' })
    } catch {
      setStatus('error')
    }
  }

  return (
    <section id="contact" className="section contact">
      <div className="container">
        <h2 className="section-title">Liên hệ</h2>
        <div className="contact-grid">
          <div className="contact-info reveal-left" ref={leftRef}>
            <p className="contact-desc">
              Bạn có dự án thú vị hoặc muốn hợp tác? Hãy liên hệ với tôi — tôi luôn
              sẵn sàng lắng nghe!
            </p>
            <div className="contact-links">
              <a href="mailto:luvazr26@gmail.com" className="contact-item">
                <span>📧</span> luvazr26@gmail.com
              </a>
              <a href="tel:0384857059" className="contact-item">
                <span>📱</span> 0384 857 059
              </a>
              <a href="https://github.com/ThamPhong2003" className="contact-item" target="_blank" rel="noreferrer">
                <span>🐙</span> github.com/ThamPhong2003
              </a>
              <a href="https://www.linkedin.com/in/thamphong2003/" className="contact-item" target="_blank" rel="noreferrer">
                <span>💼</span> linkedin.com/in/thamphong2003
              </a>
            </div>
          </div>

          <form className="contact-form reveal-right" ref={rightRef} onSubmit={handleSubmit}>
            {status === 'success' ? (
              <div className="form-success">
                ✅ Tin nhắn đã gửi! Tôi sẽ phản hồi sớm nhất có thể.
              </div>
            ) : (
              <>
                <input
                  type="text"
                  name="name"
                  placeholder="Tên của bạn"
                  value={form.name}
                  onChange={handleChange}
                  required
                  disabled={status === 'loading'}
                />
                <input
                  type="email"
                  name="email"
                  placeholder="Email"
                  value={form.email}
                  onChange={handleChange}
                  required
                  disabled={status === 'loading'}
                />
                <textarea
                  name="message"
                  placeholder="Tin nhắn..."
                  rows={5}
                  value={form.message}
                  onChange={handleChange}
                  required
                  disabled={status === 'loading'}
                />
                {status === 'error' && (
                  <p className="form-error">⚠️ Gửi thất bại, vui lòng thử lại.</p>
                )}
                <button
                  type="submit"
                  className="btn btn-primary"
                  disabled={status === 'loading'}
                >
                  {status === 'loading' ? (
                    <><span className="spinner" /> Đang gửi...</>
                  ) : 'Gửi tin nhắn →'}
                </button>
              </>
            )}
          </form>
        </div>
      </div>
    </section>
  )
}
