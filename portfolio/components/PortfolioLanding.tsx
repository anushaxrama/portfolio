"use client";

import { PortfolioImage } from './PortfolioImage'

import { useEffect, useRef } from "react";
import {
  ArrowDownRight,
  ArrowUpRight,
} from "./LandingIcons";
import { FlowingArtwork } from "./FlowingArtwork";
import { PortfolioHeader } from "./PortfolioHeader";
import { traceWorkspaceUrl, projectResources } from "./projectResources";
import AllWorkShelf from "./AllWorkShelf";
import { featuredCaseStudyOrder, type CaseStudySlug } from "./caseStudyProjects";
import { ProjectPreview } from "./ProjectPreview";
import { useLandingMotion } from "./useLandingMotion";
import { Link } from "@/portfolio/compat";

const ribbon = "/landing/editorial-flow.jpg";
const linkedin = "https://www.linkedin.com/in/anusha-ramachandran-45882724a";
const github = "https://github.com/anusharama100";
const projectCatalog: { name: string; title: string; type: string; description: string; tags: string[]; path: CaseStudySlug }[] = [
  {
    name: "Crusoe",
    title: "Making the complex cloud feel clear.",
    type: "Cloud infrastructure",
    description:
      "Product design internship: cloud billing and usage, first-run guidance, and a console usability audit.",
    tags: ["Interface systems", "Engineering collaboration"],
    path: "crusoe",
  },
  {
    name: "Krokos Bio",
    title: "A warmer welcome to botanical science.",
    type: "Biotechnology website",
    description:
      "A responsive website that brings plant science into a clear digital story, from interaction prototypes to the published Squarespace build.",
    tags: ["Responsive web", "Scroll interactions"],
    path: "krokos",
  },
  {
    name: "ToniPR",
    title: "One conversation. A world of content.",
    type: "Product interface prototype",
    description:
      "An HTML, CSS, and JavaScript frontend connecting onboarding, interview setup, and content review in one guided workflow.",
    tags: ["HTML / CSS / JavaScript", "Interactive prototype"],
    path: "tonipr",
  },
  {
    name: "Nexus",
    title: "Multiple models. One clear answer.",
    type: "AI learning experience",
    description:
      "A question-to-answer experience shaped by research with 48 users, with visible model controls and conversation history.",
    tags: ["Interaction systems", "Coded prototyping"],
    path: "nexus",
  },
  {
    name: "NeuraNote",
    title: "A little less noise. A lot more learning.",
    type: "Learning application prototype",
    description:
      "A React and TypeScript study prototype connecting note capture, concept maps, and review flows, with notes saved in the browser.",
    tags: ["React + TypeScript", "Stateful interfaces"],
    path: "neuranote",
  },
  {
    name: "Trace",
    title: "Keep the evidence with the decision.",
    type: "Designed + built",
    description:
      "A working research workspace: source-linked findings, decision review, persistent data, and recovery. Built in React and TypeScript.",
    tags: ["Working demo", "IndexedDB + validated data"],
    path: "trace",
  },
  {
    name: "HABITat",
    title: "Small habits for a busy Aggie day.",
    type: "UC Davis student-life concept",
    description:
      "A habit-building concept for UC Davis students, connecting study routines, wellbeing, and shared goals through a growing habitat.",
    tags: ["Figma prototype", "Interaction design"],
    path: "habitat",
  },
];

const projects = featuredCaseStudyOrder.map((path) => projectCatalog.find((project) => project.path === path)!);
export default function PortfolioLanding() {
  const pageRef = useRef<HTMLDivElement>(null);
  useLandingMotion(pageRef);
  useEffect(() => {
    // Retire saved focus links without changing the project destination or other parameters.
    const url = new URL(window.location.href);
    if (!url.searchParams.has('view')) return;
    url.searchParams.delete('view');
    window.history.replaceState(window.history.state, '', `${url.pathname}${url.search}${url.hash}`);
  }, []);

  return (
    <div className="landing-page" ref={pageRef}>
      <PortfolioHeader />
      <main>
        <section className="hero" aria-labelledby="intro-title">
          <PortfolioImage
            className="hero-art"
            src={ribbon}
            alt=""
            width={1920}
            height={1024}
            fetchPriority="high"
            sizes="100vw"
          />
          <FlowingArtwork src={ribbon} />
          <div className="hero-content site-container">
            <h1 id="intro-title">
              <span className="headline-line">
                <span>product designer + engineer.</span>
              </span>
            </h1>
            <p className="hero-description">
              I turn complex workflows into clear, thoughtful product experiences.
            </p>
            <div className="hero-actions">
              <a className="hero-cta" href="#projects">
                <span className="circle-arrow">
                  <ArrowDownRight size={34} strokeWidth={1} />
                </span>
                <span>view selected work</span>
              </a>
            </div>
          </div>
        </section>
        <section
          className="work-section site-container"
          id="projects"
          aria-labelledby="work-title"
        >
          <div className="section-heading" data-landing-reveal>
            <h2 id="work-title">Selected work</h2>
            <span>interfaces, interactions & code</span>
          </div>
          <div className="projects-list">
            {projects.slice(0, 4).map((project, index) => (
              <article
                className={`project-row ${index % 2 === 1 ? "reverse" : ""}`}
                key={project.path}
              >
                <ProjectPreview slug={project.path} />
                <div className="project-info" data-landing-reveal>
                  <div className="project-topline">
                    <span className="project-number">
                      0{index + 1} / {project.name}
                    </span>
                  </div>
                  <h3>{project.title}</h3>
                  <p>{project.description}</p>
                  <div className="project-tags">
                    {project.tags.map((tag) => (
                      <span key={tag}>{tag}</span>
                    ))}
                  </div>
                  <div className="project-entry-links">
                    <Link
                      className="case-link"
                      href={`/case-study/${project.path}/`}
                    >
                      View case study{" "}
                      <ArrowUpRight size={16} strokeWidth={1.5} />
                    </Link>
                    {project.path === "tonipr" && (
                      <a
                        className="case-link project-demo-link"
                        href={projectResources.tonipr.website!.href}
                        target="_blank"
                        rel="noopener noreferrer"
                      >
                        View published website <ArrowUpRight size={16} />
                      </a>
                    )}
                    {project.path === "trace" && (
                      <a
                        className="case-link project-demo-link"
                        href={traceWorkspaceUrl}
                      >
                        Try the workspace <ArrowUpRight size={16} />
                      </a>
                    )}
                  </div>
                </div>
              </article>
            ))}
          </div>
          <div className="supporting-work-heading" data-landing-reveal>
            <h2>More work</h2>
            <p>
              Product interfaces, published websites, and mobile interaction design.
            </p>
          </div>
          <div className="supporting-work-grid">
            {projects.slice(4).map((project, index) => (
              <article className="supporting-project" key={project.path}>
                <ProjectPreview slug={project.path} />
                <div className="supporting-project-copy" data-landing-reveal>
                  <p className="project-number">
                    0{index + 5} / {project.name}
                  </p>
                  <h3>{project.type}</h3>
                  <p>{project.description}</p>
                  <div className="project-entry-links">
                  <Link
                    className="case-link"
                    href={`/case-study/${project.path}/`}
                  >
                    View case study <ArrowUpRight size={16} />
                  </Link>
                  {project.path === "tonipr" && <a className="case-link project-demo-link" href={projectResources.tonipr.website!.href} target="_blank" rel="noopener noreferrer">View published website <ArrowUpRight size={16} /></a>}
                  </div>
                </div>
              </article>
            ))}
          </div>
          <AllWorkShelf />
        </section>
      </main>
      <footer className="contact-section" id="contact">
        <div className="site-container">
          <div className="contact-top" data-landing-reveal>
            <div>
              <span className="eyebrow">
                Good things start with a conversation
              </span>
              <h2>
                Let’s make something
                <br />
                <em>meaningful.</em>
              </h2>
              <a className="text-sm" href="mailto:anusharama100@gmail.com">
                anusharama100@gmail.com
              </a>
            </div>
            <a href="mailto:anusharama100@gmail.com" aria-label="Email Anusha">
              <span className="circle-arrow">
                <ArrowUpRight size={30} strokeWidth={1} />
              </span>
            </a>
          </div>
          <div className="footer-bottom" data-landing-reveal>
            <span>
              © {new Date().getUTCFullYear()}{" "}
              <span className="person-name">Anusha Ramachandran</span>
            </span>
            <div className="footer-links">
              <a href={github} target="_blank" rel="noreferrer">
                GitHub <ArrowUpRight className="inline size-3" />
              </a>
              <a href={linkedin} target="_blank" rel="noreferrer">
                LinkedIn <ArrowUpRight className="inline size-3" />
              </a>
              <a
                href="/Anusha_Ramachandran_Resume.pdf"
                target="_blank"
                rel="noreferrer"
              >
                Résumé <ArrowUpRight className="inline size-3" />
              </a>
              <a href="#">Back to top ↑</a>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
