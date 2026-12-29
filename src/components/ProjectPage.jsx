import { useEffect } from "react";
import { bannerImage, profile, projects } from "../data.js";
import Img from "./Img.jsx";
import { Contact } from "./Home.jsx";

export default function ProjectPage({ slug }) {
  const index = projects.findIndex((p) => p.slug === slug);
  const project = projects[index];

  useEffect(() => {
    document.title = project ? `${project.title} — ${profile.name}` : profile.name;
    return () => { document.title = `${profile.name} — Software Developer`; };
  }, [project]);

  if (!project) {
    return (
      <section className="section notfound">
        <h1>Project not found</h1>
        <p><a href="#/projects">Back to all projects</a></p>
      </section>
    );
  }

  const next = projects[(index + 1) % projects.length];

  return (
    <>
      <article>
        <Img className="banner" src={bannerImage} alt="" />
        <header className="page-head">
          <p><a className="back" href="#/projects">All projects</a></p>
          <h1>{project.title}</h1>
          {project.subtitle && <p className="page-head__subtitle">{project.subtitle}</p>}
          <p className="page-head__tagline">{project.tagline}</p>
          {project.codeUrl && (
            <p>
              <a className="btn btn--primary" href={project.codeUrl} target="_blank" rel="noreferrer">
                Click Here to See Code!
              </a>
            </p>
          )}
        </header>

        <div className="prose">
          {project.sections.map((s, i) => (
            <section key={i}>
              {s.heading && <h2>{s.heading}</h2>}
              <p>{s.text}</p>
            </section>
          ))}
        </div>

        <div className="gallery">
          {project.gallery.map((g, i) => (
            <figure key={i} className="shot">
              <Img src={g.image} alt={g.title} />
              <figcaption>
                <h3>{g.title}</h3>
                <p>{g.caption}</p>
                {g.link && (
                  <a href={g.link.url} target="_blank" rel="noreferrer">{g.link.label}</a>
                )}
              </figcaption>
            </figure>
          ))}
        </div>
      </article>

      <nav className="next" aria-label="Next project">
        <p>Next project</p>
        <a href={`#/project/${next.slug}`}>{next.title}</a>
      </nav>

      <Contact />
    </>
  );
}
