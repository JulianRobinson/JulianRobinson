import { profile, projects } from "../data.js";
import Img from "./Img.jsx";

export default function Home() {
  return (
    <>
      <section className="hero">
        <h1 className="hero__title">{profile.greeting}</h1>
        <p className="hero__intro">{profile.intro}</p>
        <p>
          <a className="btn btn--primary" href="#/projects">View Projects</a>
        </p>
      </section>

      <section id="projects" className="section">
        <ul className="rows">
          {projects.map((p) => (
            <li key={p.slug} className="row">
              <Img className="row__img" src={p.thumb} alt="" />
              <div className="row__text">
                <h2>
                  <a className="row__link" href={`#/project/${p.slug}`}>{p.title}</a>
                </h2>
                <p>{p.blurb}</p>
              </div>
            </li>
          ))}
        </ul>
      </section>

      <Contact />
    </>
  );
}

export function Contact() {
  return (
    <section id="contact" className="section contact">
      <h2>Contact Me</h2>
      <p className="contact__label">Email</p>
      <a className="contact__email" href={`mailto:${profile.email}`}>{profile.email}</a>
      <p className="contact__links">
        {profile.links.map((l) => (
          <a key={l.url} href={l.url} target="_blank" rel="noreferrer">{l.label}</a>
        ))}
      </p>
    </section>
  );
}
