import { useState } from 'react'
import { Menu, X, Download, ChevronDown, ExternalLink } from 'lucide-react'
import { useQuery } from '@tanstack/react-query'
function App() {
  const [open, setOpen] = useState(false)
  const { data } = useQuery({
    queryKey: ['test'],
    queryFn: async () => {
      const res = await fetch('https://jsonplaceholder.typicode.com/posts/1')
      return res.json()
    },
  })
  console.log('TanStack Query data:', data)
  return (
    <div>
      <header className="header">
        <div>GraceKode</div>
        <button onClick={() => setOpen(!open)} style={{ background: "none", border: "none", cursor: "pointer" }}>
          {open ? <X size={32} /> : <Menu size={32} />}
        </button>
      </header>
      {open && (
        <nav className="mobile-menu">
          <a href="#home" onClick={() => setOpen(false)}>Home</a>
          <a href="#skills" onClick={() => setOpen(false)}>Skills</a>
          <a href="#projects" onClick={() => setOpen(false)}>Projects</a>
          <a href="#about" onClick={() => setOpen(false)}>About</a>
          <a href="#contact" onClick={() => setOpen(false)}>Contact</a>
        </nav>
      )}
      <section className="hero">
        <div className="socials">
          <a href="https://github.com"><span>GH</span></a>
          <a href="https://linkedin.com"><span>in</span></a>
          <a href="https://twitter.com"><span>TW</span></a>
        </div>

        <div className="circle-wrap">
          <div className="circle-bg"></div>
          <div className="circle-dash"></div>
          <img src="/grace.jpg" alt="Grace James" className="profile" />
        </div>

        <div className="text">
          <h1>Hello, I'm<br />Grace James</h1>
          <div className="highlight">A Daring Frontend Developer</div>
          <br />
          <a href="/my-cv.pdf" download className="cv-btn">Download CV</a>
        </div>
      </section>
      <section id="skills">
        <h2>Skills</h2>
        <p className="sub">My technical level</p>

        <div className="skills-grid">
          <div className="skill-box">
            <div>
              <h3>Frontend<br />Development</h3>
              <p>4years+ experience</p>
            </div>
            <span style={{ fontSize: "24px" }}>⌄</span>
          </div>

          <div className="skill-box">
            <div>
              <h3>Data<br />Analysis</h3>
              <p>1year+ experience</p>
            </div>
            <span style={{ fontSize: "24px" }}>⌄</span>
          </div>
        </div>
      </section>
      <section id="projects">
        <div className="project-card">
          <img src="/project.jpg" alt="My Portfolio Project" />

          <h2>Professional Project Project</h2>
          <h3>Grace Portfolio</h3>

          <div className="project-desc">
            Designed and developed my personal portfolio from scratch, building a responsive and user-friendly interface. Implemented key sections for hero, skills, and projects, and integrated TanStack Router, TanStack Query, and Lucide React icons.
          </div>

          <div className="project-links">
            <a href="https://github.com">GitHub</a>
            <a href="https://localhost:5173">↗ Live</a>
          </div>

          <div className="tags">
            <span>React.js</span>
            <span>TanStack Router</span>
            <span>TanStack Query</span>
            <span>REST API Integration</span>
            <span>Lucide React</span>
          </div>
        </div>
      </section>
      <section id="about">
        <h2>About Me</h2>
        <p className="sub">My introduction</p>

        <div className="about-box">
          <img src="/grace.jpg" alt="Grace James" />
          <div className="about-text">
            <p>
              Hello! I'm Grace James, a Frontend Developer passionate about building beautiful,
              responsive, and user-friendly websites.
            </p>
            <br />
            <p>
              I work with HTML, CSS, JavaScript, React, TanStack Router, TanStack Query, and Lucide React.
              I love turning ideas into real, working websites.
            </p>
            <br />
            <a href="/my-cv.pdf" download className="cv-btn">
              Download CV
            </a>
          </div>
        </div>
      </section>
      <section id="contact">
        <h2>Contact Me</h2>
        <p className="sub">Get in touch</p>

        <div className="contact-box">
          <p>📧 greis0813@gmail.com</p>
          <p>📱 +234 808 674 2504</p>
          <p>📍 Nigeria</p>
          <br />
          <a href="mailto:greis0813@gmail.com" className="cv-btn">
            Send Me a Message
          </a>
        </div>
      </section>

      <footer className="footer">
        <p>© 2026 Grace James. All rights reserved.</p>
        <p>GraceKode</p>
      </footer>
    </div >
  )
}

export default App