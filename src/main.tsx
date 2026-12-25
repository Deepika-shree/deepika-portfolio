
import { StrictMode, type ReactNode } from 'react';
import { createRoot } from 'react-dom/client';
import {
  profile as p,
  projects,
  venture,
  skills,
  research,
  experience,
  education,
  certifications,
  type Entry,
  type Project,
} from './data';
import './styles.css';

type NavItem = [string, string];

const Ext = ({
  href,
  children,
  className,
}: {
  href?: string;
  children: ReactNode;
  className?: string;
}) => {
  if (!href) return null;

  return (
    <a
      className={className}
      href={href}
      target="_blank"
      rel="noreferrer"
    >
      {children}
      <span aria-hidden="true"> ↗</span>
    </a>
  );
};

function Section({
  id,
  number,
  title,
  note,
  children,
}: {
  id: string;
  number: string;
  title: string;
  note?: string;
  children: ReactNode;
}) {
  return (
    <section id={id} aria-labelledby={`${id}-h`}>
      <div className="section-label">
        <span>{number} /</span>
        <h2 id={`${id}-h`}>{title}</h2>
        {note && <p>{note}</p>}
      </div>
      <div className="section-content">{children}</div>
    </section>
  );
}

function Entries({ items }: { items: Entry[] }) {
  return (
    <ul className="entry-list">
      {items.map((entry) => (
        <li key={`${entry.title}-${entry.period}`}>
          <div className="entry-meta">
            <span>{entry.kind}</span>
            <time>{entry.period}</time>
          </div>

          <div>
            <h3>{entry.title}</h3>
            <p>{entry.detail}</p>
            {entry.link && <Ext href={entry.link}>View details</Ext>}
          </div>
        </li>
      ))}
    </ul>
  );
}

function Case({
  project,
  index,
}: {
  project: Project;
  index: number;
}) {
  const details: [string, string][] = [
    ['Architecture', project.architecture],
    ['My contribution', project.contribution],
    ['Engineering challenges', project.challenges],
    ['Key decisions', project.decisions],
  ].filter((item): item is [string, string] => Boolean(item[1]));

  const projectId = `project-${project.name
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')}`;

  return (
    <article className="project" id={projectId}>
      <div className="project-topline">
        <span>{String(index + 1).padStart(2, '0')}</span>
        <span>{project.category}</span>
        <span>{project.year}</span>
      </div>

      <div className="project-heading">
        <h3>
          {project.name}
          <span className="project-period"> / {project.year}</span>
        </h3>
        <p>{project.summary}</p>
      </div>

      {project.image && (
        <img
          className="project-image"
          src={project.image}
          alt={project.imageAlt || `${project.name} project preview`}
          loading="lazy"
        />
      )}

      <div className="project-detail-grid">
        <div>
          <span className="eyebrow">The problem</span>
          <p>{project.problem}</p>
        </div>

        <div>
          <span className="eyebrow">The approach</span>
          <p>{project.approach}</p>
        </div>
      </div>

      <div className="project-footer">
        <div>
          <span className="eyebrow">Technology</span>
          <p>{project.stack}</p>
        </div>

        {project.outcome && (
          <div>
            <span className="eyebrow">Outcome / note</span>
            <p>{project.outcome}</p>
          </div>
        )}

        {project.status && (
          <div>
            <span className="eyebrow">Status</span>
            <p>{project.status}</p>
          </div>
        )}
      </div>

      {details.length > 0 && (
        <details className="engineering-notes">
          <summary>Engineering notes</summary>
          <dl>
            {details.map(([label, value]) => (
              <div key={label}>
                <dt>{label}</dt>
                <dd>{value}</dd>
              </div>
            ))}
          </dl>
        </details>
      )}

      <div className="project-links">
        <Ext href={project.repo}>Source code</Ext>
        <Ext href={project.live}>Live project</Ext>
      </div>
    </article>
  );
}

function App() {
  const nav: NavItem[] = [
    ['About', '#about'],
    ['Work', '#projects'],
    ['ByteNest', '#bytenest'],
    ['Experience', '#experience'],
    ['Research', '#research'],
    ['Contact', '#contact'],
  ];

  const projectId = (name: string) =>
    `project-${name.toLowerCase().replace(/[^a-z0-9]+/g, '-')}`;

  return (
    <>
      <a className="skip" href="#main">
        Skip to content
      </a>

      <header className="site-header">
        <a
          href="#top"
          className="wordmark"
          aria-label="Deepika Shree, back to top"
        >
          DS<span>.</span>
        </a>

        <nav aria-label="Main navigation">
          {nav.map(([label, href]) => (
            <a key={label} href={href}>
              {label}
            </a>
          ))}
        </nav>

        <a
          className="header-cta"
          href={p.resume || '#contact'}
          {...(p.resume
            ? { target: '_blank', rel: 'noreferrer' }
            : {})}
        >
          {p.resume ? 'Resume ↗' : 'Get in touch ↗'}
        </a>
      </header>

      <main id="main">
        <div className="hero" id="top">
          <div className="hero-kicker">
            <span className="status-dot" />
            PORTFOLIO · 2026
            <span className="hero-location">{p.location}</span>
          </div>

          <div className="hero-intro">
            <h1>
              Deepika
              <br />
              <span>Shree.</span>
            </h1>

            <div className="hero-portrait">
              <img src="/deepika.jpg" alt="Deepika Shree" />
            </div>
          </div>

          <div className="hero-bottom">
            <p className="hero-role">{p.role}</p>

            <div className="hero-copy">
              <p>{p.intro}</p>

              <div className="hero-actions">
                <a className="button button-primary" href="#projects">
                  Explore selected work <span>↘</span>
                </a>

                {p.resume && (
                  <a
                    className="text-link"
                    href={p.resume}
                    download
                  >
                    Download résumé ↗
                  </a>
                )}
              </div>
            </div>
          </div>

          <div className="hero-index">
            <span>SELECTED WORK</span>

            <div>
              {projects.slice(0, 4).map((project, i) => (
                <a key={project.name} href={`#${projectId(project.name)}`}>
                  <span>{String(i + 1).padStart(2, '0')}</span>
                  {project.name}
                  <span>↗</span>
                </a>
              ))}
            </div>
          </div>

          <div className="hero-side-note">
            BUILDING WITH CURIOSITY
            <br />
            ENGINEERING WITH INTENT
          </div>
        </div>

        <Section
          id="about"
          number="01"
          title="A little about me"
          note="The person behind the projects"
        >
          <p className="section-lead">
            I am a Computer Science engineering student interested in the
            space between software engineering, applied AI, and useful
            products.
          </p>

          <p className="body-copy">
            I enjoy understanding a problem before choosing the
            technology. My work has taken me through full-stack
            application development, machine learning, computer vision,
            IoT, and developer tooling. I am especially interested in
            building systems that are practical, explainable, and
            thoughtfully engineered.
          </p>

          <div className="about-facts">
            <div>
              <span>EDUCATION</span>
              <strong>B.E. Computer Science</strong>
            </div>

            <div>
              <span>FOCUS</span>
              <strong>Software · AI · Product</strong>
            </div>

            <div>
              <span>BASED IN</span>
              <strong>{p.location}</strong>
            </div>
          </div>
        </Section>

        <Section
          id="projects"
          number="02"
          title="Selected work"
          note="A selection of things I've worked on"
        >
          <p className="section-lead section-intro">
            Ideas become interesting when they meet implementation. Here
            are a few problems I've explored through code, research, and
            product thinking.
          </p>

          {projects.map((project, index) => (
            <Case
              key={project.name}
              project={project}
              index={index}
            />
          ))}
        </Section>

        <Section
          id="bytenest"
          number="03"
          title="Building ByteNest"
          note="A founder-led software venture"
        >
          <div className="venture-panel">
            <div className="venture-heading">
              <span className="eyebrow">{venture.role}</span>
              <h3>{venture.name}</h3>
            </div>

            <p className="section-lead">{venture.summary}</p>

            <div className="project-footer">
              <div>
                <span className="eyebrow">Focus</span>
                <p>{venture.focus}</p>
              </div>
            </div>

            <div className="project-links">
              <Ext href={venture.repo}>
                ByteNest GitHub repository
              </Ext>
            </div>
          </div>
        </Section>

        <Section
          id="skills"
          number="04"
          title="Tools of the trade"
          note="Technologies and areas of practice"
        >
          <div className="skill-groups">
            {Object.entries(skills).map(([group, items]) => (
              <div className="skill-group" key={group}>
                <h3>{group}</h3>

                <div className="skill-tags">
                  {items.map((item) => (
                    <span key={item}>{item}</span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </Section>

        <Section
          id="experience"
          number="05"
          title="Experience & education"
          note="Where I've learned and contributed"
        >
          <h3 className="subsection-title">Experience</h3>
          <Entries items={experience} />

          <h3 className="subsection-title">Education</h3>
          <Entries items={education} />
        </Section>

        <Section
          id="research"
          number="06"
          title="Research & learning"
          note="Questions that keep me curious"
        >
          <Entries items={research} />

          <h3 className="subsection-title">Certifications</h3>
          <Entries items={certifications} />
        </Section>

        <section
          id="contact"
          className="contact-section"
          aria-labelledby="contact-h"
        >
          <div className="contact-topline">
            <span>07 / CONTACT</span>
            <span>OPEN TO GOOD CONVERSATIONS</span>
          </div>

          <h2 id="contact-h">
            Have a problem
            <br />
            worth <em>building for?</em>
          </h2>

          <p>
            For opportunities, collaborations, or a thoughtful
            conversation about technology, I'd be glad to connect.
          </p>

          <div className="contact-links">
            {p.email && (
              <a href={`mailto:${p.email}`}>Email me ↗</a>
            )}

            {p.phone && (
              <a href={`tel:${p.phone.replace(/\s/g, '')}`}>
                {p.phone} ↗
              </a>
            )}

            <Ext href={p.github}>GitHub</Ext>
            <Ext href={p.linkedin}>LinkedIn</Ext>
            <Ext href={p.leetcode}>LeetCode practice</Ext>

            {p.resume && (
              <a href={p.resume} download>
                Download CV ↓
              </a>
            )}
          </div>
        </section>
      </main>

      <footer>
        <a className="wordmark" href="#top">
          DS<span>.</span>
        </a>

        <p>Designed and built with care.</p>

        <a href="#top">Back to top ↑</a>

        <span>© {new Date().getFullYear()} Deepika Shree</span>
      </footer>
    </>
  );
}

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <App />
  </StrictMode>
);
