import { Toolkit, Poster } from "./Showcase";
import { useRef } from "react";
import { Badge, Clock, Launch } from "./Studio";
import { createElement } from "react";
import { useState } from "react";
import {
  ArrowDown,
  ArrowUpRight,
  Download,
  Menu,
  X,
  MapPin,
  Moon,
  Sun,
  Copy,
  Check,
} from "lucide-react";
import {
  FaGithub,
  FaLinkedinIn,
  FaAws,
  FaReact,
  FaNodeJs,
  FaPython,
} from "react-icons/fa";
import {
  SiTerraform,
  SiMongodb,
  SiGithubactions,
  SiGooglecloud,
} from "react-icons/si";
import {
  personalInfo as me,
  projects,
  education,
  certifications,
  experience,
} from "./data/resumeData";

const tech = {
  AWS: FaAws,
  Terraform: SiTerraform,
  React: FaReact,
  "Node.js": FaNodeJs,
  Python: FaPython,
  MongoDB: SiMongodb,
  "GitHub Actions": SiGithubactions,
  "Google Cloud": SiGooglecloud,
};

const resume = "/Het_Shah_Resume.pdf";

function Socials() {
  return (
    <div className="social">
      <a href={me.github} aria-label="GitHub">
        <FaGithub />
      </a>
      <a href={me.linkedin} aria-label="LinkedIn">
        <FaLinkedinIn />
      </a>
    </div>
  );
}

function Project({ item, i }) {
  const dialog = useRef(null);
  return (
    <div className="work" data-project={item.id}>
      <button
        className="cover"
        onClick={() => dialog.current.showModal()}
        aria-haspopup="dialog"
      >
        <span className="print">
          <em>
            0{i + 1} /{" "}
            {{ 1: "HEALTH", 2: "AGRI AI", 3: "CLOUD", 4: "NLP" }[item.id]}
          </em>
          <Poster id={item.id} />
        </span>
        <span className="caption">
          <b>{item.title}</b>
          <small>{item.subtitle}</small>
        </span>
        <span className="openwork">
          Explore project <ArrowUpRight />
        </span>
      </button>
      <dialog
        ref={dialog}
        aria-label={item.title}
        onClick={(e) => {
          if (e.target === e.currentTarget) dialog.current.close();
        }}
      >
        <div className="dialogHead">
          <h3>{item.title}</h3>
          <button
            aria-label="Close project"
            onClick={() => dialog.current.close()}
          >
            <X />
          </button>
        </div>
        <div className="detail">
          <p>{item.period}</p>
          <p>
            {item.description} {item.longDesc}
          </p>
          <ul>
            {item.features.map((f) => (
              <li key={f}>{f}</li>
            ))}
          </ul>
          <div className="tags">
            {item.stack.map((t) => (
              <span key={t}>{t}</span>
            ))}
          </div>
          <div className="actions">
            {item.github !== me.github && (
              <a className="btn" href={item.github}>
                View code <ArrowUpRight />
              </a>
            )}
            {item.live && (
              <a className="btn accent" href={item.live}>
                Live site <ArrowUpRight />
              </a>
            )}
          </div>
        </div>
      </dialog>
    </div>
  );
}

function App() {
  const [menu, setMenu] = useState(false);
  const [dark, setDark] = useState(
    () => localStorage.getItem("mode") === "dark",
  );
  const [tab, setTab] = useState("Experience");
  const [copied, setCopied] = useState("");
  const records = {
    Experience: experience,
    Education: education,
    Certifications: certifications,
  };
  async function copy() {
    try {
      await navigator.clipboard.writeText(me.email);
      setCopied("Copied!");
    } catch {
      setCopied("Select the address to copy");
    }
    setTimeout(() => setCopied(""), 2200);
  }
  return (
    <div className={dark ? "site night" : "site"} id="home">
      <header>
        <div className="wrap bar">
          <a href="#home" className="logo" aria-label="Het Shah home">
            het<span>.</span>
          </a>
          <nav className={menu ? "open" : ""}>
            {["Home", "Projects", "Skills", "About"].map((n) => (
              <a
                key={n}
                href={"#" + n.toLowerCase()}
                onClick={() => setMenu(false)}
              >
                {n}
              </a>
            ))}
          </nav>
          <button
            className="mode"
            aria-label="Toggle color theme"
            onClick={() => {
              localStorage.setItem("mode", dark ? "light" : "dark");
              setDark(!dark);
            }}
          >
            {dark ? <Sun /> : <Moon />}
          </button>
          <a
            className="btn talk"
            href="#contact"
            onClick={() => setMenu(false)}
          >
            Let’s talk <ArrowUpRight />
          </a>
          <button
            className="mobile"
            aria-label="Navigation"
            aria-expanded={menu}
            onClick={() => setMenu(!menu)}
          >
            {menu ? <X /> : <Menu />}
          </button>
        </div>
      </header>
      <main>
        <div className="paper">
          <section className="wrap hero" aria-label="Introduction">
            <div>
              <div className="status">
                <i /> Open to work
              </div>
              <h1>
                Het Shah<span>.</span>
              </h1>
              <h2>Cloud &amp; Full-Stack Developer</h2>
              <p>
                I build web apps with React and Node.js and automate AWS
                infrastructure with Terraform.
              </p>
              <div className="actions">
                <a className="btn accent" href="#projects">
                  View projects <ArrowDown />
                </a>
                <a className="btn" download href={resume}>
                  Resume <Download />
                </a>
              </div>
              <div className="location">
                <Socials />
                <span>
                  <MapPin size={17} />
                  {me.location}
                </span>
              </div>
            </div>
            <Launch />
          </section>
        </div>
        <div className="ticker" aria-hidden="true">
          {[0, 1].map((i) => (
            <div key={i}>
              {Object.entries(tech).map(([name, Icon]) => (
                <span key={name}>
                  {createElement(Icon)}
                  {name}
                </span>
              ))}
            </div>
          ))}
        </div>
        <section className="wrap block" id="projects">
          <h2>
            Selected projects<span>.</span>
          </h2>
          <div className="works">
            {projects.map((p, i) => (
              <Project key={p.id} item={p} i={i} />
            ))}
          </div>
        </section>
        <section className="wrap block" id="skills">
          <h2>
            My toolkit<span>.</span>
          </h2>
          <Toolkit />
        </section>
        <section className="wrap block" id="about">
          <h2>
            Behind the code<span>.</span>
          </h2>
          <div className="bio">
            <Badge />
            <div>
              {me.bio.split("\n\n").map((t) => (
                <p key={t}>{t}</p>
              ))}
            </div>
          </div>
          <div className="tabs">
            {Object.keys(records).map((t) => (
              <button
                key={t}
                aria-pressed={t === tab}
                onClick={() => setTab(t)}
              >
                {t}
              </button>
            ))}
          </div>
          {records[tab].map((r) => (
            <article className="record" key={r.title || r.id}>
              <small>{r.period || r.year}</small>
              <h3>{r.role || r.degree || r.title}</h3>
              {r.company || r.institution || r.issuer}
              {r.achievements?.map((a) => (
                <p key={a}>{a}</p>
              ))}
            </article>
          ))}
        </section>
      </main>
      <footer id="contact">
        <div className="wrap block">
          <div className="signal">
            <span>
              <i /> Open to work
            </span>
            <Clock />
          </div>
          <div className="contactGrid">
            <div>
              <h2>
                <a href={"mailto:" + me.email}>
                  Let’s talk<span>.</span>
                </a>
              </h2>
              <div className="email">
                <a href={"mailto:" + me.email}>{me.email}</a>
                <button aria-label="Copy email" onClick={copy}>
                  {copied === "Copied!" ? <Check /> : <Copy />}
                </button>
              </div>
              <div role="status">{copied}</div>
            </div>
            <a
              className="planet"
              href={"mailto:" + me.email}
              aria-label="Email Het"
            >
              <img src="/orbit.svg" alt="" />
            </a>
          </div>
          <div className="bottom">
            <b>© {new Date().getFullYear()} Het Shah</b>
            <Socials />
            <a href="#home">Back to top ↑</a>
          </div>
        </div>
      </footer>
    </div>
  );
}

export default App;
