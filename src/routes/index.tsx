import { createFileRoute } from "@tanstack/react-router";
import { useEffect, useRef, useState } from "react";
import {
  ArrowRight, Mail, Phone, MapPin, Github, Linkedin, Instagram,
  Palette, Layout, Code2, Video, Sparkles, Briefcase, GraduationCap,
  Figma, Image as ImageIcon, Layers, MousePointer2, Send, Star, Quote,
  Dribbble, ExternalLink,
} from "lucide-react";
import { toast } from "sonner";
import { Toaster } from "@/components/ui/sonner";
import { Button } from "@/components/ui/button";
import portraitAsset from "@/assets/guna-portrait.jpg.asset.json";
const portrait = portraitAsset.url;

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Guna R — Designer, Developer & Video Editor" },
      { name: "description", content: "Portfolio of Guna R, a multi-disciplinary creative professional crafting brands, interfaces, web experiences, and motion." },
      { property: "og:title", content: "Guna R — Designer, Developer & Video Editor" },
      { property: "og:description", content: "Designing experiences that inspire and engage." },
    ],
  }),
  component: Index,
});

const ROLES = ["Graphic Designer", "UI/UX Designer", "Front-End Developer", "Video Editor"];

const NAV = [
  { href: "#about", label: "About" },
  { href: "#skills", label: "Skills" },
  { href: "#services", label: "Services" },
  { href: "#work", label: "Work" },
  { href: "#contact", label: "Contact" },
];

const SKILLS = [
  { group: "Design", icon: Palette, items: [
    { name: "Graphic Design", level: 95 },
    { name: "Branding", level: 90 },
    { name: "Adobe Photoshop", level: 92 },
    { name: "Adobe Illustrator", level: 88 },
  ]},
  { group: "UI / UX", icon: Layout, items: [
    { name: "User Research", level: 80 },
    { name: "Wireframing", level: 88 },
    { name: "Prototyping", level: 90 },
    { name: "Figma", level: 94 },
  ]},
  { group: "Development", icon: Code2, items: [
    { name: "Front-End Development", level: 85 },
    { name: "React.js", level: 82 },
    { name: "Responsive Design", level: 90 },
  ]},
  { group: "Video", icon: Video, items: [
    { name: "Video Editing", level: 88 },
    { name: "Motion Graphics", level: 80 },
  ]},
];

const SERVICES = [
  { icon: Layout, title: "UI/UX Design", desc: "Intuitive, user-first interfaces for web and mobile that convert and delight." },
  { icon: Sparkles, title: "Logo & Brand Identity", desc: "Memorable, distinctive identities that give your brand a voice and a face." },
  { icon: ImageIcon, title: "Social Media Design", desc: "Scroll-stopping creatives and campaigns engineered for engagement." },
  { icon: Code2, title: "Website Design & Development", desc: "Responsive, modern websites built with React and the latest web tech." },
  { icon: Video, title: "Video Editing & Motion", desc: "Cinematic edits, reels, and motion graphics that tell a story." },
  { icon: Layers, title: "Landing Page Design", desc: "High-conversion landing pages crafted for startups and product launches." },
];

const EXPERIENCE = [
  {
    role: "Graphic Design Intern",
    company: "Projenius Innovation Technology Pvt. Ltd.",
    period: "June 2026 – Present",
    points: [
      "Designing brand assets, marketing creatives, and product visuals.",
      "Collaborating with marketing and product teams on campaigns.",
      "Building consistent visual systems for a growing startup.",
    ],
  },
  {
    role: "Freelance Graphic Designer",
    company: "Self-employed",
    period: "2023 – Present",
    points: [
      "Delivered 50+ projects across branding, social, and web.",
      "Worked with clients across India and abroad.",
      "Specialized in identity systems and conversion-focused design.",
    ],
  },
];

const PROJECTS = [
  { title: "Nova Brand Identity", category: "Branding", desc: "Full identity system for a modern fintech startup.", tint: "from-blue-500/40 to-cyan-400/30" },
  { title: "Lumen Mobile App", category: "UI/UX Design", desc: "Wellness app with focus on minimal, calm interactions.", tint: "from-cyan-400/40 to-blue-500/30" },
  { title: "Forge Landing Page", category: "Website Design", desc: "High-conversion launch page for a SaaS product.", tint: "from-indigo-500/40 to-blue-400/30" },
  { title: "Pulse Social Campaign", category: "Graphic Design", desc: "Animated social pack for a music festival rollout.", tint: "from-blue-400/40 to-purple-500/30" },
  { title: "Echo Promo Reel", category: "Video Editing", desc: "60-second promo reel with motion type and SFX.", tint: "from-cyan-500/40 to-teal-400/30" },
  { title: "Drift Studio Site", category: "Website Design", desc: "Portfolio site for a creative photography studio.", tint: "from-sky-500/40 to-blue-600/30" },
];

const CATEGORIES = ["All", "Graphic Design", "UI/UX Design", "Branding", "Website Design", "Video Editing"];

const TESTIMONIALS = [
  { name: "Aarav Mehta", role: "Founder, Nova Labs", quote: "Guna translated our messy vision into a brand we're genuinely proud of. Fast, sharp, and a real partner." },
  { name: "Priya Sundaram", role: "Product Manager", quote: "The UI work felt like magic — clean, considered, and shipped with developer-grade attention to detail." },
  { name: "Rahul Verma", role: "Marketing Lead", quote: "Our campaign visuals doubled engagement. Guna gets the brand and the audience equally well." },
];

function useReveal() {
  useEffect(() => {
    const els = document.querySelectorAll(".reveal");
    const io = new IntersectionObserver(
      (entries) => entries.forEach((e) => e.isIntersecting && e.target.classList.add("in")),
      { threshold: 0.12 }
    );
    els.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, []);
}

function Index() {
  useReveal();
  const [filter, setFilter] = useState<string>("All");
  const projects = filter === "All" ? PROJECTS : PROJECTS.filter((p) => p.category === filter);

  return (
    <div className="min-h-screen bg-background text-foreground font-sans">
      <Toaster theme="dark" position="top-right" />
      <CursorGlow />
      <Nav />
      <Hero />
      <About />
      <Skills />
      <Services />
      <Experience />
      <Portfolio projects={projects} filter={filter} setFilter={setFilter} />
      <Education />
      <Testimonials />
      <Contact />
      <Footer />
    </div>
  );
}

function CursorGlow() {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const move = (e: MouseEvent) => {
      el.style.transform = `translate(${e.clientX - 200}px, ${e.clientY - 200}px)`;
    };
    window.addEventListener("mousemove", move);
    return () => window.removeEventListener("mousemove", move);
  }, []);
  return (
    <div
      ref={ref}
      aria-hidden
      className="pointer-events-none fixed top-0 left-0 z-0 h-[400px] w-[400px] rounded-full opacity-40 blur-3xl transition-transform duration-300 ease-out"
      style={{ background: "radial-gradient(circle, oklch(0.62 0.19 256 / 0.6), transparent 70%)" }}
    />
  );
}

function Nav() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);
  return (
    <header className={`fixed inset-x-0 top-0 z-50 transition-all ${scrolled ? "py-3" : "py-5"}`}>
      <div className={`mx-auto flex max-w-7xl items-center justify-between gap-6 px-6 ${scrolled ? "glass rounded-full" : ""} ${scrolled ? "py-2 px-4 mx-4 sm:mx-auto" : ""}`}>
        <a href="#top" className="flex items-center gap-2 text-lg font-display font-bold">
          <span className="grid h-9 w-9 place-items-center rounded-xl bg-gradient-to-br from-primary to-accent text-primary-foreground shadow-[var(--shadow-glow)]">G</span>
          <span className="hidden sm:inline">Guna<span className="text-gradient">.</span></span>
        </a>
        <nav className="hidden md:flex items-center gap-8 text-sm text-muted-foreground">
          {NAV.map((n) => (
            <a key={n.href} href={n.href} className="hover:text-foreground transition-colors">
              {n.label}
            </a>
          ))}
        </nav>
        <a href="#contact" className="hidden md:inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-primary to-accent px-5 py-2 text-sm font-semibold text-primary-foreground shadow-[var(--shadow-glow)] transition-transform hover:scale-105">
          Let's talk <ArrowRight className="h-4 w-4" />
        </a>
        <button onClick={() => setOpen(!open)} className="md:hidden glass rounded-lg p-2" aria-label="Menu">
          <Layers className="h-5 w-5" />
        </button>
      </div>
      {open && (
        <div className="mx-4 mt-2 glass rounded-2xl p-4 md:hidden">
          <nav className="flex flex-col gap-3 text-sm">
            {NAV.map((n) => (
              <a key={n.href} href={n.href} onClick={() => setOpen(false)} className="text-muted-foreground hover:text-foreground">{n.label}</a>
            ))}
          </nav>
        </div>
      )}
    </header>
  );
}

function Hero() {
  return (
    <section id="top" className="relative isolate overflow-hidden bg-hero pt-32 pb-24 md:pt-40 md:pb-32">
      <div className="absolute inset-0 bg-grid opacity-40" aria-hidden />
      {/* floating blobs */}
      <div aria-hidden className="pointer-events-none absolute -top-20 -left-20 h-80 w-80 rounded-full bg-primary/30 blur-3xl animate-blob" />
      <div aria-hidden className="pointer-events-none absolute top-40 right-0 h-96 w-96 rounded-full bg-accent/25 blur-3xl animate-blob" style={{ animationDelay: "-6s" }} />
      <div aria-hidden className="pointer-events-none absolute bottom-0 left-1/3 h-64 w-64 rounded-full bg-primary/20 blur-3xl animate-float" />

      <div className="relative mx-auto grid max-w-7xl grid-cols-1 items-center gap-12 px-6 lg:grid-cols-[1.2fr_1fr]">
        <div className="reveal">
          <span className="inline-flex items-center gap-2 rounded-full glass px-4 py-1.5 text-xs font-medium text-muted-foreground">
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-accent opacity-75" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-accent" />
            </span>
            Available for freelance · Madurai, India
          </span>

          <h1 className="mt-6 font-display text-5xl font-bold leading-[1.05] tracking-tight sm:text-6xl md:text-7xl">
            Hi, I'm <span className="text-gradient">Guna R</span>.<br />
            Designing experiences that<br className="hidden sm:block" />
            <span className="text-gradient">inspire & engage.</span>
          </h1>

          {/* Animated role cycler */}
          <div className="mt-6 flex items-center gap-3 text-base sm:text-lg text-muted-foreground">
            <span>I'm a</span>
            <span className="relative inline-flex h-7 overflow-hidden">
              <span className="flex flex-col animate-word-cycle text-foreground font-semibold">
                {ROLES.concat(ROLES[0]).map((r, i) => (
                  <span key={i} className="h-7 leading-7 whitespace-nowrap">{r}</span>
                ))}
              </span>
            </span>
          </div>

          <p className="mt-6 max-w-xl text-base text-muted-foreground sm:text-lg">
            I create impactful digital experiences through design, creativity,
            and modern web technologies — from brand systems to shipped products.
          </p>

          <div className="mt-8 flex flex-wrap items-center gap-4">
            <a href="#work" className="inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-primary to-accent px-6 py-3 font-semibold text-primary-foreground shadow-[var(--shadow-glow)] transition-transform hover:scale-105">
              View My Work <ArrowRight className="h-4 w-4" />
            </a>
            <a href="#contact" className="inline-flex items-center gap-2 rounded-full glass px-6 py-3 font-semibold transition-colors hover:bg-white/10">
              Contact Me
            </a>
          </div>

          <div className="mt-12 grid max-w-md grid-cols-3 gap-6">
            {[
              { k: "3+", v: "Years experience" },
              { k: "50+", v: "Projects shipped" },
              { k: "100%", v: "Client satisfaction" },
            ].map((s) => (
              <div key={s.v}>
                <div className="font-display text-2xl font-bold text-gradient sm:text-3xl">{s.k}</div>
                <div className="mt-1 text-xs text-muted-foreground">{s.v}</div>
              </div>
            ))}
          </div>
        </div>

        {/* Portrait */}
        <div className="relative mx-auto w-full max-w-md reveal">
          <div className="absolute -inset-6 rounded-[2rem] bg-gradient-to-br from-primary/40 to-accent/40 blur-2xl" aria-hidden />
          <div className="absolute -inset-1 rounded-[2rem] bg-gradient-to-br from-primary to-accent opacity-80" aria-hidden />
          <div className="relative overflow-hidden rounded-[2rem] glass">
            <img
              src={portrait}
              alt="Portrait of Guna R"
              width={1024}
              height={1536}
              className="aspect-[4/5] w-full object-cover"
            />
            <div className="absolute bottom-4 left-4 right-4 glass rounded-2xl px-4 py-3 flex items-center gap-3">
              <Sparkles className="h-5 w-5 text-accent" />
              <div className="text-sm">
                <div className="font-semibold">Creative Multi-disciplinary</div>
                <div className="text-xs text-muted-foreground">Design · Code · Motion</div>
              </div>
            </div>
          </div>
          {/* floating chips */}
          <div className="absolute -left-6 top-10 glass rounded-2xl px-3 py-2 text-xs animate-float">
            <Figma className="inline h-4 w-4 text-accent mr-1" /> Figma
          </div>
          <div className="absolute -right-4 top-1/3 glass rounded-2xl px-3 py-2 text-xs animate-float" style={{ animationDelay: "-3s" }}>
            <Code2 className="inline h-4 w-4 text-primary mr-1" /> React
          </div>
          <div className="absolute -right-6 bottom-20 glass rounded-2xl px-3 py-2 text-xs animate-float" style={{ animationDelay: "-5s" }}>
            <Video className="inline h-4 w-4 text-accent mr-1" /> Motion
          </div>
        </div>
      </div>
    </section>
  );
}

function SectionHeader({ eyebrow, title, sub }: { eyebrow: string; title: React.ReactNode; sub?: string }) {
  return (
    <div className="reveal mx-auto max-w-2xl text-center">
      <span className="inline-flex items-center gap-2 rounded-full glass px-4 py-1 text-xs font-medium text-accent">
        <span className="h-1.5 w-1.5 rounded-full bg-accent" /> {eyebrow}
      </span>
      <h2 className="mt-4 font-display text-4xl font-bold sm:text-5xl">{title}</h2>
      {sub && <p className="mt-3 text-muted-foreground">{sub}</p>}
    </div>
  );
}

function About() {
  return (
    <section id="about" className="relative py-24 sm:py-32">
      <div className="mx-auto max-w-7xl px-6">
        <SectionHeader
          eyebrow="About Me"
          title={<>A creative who <span className="text-gradient">codes</span>, designs &amp; edits.</>}
        />
        <div className="mt-14 grid gap-8 lg:grid-cols-3">
          <div className="reveal lg:col-span-2 glass rounded-3xl p-8 sm:p-10">
            <p className="text-lg leading-relaxed text-muted-foreground">
              I'm Guna — a multi-disciplinary creative based in Madurai, India. I blend
              <span className="text-foreground"> design intuition </span>
              with
              <span className="text-foreground"> technical craft </span>
              to build brands, interfaces, websites, and motion that don't just look good — they
              <span className="text-foreground"> work</span>.
            </p>
            <p className="mt-5 leading-relaxed text-muted-foreground">
              Currently pursuing an M.Sc in Computer Science at Mannar Thirumalai Naicker College
              (Class of 2026), and freelancing since 2023, I've delivered identity systems, product
              UI, marketing creatives, and edited reels for clients across industries.
            </p>
            <p className="mt-5 leading-relaxed text-muted-foreground">
              My goal is simple: help ambitious brands and people stand out with thoughtful,
              modern, and unmistakably premium digital experiences.
            </p>

            <div className="mt-8 flex flex-wrap gap-2">
              {["Branding", "Figma", "React", "Motion", "Storytelling", "Systems"].map((t) => (
                <span key={t} className="rounded-full glass px-3 py-1 text-xs text-muted-foreground">{t}</span>
              ))}
            </div>
          </div>

          <div className="reveal grid grid-cols-2 gap-4 lg:grid-cols-1">
            {[
              { k: "3+", v: "Years experience", icon: Briefcase },
              { k: "50+", v: "Projects shipped", icon: Sparkles },
              { k: "100%", v: "Client satisfaction", icon: Star },
              { k: "2026", v: "M.Sc Graduation", icon: GraduationCap },
            ].map((s) => (
              <div key={s.v} className="glass rounded-2xl p-5">
                <s.icon className="h-5 w-5 text-accent" />
                <div className="mt-3 font-display text-3xl font-bold text-gradient">{s.k}</div>
                <div className="text-xs text-muted-foreground">{s.v}</div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

function Skills() {
  return (
    <section id="skills" className="relative py-24 sm:py-32">
      <div className="mx-auto max-w-7xl px-6">
        <SectionHeader
          eyebrow="Skills & Expertise"
          title={<>The <span className="text-gradient">toolbox</span></>}
          sub="A working stack honed across years of shipping design, product, and motion."
        />
        <div className="mt-14 grid gap-6 md:grid-cols-2 xl:grid-cols-4">
          {SKILLS.map((g) => (
            <div key={g.group} className="reveal group glass rounded-3xl p-6 transition-all hover:-translate-y-1 hover:border-primary/40">
              <div className="flex items-center gap-3">
                <div className="grid h-11 w-11 place-items-center rounded-xl bg-gradient-to-br from-primary to-accent text-primary-foreground">
                  <g.icon className="h-5 w-5" />
                </div>
                <h3 className="font-display text-xl font-semibold">{g.group}</h3>
              </div>
              <div className="mt-6 space-y-4">
                {g.items.map((it) => (
                  <div key={it.name}>
                    <div className="flex items-center justify-between text-sm">
                      <span>{it.name}</span>
                      <span className="text-muted-foreground">{it.level}%</span>
                    </div>
                    <div className="mt-1.5 h-1.5 overflow-hidden rounded-full bg-white/5">
                      <div className="h-full rounded-full bg-gradient-to-r from-primary to-accent transition-all duration-1000" style={{ width: `${it.level}%` }} />
                    </div>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function Services() {
  return (
    <section id="services" className="relative py-24 sm:py-32">
      <div className="mx-auto max-w-7xl px-6">
        <SectionHeader
          eyebrow="What I Offer"
          title={<>Services tailored to <span className="text-gradient">your goals</span></>}
        />
        <div className="mt-14 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {SERVICES.map((s) => (
            <div key={s.title} className="reveal group relative glass rounded-3xl p-7 transition-all hover:-translate-y-2">
              <div className="absolute inset-0 -z-10 rounded-3xl bg-gradient-to-br from-primary/0 to-accent/0 opacity-0 transition-opacity group-hover:from-primary/10 group-hover:to-accent/10 group-hover:opacity-100" />
              <div className="grid h-12 w-12 place-items-center rounded-2xl bg-gradient-to-br from-primary to-accent text-primary-foreground shadow-[var(--shadow-glow)]">
                <s.icon className="h-6 w-6" />
              </div>
              <h3 className="mt-5 font-display text-xl font-semibold">{s.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{s.desc}</p>
              <div className="mt-5 inline-flex items-center gap-1 text-sm text-accent opacity-0 transition-opacity group-hover:opacity-100">
                Learn more <ArrowRight className="h-4 w-4" />
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function Experience() {
  return (
    <section id="experience" className="relative py-24 sm:py-32">
      <div className="mx-auto max-w-5xl px-6">
        <SectionHeader
          eyebrow="Experience"
          title={<>A <span className="text-gradient">creative</span> journey</>}
        />
        <div className="relative mt-14">
          <div className="absolute left-4 top-0 bottom-0 w-px bg-gradient-to-b from-primary via-accent to-transparent sm:left-1/2" aria-hidden />
          <div className="space-y-10">
            {EXPERIENCE.map((e, i) => (
              <div key={e.role} className={`reveal relative grid sm:grid-cols-2 sm:gap-10 ${i % 2 === 0 ? "" : "sm:[&>div:first-child]:order-2"}`}>
                <div className={`sm:${i % 2 === 0 ? "text-right pr-10" : "pl-10"} pl-10 sm:pl-0`}>
                  <div className="glass rounded-2xl p-6">
                    <div className="text-sm text-accent font-medium">{e.period}</div>
                    <h3 className="mt-1 font-display text-xl font-semibold">{e.role}</h3>
                    <div className="text-sm text-muted-foreground">{e.company}</div>
                    <ul className="mt-4 space-y-1.5 text-sm text-muted-foreground">
                      {e.points.map((p) => <li key={p}>• {p}</li>)}
                    </ul>
                  </div>
                </div>
                <div className="hidden sm:block" />
                <span className="absolute left-4 top-6 grid h-3 w-3 -translate-x-1/2 place-items-center rounded-full bg-gradient-to-br from-primary to-accent ring-4 ring-background sm:left-1/2" />
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

function Portfolio({ projects, filter, setFilter }: { projects: typeof PROJECTS; filter: string; setFilter: (s: string) => void }) {
  return (
    <section id="work" className="relative py-24 sm:py-32">
      <div className="mx-auto max-w-7xl px-6">
        <SectionHeader
          eyebrow="Featured Work"
          title={<>Selected <span className="text-gradient">projects</span></>}
          sub="A glimpse into recent work — full case studies coming soon."
        />

        <div className="reveal mt-10 flex flex-wrap justify-center gap-2">
          {CATEGORIES.map((c) => (
            <button
              key={c}
              onClick={() => setFilter(c)}
              className={`rounded-full px-4 py-2 text-sm transition-all ${
                filter === c
                  ? "bg-gradient-to-r from-primary to-accent text-primary-foreground shadow-[var(--shadow-glow)]"
                  : "glass text-muted-foreground hover:text-foreground"
              }`}
            >
              {c}
            </button>
          ))}
        </div>

        <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {projects.map((p) => (
            <article key={p.title} className="reveal group relative overflow-hidden glass rounded-3xl transition-all hover:-translate-y-2">
              <div className={`relative aspect-[4/3] overflow-hidden bg-gradient-to-br ${p.tint}`}>
                <div className="absolute inset-0 bg-grid opacity-30" />
                <div className="absolute inset-0 grid place-items-center">
                  <div className="font-display text-5xl font-bold text-white/30 group-hover:text-white/50 transition-colors">
                    {p.title.split(" ").map((w) => w[0]).join("")}
                  </div>
                </div>
                <div className="absolute top-4 left-4 rounded-full glass px-3 py-1 text-xs">{p.category}</div>
              </div>
              <div className="p-6">
                <h3 className="font-display text-lg font-semibold">{p.title}</h3>
                <p className="mt-1 text-sm text-muted-foreground">{p.desc}</p>
                <button className="mt-4 inline-flex items-center gap-1 text-sm text-accent transition-transform group-hover:translate-x-1">
                  View project <ExternalLink className="h-3.5 w-3.5" />
                </button>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

function Education() {
  return (
    <section id="education" className="relative py-24 sm:py-32">
      <div className="mx-auto max-w-5xl px-6">
        <SectionHeader eyebrow="Education" title={<>Academic <span className="text-gradient">foundation</span></>} />
        <div className="reveal mt-12 grid gap-6 md:grid-cols-[2fr_1fr]">
          <div className="glass rounded-3xl p-8">
            <div className="flex items-start gap-4">
              <div className="grid h-14 w-14 place-items-center rounded-2xl bg-gradient-to-br from-primary to-accent">
                <GraduationCap className="h-7 w-7 text-primary-foreground" />
              </div>
              <div>
                <div className="text-sm text-accent">2024 – 2026</div>
                <h3 className="font-display text-2xl font-semibold">M.Sc Computer Science</h3>
                <div className="text-muted-foreground">Mannar Thirumalai Naicker College</div>
              </div>
            </div>
            <p className="mt-5 text-sm text-muted-foreground">
              Focused on modern software engineering, web technologies, and human-computer
              interaction — blending engineering rigor with design thinking.
            </p>
            <div className="mt-5 flex flex-wrap gap-2">
              {["Web Tech", "HCI", "Data Structures", "UI Engineering", "Computer Graphics"].map((t) => (
                <span key={t} className="rounded-full glass px-3 py-1 text-xs text-muted-foreground">{t}</span>
              ))}
            </div>
          </div>
          <div className="glass rounded-3xl p-8">
            <h4 className="font-display text-lg font-semibold">Interests</h4>
            <ul className="mt-4 space-y-3 text-sm text-muted-foreground">
              <li className="flex items-center gap-2"><Sparkles className="h-4 w-4 text-accent" /> Design systems</li>
              <li className="flex items-center gap-2"><Code2 className="h-4 w-4 text-accent" /> Modern web frameworks</li>
              <li className="flex items-center gap-2"><Video className="h-4 w-4 text-accent" /> Motion & 3D</li>
              <li className="flex items-center gap-2"><MousePointer2 className="h-4 w-4 text-accent" /> Micro-interactions</li>
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}

function Testimonials() {
  return (
    <section id="testimonials" className="relative py-24 sm:py-32">
      <div className="mx-auto max-w-7xl px-6">
        <SectionHeader eyebrow="Testimonials" title={<>Kind <span className="text-gradient">words</span></>} />
        <div className="mt-14 grid gap-6 md:grid-cols-3">
          {TESTIMONIALS.map((t) => (
            <figure key={t.name} className="reveal glass rounded-3xl p-7">
              <Quote className="h-6 w-6 text-accent" />
              <blockquote className="mt-4 text-sm leading-relaxed text-muted-foreground">
                "{t.quote}"
              </blockquote>
              <figcaption className="mt-6 flex items-center gap-3">
                <div className="grid h-10 w-10 place-items-center rounded-full bg-gradient-to-br from-primary to-accent font-display font-bold">
                  {t.name[0]}
                </div>
                <div>
                  <div className="text-sm font-semibold">{t.name}</div>
                  <div className="text-xs text-muted-foreground">{t.role}</div>
                </div>
              </figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}

function Contact() {
  const [sending, setSending] = useState(false);

  const onSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const form = e.currentTarget;
    const fd = new FormData(form);
    const name = String(fd.get("name") || "").trim();
    const email = String(fd.get("email") || "").trim();
    const subject = String(fd.get("subject") || "").trim();
    const message = String(fd.get("message") || "").trim();
    if (!name || name.length > 100) return toast.error("Please enter a valid name (max 100 chars).");
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) || email.length > 255) return toast.error("Please enter a valid email.");
    if (!message || message.length > 1000) return toast.error("Message is required (max 1000 chars).");
    setSending(true);
    try {
      const emailjs = (await import("@emailjs/browser")).default;
      await emailjs.send(
        "service_1754fuk",
        "template_vw0rgeb",
        { name, email, subject: subject || "(no subject)", message },
        { publicKey: "wWET_BEpz4XHR6rF7" },
      );
      form.reset();
      toast.success("Thanks! I'll get back to you shortly.");
    } catch (err) {
      console.error("EmailJS error", err);
      toast.error("Couldn't send right now. Please try again or email me directly.");
    } finally {
      setSending(false);
    }
  };

  return (
    <section id="contact" className="relative py-24 sm:py-32">
      <div className="mx-auto max-w-7xl px-6">
        <SectionHeader
          eyebrow="Let's Work Together"
          title={<>Have a project in <span className="text-gradient">mind</span>?</>}
          sub="I'm taking on new freelance work and full-time opportunities. Usually reply within 24 hours."
        />
        <div className="mt-14 grid gap-8 lg:grid-cols-[1fr_1.2fr]">
          {/* info */}
          <div className="reveal glass rounded-3xl p-8">
            <h3 className="font-display text-xl font-semibold">Get in touch</h3>
            <p className="mt-2 text-sm text-muted-foreground">Reach out via any of these — happy to chat.</p>
            <div className="mt-6 space-y-4">
              <a href="mailto:gunackd@gmail.com" className="flex items-center gap-3 rounded-2xl glass p-4 transition-colors hover:border-primary/40">
                <Mail className="h-5 w-5 text-accent" />
                <div>
                  <div className="text-xs text-muted-foreground">Email</div>
                  <div className="text-sm font-medium">gunackd@gmail.com</div>
                </div>
              </a>
              <a href="tel:+916381441483" className="flex items-center gap-3 rounded-2xl glass p-4 transition-colors hover:border-primary/40">
                <Phone className="h-5 w-5 text-accent" />
                <div>
                  <div className="text-xs text-muted-foreground">Phone</div>
                  <div className="text-sm font-medium">+91 63814 41483</div>
                </div>
              </a>
              <div className="flex items-center gap-3 rounded-2xl glass p-4">
                <MapPin className="h-5 w-5 text-accent" />
                <div>
                  <div className="text-xs text-muted-foreground">Location</div>
                  <div className="text-sm font-medium">Madurai, Tamil Nadu, India</div>
                </div>
              </div>
            </div>

            <div className="mt-6 flex flex-wrap gap-2">
              {SOCIALS.map((s) => (
                <a key={s.label} href={s.href} target="_blank" rel="noopener noreferrer" aria-label={s.label}
                   className="grid h-10 w-10 place-items-center rounded-xl glass transition-all hover:-translate-y-0.5 hover:border-primary/40 hover:text-accent">
                  <s.icon className="h-4 w-4" />
                </a>
              ))}
            </div>
          </div>

          {/* form */}
          <form onSubmit={onSubmit} className="reveal glass rounded-3xl p-8 space-y-5">
            <div className="grid gap-5 sm:grid-cols-2">
              <div>
                <label className="text-xs text-muted-foreground" htmlFor="name">Name</label>
                <input id="name" name="name" required maxLength={100}
                  className="mt-1.5 w-full rounded-xl border border-white/10 bg-white/5 px-4 py-3 text-sm outline-none transition focus:border-primary/60 focus:bg-white/10"
                  placeholder="Your full name" />
              </div>
              <div>
                <label className="text-xs text-muted-foreground" htmlFor="email">Email</label>
                <input id="email" name="email" type="email" required maxLength={255}
                  className="mt-1.5 w-full rounded-xl border border-white/10 bg-white/5 px-4 py-3 text-sm outline-none transition focus:border-primary/60 focus:bg-white/10"
                  placeholder="you@email.com" />
              </div>
            </div>
            <div>
              <label className="text-xs text-muted-foreground" htmlFor="subject">Subject</label>
              <input id="subject" name="subject" maxLength={150}
                className="mt-1.5 w-full rounded-xl border border-white/10 bg-white/5 px-4 py-3 text-sm outline-none transition focus:border-primary/60 focus:bg-white/10"
                placeholder="What's it about?" />
            </div>
            <div>
              <label className="text-xs text-muted-foreground" htmlFor="message">Message</label>
              <textarea id="message" name="message" rows={5} required maxLength={1000}
                className="mt-1.5 w-full resize-none rounded-xl border border-white/10 bg-white/5 px-4 py-3 text-sm outline-none transition focus:border-primary/60 focus:bg-white/10"
                placeholder="Tell me about your project, timeline, and goals." />
            </div>
            <Button type="submit" disabled={sending}
              className="w-full rounded-xl bg-gradient-to-r from-primary to-accent py-6 text-base font-semibold text-primary-foreground shadow-[var(--shadow-glow)] transition-transform hover:scale-[1.01]">
              {sending ? "Sending..." : (<>Send Message <Send className="ml-2 h-4 w-4" /></>)}
            </Button>
          </form>
        </div>
      </div>
    </section>
  );
}

const SOCIALS = [
  { label: "LinkedIn", icon: Linkedin, href: "https://www.linkedin.com/in/gunackd/" },
  { label: "GitHub", icon: Github, href: "https://github.com/Gunackd" },
  { label: "Behance", icon: Briefcase, href: "https://www.behance.net/gunackd" },
  { label: "Dribbble", icon: Dribbble, href: "https://dribbble.com/Gunackd" },
  { label: "Instagram", icon: Instagram, href: "https://www.instagram.com/guna_ckd/" },
];

function Footer() {
  return (
    <footer className="relative border-t border-white/5 py-12">
      <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-6 px-6 sm:flex-row">
        <div className="flex items-center gap-2 font-display font-bold">
          <span className="grid h-9 w-9 place-items-center rounded-xl bg-gradient-to-br from-primary to-accent text-primary-foreground">G</span>
          Guna R<span className="text-gradient">.</span>
        </div>
        <nav className="flex flex-wrap items-center justify-center gap-6 text-sm text-muted-foreground">
          {NAV.map((n) => <a key={n.href} href={n.href} className="hover:text-foreground transition">{n.label}</a>)}
        </nav>
        <div className="flex gap-2">
          {SOCIALS.map((s) => (
            <a key={s.label} href={s.href} target="_blank" rel="noopener noreferrer" aria-label={s.label}
               className="grid h-9 w-9 place-items-center rounded-lg glass hover:text-accent transition">
              <s.icon className="h-4 w-4" />
            </a>
          ))}
        </div>
      </div>
      <div className="mt-6 text-center text-xs text-muted-foreground">
        © 2026 Guna R. All Rights Reserved. Crafted with care in Madurai.
      </div>
    </footer>
  );
}
