import useScrollReveal from '../hooks/useScrollReveal'
import './About.css'

export default function About() {
  const leftRef = useScrollReveal()
  const rightRef = useScrollReveal()
  const eduRef = useScrollReveal()

  return (
    <section id="about" className="section about">
      <div className="container">
        <h2 className="section-title">Giới thiệu</h2>
        <div className="about-grid">

          <div className="about-avatar reveal-left" ref={leftRef}>
            <div className="avatar-placeholder">
              <img src="/avatar.jpg" alt="Tham Lap Phong" />
            </div>
            <span className="about-badge">2+ năm kinh nghiệm</span>
          </div>

          <div className="about-text reveal-right" ref={rightRef}>
            <p>
              Xin chào! Tôi là <strong>Tham Lap Phong</strong>, một <strong>Fullstack Developer</strong> với
              hơn <strong>2 năm kinh nghiệm</strong> xây dựng các ứng dụng web từ đầu đến cuối.
            </p>
            <p>
              Tôi thành thạo <strong>ReactJS, NextJS, TypeScript</strong> ở phía Frontend và
              <strong> NodeJS, NestJS, ExpressJS</strong> ở phía Backend. Tôi có thể triển khai
              ứng dụng với <strong>Docker</strong>, quản lý server <strong>Ubuntu</strong> và
              deploy lên các nền tảng cloud hiện đại.
            </p>
            <p>
              Tôi luôn hướng đến code sạch, kiến trúc rõ ràng và trải nghiệm người dùng
              mượt mà. Khi không code, tôi thích khám phá công nghệ mới và đóng góp open source.
            </p>
            <div className="about-stats">
              <div className="stat">
                <div className="stat-number">2+</div>
                <div className="stat-label">Năm kinh nghiệm</div>
              </div>
              <div className="stat">
                <div className="stat-number">10+</div>
                <div className="stat-label">Dự án hoàn thành</div>
              </div>
              <div className="stat">
                <div className="stat-number">3.28</div>
                <div className="stat-label">GPA / 4.0</div>
              </div>
            </div>
          </div>

        </div>

        {/* Education banner */}
        <div className="edu-banner reveal" ref={eduRef}>
          <div className="edu-banner-left">
            <div className="edu-icon-wrap">🎓</div>
            <div>
              <div className="edu-label">HỌC VẤN</div>
              <div className="edu-school-name">Đại học Bách Khoa Hà Nội</div>
              <div className="edu-major-name">Khoa học Máy tính · Hệ chính quy</div>
            </div>
          </div>
          <div className="edu-banner-divider" />
          <div className="edu-banner-right">
            <div className="edu-gpa">
              <span className="edu-gpa-value">3.28</span>
              <span className="edu-gpa-max">&nbsp;/ 4.0</span>
              <div className="edu-gpa-label">GPA</div>
            </div>
            <div className="edu-tags">
              <span className="edu-tag gold">🏅 Tốt nghiệp Loại Giỏi</span>
              <span className="edu-tag green">✅ Kỹ sư Công nghệ thông tin</span>
            </div>
          </div>
        </div>

      </div>
    </section>
  )
}
