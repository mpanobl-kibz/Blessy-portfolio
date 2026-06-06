import { FormEvent, useEffect, useState } from 'react'

const blessyPhoto = new URL('../blessyphoto.png', import.meta.url).href

const skills = [
  {
    icon: '🖥️',
    title: 'Web Development',
    description: 'Building responsive interfaces using modern web standards.',
    tags: ['HTML', 'CSS', 'JavaScript', 'React JS'],
  },
  {
    icon: '🎨',
    title: 'UI & Layout',
    description: 'Creating clean, user-friendly layouts and polished styling.',
    tags: ['Responsive design', 'Accessibility', 'Visual design'],
  },
  {
    icon: '✈️',
    title: 'Aviation Interests',
    description: 'Learning about aviation systems and flight technology.',
    tags: ['Flight planning', 'Aviation research', 'Aerospace passion'],
  },
  {
    icon: '⚽',
    title: 'Football & Teamwork',
    description: 'Developing discipline, focus, and collaboration on and off the field.',
    tags: ['Football', 'Teamwork', 'Leadership'],
  },
]

const projects = [
  {
    thumb: '⚽',
    title: 'Football Training Tracker',
    summary:
      'A future app to track training progress, drills, and match performance for young players.',
    tags: ['React JS', 'Responsive UI', 'Player stats'],
    demo: '#',
    code: '#',
  },
  {
    thumb: '✈️',
    title: 'Aviation Route Planner',
    summary:
      'An aviation-inspired project to explore routes, airports, and flight planning concepts.',
    tags: ['JavaScript', 'Data visualization', 'Aviation learning'],
    demo: '#',
    code: '#',
  },
  {
    thumb: '💻',
    title: 'Interactive Coding Portfolio',
    summary:
      'A personal portfolio experience with live code examples and learning resources.',
    tags: ['HTML', 'CSS', 'React JS'],
    demo: '#',
    code: '#',
  },
]

const experience = [
  {
    period: '2025 — Present',
    company: 'Still I Rise International School',
    role: 'Student & Aspiring Developer',
    description:
      'Studying at Still I Rise International School while growing my skills in HTML, CSS, JavaScript, and React JS. I enjoy blending my love of football and aviation with software development.',
    tags: ['HTML', 'CSS', 'JavaScript', 'React JS'],
  },
]

const blogPosts = [
  {
    date: 'May 12, 2025',
    time: '5 min read',
    title: 'Why I Switched from REST to GraphQL (and Back)',
    summary:
      'A candid look at the trade-offs that no one talks about when choosing your API paradigm.',
    href: '#',
  },
  {
    date: 'March 3, 2025',
    time: '8 min read',
    title: 'Dockerising a Node.js App the Right Way',
    summary: "Most Docker tutorials skip the production details. Here's a setup that actually holds up.",
    href: '#',
  },
  {
    date: 'January 20, 2025',
    time: '6 min read',
    title: 'The Junior Developer Mistakes I Still Make',
    summary:
      'Three years in, I still catch myself making these small but costly habits. Here is how to break them.',
    href: '#',
  },
]

function App() {
  const [successVisible, setSuccessVisible] = useState(false)

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('visible')
          }
        })
      },
      { threshold: 0.1, rootMargin: '0px 0px -40px 0px' },
    )

    document.querySelectorAll('.fade-in').forEach((el) => observer.observe(el))
    return () => observer.disconnect()
  }, [])

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    setSuccessVisible(true)
    event.currentTarget.reset()
    window.setTimeout(() => setSuccessVisible(false), 5000)
  }

  return (
    <>
      <nav>
        <div className="nav-links nav-left">
          <a href="#about">About</a>
          <a href="#skills">Skills</a>
        </div>
        <a href="#hero" className="nav-logo">
          B
        </a>
        <div className="nav-links nav-right">
          <a href="#projects">Projects</a>
          <a href="#contact">Contact</a>
        </div>
      </nav>

      <section id="hero" className="hero-section">
        <div className="hero-bg-text">BLESSY</div>
        <div className="hero-main">
          <div className="hero-copy">
            <div className="hero-eyebrow">Still I Rise International School</div>
            <h1 className="hero-name">
              Blessy <em>Mpano</em>
              <br />16-year-old student & software developer
            </h1>
            <p className="hero-tagline">
              Passionate about football, aviation, and crafting modern web experiences with HTML, CSS, JavaScript, and React JS.
            </p>
            <div className="hero-cta">
              <a href="#projects" className="btn btn-primary">
                Future projects →
              </a>
              <a href="#contact" className="btn btn-outline">
                Say hello
              </a>
            </div>
          </div>

          <div className="hero-visual fade-in">
            <div className="hero-photo">
              <img src={blessyPhoto} alt="Blessy Mpano" />
            </div>
            <div className="hero-details">
              <span>Football</span>
              <span>Aviation</span>
              <span>Software development</span>
            </div>
          </div>
        </div>
      </section>

      <hr className="full-divider" />

      <section id="about">
        <p className="section-label fade-in">About me</p>
        <div className="about-grid">
          <div className="about-photo-wrap fade-in">
            <div className="about-photo">
              <img src={blessyPhoto} alt="Blessy Mpano" />
            </div>
            <div className="about-tag">✦ Open to opportunities</div>
          </div>
          <div className="about-content">
            <h2 className="fade-in">
              Hi, I'm <em>Blessy Mpano</em> — a student at Still I Rise International School.
            </h2>
            <p className="fade-in">
              I enjoy learning software development and creating web pages with HTML, CSS, JavaScript, and React JS. My passion for aviation and football keeps me curious and motivated every day.
            </p>
            <p className="fade-in">
              I’m working toward future projects that combine technology with my interests in sports and flight, while building strong coding foundations.
            </p>
            <div className="about-stats fade-in">
              <div>
                <span className="stat-num">16</span>
                <span className="stat-label">Years old</span>
              </div>
              <div>
                <span className="stat-num">Still I Rise</span>
                <span className="stat-label">International School</span>
              </div>
              <div>
                <span className="stat-num">4</span>
                <span className="stat-label">Core skills</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      <hr className="full-divider" />

      <div id="skills">
        <section>
          <p className="section-label fade-in">What I work with</p>
          <h2 className="fade-in section-heading">My skill set</h2>
          <div className="skills-grid">
            {skills.map((skill) => (
              <div key={skill.title} className="skill-card fade-in">
                <div className="skill-icon">{skill.icon}</div>
                <h4>{skill.title}</h4>
                <p>{skill.description}</p>
                <div className="skill-tags">
                  {skill.tags.map((tag) => (
                    <span key={tag} className="tag">
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </section>
      </div>

      <hr className="full-divider" />

      <section id="projects">
        <p className="section-label fade-in">Future projects</p>
        <h2 className="fade-in section-heading">Projects I want to build</h2>
        <div className="projects-grid">
          {projects.map((project) => (
            <div key={project.title} className="project-card fade-in">
              <div className="project-thumb">{project.thumb}</div>
              <div className="project-body">
                <h3>{project.title}</h3>
                <p>{project.summary}</p>
                <div className="skill-tags project-tags">
                  {project.tags.map((tag) => (
                    <span key={tag} className="tag">
                      {tag}
                    </span>
                  ))}
                </div>
                <div className="project-links">
                  <a href={project.demo} className="project-link">
                    Live demo →
                  </a>
                  <a href={project.code} className="project-link">
                    GitHub →
                  </a>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      <hr className="full-divider" />

      <section id="experience">
        <p className="section-label fade-in">School & growth</p>
        <h2 className="fade-in section-heading">Learning at school</h2>
        <div className="exp-list">
          {experience.map((position) => (
            <div key={position.role} className="exp-item fade-in">
              <div className="exp-period">{position.period}</div>
              <div>
                <div className="exp-company">{position.company}</div>
                <div className="exp-role">{position.role}</div>
                <p className="exp-desc">{position.description}</p>
                <div className="exp-tech">
                  {position.tags.map((tag) => (
                    <span key={tag} className="exp-tag">
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      <hr className="full-divider" />

      <div id="blog">
        <section>
          <p className="section-label fade-in">Writing</p>
          <h2 className="fade-in section-heading">From the blog</h2>
          <div className="blog-grid">
            {blogPosts.map((post) => (
              <div key={post.title} className="blog-card fade-in">
                <div className="blog-meta">
                  {post.date} · {post.time}
                </div>
                <h3>{post.title}</h3>
                <p>{post.summary}</p>
                <a className="blog-read" href={post.href}>
                  Read article →
                </a>
              </div>
            ))}
          </div>
        </section>
      </div>

      <hr className="full-divider" />

      <section id="contact">
        <div className="contact-wrap">
          <div className="contact-info">
            <p className="section-label fade-in">Get in touch</p>
            <h2 className="fade-in">Let's build something together.</h2>
            <p className="fade-in">
              Whether you have a project in mind, want to chat about a role, or just say hi — my inbox is always open.
            </p>
            <div className="contact-links fade-in">
              <a href="mailto:you@email.com" className="contact-link">
                <span className="contact-link-icon">✉️</span>
                you@email.com
              </a>
              <a
                href="https://linkedin.com/in/yourhandle"
                className="contact-link"
                target="_blank"
                rel="noreferrer"
              >
                <span className="contact-link-icon">💼</span>
                linkedin.com/in/yourhandle
              </a>
              <a href="https://github.com/yourhandle" className="contact-link" target="_blank" rel="noreferrer">
                <span className="contact-link-icon">🐙</span>
                github.com/yourhandle
              </a>
              <a href="https://twitter.com/yourhandle" className="contact-link" target="_blank" rel="noreferrer">
                <span className="contact-link-icon">🐦</span>
                @yourhandle
              </a>
            </div>
          </div>
          <form className="contact-form fade-in" onSubmit={handleSubmit}>
            <div className="form-group">
              <label htmlFor="name">Name</label>
              <input type="text" id="name" placeholder="Jane Doe" required />
            </div>
            <div className="form-group">
              <label htmlFor="email">Email</label>
              <input type="email" id="email" placeholder="jane@example.com" required />
            </div>
            <div className="form-group">
              <label htmlFor="message">Message</label>
              <textarea id="message" placeholder="Tell me about your project…" required />
            </div>
            <button type="submit" className="btn btn-primary" style={{ alignSelf: 'flex-start' }}>
              Send message →
            </button>
            {successVisible && (
              <p className="form-success">✓ Message sent! I'll be in touch soon.</p>
            )}
          </form>
        </div>
      </section>

      <footer>
        <span>© 2025 Your Name. All rights reserved.</span>
        <span>Designed & built by me.</span>
      </footer>
    </>
  )
}

export default App
