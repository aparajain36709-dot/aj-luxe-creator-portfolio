
import {
  AnimatePresence,
  MotionConfig,
  motion,
  useMotionValue,
  useReducedMotion,
  useSpring,
  type Variants,
} from "framer-motion";
import {
  ArrowDown,
  ArrowUpRight,
  Check,
  Clapperboard,
  Menu,
  Pause,
  Play,
  Sparkles,
  Sun,
  X,
} from "lucide-react";
import { useEffect, useState, type ReactNode } from "react";

import hero2 from "@/assets/hero2.jpeg";
import hero3 from "@/assets/hero3.jpeg";
import hero4 from "@/assets/hero4.jpeg";
import hero5 from "@/assets/hero5.jpg";

import {
  collaborationPackages,
  contactEmail,
  editHighlights,
  filterPortfolio,
  heroPhotoUrl,
  instagramUrl,
  portfolioFilters,
  portfolioProjects,
  type PortfolioFilter,
} from "@/lib/portfolio-content";

const spring = {
  type: "spring" as const,
  stiffness: 180,
  damping: 22,
  mass: 0.8,
};

const revealVariants: Variants = {
  hidden: { opacity: 0, y: 28 },
  visible: { opacity: 1, y: 0, transition: spring },
};

function Reveal({
  children,
  className,
}: {
  children: ReactNode;
  className?: string;
}) {
  return (
    <motion.div
      className={className}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount: 0.14 }}
      variants={revealVariants}
    >
      {children}
    </motion.div>
  );
}

function CustomCursor() {
  const prefersReducedMotion = useReducedMotion();
  const [enabled, setEnabled] = useState(false);
  const [label, setLabel] = useState("");
  const [tone, setTone] = useState("pink");

  const pointerX = useMotionValue(-100);
  const pointerY = useMotionValue(-100);
  const ringX = useSpring(pointerX, spring);
  const ringY = useSpring(pointerY, spring);

  useEffect(() => {
    const pointerIsFine = window.matchMedia(
      "(hover: hover) and (pointer: fine)"
    ).matches;

    const shouldReduce = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    setEnabled(pointerIsFine && !shouldReduce);
  }, []);

  useEffect(() => {
    if (!enabled || prefersReducedMotion) return;

    const onMove = (event: PointerEvent) => {
      pointerX.set(event.clientX);
      pointerY.set(event.clientY);
    };

    const onOver = (event: PointerEvent) => {
      const target = event.target;

      const interactive =
        target instanceof Element
          ? target.closest<HTMLElement>("[data-cursor]")
          : null;

      setLabel(interactive?.getAttribute("data-cursor") ?? "");
      setTone(interactive?.getAttribute("data-cursor-tone") ?? "pink");
    };

    document.documentElement.classList.add("has-custom-cursor");
    document.addEventListener("pointermove", onMove);
    document.addEventListener("pointerover", onOver);

    return () => {
      document.documentElement.classList.remove("has-custom-cursor");
      document.removeEventListener("pointermove", onMove);
      document.removeEventListener("pointerover", onOver);
    };
  }, [enabled, pointerX, pointerY, prefersReducedMotion]);

  if (!enabled || prefersReducedMotion) return null;

  return (
    <>
      <motion.span
        className="cursor-dot"
        style={{ left: pointerX, top: pointerY }}
        aria-hidden="true"
      />

      <motion.div
        className="cursor-ring"
        data-active={label ? "true" : "false"}
        data-tone={tone}
        style={{ left: ringX, top: ringY }}
        animate={{
          width: label ? 64 : 36,
          height: label ? 64 : 36,
        }}
        transition={spring}
        aria-hidden="true"
      >
        <motion.span animate={{ opacity: label ? 1 : 0 }} transition={spring}>
          {label}
        </motion.span>
      </motion.div>
    </>
  );
}

function SiteNavigation() {
  const [menuOpen, setMenuOpen] = useState(false);

  const links = [
    { label: "Work", href: "#work" },
    { label: "The Edit", href: "#edit" },
    { label: "Collaborate", href: "#packages" },
  ];

  return (
    <div className="site-nav-wrap">
      <header className="site-nav">
        <a
          className="brand-mark"
          href="#top"
          aria-label="AJ.UGC home"
          data-cursor="OPEN"
        >
          AJ.
        </a>

        <nav className="nav-links" aria-label="Main navigation">
          {links.map((link) => (
            <a key={link.href} href={link.href} data-cursor="OPEN">
              {link.label}
            </a>
          ))}
        </nav>

        <motion.a
          className="nav-cta"
          href="#contact"
          data-cursor="OPEN"
          whileHover={{ y: -3, scale: 1.03 }}
          whileTap={{ scale: 0.97 }}
          transition={spring}
        >
          Let’s Collab <ArrowUpRight size={14} strokeWidth={2} />
        </motion.a>

        <motion.button
          className="nav-menu-toggle"
          type="button"
          aria-label={menuOpen ? "Close navigation menu" : "Open navigation menu"}
          aria-expanded={menuOpen}
          onClick={() => setMenuOpen((open) => !open)}
          data-cursor="OPEN"
          whileTap={{ scale: 0.92 }}
          transition={spring}
        >
          {menuOpen ? <X size={18} /> : <Menu size={18} />}
        </motion.button>
      </header>

      <AnimatePresence>
        {menuOpen && (
          <motion.nav
            className="mobile-nav"
            aria-label="Mobile navigation"
            initial={{ opacity: 0, y: -8, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -8, scale: 0.98 }}
            transition={spring}
          >
            {links.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setMenuOpen(false)}
                data-cursor="OPEN"
              >
                {link.label}
              </a>
            ))}

            <a
              href="#contact"
              onClick={() => setMenuOpen(false)}
              data-cursor="OPEN"
            >
              Let’s Collab
            </a>
          </motion.nav>
        )}
      </AnimatePresence>
    </div>
  );
}

function HeroSection() {
  const [activeHeroSlide, setActiveHeroSlide] = useState(0);

  const heroSlides = [
    { src: heroPhotoUrl, alt: "AJ in Jaipur." },
    { src: hero2, alt: "AJ — hero photograph 2." },
    { src: hero3, alt: "AJ — hero photograph 3." },
    { src: hero4, alt: "AJ — hero photograph 4." },
    { src: hero5, alt: "AJ — hero photograph 5." },
  ];

  const nextHeroSlide = () => {
    setActiveHeroSlide((current) => (current + 1) % heroSlides.length);
  };

  const prevHeroSlide = () => {
    setActiveHeroSlide(
      (current) => (current - 1 + heroSlides.length) % heroSlides.length
    );
  };

  return (
    <section
      className="hero-section"
      id="top"
      aria-labelledby="hero-title"
    >
      <Reveal className="hero-copy">
        <div className="hero-intro">
          <motion.div
            className="location-sticker"
            data-cursor="VIEW"
            data-cursor-tone="butter"
            whileHover={{ y: -5, rotate: -2, scale: 1.03 }}
            transition={spring}
          >
            <span aria-hidden="true">📍</span> Jaipur · Open for Brand & Cafe
            Collabs
          </motion.div>

          <p className="eyebrow hero-eyebrow">
            Beauty · Cafe culture · Luxury living
          </p>
        </div>

        <h1 className="hero-title" id="hero-title">
          Romanticizing chic cafes,{" "}
          <em>luxury living & dewy skin.</em>
        </h1>

        <p className="hero-description">
          Short-form UGC creator crafting scroll-stopping Reels for skincare,
          makeup, and aesthetic hospitality spaces.
        </p>

        <div className="hero-actions">
          <motion.a
            className="button-pill button-olive"
            href="#work"
            data-cursor="VIEW"
            whileHover={{ y: -4, scale: 1.03 }}
            whileTap={{ scale: 0.97 }}
            transition={spring}
          >
            Watch My Reels <ArrowDown size={15} />
          </motion.a>

          <motion.a
            className="button-pill button-pink"
            href={instagramUrl}
            target="_blank"
            rel="noreferrer"
            data-cursor="OPEN"
            whileHover={{ y: -4, scale: 1.03 }}
            whileTap={{ scale: 0.97 }}
            transition={spring}
          >
            @aparaj.ugc <ArrowUpRight size={14} />
          </motion.a>
        </div>

        <p className="hero-note">A creator’s eye for the little details</p>
      </Reveal>

      <Reveal className="hero-visual">
        <motion.div
          className="hero-photo-frame"
          data-cursor="VIEW"
          data-cursor-tone="butter"
        >
          <img
            key={activeHeroSlide}
            src={heroSlides[activeHeroSlide].src}
            alt={heroSlides[activeHeroSlide].alt}
            width={1440}
            height={1920}
            loading="eager"
            decoding="async"
            fetchPriority={activeHeroSlide === 0 ? "high" : "auto"}
            draggable={false}
          />

          <div className="photo-caption">
            <span>AJ · Jaipur, India</span>
            <span>
              {String(activeHeroSlide + 1).padStart(2, "0")} / 05
            </span>
          </div>

          <div className="hero-slider-controls">
            <button
              type="button"
              onClick={prevHeroSlide}
              aria-label="Previous image"
            >
              ←
            </button>

            <div className="hero-slider-dots">
              {heroSlides.map((_, index) => (
                <button
                  key={index}
                  type="button"
                  className={activeHeroSlide === index ? "active" : ""}
                  onClick={() => setActiveHeroSlide(index)}
                  aria-label={`Go to image ${index + 1}`}
                  aria-pressed={activeHeroSlide === index}
                />
              ))}
            </div>

            <button
              type="button"
              onClick={nextHeroSlide}
              aria-label="Next image"
            >
              →
            </button>
          </div>
        </motion.div>

        <motion.span
          className="float-tag float-tag-one"
          data-cursor="VIEW"
          whileHover={{ y: -5, rotate: 0, scale: 1.04 }}
          transition={spring}
        >
          Skincare Textures
        </motion.span>

        <motion.span
          className="float-tag float-tag-two"
          data-cursor="VIEW"
          whileHover={{ y: -5, rotate: 0, scale: 1.04 }}
          transition={spring}
        >
          Aesthetic Cafes
        </motion.span>

        <motion.span
          className="float-tag float-tag-three"
          data-cursor="VIEW"
          whileHover={{ y: -5, rotate: 0, scale: 1.04 }}
          transition={spring}
        >
          Lux Lifestyle
        </motion.span>
      </Reveal>
    </section>
  );
}

function MarqueeTicker() {
  const [running, setRunning] = useState(false);

  useEffect(() => {
    setRunning(
      !window.matchMedia("(prefers-reduced-motion: reduce)").matches
    );
  }, []);

  const copy =
    "SKINCARE DEMOS ✦ AESTHETIC CAFES ✦ MAKEUP SWATCHES ✦ LUXURY LIFESTYLE ✦ HOOK-FIRST REELS ✦";

  return (
    <section
      className="ticker-section"
      aria-label="AJ’s creative specialties"
    >
      <p className="sr-only">{copy}</p>

      <div
        className="ticker-track"
        data-running={running}
        aria-hidden="true"
      >
        {[0, 1].map((item) => (
          <div className="ticker-copy" key={item}>
            <span>{copy}</span>
          </div>
        ))}
      </div>

      <motion.button
        className="ticker-control"
        type="button"
        onClick={() => setRunning((current) => !current)}
        aria-label={running ? "Pause ticker" : "Play ticker"}
        data-cursor="OPEN"
        data-cursor-tone="butter"
        whileTap={{ scale: 0.94 }}
        transition={spring}
      >
        {running ? <Pause size={13} /> : <Play size={13} />}
        {running ? "Pause" : "Play"}
      </motion.button>
    </section>
  );
}

function ProjectCard({
  project,
  index,
  onExpand,
}: {
  project: (typeof portfolioProjects)[number];
  index: number;
  onExpand: () => void;
}) {
  return (
    <motion.article
      className="work-card"
      initial={{ opacity: 0, y: 18 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.08 }}
      transition={{ ...spring, delay: Math.min(index * 0.025, 0.15) }}
      data-cursor={project.kind === "video" ? "PLAY" : "VIEW"}
      data-cursor-tone="butter"
    >
      <div className="media-frame">
        {project.kind === "video" ? (
          <>
            <video
              src={project.source}
              poster={project.poster}
              controls
              muted
              playsInline
              preload="none"
              aria-label={project.alt}
            />

            <button
              className="media-expand-button"
              type="button"
              onClick={onExpand}
              aria-label={`Expand ${project.title}`}
            >
              Expand video ↗
            </button>
          </>
        ) : (
          <>
            <button
              className="media-expand-trigger"
              type="button"
              onClick={onExpand}
              aria-label={`Expand image: ${project.title}`}
            >
              <img
                src={project.source}
                alt={project.alt}
                width={1080}
                height={1920}
                loading="lazy"
                decoding="async"
              />
              <span className="media-expand-hint">View image ↗</span>
            </button>

            <span className="still-label">Visual note</span>
          </>
        )}
      </div>

      <div className="project-meta">
        <h3 className="project-title">{project.title}</h3>
        <span className="project-label">
          {project.categories.join(" · ")}
        </span>
      </div>
    </motion.article>
  );
}

function WorkSection() {
  const [filter, setFilter] = useState<PortfolioFilter>("All");
  const [activeProjectIndex, setActiveProjectIndex] = useState<number | null>(
    null
  );

  const filteredProjects = filterPortfolio(portfolioProjects, filter);

  const activeProject =
    activeProjectIndex !== null
      ? filteredProjects[activeProjectIndex]
      : null;

  const closeViewer = () => setActiveProjectIndex(null);

  const showPrevious = () => {
    setActiveProjectIndex((current) =>
      current === null
        ? null
        : (current - 1 + filteredProjects.length) % filteredProjects.length
    );
  };

  const showNext = () => {
    setActiveProjectIndex((current) =>
      current === null
        ? null
        : (current + 1) % filteredProjects.length
    );
  };

  useEffect(() => {
    if (activeProjectIndex === null) return;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") closeViewer();
      if (event.key === "ArrowLeft") showPrevious();
      if (event.key === "ArrowRight") showNext();
    };

    window.addEventListener("keydown", handleKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [activeProjectIndex, filteredProjects.length]);

  return (
    <section
      className="work-section"
      id="work"
      aria-labelledby="work-title"
    >
      <Reveal>
        <div className="section-heading-row">
          <div>
            <p className="section-kicker">
              A little scroll-stopping something
            </p>
            <h2 className="section-title" id="work-title">
              The work, in motion.
            </h2>
          </div>

          <p className="section-intro">
            A peek at the moods, details, and little moments I love bringing
            to life for brands.
          </p>
        </div>
      </Reveal>

      <div
        className="filter-list"
        role="group"
        aria-label="Filter portfolio work"
      >
        {portfolioFilters.map((item) => (
          <motion.button
            key={item}
            className="filter-button"
            type="button"
            data-active={filter === item}
            aria-pressed={filter === item}
            onClick={() => {
              setFilter(item);
              setActiveProjectIndex(null);
            }}
            data-cursor="VIEW"
            data-cursor-tone="butter"
            whileTap={{ scale: 0.96 }}
            transition={spring}
          >
            {filter === item && (
              <motion.span
                className="filter-active-pill"
                layoutId="filter-pill"
                transition={spring}
              />
            )}
            <span>{item}</span>
          </motion.button>
        ))}
      </div>

      <motion.div className="work-grid">
        <AnimatePresence mode="popLayout">
          {filteredProjects.map((project, index) => (
            <ProjectCard
              key={project.id}
              project={project}
              index={index}
              onExpand={() => setActiveProjectIndex(index)}
            />
          ))}
        </AnimatePresence>
      </motion.div>

      <AnimatePresence>
        {activeProject && (
          <motion.div
            className="media-viewer-backdrop"
            role="presentation"
            onClick={closeViewer}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
          >
            <motion.div
              className="media-viewer"
              role="dialog"
              aria-modal="true"
              aria-label={`${activeProject.title} expanded media`}
              onClick={(event) => event.stopPropagation()}
              initial={{ opacity: 0, scale: 0.96, y: 12 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.96, y: 12 }}
              transition={spring}
            >
              <button
                className="media-viewer-close"
                type="button"
                onClick={closeViewer}
                aria-label="Close expanded media"
              >
                <X size={22} />
              </button>

              <button
                className="media-viewer-nav media-viewer-prev"
                type="button"
                onClick={showPrevious}
                aria-label="Previous project"
              >
                ←
              </button>

              <div className="media-viewer-content">
                {activeProject.kind === "video" ? (
                  <video
                    key={activeProject.id}
                    src={activeProject.source}
                    poster={activeProject.poster}
                    controls
                    autoPlay
                    muted
                    playsInline
                    preload="auto"
                    aria-label={activeProject.alt}
                  />
                ) : (
                  <img
                    key={activeProject.id}
                    src={activeProject.source}
                    alt={activeProject.alt}
                    decoding="async"
                  />
                )}

                <p className="media-viewer-title">
                  {activeProject.title}
                </p>
              </div>

              <button
                className="media-viewer-nav media-viewer-next"
                type="button"
                onClick={showNext}
                aria-label="Next project"
              >
                →
              </button>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}

function HighlightIcon({
  icon,
}: {
  icon: (typeof editHighlights)[number]["icon"];
}) {
  if (icon === "sun") {
    return <Sun size={20} strokeWidth={1.6} />;
  }

  if (icon === "sparkles") {
    return <Sparkles size={20} strokeWidth={1.6} />;
  }

  return <Clapperboard size={20} strokeWidth={1.6} />;
}

function EditSection() {
  return (
    <section
      className="edit-section"
      id="edit"
      aria-labelledby="edit-title"
    >
      <Reveal>
        <div className="section-heading-row">
          <div>
            <p className="section-kicker">Why work with AJ</p>
            <h2 className="section-title" id="edit-title">
              The AJ Edit.
            </h2>
          </div>

          <p className="section-intro">
            Thoughtful, pretty, and made to feel right at home in your
            audience’s feed.
          </p>
        </div>
      </Reveal>

      <div className="edit-grid">
        {editHighlights.map((item) => (
          <motion.article
            className="edit-card"
            key={item.number}
            data-cursor="VIEW"
            data-cursor-tone="pink"
            whileHover={{ y: -8, scale: 1.03 }}
            transition={spring}
          >
            <div className="edit-card-top">
              <span className="edit-number">{item.number} / 03</span>
              <span className="card-icon" aria-hidden="true">
                <HighlightIcon icon={item.icon} />
              </span>
            </div>

            <h3>{item.title}</h3>
            <p>{item.description}</p>
          </motion.article>
        ))}
      </div>
    </section>
  );
}

function PackagesSection() {
  const [copied, setCopied] = useState(false);
  const [copyFailed, setCopyFailed] = useState(false);

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(contactEmail);
      setCopied(true);
      setCopyFailed(false);
    } catch {
      setCopied(false);
      setCopyFailed(true);
    }
  };

  return (
    <section
      className="packages-section"
      id="packages"
      aria-labelledby="packages-title"
    >
      <Reveal>
        <div className="section-heading-row">
          <div>
            <p className="section-kicker">Let's Collaborate</p>
            <h2 className="section-title" id="packages-title">
              Let's Create Something Together.
            </h2>
          </div>

          <p className="section-intro">
            Open to thoughtful barter collaborations with beauty, skincare,
            lifestyle and hospitality brands.
          </p>
        </div>
      </Reveal>

      <div className="package-grid">
        {collaborationPackages.map((item) => (
          <motion.article
            className="package-card"
            key={item.number}
            data-cursor="VIEW"
            data-cursor-tone="butter"
            whileHover={{ y: -8, scale: 1.03 }}
            transition={spring}
          >
            <div className="package-card-top">
              <span className="package-index">
                Collaboration {item.number}
              </span>
              <ArrowUpRight size={17} aria-hidden="true" />
            </div>

            <h3 className="package-title">{item.title}</h3>
            <p className="package-description">{item.description}</p>
          </motion.article>
        ))}
      </div>

      <Reveal>
        <div className="contact-card" id="contact">
          <div>
            <p className="section-kicker contact-kicker">
              Your next favourite creator is right here
            </p>

            <h2 className="contact-title">Start a collab.</h2>

            <p className="contact-copy">
              Have a lovely little brief in mind? I’d love to hear about it.
            </p>

            <a
              className="contact-email"
              href={`mailto:${contactEmail}`}
              data-cursor="OPEN"
            >
              {contactEmail}
            </a>

            <p className="copy-status" aria-live="polite">
              {copied
                ? "Email copied — talk soon ✦"
                : copyFailed
                  ? "Copy wasn’t available; select the email above."
                  : ""}
            </p>
          </div>

          <div className="contact-actions">
            <motion.button
              className="button-pill button-cream"
              type="button"
              onClick={copyEmail}
              data-cursor="OPEN"
              whileHover={{ y: -4, scale: 1.03 }}
              whileTap={{ scale: 0.97 }}
              transition={spring}
            >
              {copied ? <Check size={15} /> : null}
              {copied ? "Email copied" : "Copy email"}
            </motion.button>

            <motion.a
              className="button-pill button-pink"
              href={instagramUrl}
              target="_blank"
              rel="noreferrer"
              data-cursor="OPEN"
              whileHover={{ y: -4, scale: 1.03 }}
              whileTap={{ scale: 0.97 }}
              transition={spring}
            >
              Instagram <ArrowUpRight size={14} />
            </motion.a>
          </div>
        </div>
      </Reveal>
    </section>
  );
}

export function PortfolioPage() {
  return (
    <MotionConfig transition={spring} reducedMotion="user">
      <div className="portfolio-shell">
        <CustomCursor />

        <SiteNavigation />

        <main>
          <HeroSection />
          <MarqueeTicker />
          <WorkSection />
          <EditSection />
          <PackagesSection />
        </main>

        <footer className="site-footer">
          <span>AJ.UGC · Jaipur, India</span>
          <span>Made with a little extra feeling.</span>
          <a
            href={instagramUrl}
            target="_blank"
            rel="noreferrer"
            data-cursor="OPEN"
          >
            @aparaj.ugc
          </a>
        </footer>
      </div>
    </MotionConfig>
  );
}
