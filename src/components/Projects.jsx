import useScrollRevealItems from '../hooks/useScrollRevealItems'
import './Projects.css'

const projects = [
  {
    image: '/otsv.jpg', // TODO: thay bằng link ảnh của bạn
    title: 'Ôn Thi Sinh Viên',
    desc: 'Nền tảng ôn thi đại học với 400+ khóa học, lộ trình học tập cá nhân hóa và cộng đồng hơn 400.000 sinh viên trên toàn quốc.',
    tags: ['NextJS', 'NodeJS', 'MongoDB', 'NestJS'],
    demo: 'https://onthisinhvien.com',
  },
  {
    image: '/tacmp.png', // TODO: thay bằng link ảnh của bạn
    title: 'Tiếng Anh Cô Mai Phương',
    desc: 'Nền tảng học tiếng Anh trực tuyến với các khóa luyện thi TOEIC, THCS. Tích hợp phòng thi thực chiến và lịch học live.',
    tags: ['ReactJS', 'NodeJS', 'PostgreSQL', 'Docker'],
    demo: 'https://tienganhcomaiphuong.vn',
  },
  {
    image: '/msan.jpeg', // TODO: thay bằng link ảnh của bạn
    title: 'IELTS Ms.An (MSAN)',
    desc: 'Hệ thống luyện thi IELTS & SAT toàn diện — thi thử online như thi thật, khóa học linh hoạt trên web và mobile app.',
    tags: ['NextJS', 'NestJS', 'PostgreSQL', 'Vercel'],
    demo: 'https://msan.vn',
  },
  {
    image: '/vstep.jpeg', // TODO: thêm ảnh thumbnail
    title: 'On Thi VS TEP',
    desc: 'Nền tảng ôn luyện và thi thử VS TEP (Vietnam Standardized English Proficiency) trực tuyến, hỗ trợ sinh viên chuẩn bị chứng chỉ tiếng Anh đầu ra.',
    tags: ['ReactJS', 'NodeJS', 'MongoDB'],
    demo: 'https://onthivstep.vn',
  },
  {
    image: '/hocaz.png', // TODO: thêm ảnh thumbnail
    title: 'Hocaz',
    desc: 'Hệ thống học trực tuyến đa năng với kho khóa học phong phú, giao diện thân thiện và công cụ quản lý lớp học hiệu quả cho giáo viên và học sinh.',
    tags: ['ReactJS', 'NodeJS', 'PostgreSQL'],
    demo: 'https://hocaz.vn',
  },
  {
    image: './lydia.png', // TODO: thêm ảnh thumbnail
    title: 'IELTS Lydia',
    desc: 'Trung tâm luyện thi IELTS chuyên sâu với lộ trình học cá nhân hóa, bài thi thử sát đề thật và đội ngũ giáo viên bản ngữ giàu kinh nghiệm.',
    tags: ['ReactJS', 'NodeJS', 'MySQL'],
    demo: 'https://ieltslydia.com',
  },
]

export default function Projects() {
  const ref = useScrollRevealItems()

  return (
    <section id="projects" className="section projects">
      <div className="container">
        <h2 className="section-title">Dự án tiêu biểu</h2>
        <div className="projects-grid" ref={ref}>
          {projects.map((project, i) => (
            <div
              key={project.title}
              className="project-card reveal"
              style={{ transitionDelay: `${i * 0.12}s` }}
            >
              <div className="project-thumbnail">
                {project.image
                  ? <img src={project.image} alt={project.title} />
                  : <div className="project-thumbnail-placeholder">🖼️ Ảnh sắp cập nhật</div>
                }
                <div className="project-overlay">
                  <a href={project.demo} className="overlay-btn primary" target="_blank" rel="noreferrer">
                    Xem live
                  </a>
                </div>
              </div>
              <div className="project-body">
                <h3 className="project-title">{project.title}</h3>
                <p className="project-desc">{project.desc}</p>
                <div className="project-tags">
                  {project.tags.map(tag => (
                    <span key={tag} className="project-tag">{tag}</span>
                  ))}
                </div>
                <div className="project-links">
                  <a href={project.demo} className="project-link" target="_blank" rel="noreferrer">
                    Xem dự án
                  </a>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
