import useScrollRevealItems from '../hooks/useScrollRevealItems'
import './Experience.css'

const experiences = [
  {
    company: 'Koolsoft E-Learning',          // TODO: thay tên thật
    role: 'Fullstack Developer',
    period: '04/2024 – Hiện tại',
    type: 'Full-time',
    desc: [
      'Phát triển và duy trì các tính năng cho nền tảng học trực tuyến hơn 500.000 người dùng.',
      'Xây dựng hệ thống quản lý khóa học, lộ trình học cá nhân hóa ',
      'Xây dựng các hệ thống quản lý CMS, CRM ',
      'Tối ưu cấu trúc Modules Game và làm bài thi',
      'Phát triển tính năng chatbot, chat realtime tương tác với người dùng',
      'Tối ưu hóa giao diện UI,UX',
      'Phát triển nhiều tính năng quản lý, thống kê khác',
      'Tối ưu hiệu năng API, giảm thời gian phản hồi trung bình 40%.',
      'Thiết kế Database NoSQL hoặc SQL',
      'Triển khai với Docker trên Ubuntu VPS.',
    ],
    tags: ['NextJS', 'NestJS', 'PostgreSQL', 'Docker', 'MongoDB', 'Firebase'],
  },
  // {
  //   company: 'Tên công ty',          // TODO: thay tên thật
  //   role: 'Frontend Developer',
  //   period: '06/2023 – 12/2023',
  //   type: 'Part-time',
  //   desc: [
  //     'Xây dựng UI/UX cho ứng dụng web với ReactJS và TypeScript.',
  //     'Tích hợp REST API, quản lý state với Zustand và React Query.',
  //     'Làm việc sát với team design để chuyển Figma thành giao diện pixel-perfect.',
  //   ],
  //   tags: ['ReactJS', 'TypeScript', 'Zustand', 'Tailwind CSS'],
  // },
]

export default function Experience() {
  const ref = useScrollRevealItems()

  return (
    <section id="experience" className="section experience">
      <div className="container">
        <h2 className="section-title">Kinh nghiệm</h2>
        <div className="timeline" ref={ref}>
          {experiences.map((exp, i) => (
            <div key={i} className="timeline-item reveal" style={{ transitionDelay: `${i * 0.15}s` }}>
              <div className="timeline-dot" />
              <div className="timeline-card">
                <div className="timeline-header">
                  <div>
                    <h3 className="timeline-role">{exp.role}</h3>
                    <div className="timeline-company">{exp.company}</div>
                  </div>
                  <div className="timeline-meta">
                    <span className="timeline-period">{exp.period}</span>
                    <span className="timeline-type">{exp.type}</span>
                  </div>
                </div>
                <ul className="timeline-desc">
                  {exp.desc.map((d, j) => <li key={j}>{d}</li>)}
                </ul>
                <div className="timeline-tags">
                  {exp.tags.map(tag => <span key={tag} className="timeline-tag">{tag}</span>)}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
