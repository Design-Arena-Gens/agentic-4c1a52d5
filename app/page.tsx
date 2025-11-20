import { ArrowRight, BarChart3, Megaphone, MonitorSmartphone, Rocket, ShieldCheck, Star, Target } from "lucide-react";

const services = [
  {
    title: "Performance Campaigns",
    description:
      "End-to-end campaign management across Google, Meta, and LinkedIn with data-driven optimization.",
    icon: Rocket
  },
  {
    title: "SEO & Organic Growth",
    description:
      "Full-stack SEO including technical audits, content strategy, and authority building for sustainable growth.",
    icon: Target
  },
  {
    title: "Brand Storytelling",
    description:
      "Premium creatives, conversion-focused landing pages, and persuasive copy that converts curiosity into trust.",
    icon: Megaphone
  },
  {
    title: "Marketing Automation",
    description:
      "HubSpot, Zapier, and custom automation journeys that nurture leads and maximize lifetime value.",
    icon: MonitorSmartphone
  },
  {
    title: "Analytics & Attribution",
    description:
      "Advanced tracking setups, dashboards, and conversion modelling to clarify your ROI picture.",
    icon: BarChart3
  },
  {
    title: "Reputation & Trust",
    description:
      "Review funnels, social proof engineering, and brand listening to elevate credibility across channels.",
    icon: ShieldCheck
  }
];

const testimonials = [
  {
    quote:
      "Kishan transformed our inbound pipeline in just 90 days. We grew revenue 2.4x while lowering acquisition costs by 37%.",
    name: "Arnav Raj",
    role: "Founder, StellarGrowth"
  },
  {
    quote:
      "From strategy to execution, the experience is seamless. Kishan understands exactly how to position and scale ambitious brands.",
    name: "Sanjana Gupta",
    role: "CMO, NovaLabs"
  },
  {
    quote:
      "We finally have a marketing partner who blends creativity with hard numbers. The dashboards and insights are game-changing.",
    name: "Ryan Matthews",
    role: "Head of Growth, Apexly"
  }
];

const stats = [
  { value: "9+", label: "Years in growth marketing" },
  { value: "140%", label: "Average ROI uplift" },
  { value: "120+", label: "Campaigns brought to profitability" },
  { value: "3.2M", label: "Ad spend managed (USD)" }
];

export default function Home() {
  return (
    <main className="relative overflow-hidden">
      <div className="pointer-events-none absolute inset-0 -z-10 bg-gradient-radial opacity-80" />
      <header className="relative border-b border-white/10 bg-slate-950/90 backdrop-blur">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-6 py-6">
          <div className="flex items-center gap-6">
            <div className="flex h-12 w-12 items-center justify-center rounded-full bg-gradient-linear text-xl font-semibold text-white shadow-glow">
              KK
            </div>
            <div>
              <p className="text-xs uppercase tracking-[0.3em] text-white/60">Kishan Kumar Yadav</p>
              <p className="font-display text-xl text-white">Digital Marketing Architect</p>
            </div>
          </div>
          <a
            href="#contact"
            className="hidden items-center gap-2 rounded-full border border-white/20 bg-white/10 px-5 py-2 text-sm font-medium text-white transition hover:border-primary-400/80 hover:bg-primary-500/20 lg:flex"
          >
            Book Strategy Call
            <ArrowRight className="h-4 w-4" />
          </a>
        </div>
      </header>

      <section className="relative mx-auto flex max-w-6xl flex-col-reverse items-center gap-12 px-6 pb-24 pt-16 lg:flex-row lg:items-start lg:pt-28">
        <div className="max-w-2xl">
          <span className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/10 px-4 py-2 text-xs uppercase tracking-[0.3em] text-white/70">
            Precision Meets Performance
          </span>
          <h1 className="mt-6 font-display text-4xl leading-tight text-white sm:text-5xl lg:text-6xl">
            Elevate Your Brand with Full-Funnel Digital Marketing That Converts.
          </h1>
          <p className="mt-6 max-w-xl text-lg text-white/70">
            I&apos;m Kishan Kumar Yadav, and I help bold businesses become market leaders by blending data, design, and
            relentless optimization. From awareness to retention, we build experiences that win attention and drive
            measurable outcomes.
          </p>
          <div className="mt-8 flex flex-col gap-4 sm:flex-row">
            <a
              href="#contact"
              className="flex items-center justify-center gap-2 rounded-full bg-primary-500 px-6 py-3 text-sm font-semibold uppercase tracking-[0.2em] text-white shadow-glow transition hover:bg-primary-400"
            >
              Start Your Growth Sprint
              <ArrowRight className="h-4 w-4" />
            </a>
            <a
              href="#services"
              className="flex items-center justify-center gap-2 rounded-full border border-white/20 px-6 py-3 text-sm font-semibold uppercase tracking-[0.2em] text-white/80 transition hover:border-primary-300/80 hover:text-white"
            >
              Explore Services
            </a>
          </div>

          <div className="mt-12 grid gap-6 border-t border-white/10 pt-8 sm:grid-cols-2">
            {stats.map((stat) => (
              <div key={stat.label} className="rounded-3xl border border-white/10 bg-white/5 px-6 py-5">
                <p className="text-3xl font-semibold text-white">{stat.value}</p>
                <p className="mt-2 text-sm text-white/60">{stat.label}</p>
              </div>
            ))}
          </div>
        </div>
        <div className="relative flex w-full max-w-md items-center justify-center">
          <div className="absolute inset-0 -z-10 rounded-full bg-gradient-linear opacity-60 blur-3xl" />
          <div className="aspect-square w-full max-w-md rounded-[36px] border border-white/10 bg-slate-900/70 p-8 shadow-2xl shadow-primary-900/40 backdrop-blur-md">
            <div className="flex h-full flex-col justify-between rounded-[28px] border border-white/10 bg-slate-950/80 p-6">
              <div>
                <p className="text-xs uppercase tracking-[0.3em] text-primary-200/80">Signature Framework</p>
                <h2 className="mt-3 font-display text-2xl text-white">Conversion Velocity System™</h2>
                <p className="mt-4 text-sm text-white/70">
                  Proprietary methodology aligning audience intelligence, creative experimentation, and sales enablement
                  for aggressive growth targets.
                </p>
              </div>
              <ul className="space-y-3 text-sm text-white/70">
                <li className="flex items-center gap-3">
                  <Star className="h-4 w-4 text-accent" />
                  Evidence-backed roadmaps delivered within 10 business days.
                </li>
                <li className="flex items-center gap-3">
                  <Star className="h-4 w-4 text-accent" />
                  Weekly growth experiments centered on measurable hypotheses.
                </li>
                <li className="flex items-center gap-3">
                  <Star className="h-4 w-4 text-accent" />
                  Comprehensive reporting stack across paid and organic touchpoints.
                </li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      <section id="services" className="bg-slate-950 py-24">
        <div className="mx-auto max-w-6xl px-6">
          <div className="flex flex-col items-start justify-between gap-6 md:flex-row md:items-center">
            <div>
              <p className="text-xs uppercase tracking-[0.3em] text-primary-200/80">What We Tackle</p>
              <h2 className="mt-3 font-display text-3xl text-white sm:text-4xl">Full-spectrum digital marketing services</h2>
            </div>
            <p className="max-w-xl text-sm text-white/70">
              Every engagement is bespoke. Together, we blend paid media, organic growth, content, automation, and
              analytics into one cohesive growth engine engineered for results.
            </p>
          </div>

          <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {services.map((service) => (
              <div
                key={service.title}
                className="group relative overflow-hidden rounded-3xl border border-white/10 bg-gradient-to-br from-slate-900/90 via-slate-900/40 to-primary-900/30 p-6 transition hover:-translate-y-1 hover:border-primary-400/50 hover:shadow-glow"
              >
                <div className="absolute right-6 top-6 h-12 w-12 rounded-full bg-white/10 blur-2xl transition group-hover:bg-primary-500/40" />
                <service.icon className="h-10 w-10 text-accent" />
                <h3 className="mt-6 text-xl font-semibold text-white">{service.title}</h3>
                <p className="mt-3 text-sm text-white/70">{service.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="relative bg-slate-950 py-24">
        <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-white/20 to-transparent" />
        <div className="mx-auto grid max-w-6xl items-center gap-16 px-6 lg:grid-cols-2">
          <div className="rounded-[36px] border border-white/10 bg-white/5 p-1">
            <div className="relative h-full rounded-[30px] border border-white/10 bg-slate-950 px-8 py-10">
              <div className="absolute -top-5 left-10 rounded-full border border-white/10 bg-primary-500 px-4 py-2 text-xs uppercase tracking-[0.3em] text-white">
                The Process
              </div>
              <ol className="mt-4 space-y-8">
                {[
                  {
                    title: "Growth Intelligence Deep-Dive",
                    text: "Stakeholder interviews, analytics audit, and customer insight mining to identify the most profitable opportunities."
                  },
                  {
                    title: "Strategy Blueprint & Roadmap",
                    text: "Prioritized action plan aligned with quarterly objectives and channel mix tailored to your growth stage."
                  },
                  {
                    title: "Execution Sprints & Experimentation",
                    text: "Rapid creative testing, landing page optimization, and automation builds with weekly iteration cycles."
                  },
                  {
                    title: "Scale & Sustain",
                    text: "Performance scaling, retention journeys, and continuous improvement fueled by transparent reporting."
                  }
                ].map((item, index) => (
                  <li key={item.title} className="flex gap-4">
                    <span className="flex h-12 w-12 items-center justify-center rounded-full border border-primary-400/60 bg-primary-500/20 text-lg font-semibold text-primary-100">
                      {index + 1}
                    </span>
                    <div>
                      <h3 className="text-lg font-semibold text-white">{item.title}</h3>
                      <p className="mt-2 text-sm text-white/70">{item.text}</p>
                    </div>
                  </li>
                ))}
              </ol>
            </div>
          </div>

          <div>
            <p className="text-xs uppercase tracking-[0.3em] text-primary-200/80">Why brands choose Kishan</p>
            <h2 className="mt-3 font-display text-3xl text-white sm:text-4xl">Strategy-first. Results-obsessed.</h2>
            <p className="mt-6 text-sm text-white/70">
              You need growth that scales predictably. I bring an operator mindset honed across SaaS, eCommerce, and
              enterprise services. Every channel works in concert to move the metrics that matter most to your business.
            </p>
            <div className="mt-10 grid gap-6 sm:grid-cols-2">
              <div className="rounded-3xl border border-white/10 bg-white/5 p-6">
                <h3 className="text-lg font-semibold text-white">Holistic Funnel Visibility</h3>
                <p className="mt-3 text-sm text-white/70">
                  Unified dashboards and clean attribution ensure confident decisions whether you&apos;re scaling spend
                  or optimizing LTV.
                </p>
              </div>
              <div className="rounded-3xl border border-white/10 bg-white/5 p-6">
                <h3 className="text-lg font-semibold text-white">Creation Meets Conversion</h3>
                <p className="mt-3 text-sm text-white/70">
                  Studio-grade design, crisp narrative, and persuasive UX built to make every interaction unforgettable.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="bg-slate-950 py-24">
        <div className="mx-auto max-w-6xl px-6">
          <div className="flex flex-col gap-12 lg:flex-row">
            <div className="lg:w-1/3">
              <p className="text-xs uppercase tracking-[0.3em] text-primary-200/80">Voices Of Growth</p>
              <h2 className="mt-3 font-display text-3xl text-white sm:text-4xl">
                Trusted by founders, CMOs, and revenue leaders.
              </h2>
              <p className="mt-6 text-sm text-white/70">
                These partnerships are built on clarity, velocity, and bold creative that cuts through the noise.
              </p>
            </div>
            <div className="grid flex-1 gap-6 sm:grid-cols-2">
              {testimonials.map((testimonial) => (
                <blockquote
                  key={testimonial.name}
                  className="flex h-full flex-col justify-between rounded-3xl border border-white/10 bg-white/5 p-6"
                >
                  <p className="text-sm text-white/80">&ldquo;{testimonial.quote}&rdquo;</p>
                  <footer className="mt-6">
                    <p className="font-semibold text-white">{testimonial.name}</p>
                    <p className="text-xs uppercase tracking-[0.2em] text-white/50">{testimonial.role}</p>
                  </footer>
                </blockquote>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="relative overflow-hidden border-y border-white/10 bg-white/5 py-24">
        <div className="absolute inset-0 -z-10 bg-gradient-to-br from-primary-500/20 via-slate-950 to-slate-950" />
        <div className="mx-auto max-w-5xl px-6 text-center">
          <p className="text-xs uppercase tracking-[0.3em] text-white/70">Signature Differentiators</p>
          <h2 className="mt-4 font-display text-3xl text-white sm:text-4xl">
            From first impression to long-term loyalty, every step is architected with intent.
          </h2>
          <div className="mt-12 grid gap-6 sm:grid-cols-2">
            {[
              {
                title: "Integrated Ecosystems",
                text: "Your CRM, ad stack, analytics, and content all talk to each other for unified intelligence."
              },
              {
                title: "White-Glove Partnership",
                text: "Direct access, proactive communication, and a fractional CMO mindset woven into every sprint."
              },
              {
                title: "Relentless Experimentation",
                text: "Hypothesis-driven testing cadence across ads, landing pages, automations, and messaging."
              },
              {
                title: "Sustainable Scale",
                text: "Systems built to compound wins, nurture community, and expand market share with confidence."
              }
            ].map((item) => (
              <div key={item.title} className="rounded-3xl border border-white/10 bg-slate-950/70 p-6">
                <h3 className="text-lg font-semibold text-white">{item.title}</h3>
                <p className="mt-3 text-sm text-white/70">{item.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section id="contact" className="bg-slate-950 py-24">
        <div className="mx-auto max-w-5xl px-6 text-center">
          <p className="text-xs uppercase tracking-[0.3em] text-primary-200/80">Let&apos;s Build Momentum</p>
          <h2 className="mt-3 font-display text-3xl text-white sm:text-4xl">
            Ready to engineer your next growth chapter?
          </h2>
          <p className="mt-6 text-sm text-white/70">
            Share a brief about your goals and current challenges. I&apos;ll respond within 24 hours with next steps for
            a clarity call.
          </p>
          <form className="mx-auto mt-10 grid max-w-3xl gap-4 text-left">
            <div className="grid gap-4 sm:grid-cols-2">
              <div>
                <label className="text-xs uppercase tracking-[0.2em] text-white/60">Full Name</label>
                <input
                  type="text"
                  placeholder="Your Name"
                  className="mt-2 w-full rounded-2xl border border-white/10 bg-white/5 px-4 py-3 text-sm text-white placeholder:text-white/30 focus:border-primary-400 focus:outline-none"
                />
              </div>
              <div>
                <label className="text-xs uppercase tracking-[0.2em] text-white/60">Email</label>
                <input
                  type="email"
                  placeholder="you@company.com"
                  className="mt-2 w-full rounded-2xl border border-white/10 bg-white/5 px-4 py-3 text-sm text-white placeholder:text-white/30 focus:border-primary-400 focus:outline-none"
                />
              </div>
            </div>
            <div className="grid gap-4 sm:grid-cols-2">
              <div>
                <label className="text-xs uppercase tracking-[0.2em] text-white/60">Company</label>
                <input
                  type="text"
                  placeholder="Brand / Organization"
                  className="mt-2 w-full rounded-2xl border border-white/10 bg-white/5 px-4 py-3 text-sm text-white placeholder:text-white/30 focus:border-primary-400 focus:outline-none"
                />
              </div>
              <div>
                <label className="text-xs uppercase tracking-[0.2em] text-white/60">Monthly Ad Spend</label>
                <select className="mt-2 w-full rounded-2xl border border-white/10 bg-white/5 px-4 py-3 text-sm text-white focus:border-primary-400 focus:outline-none">
                  <option className="bg-slate-900 text-white">Under $5k</option>
                  <option className="bg-slate-900 text-white">$5k - $20k</option>
                  <option className="bg-slate-900 text-white">$20k - $50k</option>
                  <option className="bg-slate-900 text-white">$50k+</option>
                </select>
              </div>
            </div>
            <div>
              <label className="text-xs uppercase tracking-[0.2em] text-white/60">Primary Goal</label>
              <textarea
                rows={4}
                placeholder="Tell me about your growth targets and current obstacles..."
                className="mt-2 w-full rounded-2xl border border-white/10 bg-white/5 px-4 py-3 text-sm text-white placeholder:text-white/30 focus:border-primary-400 focus:outline-none"
              />
            </div>
            <button
              type="submit"
              className="mt-4 inline-flex items-center justify-center gap-2 rounded-full bg-primary-500 px-6 py-3 text-sm font-semibold uppercase tracking-[0.2em] text-white shadow-glow transition hover:bg-primary-400"
            >
              Book Your Strategy Session
            </button>
          </form>
        </div>
      </section>

      <footer className="border-t border-white/10 bg-slate-950/90 py-12">
        <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-6 px-6 text-center sm:flex-row sm:text-left">
          <div>
            <p className="text-xs uppercase tracking-[0.3em] text-white/50">Kishan Kumar Yadav</p>
            <p className="mt-1 text-sm text-white/70">Fractional CMO & Growth Accelerator</p>
          </div>
          <p className="text-xs text-white/40">© {new Date().getFullYear()} All rights reserved. Built for ambitious brands.</p>
          <a href="mailto:hello@kishanyadav.com" className="text-sm text-primary-200 transition hover:text-primary-100">
            hello@kishanyadav.com
          </a>
        </div>
      </footer>
    </main>
  );
}
