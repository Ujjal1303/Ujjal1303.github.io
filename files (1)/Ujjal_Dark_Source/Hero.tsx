import { useState, useEffect, useRef } from "react";
import {
  Sun,
  Moon,
  Menu,
  X,
  Github,
  Linkedin,
  Mail,
  Download,
  Layers,
  MapPin,
  Mouse,
  Maximize2,
} from "lucide-react";
import { github, linkedin, email } from "./data";
import Mesh from "./Mesh";
const menu = ["Home", "About", "Projects", "Experience", "Credentials"];
export function Header({ study = false }: { study?: boolean }) {
  const [open, toggle] = useState(false),
    [light, setLight] = useState(false),
    [active, select] = useState("Home");
  useEffect(() => {
    try {
      setLight(localStorage.theme === "light");
    } catch {}
    const scroll = () =>
      select(
        menu
          .filter(
            (n) =>
              (document.getElementById(n.toLowerCase())?.getBoundingClientRect()
                .top ?? Infinity) < 170,
          )
          .pop() || "Home",
      );
    if (!study) {
      scroll();
      window.addEventListener("scroll", scroll);
    }
    return () => window.removeEventListener("scroll", scroll);
  }, [study]);
  useEffect(() => {
    document.documentElement.classList.toggle("light", light);
  }, [light]);
  const prefix = study ? "/" : "";
  return (
    <header
      onKeyDown={(e) => {
        if (e.key === "Escape") toggle(false);
      }}
    >
      <div className="bar wrap">
        <a
          href={prefix + "#home"}
          className="logo"
          aria-label="Ujjal Vowmick home"
          onClick={() => toggle(false)}
        >
          <img src="/mark.svg" alt="" />
        </a>
        <nav id="links" className={open ? "open" : ""}>
          {menu.map((label) => (
            <a
              key={label}
              aria-current={
                (study ? "Projects" : active) === label ? "location" : undefined
              }
              href={prefix + "#" + label.toLowerCase()}
              onClick={() => toggle(false)}
            >
              {label}
            </a>
          ))}
        </nav>
        <button
          className="circle theme"
          aria-label={light ? "Dark mode" : "Light mode"}
          onClick={() => {
            setLight(!light);
            try {
              localStorage.theme = light ? "dark" : "light";
            } catch {}
          }}
        >
          {light ? <Moon /> : <Sun />}
        </button>
        <a
          href={prefix + "#contact"}
          className="btn outline compact"
          onClick={() => toggle(false)}
        >
          <Mail />
          Get in touch
        </a>
        <button
          className="toggle circle"
          aria-label="Toggle navigation"
          aria-expanded={open}
          aria-controls="links"
          onClick={() => toggle(!open)}
        >
          {open ? <X /> : <Menu />}
        </button>
      </div>
    </header>
  );
}
export function Social() {
  return (
    <div className="social">
      <a href={github} aria-label="GitHub">
        <Github />
      </a>
      <a href={linkedin} aria-label="LinkedIn">
        <Linkedin />
      </a>
      <a href={"mailto:" + email} aria-label="Email Ujjal">
        <Mail />
      </a>
    </div>
  );
}
export function CV() {
  return (
    <a className="btn outline" href="/Ujjal_Vowmick_CV.pdf" download>
      <Download />
      Download CV
    </a>
  );
}
function Portrait() {
  const dialog = useRef<HTMLDialogElement>(null);
  return (
    <div className="visual">
      <div className="portraitFrame">
        <button
          className="portraitButton"
          aria-label="Enlarge Ujjal Vowmick’s portrait"
          onClick={() => dialog.current?.showModal()}
        >
          <img
            src="/ujjal.webp"
            width="1268"
            height="1241"
            fetchPriority="high"
            alt="Ujjal Vowmick"
          />
          <span>
            <Maximize2 />
          </span>
        </button>
      </div>
      <dialog
        className="largePhoto"
        ref={dialog}
        aria-label="Portrait of Ujjal Vowmick"
        onClick={(e) => {
          if (e.target === dialog.current) dialog.current?.close();
        }}
      >
        <button
          aria-label="Close portrait"
          className="circle dismiss"
          onClick={() => dialog.current?.close()}
        >
          <X />
        </button>
        <img src="/ujjal.webp" width="1268" height="1241" alt="Ujjal Vowmick" />
      </dialog>
      <a href="/visionscreen/" className="featuredLink">
        <img src="/iris.webp" alt="" width="68" height="52" />
        <span>
          <small>Featured research</small>VisionScreen Pro
        </span>
      </a>{" "}
    </div>
  );
}
export function Hero() {
  return (
    <section id="home">
      <div className="nightPanel" aria-hidden="true">
        <div />
      </div>
      <Mesh />
      <div className="wrap stage">
        <div className="intro">
          <div className="kicker">Hello, I’m</div>
          <h1>
            Ujjal <span>Vowmick</span>
          </h1>
          <p className="roles">
            AI/ML Researcher <i /> Software Developer
          </p>
          <p className="summary">
            I build machine learning tools for eye health, from retinal image
            analysis to smartphone vision screening.
          </p>
          <div className="actions">
            <a className="btn" href="#projects">
              <Layers />
              Explore projects
            </a>
            <CV />
          </div>
          <Social />
        </div>
        <Portrait />
      </div>
      <div className="wrap base">
        <a href="#about">
          <Mouse />
          Scroll to explore
        </a>
        <span />
        <div>
          <MapPin />
          Dhaka, Bangladesh
        </div>
      </div>
    </section>
  );
}
