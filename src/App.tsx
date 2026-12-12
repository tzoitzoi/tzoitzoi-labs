const projects = [
  {
    number: '01',
    title: 'AI CV Analyzer',
    description: 'A practical assistant that reviews a CV against a job description and produces a structured skills and experience report.',
    status: 'PLANNED',
    tags: ['Artificial Intelligence', 'Career Tools'],
  },
  {
    number: '02',
    title: 'Warehouse Analytics Dashboard',
    description: 'A data dashboard for inventory accuracy, picking performance, fulfilment and warehouse KPIs using sample datasets.',
    status: 'IN DEVELOPMENT',
    tags: ['Data Analytics', 'Supply Chain'],
  },
]

function App() {
  return (
    <main>
      <nav className="nav wrap">
        <a className="brand" href="#"><span className="brand-mark">Tz</span> TzoiTzoi <span className="brand-light">Labs</span></a>
        <div className="nav-links"><a href="#projects">Projects</a><a href="#services">What I do</a><a href="#about">About</a><a className="nav-cta" href="mailto:hello@tzoitzoi.com">Contact</a></div>
      </nav>

      <section className="hero wrap">
        <div className="eyebrow"><span className="pulse" /> INDEPENDENT DIGITAL LAB</div>
        <h1>Building smart<br /><span>digital solutions.</span></h1>
        <p className="hero-copy">Practical ideas powered by AI, data analytics and automation — designed to solve real-world problems.</p>
        <div className="hero-actions"><a className="button primary" href="#projects">Explore projects <span>↗</span></a><a className="button secondary" href="#about">Discover TzoiTzoi Labs</a></div>
        <div className="hero-note">AI · DATA · AUTOMATION · OPERATIONS</div>
      </section>

      <section className="section wrap" id="projects">
        <div className="section-heading"><div><div className="eyebrow">SELECTED WORK</div><h2>Projects in progress</h2></div><p>Small, useful tools with a focus on practical outcomes.</p></div>
        <div className="project-grid">
          {projects.map((project) => <article className="project-card" key={project.number}>
            <div className="project-top"><span className="project-number">{project.number} / PROJECT</span><span className="status">{project.status}</span></div>
            <h3>{project.title}</h3><p>{project.description}</p>
            <div className="tags">{project.tags.map(tag => <span key={tag}>{tag}</span>)}</div>
            <div className="project-arrow">↗</div>
          </article>)}
        </div>
      </section>

      <section className="band" id="services"><div className="wrap band-inner"><div><div className="eyebrow">FOCUS AREAS</div><h2>From information<br />to better decisions.</h2></div><div className="focus-list"><div><b>01</b><span>AI-powered tools</span></div><div><b>02</b><span>Data analytics & dashboards</span></div><div><b>03</b><span>Workflow automation</span></div><div><b>04</b><span>Warehouse & supply chain insights</span></div></div></div></section>

      <section className="section wrap about" id="about"><div className="eyebrow">ABOUT THE LAB</div><h2>Technology should make<br />work simpler.</h2><p>TzoiTzoi Labs is an independent digital projects space exploring useful applications of AI, analytics and automation. The goal is simple: turn ideas and data into tools people can actually use.</p></section>

      <footer className="footer"><div className="wrap footer-inner"><a className="brand" href="#"><span className="brand-mark">Tz</span> TzoiTzoi <span className="brand-light">Labs</span></a><span>© 2026 TzoiTzoi Labs. Built with curiosity.</span></div></footer>
    </main>
  )
}

export default App
