import { useEffect } from "react";
import { profile } from "./data.js";
import { useRoute } from "./router.js";
import Nav from "./components/Nav.jsx";
import Home from "./components/Home.jsx";
import ProjectPage from "./components/ProjectPage.jsx";

export default function App() {
  const route = useRoute();

  // New page -> top. Home section links (#/projects, #/contact) -> scroll to section.
  useEffect(() => {
    if (route.name === "home" && route.section) {
      document.getElementById(route.section)?.scrollIntoView();
    } else {
      window.scrollTo({ top: 0, behavior: "instant" });
    }
  }, [route]);

  return (
    <>
      <Nav route={route} />
      <main>
        {route.name === "project" ? <ProjectPage slug={route.slug} /> : <Home />}
      </main>
      <footer className="footer">© {new Date().getFullYear()} {profile.name}</footer>
    </>
  );
}
