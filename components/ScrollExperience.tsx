"use client";

import {
  useEffect,
  useRef,
  useState,
  type FormEvent,
  type ReactNode,
} from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import {
  ArrowRight,
  BrainCircuit,
  Clapperboard,
  Code2,
  Crown,
  ExternalLink,
  GraduationCap,
  Mail,
  MapPin,
  Send,
} from "lucide-react";
import {
  aboutCards,
  aboutContent,
  aboutPhotos,
  credibilityItems,
  experiences,
  heroContent,
  heroProof,
  personalInfo,
  projects,
  skillCategories,
} from "@/data/portfolio";

type Project = (typeof projects)[number];

function BrandGithubIcon() {
  return (
    <svg
      aria-hidden="true"
      fill="currentColor"
      height="18"
      viewBox="0 0 24 24"
      width="18"
    >
      <path d="M12 0C5.374 0 0 5.373 0 12c0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23A11.509 11.509 0 0 1 12 5.803c1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576C20.566 21.797 24 17.3 24 12c0-6.627-5.373-12-12-12z" />
    </svg>
  );
}

function BrandLinkedinIcon() {
  return (
    <svg
      aria-hidden="true"
      fill="currentColor"
      height="18"
      viewBox="0 0 24 24"
      width="18"
    >
      <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 0 1-2.063-2.065 2.064 2.064 0 1 1 2.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
    </svg>
  );
}

const serviceItems = [
  {
    title: "Connect Claude to Your Systems",
    label: "MCP Integration",
    description:
      "Your ERP, CRM or email connected to Claude over MCP, with OAuth sign-in and role-based access.",
    tags: ["MCP", "OAuth", "Odoo / ERP"],
  },
  {
    title: "Email & Calls → Knowledge Base",
    label: "Knowledge Ingestion",
    description:
      "Mailboxes, call recordings and team conversations turned into a searchable, cited, access-controlled knowledge base.",
    tags: ["Ingestion", "PostgreSQL", "Claude"],
  },
  {
    title: "Document Extraction Pipelines",
    label: "Document AI",
    description:
      "PDFs and other unstructured documents turned into validated, structured data your workflows can use.",
    tags: ["PDF", "JSON", "Validation"],
  },
  {
    title: "Production Rollout",
    label: "Deployment",
    description:
      "Servers, monitoring and access control set up so your team can rely on the AI system every day.",
    tags: ["DigitalOcean", "nginx", "Access Tiers"],
  },
] as const;


const contactCards = [
  {
    icon: <Mail size={16} />,
    label: "Email",
    value: personalInfo.email,
    href: undefined,
  },
  {
    icon: <MapPin size={16} />,
    label: "Location",
    value: `${personalInfo.location} · Remote with US & Canadian teams`,
    href: undefined,
  },
] as const;

function GridBackground({ dark = false }: { dark?: boolean }) {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-0"
      style={{
        backgroundImage: dark
          ? "linear-gradient(rgba(255,255,255,0.055) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.055) 1px, transparent 1px)"
          : "linear-gradient(rgba(17,24,39,0.06) 1px, transparent 1px), linear-gradient(90deg, rgba(17,24,39,0.06) 1px, transparent 1px)",
        backgroundSize: "56px 56px",
      }}
    />
  );
}

function OutlineWord({
  children,
  className = "",
  dark = false,
}: {
  children: ReactNode;
  className?: string;
  dark?: boolean;
}) {
  return (
    <div
      aria-hidden="true"
      className={`pointer-events-none absolute select-none whitespace-nowrap font-black uppercase leading-none ${className}`}
      style={{
        color: "transparent",
        WebkitTextStroke: dark
          ? "1px rgba(255,255,255,0.14)"
          : "1px rgba(17,24,39,0.14)",
        fontSize: "clamp(5.8rem, 18vw, 18rem)",
        letterSpacing: "0",
      }}
    >
      {children}
    </div>
  );
}

function TagList({
  tags,
  dark = false,
}: {
  tags: readonly string[];
  dark?: boolean;
}) {
  return (
    <div className="flex flex-wrap gap-2">
      {tags.map((tag) => (
        <span
          key={tag}
          className="rounded-full px-3 py-1 text-[11px] font-semibold"
          style={{
            color: dark ? "rgba(255,255,255,0.8)" : "#3f6f74",
            backgroundColor: dark
              ? "rgba(255,255,255,0.07)"
              : "rgba(79,133,139,0.08)",
            border: dark
              ? "1px solid rgba(255,255,255,0.11)"
              : "1px solid rgba(79,133,139,0.16)",
          }}
        >
          {tag}
        </span>
      ))}
    </div>
  );
}

function SelectedProjectCard({
  project,
  index,
}: {
  project: Project;
  index: number;
}) {
  return (
    <article className="selected-card mobile-reveal relative mb-5 w-full transform-gpu overflow-hidden rounded-lg border border-[#e5e7eb] bg-white p-5 shadow-[0_16px_46px_rgba(17,24,39,0.10)] transition-[border-color,box-shadow] duration-200 hover:border-[#a9bec1] hover:shadow-[0_18px_52px_rgba(17,24,39,0.12)] lg:absolute lg:left-1/2 lg:top-1/2 lg:mb-0 lg:w-[520px] lg:p-7">
      <div className="mb-5 flex items-center justify-between gap-4">
        <span className="text-[11px] font-bold uppercase tracking-[0.18em] text-[#3f6f74]">
          0{index + 1}
        </span>
        <div className="flex flex-wrap items-center justify-end gap-2">
          <span className="rounded-full border border-[#e5e7eb] bg-[#f7f8f8] px-3 py-1 text-[11px] font-semibold text-[#4b5563]">
            {project.type}
          </span>
          {project.link ? (
            <a
              aria-label={`View code for ${project.title}`}
              className="inline-flex items-center gap-1.5 rounded-full border border-[#d8e4e6] bg-white px-3 py-1 text-[11px] font-bold text-[#3f6f74] transition-colors hover:border-[#a9bec1] hover:text-[#3a666b]"
              href={project.link}
              rel="noopener noreferrer"
              target="_blank"
            >
              {project.linkLabel} <ExternalLink size={13} />
            </a>
          ) : null}
        </div>
      </div>
      <h3 className="mb-3 text-[1.45rem] font-black leading-tight tracking-tight text-[#111827] lg:text-[1.9rem]">
        {project.title}
      </h3>
      <p className="mb-5 max-w-[35rem] text-sm leading-7 text-[#4b5563]">
        {project.description}
      </p>
      <ul className="mb-6 hidden gap-2 sm:grid">
        {project.bullets.slice(0, 2).map((bullet) => (
          <li
            key={bullet}
            className="flex gap-3 text-[13px] leading-6 text-[#4b5563]"
          >
            <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#a9bec1]" />
            {bullet}
          </li>
        ))}
      </ul>
      <div className="flex flex-col gap-5 sm:flex-row sm:items-end sm:justify-between">
        <TagList tags={project.stack.slice(0, 4)} />
      </div>
    </article>
  );
}

function ArchiveCard({
  item,
  index,
}: {
  item: (typeof serviceItems)[number];
  index: number;
}) {
  return (
    <article className="archive-card mobile-reveal relative mb-4 w-full transform-gpu rounded-lg border border-white/10 bg-[#151a1d] p-5 text-white shadow-[0_16px_48px_rgba(0,0,0,0.22)] transition-[border-color,box-shadow] duration-200 hover:border-[#a9bec1]/40 hover:shadow-[0_18px_54px_rgba(0,0,0,0.26)] lg:absolute lg:left-1/2 lg:top-1/2 lg:mb-0 lg:w-[390px] lg:p-6">
      <div className="mb-7 flex items-center justify-between">
        <span className="text-[11px] font-bold uppercase tracking-[0.18em] text-[#a9bec1]">
          {item.label}
        </span>
        <div className="flex items-center gap-3">
          <span className="text-xs text-white/35">0{index + 1}</span>
          <a
            aria-label={`Discuss ${item.title}`}
            className="inline-flex items-center gap-1.5 rounded-full border border-white/10 bg-white/[0.04] px-3 py-1 text-[11px] font-bold text-[#a9bec1] transition-colors hover:border-[#a9bec1]/40 hover:text-white"
            href="#contact"
          >
            Discuss <ArrowRight size={13} />
          </a>
        </div>
      </div>
      <h3 className="mb-3 text-xl font-black tracking-tight text-white">
        {item.title}
      </h3>
      <p className="mb-6 text-sm leading-7 text-white/64">{item.description}</p>
      <div className="flex flex-col gap-5">
        <TagList tags={item.tags} dark />
      </div>
    </article>
  );
}

function PhotoCarousel() {
  const [active, setActive] = useState(0);
  const count = aboutPhotos.length;

  // Auto-advance; restarts after a manual pick. Off for reduced motion.
  useEffect(() => {
    if (count < 2) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const timer = window.setInterval(
      () => setActive((index) => (index + 1) % count),
      3500
    );
    return () => window.clearInterval(timer);
  }, [count, active]);

  return (
    <article className="about-card mobile-reveal relative min-h-[440px] overflow-hidden rounded-lg border border-[#e5e7eb] bg-white shadow-[0_18px_55px_rgba(17,24,39,0.08)] sm:col-span-2 lg:col-span-1 lg:row-span-2">
      {aboutPhotos.map((photo, index) => (
        <div
          aria-hidden={index !== active}
          className={`absolute inset-0 transition-opacity duration-700 ${
            index === active ? "opacity-100" : "opacity-0"
          }`}
          key={index}
        >
          <Image
            alt={photo.alt}
            className="object-cover"
            fill
            sizes="(max-width: 1024px) 90vw, 380px"
            src={photo.src}
            style={{ objectPosition: photo.position }}
          />
        </div>
      ))}
      <div className="absolute bottom-4 left-1/2 flex -translate-x-1/2 items-center gap-1.5 rounded-full bg-black/30 px-2.5 py-2 backdrop-blur-sm">
        {aboutPhotos.map((_, index) => (
          <button
            aria-label={`Show photo ${index + 1}`}
            aria-pressed={index === active}
            className={`h-2 rounded-full transition-all ${
              index === active ? "w-5 bg-white" : "w-2 bg-white/60"
            }`}
            key={index}
            onClick={() => setActive(index)}
            type="button"
          />
        ))}
      </div>
    </article>
  );
}

function AboutCard({
  icon,
  label,
  title,
  children,
}: {
  icon: ReactNode;
  label: string;
  title: string;
  children: ReactNode;
}) {
  return (
    <article className="about-card mobile-reveal flex flex-col rounded-lg border border-[#e5e7eb] bg-white p-6 shadow-[0_18px_55px_rgba(17,24,39,0.07)]">
      <div className="mb-5 flex items-center justify-between gap-3">
        <span className="text-[11px] font-black uppercase tracking-[0.18em] text-[#3f6f74]">
          {label}
        </span>
        <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-[#f7f8f8] text-[#3f6f74]">
          {icon}
        </span>
      </div>
      <h3 className="mb-2 text-xl font-black tracking-tight text-[#111827]">
        {title}
      </h3>
      {children}
    </article>
  );
}

function ExperienceCard({
  exp,
  index,
}: {
  exp: (typeof experiences)[number];
  index: number;
}) {
  return (
    <article
      className={`experience-item experience-item-${index} mobile-reveal relative flex gap-5`}
    >
      <div className="relative hidden w-9 shrink-0 justify-center sm:flex">
        <span className="timeline-dot mt-2 h-5 w-5 rounded-full border-2 border-[#a9bec1] bg-white" />
      </div>
      <div className="timeline-card flex-1 rounded-lg border border-[#e5e7eb] bg-white p-5 shadow-[0_14px_45px_rgba(17,24,39,0.06)]">
        <div className="mb-4 flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
          <div>
            <div className="mb-1 flex flex-wrap items-center gap-2">
              <h3 className="text-base font-black text-[#111827]">
                {exp.role}
              </h3>
              {exp.current ? (
                <span className="rounded-full border border-green-200 bg-green-50 px-2.5 py-1 text-[10px] font-bold uppercase tracking-[0.12em] text-green-700">
                  Current
                </span>
              ) : null}
            </div>
            <p className="text-sm font-bold text-[#3f6f74]">{exp.company}</p>
          </div>
          <div className="text-left text-xs leading-6 text-[#6b7280] sm:text-right">
            <p>{exp.period}</p>
            <p className="inline-flex items-center gap-1 sm:justify-end">
              <MapPin size={12} />
              {exp.location}
            </p>
          </div>
        </div>
        <ul className="grid gap-2">
          {exp.bullets.map((bullet) => (
            <li
              key={bullet}
              className="flex gap-3 text-[13px] leading-6 text-[#4b5563]"
            >
              <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#a9bec1]" />
              {bullet}
            </li>
          ))}
        </ul>
      </div>
    </article>
  );
}

function ContactForm() {
  const [form, setForm] = useState({
    name: "",
    email: "",
    message: "",
    website: "",
  });
  const [submitState, setSubmitState] = useState<
    "idle" | "sending" | "sent" | "error"
  >("idle");
  const [submitMessage, setSubmitMessage] = useState("");

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    setSubmitState("sending");
    setSubmitMessage("");

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });

      const result = (await response.json()) as {
        error?: string;
        ok?: boolean;
      };

      if (!response.ok || !result.ok) {
        throw new Error(result.error || "Message could not be sent right now.");
      }

      setSubmitState("sent");
      setForm({ name: "", email: "", message: "", website: "" });
    } catch (error) {
      setSubmitState("error");
      setSubmitMessage(
        error instanceof Error
          ? error.message
          : "Message could not be sent right now."
      );
    }
  };

  if (submitState === "sent") {
    return (
      <div className="contact-reveal flex min-h-[320px] flex-col items-center justify-center rounded-lg border border-[#e5e7eb] bg-white p-8 text-center shadow-[0_18px_55px_rgba(17,24,39,0.07)]">
        <span className="mb-5 flex h-12 w-12 items-center justify-center rounded-full bg-[#f7f8f8] text-[#3f6f74]">
          <Send size={20} />
        </span>
        <h3 className="mb-2 text-lg font-black text-[#111827]">Message sent</h3>
        <p className="max-w-sm text-sm leading-7 text-[#4b5563]">
          Thanks for reaching out. Your message has been saved and I will review
          it soon.
        </p>
        <button
          className="mt-6 text-sm font-bold text-[#3f6f74]"
          onClick={() => {
            setSubmitState("idle");
            setSubmitMessage("");
          }}
          type="button"
        >
          Write another message
        </button>
      </div>
    );
  }

  return (
    <form
      className="contact-reveal self-start rounded-lg border border-[#e5e7eb] bg-white p-5 shadow-[0_18px_55px_rgba(17,24,39,0.07)] sm:p-7"
      onSubmit={handleSubmit}
    >
      <div className="grid gap-4 sm:grid-cols-2">
        <label
          className="grid gap-2 text-sm font-bold text-[#4b5563]"
          htmlFor="contact-name"
        >
          Name
          <input
            className="h-11 rounded-lg border border-[#e5e7eb] bg-[#f7f8f8] px-4 text-sm font-medium text-[#111827] outline-none transition-colors placeholder:text-[#9ca3af] focus:border-[#a9bec1]"
            id="contact-name"
            onChange={(event) => setForm({ ...form, name: event.target.value })}
            placeholder="Jane Smith"
            required
            type="text"
            value={form.name}
          />
        </label>
        <label
          className="grid gap-2 text-sm font-bold text-[#4b5563]"
          htmlFor="contact-email"
        >
          Email
          <input
            className="h-11 rounded-lg border border-[#e5e7eb] bg-[#f7f8f8] px-4 text-sm font-medium text-[#111827] outline-none transition-colors placeholder:text-[#9ca3af] focus:border-[#a9bec1]"
            id="contact-email"
            onChange={(event) =>
              setForm({ ...form, email: event.target.value })
            }
            placeholder="you@company.com"
            required
            suppressHydrationWarning
            type="email"
            value={form.email}
          />
        </label>
      </div>
      <label
        className="mt-4 grid gap-2 text-sm font-bold text-[#4b5563]"
        htmlFor="contact-message"
      >
        Message
        <textarea
          className="min-h-[132px] resize-none rounded-lg border border-[#e5e7eb] bg-[#f7f8f8] px-4 py-3 text-sm font-medium leading-7 text-[#111827] outline-none transition-colors placeholder:text-[#9ca3af] focus:border-[#a9bec1]"
          id="contact-message"
          onChange={(event) =>
            setForm({ ...form, message: event.target.value })
          }
          placeholder="Tell me about the role or project you have in mind..."
          required
          value={form.message}
        />
      </label>
      <input
        aria-hidden="true"
        autoComplete="off"
        className="hidden"
        onChange={(event) => setForm({ ...form, website: event.target.value })}
        tabIndex={-1}
        type="text"
        value={form.website}
      />
      {submitState === "error" ? (
        <p className="mt-4 rounded-lg border border-red-200 bg-red-50 px-4 py-3 text-sm font-medium leading-6 text-red-700">
          {submitMessage} You can still reach me directly at{" "}
          <a className="underline" href={`mailto:${personalInfo.email}`}>
            {personalInfo.email}
          </a>
          .
        </p>
      ) : null}
      <motion.button
        className="mt-5 inline-flex h-11 w-full items-center justify-center gap-2 rounded-full bg-[#111827] px-6 text-sm font-bold text-white transition-colors hover:bg-[#1f2937] disabled:cursor-not-allowed disabled:bg-[#6b7280] sm:w-auto"
        disabled={submitState === "sending"}
        type="submit"
        whileHover={{ y: -2 }}
        whileTap={{ scale: 0.98 }}
      >
        {submitState === "sending" ? "Sending..." : "Send Message"}{" "}
        <Send size={15} />
      </motion.button>
    </form>
  );
}

export default function ScrollExperience() {
  const rootRef = useRef<HTMLDivElement>(null);
  const [emailCopied, setEmailCopied] = useState(false);

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(personalInfo.email);
      setEmailCopied(true);
      window.setTimeout(() => setEmailCopied(false), 1800);
    } catch {
      // Clipboard unavailable (e.g. insecure context): open the mail client.
      window.location.href = `mailto:${personalInfo.email}`;
    }
  };

  useEffect(() => {
    let mounted = true;
    let cleanup = () => {};

    async function initScroll() {
      if (typeof window === "undefined" || !rootRef.current) return;

      const [{ gsap }, { ScrollTrigger }] = await Promise.all([
        import("gsap"),
        import("gsap/ScrollTrigger"),
      ]);

      if (!mounted || !rootRef.current) return;

      gsap.registerPlugin(ScrollTrigger);

      const context = gsap.context(() => {
        const media = gsap.matchMedia();

        media.add(
          "(min-width: 1024px) and (prefers-reduced-motion: no-preference)",
          () => {
          // Stacked card layout only applies once the animation is running;
          // without it (no JS, reduced motion) cards fall back to a grid.
          const root = rootRef.current;
          root?.classList.add("motion-ready");

          // Update the "01 / 03" counter and keep only the front card in the
          // tab order, so keyboard focus never lands on a hidden card.
          const setActiveCard = (
            selector: string,
            cards: HTMLElement[],
            current: number
          ) => {
            const element = root?.querySelector(selector);
            if (element) {
              element.textContent = `0${current} / 0${cards.length}`;
            }
            cards.forEach((card, index) => {
              card.inert = index !== current - 1;
            });
          };

          gsap
            .timeline({
              scrollTrigger: {
                trigger: ".hero-scene",
                start: "top top",
                end: "bottom top",
                scrub: 0.8,
              },
            })
            .to(
              ".hero-copy",
              { yPercent: -16, autoAlpha: 0.62, ease: "none" },
              0
            )
            .to(
              ".hero-image-card",
              { yPercent: -8, scale: 0.92, autoAlpha: 0.7, ease: "none" },
              0
            )
            .to(
              ".hero-outline-word",
              { xPercent: -10, autoAlpha: 0.45, ease: "none" },
              0
            );

          const selectedCards =
            gsap.utils.toArray<HTMLElement>(".selected-card");
          // Card 1 starts in its front position so the section never opens
          // empty; cards 2 and 3 peek from below and rise as you scroll.
          gsap.set(selectedCards, {
            xPercent: (index) => [-12, 22, 50][index] ?? 22,
            yPercent: (index) => [-46, 62, 118][index] ?? 62,
            rotate: (index) => [-7, 3, 6][index] ?? 0,
            scale: (index) => [1.02, 0.9, 0.86][index] ?? 0.9,
            autoAlpha: (index) => (index === 0 ? 1 : 0.96),
            zIndex: (index) => [3, 2, 1][index] ?? 1,
          });

            const selectedTimeline = gsap.timeline({
              scrollTrigger: {
                trigger: ".selected-scene",
                start: "top top",
                end: "+=1600",
                scrub: 0.8,
                pin: true,
                anticipatePin: 1,
                onUpdate: () => {
                  const time = selectedTimeline.time();
                  setActiveCard(
                    ".selected-counter",
                    selectedCards,
                    time < 0.48 ? 1 : time < 0.8 ? 2 : 3
                  );
                },
              },
            });
            setActiveCard(".selected-counter", selectedCards, 1);

            selectedTimeline
              .fromTo(
                ".selected-bg-word",
                { xPercent: 8 },
                { xPercent: -10, ease: "none" },
                0
              )
              .set(selectedCards[0], { zIndex: 3 }, 0)
              .set(selectedCards[1], { zIndex: 2 }, 0)
              .set(selectedCards[2], { zIndex: 1 }, 0)
              .to(
                selectedCards[0],
                {
                  xPercent: -12,
                  yPercent: -46,
                  rotate: -7,
                  scale: 1.02,
                  ease: "none",
                },
                0
              )
              .to(
                selectedCards[1],
                {
                  xPercent: 18,
                  yPercent: 8,
                  rotate: 1,
                  scale: 0.96,
                  ease: "none",
                },
                0.08
              )
              .to(
                selectedCards[2],
                {
                  xPercent: 46,
                  yPercent: 58,
                  rotate: 5,
                  scale: 0.9,
                  ease: "none",
                },
                0.18
              )
              .set(selectedCards[0], { zIndex: 1 }, 0.48)
              .set(selectedCards[1], { zIndex: 3 }, 0.48)
              .set(selectedCards[2], { zIndex: 2 }, 0.48)
              .to(
                selectedCards[0],
                {
                  xPercent: -44,
                  yPercent: -132,
                  scale: 0.78,
                  autoAlpha: 0.34,
                  ease: "none",
                },
                0.5
              )
              .to(
                selectedCards[1],
                {
                  xPercent: -10,
                  yPercent: -46,
                  rotate: -3,
                  scale: 1.04,
                  autoAlpha: 1,
                  ease: "none",
                },
                0.5
              )
              .to(
                selectedCards[2],
                {
                  xPercent: 20,
                  yPercent: 0,
                  rotate: 2,
                  scale: 0.98,
                  autoAlpha: 1,
                  ease: "none",
                },
                0.56
              )
              .set(selectedCards[1], { zIndex: 1 }, 0.8)
              .set(selectedCards[2], { zIndex: 3 }, 0.8)
              .to(
                selectedCards[1],
                {
                  xPercent: -42,
                  yPercent: -132,
                  scale: 0.82,
                  autoAlpha: 0.38,
                  ease: "none",
                },
                0.82
              )
              .to(
                selectedCards[2],
                {
                  xPercent: -10,
                  yPercent: -46,
                  rotate: -2,
                  scale: 1.05,
                  ease: "none",
                },
                0.84
              );

            gsap
              .timeline({
                scrollTrigger: {
                  trigger: ".dark-archive",
                  start: "top 86%",
                  end: "top top",
                  scrub: true,
                },
              })
              .fromTo(
                ".dark-archive",
                { clipPath: "circle(0% at 50% 50%)" },
                { clipPath: "circle(155% at 50% 50%)", ease: "none" }
              );

            const archiveCards =
              gsap.utils.toArray<HTMLElement>(".archive-card");
            gsap.set(archiveCards, {
              xPercent: (index) => [4, 58, 112, 158][index] ?? 58,
              yPercent: (index) => [-50, 8, 58, -6][index] ?? 0,
              rotate: (index) => [-3, 4, -2, 5][index] ?? 0,
              scale: (index) => [0.96, 1, 0.92, 0.88][index] ?? 1,
              zIndex: (index) => [4, 3, 2, 1][index] ?? 1,
            });

            const archiveTimeline = gsap.timeline({
              scrollTrigger: {
                trigger: ".dark-archive",
                start: "top top",
                end: "+=1400",
                scrub: 0.85,
                pin: true,
                anticipatePin: 1,
                onUpdate: () => {
                  const time = archiveTimeline.time();
                  setActiveCard(
                    ".archive-counter",
                    archiveCards,
                    time < 0.2 ? 1 : time < 0.56 ? 2 : time < 0.84 ? 3 : 4
                  );
                },
              },
            });
            setActiveCard(".archive-counter", archiveCards, 1);

            archiveTimeline
              .fromTo(
                ".archive-bg-word",
                { xPercent: -14 },
                { xPercent: 8, ease: "none" },
                0
              )
              .set(archiveCards[0], { zIndex: 4 }, 0)
              .set(archiveCards[1], { zIndex: 3 }, 0)
              .set(archiveCards[2], { zIndex: 2 }, 0)
              .set(archiveCards[3], { zIndex: 1 }, 0)
              .to(
                archiveCards[0],
                {
                  xPercent: -58,
                  yPercent: -92,
                  rotate: -9,
                  scale: 0.82,
                  autoAlpha: 0.42,
                  ease: "none",
                },
                0
              )
              .to(
                archiveCards[1],
                {
                  xPercent: 0,
                  yPercent: -36,
                  rotate: 2,
                  scale: 1.04,
                  ease: "none",
                },
                0
              )
              .to(
                archiveCards[2],
                {
                  xPercent: 52,
                  yPercent: 8,
                  rotate: -2,
                  scale: 1,
                  ease: "none",
                },
                0.2
              )
              .to(
                archiveCards[3],
                {
                  xPercent: 104,
                  yPercent: 54,
                  rotate: 5,
                  scale: 0.94,
                  ease: "none",
                },
                0.34
              )
              .set(archiveCards[0], { zIndex: 1 }, 0.56)
              .set(archiveCards[1], { zIndex: 2 }, 0.56)
              .set(archiveCards[2], { zIndex: 4 }, 0.56)
              .set(archiveCards[3], { zIndex: 3 }, 0.56)
              .to(
                archiveCards[1],
                {
                  xPercent: -56,
                  yPercent: -78,
                  rotate: -6,
                  scale: 0.82,
                  autoAlpha: 0.35,
                  ease: "none",
                },
                0.58
              )
              .to(
                archiveCards[2],
                { xPercent: 0, yPercent: -36, scale: 1.04, ease: "none" },
                0.58
              )
              .to(
                archiveCards[3],
                { xPercent: 54, yPercent: 12, scale: 1, ease: "none" },
                0.68
              )
              .set(archiveCards[2], { zIndex: 2 }, 0.84)
              .set(archiveCards[3], { zIndex: 4 }, 0.84)
              .to(
                archiveCards[2],
                {
                  xPercent: -54,
                  yPercent: -86,
                  scale: 0.82,
                  autoAlpha: 0.36,
                  ease: "none",
                },
                0.86
              )
              .to(
                archiveCards[3],
                {
                  xPercent: 0,
                  yPercent: -34,
                  rotate: 1,
                  scale: 1.05,
                  ease: "none",
                },
                0.88
              );

            gsap
              .timeline({
                scrollTrigger: {
                  trigger: ".about-reveal",
                  start: "top bottom",
                  end: "bottom top",
                  scrub: true,
                },
              })
              .fromTo(
                ".about-bg-word",
                { xPercent: 10 },
                { xPercent: -8, ease: "none" },
                0
              );

            gsap.fromTo(
              ".about-card",
              { y: 34, autoAlpha: 0 },
              {
                y: 0,
                autoAlpha: 1,
                duration: 0.75,
                stagger: 0.08,
                ease: "power3.out",
                scrollTrigger: {
                  trigger: ".about-grid",
                  start: "top 78%",
                  once: true,
                },
              }
            );

            gsap.fromTo(
              ".experience-line-progress",
              { scaleY: 0 },
              {
                scaleY: 1,
                ease: "none",
                scrollTrigger: {
                  trigger: ".experience-list",
                  start: "top 64%",
                  end: "bottom 56%",
                  scrub: true,
                },
              }
            );

            gsap.utils
              .toArray<HTMLElement>(".experience-item")
              .forEach((item) => {
                const dot = item.querySelector(".timeline-dot");
                const card = item.querySelector(".timeline-card");

                if (dot && card) {
                  gsap
                    .timeline({
                      scrollTrigger: {
                        trigger: item,
                        start: "top 68%",
                        end: "top 38%",
                        scrub: 0.45,
                      },
                    })
                    .to(
                      dot,
                      {
                        scale: 1.22,
                        borderColor: "#3f6f74",
                        backgroundColor: "#3f6f74",
                        ease: "none",
                      },
                      0
                    )
                    .fromTo(
                      card,
                      { x: 24, autoAlpha: 0.68 },
                      { x: 0, autoAlpha: 1, ease: "none" },
                      0
                    );
                }
              });

            gsap.fromTo(
              ".skill-card",
              { y: 34, autoAlpha: 0 },
              {
                y: 0,
                autoAlpha: 1,
                duration: 0.75,
                stagger: 0.08,
                ease: "power3.out",
                scrollTrigger: {
                  trigger: ".skills-grid",
                  start: "top 78%",
                  once: true,
                },
              }
            );

            gsap.fromTo(
              ".contact-reveal",
              { y: 48, autoAlpha: 0 },
              {
                y: 0,
                autoAlpha: 1,
                duration: 0.85,
                stagger: 0.1,
                ease: "power3.out",
                scrollTrigger: {
                  trigger: ".contact-scene",
                  start: "top 72%",
                  once: true,
                },
              }
            );
          return () => {
            root?.classList.remove("motion-ready");
            [...selectedCards, ...archiveCards].forEach((card) => {
              card.inert = false;
            });
          };
        });

        media.add(
          "(max-width: 1023px) and (prefers-reduced-motion: no-preference)",
          () => {
            gsap.set(".dark-archive", { clipPath: "none" });

            gsap.utils
              .toArray<HTMLElement>(".mobile-reveal")
              .forEach((element) => {
                gsap.fromTo(
                  element,
                  { y: 28, autoAlpha: 0 },
                  {
                    y: 0,
                    autoAlpha: 1,
                    duration: 0.7,
                    ease: "power3.out",
                    scrollTrigger: {
                      trigger: element,
                      start: "top 88%",
                      once: true,
                    },
                  }
                );
              });

            gsap.fromTo(
              ".contact-reveal",
              { y: 28, autoAlpha: 0 },
              {
                y: 0,
                autoAlpha: 1,
                duration: 0.7,
                stagger: 0.08,
                ease: "power3.out",
                scrollTrigger: {
                  trigger: ".contact-scene",
                  start: "top 82%",
                  once: true,
                },
              }
            );
          }
        );

        return () => media.revert();
      }, rootRef);

      cleanup = () => {
        context.revert();
        ScrollTrigger.getAll().forEach((trigger) => trigger.kill());
      };

      ScrollTrigger.refresh();
    }

    void initScroll();

    return () => {
      mounted = false;
      cleanup();
    };
  }, []);

  return (
    <div
      ref={rootRef}
      className="scroll-experience overflow-x-hidden bg-[#f7f8f8] text-[#111827]"
    >
      <section
        id="home"
        className="hero-scene relative min-h-screen overflow-hidden bg-[#f7f8f8] px-5 pt-14 sm:px-8 sm:pt-24"
      >
        <GridBackground />
        <OutlineWord className="hero-outline-word bottom-[-0.12em] left-[-0.04em] opacity-60">
          AI
        </OutlineWord>
        <div className="relative z-10 mx-auto grid min-h-[calc(100svh-4rem)] w-full max-w-6xl grid-cols-1 items-start gap-7 py-3 sm:min-h-[calc(100vh-6rem)] sm:items-center sm:gap-10 sm:py-12 lg:grid-cols-[minmax(0,1fr)_390px] lg:gap-16">
          <div className="hero-copy mobile-reveal max-w-2xl">
            <p className="mb-4 text-[11px] font-black uppercase tracking-[0.22em] text-[#3f6f74]">
              {heroContent.eyebrow}
            </p>
            <h1 className="mb-5 text-[clamp(3rem,7vw,5.9rem)] font-black leading-[0.92] tracking-tight text-[#111827]">
              Jaskeerat Singh
            </h1>
            <p className="mb-5 max-w-xl text-[clamp(1.05rem,2vw,1.35rem)] font-bold leading-8 text-[#1f2937]">
              {heroContent.headline}
            </p>
            <p className="mb-8 max-w-xl border-l-2 border-[#4f858b] pl-4 text-sm leading-6 text-[#4b5563]">
              <span className="font-semibold">{heroProof.label}</span>{" "}
              {heroProof.companies.map((company, index) => (
                <span key={company}>
                  {index > 0 && " · "}
                  <span className="whitespace-nowrap font-black text-[#111827]">
                    {company}
                  </span>
                </span>
              ))}
              <span className="whitespace-nowrap">, across the {heroProof.region}</span>
            </p>
            <div className="mb-7 flex flex-wrap gap-3">
              <motion.a
                className="inline-flex h-11 items-center gap-2 rounded-full bg-[#111827] px-6 text-sm font-bold text-white transition-colors hover:bg-[#1f2937]"
                href="#projects"
                whileHover={{ y: -2 }}
                whileTap={{ scale: 0.98 }}
              >
                View Case Studies <ArrowRight size={16} />
              </motion.a>
              <motion.a
                className="inline-flex h-11 items-center gap-2 rounded-full border border-[#e5e7eb] bg-white px-6 text-sm font-bold text-[#374151] transition-colors hover:border-[#a9bec1] hover:text-[#3f6f74]"
                href={personalInfo.resume}
                rel="noopener noreferrer"
                target="_blank"
                whileHover={{ y: -2 }}
                whileTap={{ scale: 0.98 }}
              >
                Resume <ExternalLink size={15} />
              </motion.a>
              <a
                aria-label={`Email ${personalInfo.name}`}
                className="flex h-11 w-11 items-center justify-center rounded-full border border-[#e5e7eb] bg-white text-[#4b5563] transition-colors hover:border-[#a9bec1] hover:text-[#3f6f74]"
                href={`mailto:${personalInfo.email}`}
              >
                <Mail size={18} />
              </a>
              <a
                aria-label="GitHub"
                className="flex h-11 w-11 items-center justify-center rounded-full border border-[#e5e7eb] bg-white text-[#4b5563] transition-colors hover:border-[#a9bec1] hover:text-[#3f6f74]"
                href={personalInfo.github}
                rel="noopener noreferrer"
                target="_blank"
              >
                <BrandGithubIcon />
              </a>
              <a
                aria-label="LinkedIn"
                className="flex h-11 w-11 items-center justify-center rounded-full border border-[#e5e7eb] bg-white text-[#4b5563] transition-colors hover:border-[#a9bec1] hover:text-[#3f6f74]"
                href={personalInfo.linkedin}
                rel="noopener noreferrer"
                target="_blank"
              >
                <BrandLinkedinIcon />
              </a>
            </div>
            <div className="flex flex-wrap items-center gap-3 text-sm font-semibold text-[#4b5563]">
              <span className="inline-flex items-center gap-2">
                <MapPin size={15} className="text-[#3f6f74]" />
                {personalInfo.location}
              </span>
              <span className="h-1 w-1 rounded-full bg-[#a9bec1]" />
              <span>
                Open to AI Engineer roles and freelance projects
              </span>
            </div>
          </div>

          <motion.div
            className="hero-image-card mobile-reveal relative mx-auto w-full max-w-[360px] lg:mx-0"
            whileHover={{ y: -4 }}
          >
            <div className="relative overflow-hidden rounded-lg border border-[#dce4eb] bg-white shadow-[0_24px_80px_rgba(17,24,39,0.13)]">
              <div className="relative aspect-[4/5]">
                <Image
                  alt="Jaskeerat Singh, AI Engineer based in Chandigarh"
                  className="object-cover"
                  fill
                  loading="eager"
                  priority
                  sizes="(max-width: 1024px) 90vw, 360px"
                  src="/images/Jaskeerat.jpeg"
                  style={{ objectPosition: "center top" }}
                />
              </div>
              <div className="border-t border-[#e5e7eb] bg-white p-4">
                <div className="mb-3 flex items-center justify-between gap-4">
                  <div>
                    <p className="text-sm font-black text-[#111827]">
                      {personalInfo.name}
                    </p>
                    <p className="text-xs font-bold text-[#3f6f74]">
                      AI Engineer
                    </p>
                  </div>
                </div>
                <TagList tags={credibilityItems.slice(0, 3)} />
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      <section
        id="projects"
        className="selected-scene relative min-h-screen overflow-hidden bg-[#f7f8f8] px-5 py-20 sm:px-8 lg:h-screen lg:py-0"
      >
        <GridBackground />
        <OutlineWord className="selected-bg-word left-[-0.08em] top-[8%] opacity-80">
          Selected
        </OutlineWord>
        <div className="stack-inner relative z-10 mx-auto flex min-h-full w-full max-w-6xl flex-col justify-center lg:h-screen">
          <div className="mobile-reveal max-w-xl">
            <p className="mb-3 text-[11px] font-black uppercase tracking-[0.22em] text-[#3f6f74]">
              Case Studies
            </p>
            <h2 className="text-[clamp(2.4rem,6vw,5.2rem)] font-black leading-none tracking-tight text-[#111827]">
              Selected Work
            </h2>
            <p className="mt-5 max-w-lg text-base leading-8 text-[#4b5563]">
              Three production AI systems, shipped for real companies in the US
              and Canada.
            </p>
            <p className="selected-counter stack-counter mt-6 hidden text-[11px] font-black uppercase tracking-[0.22em] text-[#3f6f74] lg:block">
              01 / 03
            </p>
          </div>
          <div className="selected-stack relative mt-10 min-h-[560px] lg:absolute lg:inset-0 lg:mt-0">
            {projects.map((project, index) => (
              <SelectedProjectCard
                key={project.title}
                project={project}
                index={index}
              />
            ))}
          </div>
        </div>
      </section>

      <section
        id="experience"
        className="experience-skills relative overflow-hidden bg-white px-5 py-20 sm:px-8 sm:py-28"
      >
        <GridBackground />
        <div className="relative z-10 mx-auto w-full max-w-6xl">
          <div className="mobile-reveal mb-14 max-w-2xl">
            <p className="mb-3 text-[11px] font-black uppercase tracking-[0.22em] text-[#3f6f74]">
              Experience / Skills
            </p>
            <h2 className="text-[clamp(2.2rem,5vw,4.2rem)] font-black leading-none tracking-tight text-[#111827]">
              Timeline and Stack
            </h2>
            <p className="mt-5 max-w-xl text-base leading-8 text-[#4b5563]">
              {aboutContent.paragraphs[2]}
            </p>
          </div>

          <div className="grid gap-12 lg:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)] lg:gap-16">
            <div className="experience-list relative grid gap-7">
              <div className="absolute left-[17px] top-3 hidden h-[calc(100%-1.5rem)] w-px bg-[#e5e7eb] sm:block" />
              <div className="experience-line-progress absolute left-[17px] top-3 hidden h-[calc(100%-1.5rem)] w-px origin-top bg-[#3f6f74] sm:block" />
              {experiences.map((exp, index) => (
                <ExperienceCard
                  exp={exp}
                  index={index}
                  key={`${exp.company}-${exp.role}`}
                />
              ))}
            </div>

            <div id="skills" className="skills-grid grid gap-4 sm:grid-cols-2">
              {/* Phones: one compact card with a tag row per category. */}
              <article className="mobile-reveal rounded-lg border border-[#e5e7eb] bg-white p-5 shadow-[0_12px_35px_rgba(17,24,39,0.05)] sm:hidden">
                {skillCategories.map((category) => (
                  <div
                    className="border-b border-[#e5e7eb] py-4 first:pt-0 last:border-b-0 last:pb-0"
                    key={category.label}
                  >
                    <h3 className="mb-3 text-[11px] font-black uppercase tracking-[0.14em] text-[#3f6f74]">
                      {category.label}
                    </h3>
                    <TagList tags={category.skills} />
                  </div>
                ))}
              </article>

              {skillCategories.map((category) => (
                <motion.article
                  className="skill-card hidden rounded-lg border border-[#e5e7eb] bg-white p-5 shadow-[0_12px_35px_rgba(17,24,39,0.05)] sm:block"
                  key={category.label}
                  whileHover={{ y: -4 }}
                >
                  <div className="mb-4 flex items-center gap-3">
                    <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-[#f7f8f8] text-[#3f6f74]">
                      <Code2 size={16} />
                    </span>
                    <h3 className="text-sm font-black uppercase tracking-[0.12em] text-[#3f6f74]">
                      {category.label}
                    </h3>
                  </div>
                  <TagList tags={category.skills} />
                </motion.article>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section
        id="about"
        className="about-reveal relative overflow-hidden bg-[#f7f8f8] px-5 py-20 sm:px-8 sm:py-28"
      >
        <GridBackground />
        <OutlineWord className="about-bg-word left-[-0.1em] top-[6%] opacity-80">
          About
        </OutlineWord>
        <div className="relative z-10 mx-auto w-full max-w-6xl">
          <div className="mobile-reveal mb-12 max-w-2xl">
            <p className="mb-3 text-[11px] font-black uppercase tracking-[0.22em] text-[#3f6f74]">
              About
            </p>
            <h2 className="mb-5 text-[clamp(2.3rem,5vw,4.5rem)] font-black leading-none tracking-tight text-[#111827]">
              Beyond the work.
            </h2>
            <p className="max-w-xl text-base leading-8 text-[#4b5563]">
              {aboutContent.personalLine}
            </p>
          </div>

          <div className="about-grid grid gap-5 sm:grid-cols-2 lg:grid-cols-[minmax(0,0.9fr)_minmax(0,1fr)_minmax(0,1fr)]">
            <PhotoCarousel />

            <AboutCard
              icon={<BrainCircuit size={18} />}
              label={aboutCards.ai.label}
              title={aboutCards.ai.title}
            >
              <p className="text-sm leading-7 text-[#4b5563]">
                {aboutCards.ai.body}
              </p>
            </AboutCard>

            <AboutCard
              icon={<Clapperboard size={18} />}
              label={aboutCards.content.label}
              title={aboutCards.content.title}
            >
              <p className="text-sm leading-7 text-[#4b5563]">
                {aboutCards.content.body}
              </p>
            </AboutCard>

            <AboutCard
              icon={<Crown size={18} />}
              label={aboutCards.hobbies.label}
              title={aboutCards.hobbies.title}
            >
              <div className="mt-2">
                <TagList tags={aboutCards.hobbies.items} />
              </div>
            </AboutCard>

            <AboutCard
              icon={<MapPin size={18} />}
              label={aboutCards.location.label}
              title={aboutCards.location.title}
            >
              <p className="text-sm leading-7 text-[#4b5563]">
                {aboutCards.location.body}
              </p>
              <p className="mt-auto flex items-center gap-2 border-t border-[#e5e7eb] pt-4 text-xs font-semibold text-[#4b5563]">
                <GraduationCap size={14} className="shrink-0 text-[#3f6f74]" />
                {aboutCards.location.footnote}
              </p>
            </AboutCard>
          </div>
        </div>
      </section>

      <section
        id="services"
        className="dark-archive clip-dark relative min-h-screen overflow-hidden bg-[#090d10] px-5 py-20 text-white sm:px-8 lg:h-screen lg:py-0"
      >
        <GridBackground dark />
        <OutlineWord
          className="archive-bg-word right-[-0.16em] top-[10%] opacity-90"
          dark
        >
          Services
        </OutlineWord>
        <div className="stack-inner relative z-10 mx-auto flex min-h-full w-full max-w-6xl flex-col justify-center lg:h-screen">
          <div className="mobile-reveal max-w-xl">
            <p className="mb-3 text-[11px] font-black uppercase tracking-[0.22em] text-[#a9bec1]">
              Work With Me
            </p>
            <h2 className="text-[clamp(2.4rem,6vw,5.1rem)] font-black leading-none tracking-tight text-white">
              Freelance Services
            </h2>
            <p className="mt-5 max-w-lg text-base leading-8 text-white/62">
              Based in India, working with US and Canadian teams. Each of
              these is built on systems I&apos;ve already shipped to production.
            </p>
            <p className="archive-counter stack-counter mt-6 hidden text-[11px] font-black uppercase tracking-[0.22em] text-[#a9bec1] lg:block">
              01 / 04
            </p>
          </div>
          <div className="archive-stack relative mt-10 min-h-[620px] lg:absolute lg:inset-0 lg:mt-0">
            {serviceItems.map((item, index) => (
              <ArchiveCard item={item} index={index} key={item.title} />
            ))}
          </div>
        </div>
      </section>

      <section
        id="contact"
        className="contact-scene relative overflow-hidden bg-[#f7f8f8] px-5 py-20 sm:px-8 sm:py-28"
      >
        <GridBackground />
        <div className="relative z-10 mx-auto grid w-full max-w-6xl items-start gap-10 lg:grid-cols-[minmax(0,0.85fr)_minmax(0,1fr)] lg:gap-16">
          <div>
            <p className="contact-reveal mb-3 text-[11px] font-black uppercase tracking-[0.22em] text-[#3f6f74]">
              Contact
            </p>
            <h2 className="contact-reveal mb-5 text-[clamp(2.3rem,5vw,4.7rem)] font-black leading-none tracking-tight text-[#111827]">
              Let&apos;s build intelligent systems together.
            </h2>
            <p className="contact-reveal mb-8 max-w-lg text-base leading-8 text-[#4b5563]">
              Hiring for an AI Engineer, or have a system Claude should be
              connected to? Let&apos;s talk.
            </p>
            <div className="grid gap-3">
              {contactCards.map((card) => {
                const body = (
                  <div className="contact-reveal flex items-center gap-4 rounded-lg border border-[#e5e7eb] bg-white p-4 shadow-[0_10px_30px_rgba(17,24,39,0.05)]">
                    <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-[#f7f8f8] text-[#3f6f74]">
                      {card.icon}
                    </span>
                    <div>
                      <p
                        aria-live={card.label === "Email" ? "polite" : undefined}
                        className="text-[11px] font-black uppercase tracking-[0.14em] text-[#9ca3af]"
                      >
                        {card.label === "Email" && emailCopied
                          ? "Copied to clipboard"
                          : card.label === "Email"
                            ? "Email · click to copy"
                            : card.label}
                      </p>
                      <p className="text-sm font-bold text-[#111827]">
                        {card.value}
                      </p>
                    </div>
                  </div>
                );

                return card.href ? (
                  <a href={card.href} key={card.label}>
                    {body}
                  </a>
                ) : card.label === "Email" ? (
                  <button
                    className="text-left"
                    key={card.label}
                    onClick={copyEmail}
                    type="button"
                  >
                    {body}
                  </button>
                ) : (
                  <div key={card.label}>{body}</div>
                );
              })}
            </div>
            <div className="contact-reveal mt-5 flex gap-3">
              <a
                aria-label="GitHub"
                className="flex h-11 w-11 items-center justify-center rounded-full border border-[#e5e7eb] bg-white text-[#4b5563] transition-colors hover:border-[#a9bec1] hover:text-[#3f6f74]"
                href={personalInfo.github}
                rel="noopener noreferrer"
                target="_blank"
              >
                <BrandGithubIcon />
              </a>
              <a
                aria-label="LinkedIn"
                className="flex h-11 w-11 items-center justify-center rounded-full border border-[#e5e7eb] bg-white text-[#4b5563] transition-colors hover:border-[#a9bec1] hover:text-[#3f6f74]"
                href={personalInfo.linkedin}
                rel="noopener noreferrer"
                target="_blank"
              >
                <BrandLinkedinIcon />
              </a>
            </div>
          </div>

          <ContactForm />
        </div>
      </section>
    </div>
  );
}
