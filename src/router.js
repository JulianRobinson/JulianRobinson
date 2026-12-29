import { useEffect, useState } from "react";

// Tiny hash router so the site works on GitHub Pages with no server config.
//   #/                      -> home
//   #/projects, #/contact   -> home, scrolled to that section
//   #/project/<slug>        -> a project page
export function parseHash(hash) {
  const [a, b] = hash.replace(/^#\/?/, "").split("/");
  if (a === "project" && b) return { name: "project", slug: b };
  return { name: "home", section: a || null };
}

export function useRoute() {
  const [route, setRoute] = useState(() => parseHash(window.location.hash));
  useEffect(() => {
    const onChange = () => setRoute(parseHash(window.location.hash));
    window.addEventListener("hashchange", onChange);
    return () => window.removeEventListener("hashchange", onChange);
  }, []);
  return route;
}
