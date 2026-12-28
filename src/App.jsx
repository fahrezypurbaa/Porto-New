import { FiArrowDown, FiArrowUpRight, FiDownload, FiGithub, FiLinkedin, FiMail, FiMapPin, FiLock } from 'react-icons/fi';
import { experience, projects, skills } from './data';

const profile = {
  github: 'https://github.com/fahrezypurbaa',
  linkedin: 'https://www.linkedin.com/in/fahrezyromeropurba/',
  email: 'fahrezyromeropurba@gmail.com',
  whatsapp: 'https://wa.me/6281268044470',
};

function ExternalLink({ href, children, className = '' }) {
  return <a href={href} target="_blank" rel="noopener noreferrer" className={className}>{children}<FiArrowUpRight aria-hidden="true" /></a>;
}

function App() {
  return (
    <>
      <main className="site-container" id="home">
        <section className="hero" aria-labelledby="hero-title">
          <div className="hero-copy">
            <p className="eyebrow"><FiMapPin aria-hidden="true" /> Jakarta, Indonesia</p>
            <h1 id="hero-title">Fahrezy<br className="hero-break" /> Romero Purba<span className="accent">.</span></h1>
            <p className="hero-role">Full-Stack Developer</p>
            <p className="hero-description">I build Laravel business applications, integrate features into existing platforms, and develop websites with Next.js.</p>
            <div className="actions">
              <a className="button primary" href="/assets/CV.pdf" download="CV_Fahrezy_Romero_Purba.pdf"><FiDownload aria-hidden="true" /> Download CV</a>
              <a className="button secondary" href="#project">View projects <FiArrowDown aria-hidden="true" /></a>
            </div>
            <div className="socials">
              <ExternalLink href={profile.github}><FiGithub aria-hidden="true" /> GitHub</ExternalLink>
              <ExternalLink href={profile.linkedin}><FiLinkedin aria-hidden="true" /> LinkedIn</ExternalLink>
            </div>
          </div>
          <figure className="portrait">
            <img src="/assets/fahrezy1.jpeg" alt="Fahrezy Romero Purba" width="1170" height="1645" fetchPriority="high" />
            <figcaption>Fahrezy Agil Drano Romero Purba</figcaption>
          </figure>
        </section>

        <section className="section" id="project" aria-labelledby="projects-heading">
          <div className="section-heading"><h2 id="projects-heading">Selected projects</h2><p>Business systems, feature integration and corporate websites.</p></div>
          <div className="projects-grid">
            {projects.map((project) => (
              <article className="project-card" key={project.title}>
                {project.image ? <img className="project-image" src={project.image} alt={project.imageAlt || project.title + ' website preview'} loading="lazy" width="1200" height="675" /> : <div className="project-workflow"><div className="workflow-title">{project.title === 'Pawarta / Rilis.id' ? 'Development scope' : 'Core functions'}</div>{project.details.map(detail => <div className="workflow-row" key={detail}>{detail}</div>)}</div>}
                <div className="project-body">
                  <p className="project-type">{project.type}</p>
                  <h3>{project.title}</h3>
                  <p>{project.description}</p>
                  <ul className="tags" aria-label="Technologies">{project.stack.map((item) => <li key={item}>{item}</li>)}</ul>
                  <div className="project-links">
                    {project.note && <span className="private-note"><FiLock aria-hidden="true" /> {project.note}</span>}
                    {project.url && <ExternalLink href={project.url} className="text-link">{project.link}</ExternalLink>}
                  </div>
                </div>
              </article>
            ))}
          </div>
        </section>

        <section className="section" id="experience" aria-labelledby="experience-heading">
          <div className="section-heading"><h2 id="experience-heading">Experience</h2><p>Professional work across web platforms and business applications.</p></div>
          <div className="experience-list">
            {experience.map((job) => <article className="experience-row" key={job.company}><div><p className="period">{job.period}</p><h3>{job.role}</h3><p className="company">{job.company}</p></div><ul>{job.points.map(point => <li key={point}>{point}</li>)}</ul></article>)}
          </div>
        </section>

        <section className="section about-section" id="about" aria-labelledby="about-heading">
          <div className="section-heading"><h2 id="about-heading">About me</h2></div>
          <div className="about-grid">
            <div><p className="about-copy">I'm a Full-Stack Developer with experience in Laravel, MySQL, JavaScript and REST API integration. My work spans internal business applications, existing web platforms, and production website maintenance.</p><p className="about-copy">I enjoy translating business needs into practical application features, from database logic to responsive interfaces.</p></div>
            <div className="education"><h3>Education</h3><p className="school">Universitas Ahmad Dahlan</p><p>Bachelor's Degree in Informatics · 2021–2025</p><p>GPA: 3.68 / 4.00</p><h3>Certification</h3><p className="school">Junior Web Developer</p><p>Digital Talent Scholarship (VSGA) · Jun 2024</p></div>
          </div>
          <h3 className="skills-heading">Technical skills</h3>
          <div className="skill-grid">{skills.map(group => <div key={group.title} className="skill-group"><h4>{group.title}</h4><ul className="tags">{group.items.map(skill => <li key={skill}>{skill}</li>)}</ul></div>)}</div>
        </section>

        <section className="section contact-section" id="contact" aria-labelledby="contact-heading">
          <div><h2 id="contact-heading">Let's get in touch.</h2><p>Open to full-stack, backend and software engineering opportunities.</p><div className="contact-links"><a href={'mailto:' + profile.email}><FiMail aria-hidden="true" />{profile.email}</a><ExternalLink href={profile.whatsapp}>WhatsApp</ExternalLink><ExternalLink href={profile.linkedin}>LinkedIn</ExternalLink></div></div>
          <form action="https://formsubmit.co/fahrezyromeropurba@gmail.com" method="POST" className="contact-form">
            <label htmlFor="name">Name</label><input id="name" name="Name" autoComplete="name" required />
            <label htmlFor="email">Email</label><input id="email" name="Email" type="email" autoComplete="email" required />
            <label htmlFor="message">Message</label><textarea id="message" name="message" rows="4" required />
            <button className="button primary" type="submit">Send message <FiArrowUpRight aria-hidden="true" /></button>
          </form>
        </section>
      </main>
    </>
  );
}
export default App;
