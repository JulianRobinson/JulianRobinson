import { useEffect, useRef, useState } from "react";
import { profile, projects } from "../data.js";

export default function Nav({ route }) {
  const [open, setOpen] = useState(false);
  const ref = useRef(null);

  // Close the dropdown on navigation, outside click, or Escape.
  useEffect(() => setOpen(false), [route]);
  useEffect(() => {
    const onPointer = (e) => ref.current && !ref.current.contains(e.target) && setOpen(false);
    const onKey = (e) => e.key === "Escape" && setOpen(false);
    document.addEventListener("pointerdown", onPointer);
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("pointerdown", onPointer);
      document.removeEventListener("keydown", onKey);
    };
  }, []);

  const current = route.name === "project" ? route.slug : null;

  return (
    <header className="nav">
      <a className="nav__logo" href="#/">
        <strong>Julian</strong> Robinson
      </a>
      <nav aria-label="Primary">
        <a href="#/">Home</a>

        <div className="dropdown" ref={ref}>
          <button
            className="dropdown__button"
            aria-expanded={open}
            aria-haspopup="true"
            onClick={() => setOpen((o) => !o)}
          >
            Projects
            <svg width="12" height="12" viewBox="0 0 12 12" aria-hidden="true">
              <path d="M2 4.5l4 4 4-4" fill="none" stroke="currentColor" strokeWidth="1.8" />
            </svg>
          </button>
          {open && (
            <ul className="dropdown__menu">
              {projects.map((p) => (
                <li key={p.slug}>
                  <a
                    href={`#/project/${p.slug}`}
                    aria-current={current === p.slug ? "page" : undefined}
                    onClick={() => setOpen(false)}
                  >
                    {p.title}
                  </a>
                </li>
              ))}
            </ul>
          )}
        </div>

        {profile.resume && <a href={profile.resume}>Resume</a>}
        <a href="#/contact">Contact Me</a>
      </nav>
    </header>
  );
}
