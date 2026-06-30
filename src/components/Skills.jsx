import useScrollReveal from '../hooks/useScrollReveal'
import './Skills.css'

const skillGroups = [
  {
    label: '⚛️ Frontend',
    skills: ['ReactJS', 'NextJS', 'TypeScript', 'JavaScript', 'HTML5', 'CSS3', 'Tailwind CSS', 'Redux', 'Zustand'],
  },
  {
    label: '🚀 Backend',
    skills: ['NodeJS', 'NestJS', 'ExpressJS', 'REST API', 'GraphQL', 'WebSocket', 'JWT', 'OAuth2'],
  },
  {
    label: '🗄️ Database',
    skills: ['PostgreSQL', 'MySQL', 'MongoDB', 'Redis', 'Prisma', 'TypeORM', 'Mongoose'],
  },
  {
    label: '☁️ DevOps & Cloud',
    skills: ['Docker', 'Vercel', 'Ubuntu', 'Nginx', 'GitHub Actions', 'CI/CD', 'AWS S3'],
  },
  {
    label: '🛠️ Tools',
    skills: ['Git', 'GitHub', 'Postman', 'Figma', 'VS Code', 'ESLint', 'Prettier', 'Swagger'],
  },
]

export default function Skills() {
  const ref = useScrollReveal()

  return (
    <section id="skills" className="section skills">
      <div className="container">
        <h2 className="section-title">Kỹ năng</h2>
        <div className="skills-grid reveal" ref={ref}>
          {skillGroups.map((group, i) => (
            <div
              key={group.label}
              className="skill-group"
              style={{ transitionDelay: `${i * 0.08}s` }}
            >
              <h3 className="skill-group-label">{group.label}</h3>
              <div className="skill-tags">
                {group.skills.map(skill => (
                  <span key={skill} className="skill-tag">{skill}</span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
