/* eslint-disable @next/next/no-img-element */
"use client";

import { useEffect, useRef, useState } from "react";
import { featured, projects, reelOrder, type ProjectId } from "@/data/showcase";
import "./portfolio.css";

type Selection = ProjectId | "showreel" | "battle";
type Category = "all" | "games" | "xr";
const email = "naren.kumar.jha@gmail.com";

export default function Portfolio() {
  const [filter, setFilter] = useState<Category>("all");
  const [active, setActive] = useState<Selection | null>(null);
  const [menuOpen, setMenuOpen] = useState(false);
  const [copyMessage, setCopyMessage] = useState("");
  const menu = useRef<HTMLButtonElement>(null);
  const dialog = useRef<HTMLDialogElement>(null);
  const dismiss = useRef<HTMLButtonElement>(null);
  const emailLink = useRef<HTMLAnchorElement>(null);
  const shown = featured.filter((id) => filter === "all" || projects[id].category === filter);
  const project = active && active !== "showreel" && active !== "battle" ? projects[active] : null;
  const title = project?.title ?? (active === "battle" ? "Battle Hour" : "Games & XR showreel");

  function watch(item: Selection) {
    setActive(item);
    if (!dialog.current?.open) dialog.current?.showModal();
    if (dialog.current) dialog.current.scrollTop = 0;
    dismiss.current?.focus({ preventScroll: true });
  }

  useEffect(() => {
    if (!menuOpen) return;
    function close(event: MouseEvent) {
      if (!menu.current?.contains(event.target as Node)) setMenuOpen(false);
    }
    function escape(event: KeyboardEvent) {
      if (event.key === "Escape") {
        setMenuOpen(false);
        menu.current?.focus();
      }
    }
    document.addEventListener("click", close);
    document.addEventListener("keydown", escape);
    return () => {
      document.removeEventListener("click", close);
      document.removeEventListener("keydown", escape);
    };
  }, [menuOpen]);

  useEffect(() => {
    if (!copyMessage) return;
    const timeout = window.setTimeout(() => setCopyMessage(""), 2500);
    return () => window.clearTimeout(timeout);
  }, [copyMessage]);

  async function copyEmail() {
    try {
      await navigator.clipboard.writeText(email);
      setCopyMessage("Copied!");
    } catch {
      if (emailLink.current) {
        const selection = window.getSelection();
        selection?.selectAllChildren(emailLink.current);
        setCopyMessage("Email selected");
      }
    }
  }

  return (
    <div className="portfolio" id="top">
      <svg
        aria-hidden="true"
        className="symbols"
        width="0"
        height="0"
        xmlns="http://www.w3.org/2000/svg"
      >
        <symbol id="mail" viewBox="0 0 24 24">
          <rect x="2" y="4.5" width="20" height="15" rx="3" />
          <path d="m3 6 9 7 9-7" />
        </symbol>
        <symbol id="play" viewBox="0 0 24 24">
          <path
            d="M6 4.7q0-2.2 2-1l13 7.2q1.7 1.1 0 2.2L8 20.4q-2 1-2-1.1z"
            fill="currentColor"
            stroke="none"
          />
        </symbol>
        <symbol id="doc" viewBox="0 0 24 24">
          <path d="M6 2h8l5.5 5.5V20a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2ZM14 2v6h5M8 12h7M8 16h5" />
        </symbol>
        <symbol id="game" viewBox="0 0 24 24">
          <path d="M8 5h8q4 0 5 5l1.3 7q.5 4-3 2l-3.7-3.5H8.4L4.7 19q-3.5 2-3-2L3 10q1-5 5-5Z" />
          <path d="M6 10.5h4M8 8.5v4M15.5 11.6h.1m2.2-2.3h.1" strokeWidth="2" />
        </symbol>
        <symbol id="xr" viewBox="0 0 24 24">
          <path d="M2 9q0-4 4-4h12q4 0 4 4v5q0 4-3 4h-2q-1.5 0-3-2t-4 0q-1.5 2-3 2H5q-3 0-3-4Z" />
          <circle cx="7" cy="11" r="1.5" />
          <circle cx="17" cy="11" r="1.5" />
        </symbol>
        <symbol id="close" viewBox="0 0 24 24">
          <path d="M5 5l14 14M19 5 5 19" />
        </symbol>
        <symbol id="copy" viewBox="0 0 24 24">
          <rect x="8" y="8" width="12" height="13" rx="2" />
          <path d="M4 16V5q0-2 2-2h10" />
        </symbol>
      </svg>
      <a href="#work" className="skip">
        Skip to projects
      </a>
      <header>
        <div className="wrap bar">
          <a href="#top" className="brand">
            <img src="/mark.svg" width="45" height="32" alt="" />
            Narendra Kumar Jha
          </a>
          <nav id="nav" className={menuOpen ? "visible" : ""} aria-label="Main">
            <a href="#work">Projects</a>
            <a href="#building">In development</a>
            <a href="#experience">Experience</a>
          </nav>
          <a href="#contact" className="btn contact">
            <svg>
              <use href="#mail" />
            </svg>{" "}
            Get in touch
          </a>
          <button
            type="button"
            id="menu"
            aria-controls="nav"
            aria-expanded={menuOpen}
            ref={menu}
            onClick={() => setMenuOpen(!menuOpen)}
            aria-label="Menu"
          >
            <span></span>
            <span></span>
          </button>
        </div>
      </header>
      <main>
        <section className="wrap hero" aria-labelledby="role">
          <div className="intro">
            <div className="meta">
              <span className="light"></span> Open to work <i></i> Greater Noida, India
            </div>
            <h1 id="role">
              Game <em>&amp;</em> XR
              <br />
              Developer<em>.</em>
            </h1>
            <p>
              I’m Narendra, a Unity developer with four years in games and interactive apps. My work
              spans multiplayer games, mobile AR and a VR rhythm game for Meta Quest 2.
            </p>
            <div className="actions">
              <button className="btn primary" type="button" onClick={() => watch("showreel")}>
                <svg>
                  <use href="#play" />
                </svg>
                Watch showreel <small>0:30</small>
              </button>
              <a
                className="btn"
                href="/Narendra_Jha_XR_Multiplayer_Engineer_Resume.pdf"
                target="_blank"
                rel="noopener"
              >
                <svg>
                  <use href="#doc" />
                </svg>
                View résumé
              </a>
            </div>
          </div>
          <div className="art" aria-hidden="true">
            <img src="/media/hero.webp" alt="" width="1536" height="1024" fetchPriority="high" />
          </div>
        </section>
        <section className="wrap block work" id="work">
          <div className="row">
            <h2>Selected work</h2>
            <div className="filters" role="group" aria-label="Filter projects">
              {(["all", "xr", "games"] as const).map((key) => (
                <button
                  type="button"
                  key={key}
                  onClick={() => setFilter(key)}
                  aria-pressed={filter === key}
                >
                  {key !== "all" && (
                    <svg aria-hidden="true">
                      <use href={key === "xr" ? "#xr" : "#game"} />
                    </svg>
                  )}
                  {{ all: "All", xr: "XR", games: "Games" }[key]}
                </button>
              ))}
            </div>
          </div>
          <span className="sr" role="status">
            {shown.length} projects shown
          </span>
          <div id="cards" className="grid">
            {shown.map((key) => {
              const { title, platform, summary } = projects[key];
              const images = key === "portal" ? ["portal", "sky", "door"] : [key];
              return (
                <button
                  className={"project " + key}
                  key={key}
                  type="button"
                  aria-label={"Watch " + title + " demo and view project details"}
                  onClick={() => watch(key)}
                >
                  <span className="still">
                    {images.map((name) => (
                      <img key={name} src={"/media/" + name + ".jpg"} alt="" />
                    ))}
                    <span className="play">
                      <svg aria-hidden="true">
                        <use href="#play" />
                      </svg>
                    </span>
                  </span>
                  <span className="caption">
                    <strong>{title}</strong>
                    <span className="tech">{platform}</span>
                  </span>
                  <span className="summary">{summary}</span>
                </button>
              );
            })}
          </div>
        </section>
        <section className="wrap block" id="building">
          <div className="row">
            <h2>In development</h2>
          </div>
          <div className="grid current">
            <article>
              <div className="gameart">
                <img
                  src="/media/battle.png"
                  alt="Four spinner concepts for Battle Hour"
                  loading="lazy"
                />
              </div>
              <div className="detail">
                <div className="kicker">Android · Photon Fusion</div>
                <h3>Battle Hour</h3>
                <p>
                  A multiplayer spinning-top game. Players customise a top in the Garage, try
                  different tips against a bot, then challenge a friend in a private room.
                </p>
                <button className="textlink" onClick={() => watch("battle")}>
                  View development notes
                </button>
              </div>
            </article>
            <article>
              <div className="gameart genesis">
                <img
                  src="/media/genesis.png"
                  alt="Genesis Shift’s purple claw emblem"
                  loading="lazy"
                />
              </div>
              <div className="detail">
                <div className="kicker">Android · WebGL</div>
                <h3>Genesis Shift</h3>
                <p>
                  An endless runner on a collapsing track. I’m working on the Android version,
                  tuning how the track changes as players pick up speed and chase a high score.
                </p>
                <a
                  className="textlink"
                  href="https://celestialdev.itch.io/genesis-shift"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  Play on itch.io
                </a>
              </div>
            </article>
          </div>
        </section>
        <section className="wrap block bio" id="experience">
          <div>
            <h2>Experience</h2>
            <div className="profile">
              <img src="/me.jpeg" width="66" height="66" loading="lazy" alt="Narendra Kumar Jha" />
              <div>
                <b>Narendra Kumar Jha</b>
                <p>Unity &amp; C# developer</p>
              </div>
            </div>
            <p>
              I started building AR apps while studying computer science. One let students explore a
              3D anatomy model in their own room. Since then, I’ve worked on VR hit detection and
              keeping multiplayer games in sync across devices.
            </p>
            <p className="school">
              B.Tech in Computer Science and Engineering
              <br />
              Jaypee University of Engineering and Technology, 2023
            </p>
            <a
              className="textlink"
              href="/Narendra_Jha_XR_Multiplayer_Engineer_Resume.pdf"
              download="Narendra_Kumar_Jha_Unity_XR_Games.pdf"
            >
              Download résumé
            </a>
          </div>
          <div className="jobs">
            <article>
              <time>Jan 2024 – Mar 2026</time>
              <h3>IntoTheVerse Inc.</h3>
              <b>Lead Game Developer</b>
              <p>
                I coordinated sprints for a team of ten across art, design and engineering. I built
                combat and enemy AI for Intrant Inferis and deployed dedicated Linux servers for
                multiplayer games.
              </p>
              <button className="textlink" onClick={() => watch("race")}>
                Watch APT-Horse, a multiplayer racing demo
              </button>
            </article>
            <article>
              <time>Aug 2022 – Dec 2023</time>
              <h3>Abhiwan Technology</h3>
              <b>Unity Developer</b>
              <p>
                I shipped four client projects covering AR, Quest 2 VR, an RPG and WebRTC. My
                optimisation work raised average frame rates from 45 to 60 FPS on mid-range Android
                devices.
              </p>
            </article>
            <article>
              <time>Apr 2022 – Oct 2022</time>
              <h3>Compact Gyan</h3>
              <b>Unity Developer</b>
              <p>
                I built a Unity learning app with interactive 3D lessons used by more than 100
                students.
              </p>
            </article>
          </div>
        </section>
      </main>
      <footer id="contact">
        <div className="wrap block">
          <h2>
            Get in touch<em>.</em>
          </h2>
          <p>I’m based in Greater Noida, India, and open to Unity roles in games and XR.</p>
          <div className="email">
            <a ref={emailLink} href={"mailto:" + email}>
              {email}
            </a>
            <button
              type="button"
              aria-label="Copy email"
              title="Copy email"
              id="copy-email"
              onClick={copyEmail}
            >
              <svg>
                <use href="#copy" />
              </svg>
            </button>
            <span role="status" id="copy-msg">
              {copyMessage}
            </span>
          </div>
          <div className="row bottom">
            <div>
              <a href="https://github.com/JhaNarendra" target="_blank" rel="noopener noreferrer">
                GitHub
              </a>
              <a
                href="https://www.linkedin.com/in/narendrakumarjha/"
                target="_blank"
                rel="noopener noreferrer"
              >
                LinkedIn
              </a>
              <a href="https://celestialdev.itch.io/" target="_blank" rel="noopener noreferrer">
                itch.io
              </a>
            </div>
            <a href="#top">Back to top</a>
          </div>
        </div>
      </footer>
      <dialog
        ref={dialog}
        id="viewer"
        aria-labelledby="project-title"
        onClose={() => setActive(null)}
        onClick={(event) => {
          if (event.target === event.currentTarget) event.currentTarget.close();
        }}
      >
        <div className="inside">
          <div className="dialog-top">
            <h2 id="project-title">{title}</h2>
            <button
              type="button"
              ref={dismiss}
              className="dismiss"
              aria-label="Close"
              onClick={() => dialog.current?.close()}
            >
              <svg>
                <use href="#close" />
              </svg>
            </button>
          </div>
          <div id="player">
            {active === "battle" ? (
              <img src="/media/battle.png" alt="Four spinning top designs, concept art" />
            ) : (
              active && (
                <video
                  key={active}
                  src={"/media/" + active + ".mp4"}
                  autoPlay
                  controls
                  playsInline
                  aria-label={title + " — gameplay footage, no sound"}
                />
              )
            )}
          </div>
          <div id="info">
            {active === "battle" && (
              <>
                <b>Android · Unity · Photon Fusion</b>
                <p>
                  The art above shows spinner concepts. In the current build, players can choose a
                  body and equip a tip in the Garage. Each tip changes how the top handles.
                </p>
                <p>
                  I built a 35-second offline practice mode where players can test a locked tip
                  against a bot before choosing what to unlock. For multiplayer, I added private
                  room codes and a shared countdown so both players launch together.
                </p>
              </>
            )}
            {active === "showreel" && (
              <>
                <b>Explore a project</b>
                <div className="chapters">
                  {reelOrder.map((id) => (
                    <button key={id} type="button" onClick={() => watch(id)}>
                      {projects[id].title}
                    </button>
                  ))}
                </div>
              </>
            )}
            {project && (
              <>
                <b>{project.platform}</b>
                <p>{project.details}</p>
                <div className="footnote">{project.tools}</div>
                <button className="textlink" type="button" onClick={() => watch("showreel")}>
                  Watch full showreel
                </button>
              </>
            )}
          </div>
        </div>
      </dialog>
    </div>
  );
}
