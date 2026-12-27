import Study from "./Study";
import { motion, MotionConfig } from "framer-motion";
import { useState, useEffect, useRef, ReactNode } from "react";
import {
  CodeXml,
  BrainCircuit,
  Blocks,
  GraduationCap,
  Award,
  Layers3,
  FlaskConical,
  X,
  Search,
  Copy,
  Mail,
  Github,
  Check,
  BookOpen,
  Plus,
} from "lucide-react";
import {
  github,
  email,
  projects,
  credentials,
  Project,
  Credential,
} from "./data";
import { Header, Hero, Social, CV } from "./Hero";
function Heading({ tag, children }: { tag: string; children: ReactNode }) {
  return (
    <>
      <div className="kicker">{tag}</div>
      <h2>{children}</h2>
    </>
  );
}
function Highlights() {
  const facts = [
    [GraduationCap, "3.57 / 4.00", "CGPA"],
    [FlaskConical, projects.slice(0, 3).length, "Research projects"],
    [Layers3, projects.slice(3).length, "Software projects"],
    [Award, credentials.length, "Certificates"],
  ] as const;
  return (
    <div className="facts wrap" aria-label="Academic and project highlights">
      {facts.map(([Icon, n, label]) => (
        <div key={label}>
          <Icon />
          <div>
            <b>{n}</b>
            {label}
          </div>
        </div>
      ))}
    </div>
  );
}
function About() {
  return (
    <section className="wrap section split" id="about">
      <div>
        <Heading tag="About me">From code to eye care</Heading>
        <p>
          I’m a Computer Science and Engineering graduate of Daffodil
          International University in Dhaka. My undergraduate projects started
          with everyday software problems, from tracking stock to matching
          symptoms with rules.
        </p>
        <p>
          Two questions now guide my research. Can a model grade retinal disease
          consistently across different image collections? And how much can we
          learn about someone’s vision from the way they read text on a phone?
        </p>
        <h3>Research interests</h3>
        <p>
          Medical image analysis, domain generalisation, ordinal regression and
          explainable machine learning.
        </p>
      </div>
      <div className="education panel">
        <h3>Academic background</h3>
        {[
          [
            "BSc in Computer Science and Engineering",
            "Daffodil International University",
            "CGPA 3.57 / 4.00",
          ],
          [
            "HSC · Science · 2021",
            "Govt. Bangabandhu College, Dhaka",
            "GPA 5.00 / 5.00",
          ],
          [
            "SSC · Science · 2019",
            "S.M. Model Government High School",
            "GPA 5.00 / 5.00",
          ],
        ].map(([a, b, c]) => (
          <details className="row" open={a.startsWith("BSc")} key={a}>
            <summary>{a}</summary>
            <p>{b}</p>
            <small>{c}</small>
          </details>
        ))}
      </div>
      <div className="wide">
        <h3>Technical skills</h3>
        <div className="grid">
          {(
            [
              [BrainCircuit, "AI & machine learning", "Deep learning,Transfer learning,CTGAN,SHAP,Probability calibration"],
              [CodeXml, "Programming", "Python,C,Java,SQL,JavaScript,HTML,CSS,Flex,Bison"],
              [Blocks, "Tools & frameworks", "Flask,MySQL,Git,VS Code,Power BI,LaTeX,Overleaf"],
            ] as const
          ).map(([Icon, title, list]) => (
            <motion.div className="row panel skill" key={title} whileHover={{ y: -6 }}>
              <Icon />
              <b>{title}</b>
              <ul className="chips">
                {list.split(",").map((t) => (
                  <li key={t}>{t}</li>
                ))}
              </ul>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

function Projects({ select }: { select: (p: Project) => void }) {
  const [category, set] = useState("All");
  return (
    <section id="projects" className="wash">
      <div className="wrap section">
        <Heading tag="Research & development">Selected projects</Heading>
        <div className="filters">
          {["All", "Research", "Software"].map((c) => (
            <button
              key={c}
              aria-pressed={category === c}
              onClick={() => set(c)}
            >
              {c}
            </button>
          ))}
        </div>
        <div className="grid">
          {category !== "Software" && (
            <a href="/visionscreen/" className="card flagship wide">
              <div>
                <small>Featured research · Applied ML</small>
                <h3>VisionScreen Pro</h3>
                <p>
                  Estimating eye power with an adaptive letter test on a
                  smartphone. Explore the prototype, two stacked models and
                  participant-grouped validation.
                </p>
                <span className="btn">View case study</span>
              </div>
              <div className="irisCover" aria-hidden="true" />
            </a>
          )}
          {projects.map((p, i) => {
            if (
              i === 1 ||
              (category === "Software" && i < 3) ||
              (category === "Research" && i >= 3)
            )
              return null;

            return (
              <motion.button
                layout="position"
                key={p.name}
                className="card project"
                onClick={() => select(p)}
              >
                <div aria-hidden="true" className={"projectCover cover" + i} />
                <div className="pad">
                  <small>{p.topic}</small>
                  <h3>{p.name}</h3>
                  <p>{p.summary}</p>
                </div>
                <span>
                  View project <Plus />
                </span>
              </motion.button>
            );
          })}
        </div>
        <div id="research">
          <details>
            <summary>Publications & manuscripts</summary>
            <p>
              My research presentations include the co-authored FloodSOS poster
              at the DIU Research Poster Competition in 2026. For questions
              about the poster or related manuscripts,{" "}
              <a href={"mailto:" + email}>email me</a>.
            </p>
          </details>
        </div>
        <Contributions />
      </div>
    </section>
  );
}
function Contributions() {
  const [events, setEvents] = useState<
    { id: string; type: string; repo: { name: string }; created_at: string }[]
  >([]);
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const controller = new AbortController();
    const io = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) return;
      io.disconnect();
      fetch("https://api.github.com/users/Ujjal1303/events/public", {
        signal: controller.signal,
      })
        .then((r) => (r.ok ? r.json() : []))
        .then((list) =>
          setEvents(
            list
              .filter((e: { type: string }) =>
                [
                  "PushEvent",
                  "PullRequestEvent",
                  "IssuesEvent",
                  "PullRequestReviewEvent",
                ].includes(e.type),
              )
              .slice(0, 4),
          ),
        )
        .catch(() => {});
    });
    io.observe(ref.current!);
    return () => {
      io.disconnect();
      controller.abort();
    };
  }, []);
  return (
    <div className="github" ref={ref}>
      <h3>GitHub contributions</h3>
      <a className="btn" href={github}>
        <Github />
        Ujjal1303
      </a>
      {events.map((e) => (
        <a
          key={e.id}
          className="wide"
          href={"https://github.com/" + e.repo.name}
        >
          {e.created_at.slice(0, 10)} ·{" "}
          {e.type.replace("Event", "").replace(/([a-z])([A-Z])/g, "$1 $2")} ·{" "}
          {e.repo.name}
        </a>
      ))}
    </div>
  );
}
function Experience() {
  return (
    <section className="wash" id="experience">
      <div className="wrap section">
        <Heading tag="Experience">Research journey</Heading>
        <div className="split">
          <div className="timeline">
            {[
              [
                "1 Sep – 30 Nov 2026",
                "Research Executive Intern",
                "Skill Chefs · Remote internship",
              ],
              [
                "25 Jul 2026",
                "AI Innovation Hackathon finalist",
                "I worked with Team Wild Falcon on an AI solution for the final round at Daffodil International University.",
              ],
              [
                "2026",
                "Research poster presentation",
                "I presented FloodSOS with my co-authors at the DIU Research Poster Competition.",
              ],
              [
                "Spring 2023",
                "Take-OFF Programming Contest",
                "I reached the final round in this two-phase programming contest.",
              ],
            ].map(([d, a, b]) => (
              <details key={d} open={d.startsWith("1 Sep")}>
                <summary>
                  <small>{d}</small>
                  <b>{a}</b>
                </summary>
                <p>{b}</p>
              </details>
            ))}
          </div>
          <div>
            <h3>Research experience</h3>
            <p>
              My undergraduate work spans image classification in GradeEye and
              tabular modelling in VisionScreen Pro. Both projects address eye
              health, but the first uses retinal images and the second uses
              responses to a reading test.
            </p>
            <h3>Leadership & achievements</h3>
            <p>
              As a core organiser, I helped plan and run the Daffodil AI Club
              inauguration. The club recognised my work with a Certificate of
              Achievement.
            </p>
            <p>
              I also reached the final of Unlock the Algorithm, a two-stage
              programming competition.
            </p>
            <h3>Workshops & training</h3>
            <p>
              In March 2026, I practised cleaning data, transforming it and
              building interactive dashboards at a Power BI seminar with
              Interactive Cares and Daffodil AI Club. My AWS Academy training
              includes Cloud Foundations and Machine Learning Foundations.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
function preview(c: Credential) {
  return c.id + (c.id === "club" ? ".webp" : ".jpg");
}
function Gallery({ select }: { select: (c: Credential) => void }) {
  const [q, search] = useState(""),
    [filter, change] = useState("All");
  const results = credentials.filter(
    (c) =>
      (filter === "All" || c.category === filter) &&
      Object.values(c).join(" ").toLowerCase().includes(q.trim().toLowerCase()),
  );
  return (
    <section id="credentials" className="wrap section">
      <Heading tag="Credentials">Certificate gallery</Heading>
      <div className="filters">
        {["All", ...new Set(credentials.map((c) => c.category))].map((f) => (
          <button key={f} aria-pressed={f === filter} onClick={() => change(f)}>
            {f}
          </button>
        ))}
        <label>
          <Search />
          <input
            type="search"
            aria-label="Search certificates"
            placeholder="Search certificates"
            value={q}
            onChange={(e) => search(e.target.value)}
          />
        </label>
      </div>
      <div className="grid">
        {results.map((c) => (
          <button className="card" key={c.id} onClick={() => select(c)}>
            <img loading="lazy" src={preview(c)} alt="" />
            <div className="pad">
              <small>{c.date}</small>
              <h3>{c.name}</h3>
              <p>{c.issuer}</p>
            </div>
          </button>
        ))}
      </div>
      {!results.length && (
        <p role="status">
          No matching certificates.{" "}
          <button
            onClick={() => {
              search("");
              change("All");
            }}
          >
            Clear filters
          </button>
        </p>
      )}
    </section>
  );
}
function Detail({
  item,
  close,
}: {
  item: Project | Credential;
  close: () => void;
}) {
  const ref = useRef<HTMLDialogElement>(null);
  useEffect(() => {
    ref.current?.showModal();
  }, []);
  return (
    <dialog
      className={"id" in item ? "full" : ""}
      ref={ref}
      onClose={close}
      onClick={(e) => {
        if (e.target === ref.current) ref.current.close();
      }}
      aria-labelledby="title"
    >
      <div className="inside">
        {"name" in item && !("id" in item) && (
          <div
            aria-hidden="true"
            className={"projectCover cover" + projects.indexOf(item)}
          />
        )}
        <button
          className="circle close"
          aria-label="Close"
          onClick={() => ref.current?.close()}
        >
          <X />
        </button>
        <small>{"id" in item ? item.category : item.topic}</small>
        <h2 id="title">{item.name}</h2>
        {"id" in item ? (
          <>
            <p>
              {item.issuer} · {item.date}
              {/^99/.test(item.id) && " · Certificate " + item.id}
            </p>
            <a href={preview(item)} target="_blank" rel="noreferrer">
              <img
                src={preview(item)}
                alt={item.name + " certificate for Ujjal Vowmick"}
              />
            </a>
            <div className="actions">
              <a
                className="btn"
                target="_blank"
                rel="noreferrer"
                href={item.id === "club" ? preview(item) : item.id + ".pdf"}
              >
                <BookOpen />
                Full certificate
              </a>
              {item.link && (
                <a className="btn outline" href={item.link}>
                  Credly badge
                </a>
              )}
              {item.drive && <a href={item.drive}>Google Drive</a>}
            </div>
          </>
        ) : (
          <>
            <p>{item.summary}</p>
            <h3>Project question</h3>
            <p>{item.question}</p>
            <h3>My work & approach</h3>
            <p>{item.method}</p>
            <ol className="flow" aria-label="Conceptual workflow">
              {item.steps.map((s) => (
                <li key={s}>{s}</li>
              ))}
            </ol>
            <b>{item.tools}</b>
            {item.screenshot && (
              <img src={item.screenshot} alt={item.name + " screenshot"} />
            )}
            <div className="actions">
              {item.repo && <a href={item.repo}>Repository</a>}
              {item.paper && <a href={item.paper}>Read paper</a>}
              <a
                className="btn"
                href={
                  "mailto:" +
                  email +
                  "?subject=" +
                  encodeURIComponent("Question about " + item.name)
                }
              >
                <Mail />
                Discuss this project
              </a>
            </div>
          </>
        )}
      </div>
    </dialog>
  );
}
function Contact() {
  const [status, set] = useState("");
  async function copy() {
    try {
      await navigator.clipboard.writeText(email);
      set("Copied");
    } catch {
      set("Select the email address to copy it manually.");
    }
  }
  return (
    <footer id="contact">
      <div className="wrap section">
        <div className="knot" aria-hidden="true" />
        <Heading tag="Contact me">Let’s talk research.</Heading>
        <p>
          Interested in collaborating on a project or discussing machine
          learning?
        </p>
        <div className="address">
          <a href={"mailto:" + email}>{email}</a>
          <button aria-label="Copy email" onClick={copy}>
            {status === "Copied" ? <Check /> : <Copy />}
          </button>
        </div>
        <span role="status">{status}</span>
        <div className="actions">
          <CV />
          <Social />
        </div>
        <div className="bottom">
          © Ujjal Vowmick <a href="#home">Back to top</a>
        </div>
      </div>
    </footer>
  );
}
function Effects() {
  useEffect(() => {
    const media = matchMedia("(prefers-reduced-motion: reduce)");
    const observer = new IntersectionObserver(
      (entries) =>
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.remove("waiting");
            observer.unobserve(entry.target);
          }
        }),
      { rootMargin: "0px 0px 40px" },
    );
    document.querySelectorAll(".section").forEach((node) => {
      if (!media.matches && node.getBoundingClientRect().top > innerHeight) {
        node.classList.add("waiting");
        observer.observe(node);
      }
    });
    function point(e: PointerEvent) {
      if (media.matches || e.pointerType !== "mouse") return;
      document.body.style.setProperty("--mouseX", e.clientX + "px");
      document.body.style.setProperty("--mouseY", e.clientY + "px");
    }
    window.addEventListener("pointermove", point);
    return () => {
      observer.disconnect();
      window.removeEventListener("pointermove", point);
    };
  }, []);
  return <div className="glow" aria-hidden="true" />;
}
export default function App({ study = false }: { study?: boolean }) {
  const [item, select] = useState<Project | Credential | null>(null);
  return (
    <>
      <MotionConfig reducedMotion="user">
        <Effects />
        <a className="skip" href={study ? "#interface" : "#about"}>
          Skip introduction
        </a>
        <Header study={study} />
        {study ? (
          <Study />
        ) : (
          <main>
            <Hero />
            <Highlights />
            <About />
            <Projects select={select} />

            <Experience />
            <Gallery select={select} />
          </main>
        )}
        <Contact />
        {item && <Detail item={item} close={() => select(null)} />}
      </MotionConfig>
    </>
  );
}
