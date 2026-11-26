import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight, Mail, Code2, Braces, Database, Rocket } from "lucide-react";
import { Reveal } from "@/components/Reveal";
import { Button } from "@/components/ui/button";
import { SkillsGrid } from "@/components/Skills";
import { site, projects } from "@/lib/site";
import { CountUp } from "@/components/CountUp";
import heroImg from "@/assets/hero-team.jpg";
import imgWork from "@/assets/people-working.jpg";
import imgLearn from "@/assets/people-learning.jpg";
import imgCode from "@/assets/people-coding.jpg";
import imgOpp from "@/assets/people-opportunity.jpg";

const gallery = [
  { src: imgWork, alt: "People working together" },
  { src: imgLearn, alt: "Newcomers learning" },
  { src: imgCode, alt: "Developer coding" },
  { src: imgOpp, alt: "Job opportunity" },
];

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: `${site.name} — ${site.role}` },
      { name: "description", content: site.tagline },
      { property: "og:title", content: `${site.name} — ${site.role}` },
      { property: "og:description", content: site.tagline },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Index,
});

function Index() {
  return (
    <>
      <section className="relative isolate overflow-hidden">
        <img src={heroImg} alt="Diverse professionals working together" width={1920} height={1088} className="animate-hero-zoom absolute inset-0 -z-20 h-full w-full object-cover" />
        <div className="bg-hero-overlay absolute inset-0 -z-10" />
        <div className="pointer-events-none absolute inset-y-0 right-0 hidden w-1/3 lg:block">
          {[
            { I: Code2, c: "top-24 right-24" },
            { I: Braces, c: "top-56 right-64 [animation-delay:-2s]" },
            { I: Database, c: "bottom-40 right-16 [animation-delay:-4s]" },
            { I: Rocket, c: "bottom-24 right-56 [animation-delay:-3s]" },
          ].map(({ I, c }, i) => (
            <div key={i} className={`animate-float absolute rounded-2xl border border-primary-foreground/20 bg-primary-foreground/10 p-4 text-primary-foreground shadow-lg backdrop-blur ${c}`}>
              <I className="h-8 w-8" />
            </div>
          ))}
        </div>
        <div className="relative mx-auto flex min-h-[78vh] max-w-6xl flex-col justify-center px-5 py-20 text-primary-foreground md:py-32">
          <p className="animate-fade-up font-mono text-sm text-accent">{"<hello world />"}</p>
          <h1 className="animate-fade-up [animation-delay:120ms] mt-4 max-w-3xl text-4xl font-bold leading-tight sm:text-5xl md:text-6xl">
            Welcome to {site.name}.<br />
            <span className="text-accent">{site.role}</span> building software that opens doors.
          </h1>
          <p className="animate-fade-up [animation-delay:240ms] mt-6 max-w-2xl text-base text-primary-foreground/85 sm:text-lg">{site.tagline}</p>
          <div className="animate-fade-up [animation-delay:360ms] mt-8 flex flex-wrap gap-3">
            <Button asChild size="lg">
              <Link to="/projects" className="group shadow-lg shadow-primary/30">View my work <ArrowRight className="transition-transform group-hover:translate-x-1" /></Link>
            </Button>
            <Button asChild size="lg" variant="outline" className="border-primary-foreground/40 bg-primary-foreground/10 text-primary-foreground backdrop-blur hover:bg-primary-foreground hover:text-navy">
              <Link to="/contact"><Mail /> Get in touch</Link>
            </Button>
          </div>
        </div>
      </section>

      <section className="bg-navy text-primary-foreground">
        <div className="mx-auto grid max-w-6xl gap-6 px-5 py-16 sm:grid-cols-3">
          {[
            { n: 500, s: "+", l: "Skills verified" },
            { n: 120, s: "+", l: "Newcomers supported" },
            { n: 3, s: "", l: "SDGs · SDG 4 · SDG 8 · SDG 10" },
          ].map((x, i) => (
            <Reveal key={x.l} delay={i * 120}>
              <div className="card-lift rounded-2xl border border-primary-foreground/15 bg-primary-foreground/5 p-6 text-center">
                <p className="font-display text-5xl font-bold text-accent"><CountUp to={x.n} />{x.s}</p>
                <p className="mt-2 text-sm text-primary-foreground/80">{x.l}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-5 py-20">
        <div className="mb-8 flex items-end justify-between">
          <h2 className="text-3xl font-bold">Core skills</h2>
          <Link to="/skills" className="text-sm font-medium text-primary">All skills →</Link>
        </div>
        <SkillsGrid limit={8} />
      </section>

      <section className="mx-auto max-w-6xl px-5 pb-24">
        <div className="mb-8 flex items-end justify-between">
          <h2 className="text-3xl font-bold">Featured projects</h2>
          <Link to="/projects" className="text-sm font-medium text-primary">All projects →</Link>
        </div>
        <div className="grid gap-5 md:grid-cols-3">
          {projects.slice(0, 3).map((p, i) => (
            <Reveal key={p.title} delay={i * 120}>
            <div className="animate-float-soft h-full [animation-duration:9s]" style={{ animationDelay: `${-i * 2}s` }}>
            <article className="card-lift glow-border h-full rounded-xl border border-border bg-card p-6">
              <p className="font-mono text-xs text-primary">{p.tag}</p>
              <h3 className="mt-2 text-xl font-bold">{p.title}</h3>
              <p className="mt-2 text-sm text-muted-foreground">{p.desc}</p>
            </article>
            </div>
            </Reveal>
          ))}
        </div>
      </section>

      <section className="bg-secondary py-20">
        <div className="mx-auto max-w-6xl px-5">
          <Reveal><h2 className="mb-8 text-3xl font-bold">People. Skills. Opportunity.</h2></Reveal>
          <div className="grid grid-cols-2 gap-4 md:grid-cols-4">
            {gallery.map((g, i) => (
              <Reveal key={g.alt} delay={i * 100}>
                <figure className="group card-lift overflow-hidden rounded-2xl">
                  <img src={g.src} alt={g.alt} loading="lazy" width={816} height={816} className="aspect-square w-full object-cover transition-transform duration-700 group-hover:scale-110" />
                </figure>
              </Reveal>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
