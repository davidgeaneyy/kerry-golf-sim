import { createFileRoute } from "@tanstack/react-router";
import { useEffect, useRef, useState, type ReactNode } from "react";
import { BarChart3, Globe, Menu, Users, X, type LucideIcon } from "lucide-react";
import trackmanUnit from "@/assets/trackman-unit.jpg";
import simulatorBay from "@/assets/simulator-bay.jpg";
import golferSim from "@/assets/golfer-simulator.jpg";
import { RevealOnScroll } from "@/hooks/use-reveal-on-scroll";

export const Route = createFileRoute("/")({
  component: Index,
});

function CtaPlaceholder({
  children,
  className = "btn-primary",
}: {
  children: ReactNode;
  className?: string;
}) {
  return (
    <button type="button" className={className}>
      {children}
    </button>
  );
}

function CursorDot() {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    let x = window.innerWidth / 2, y = window.innerHeight / 2;
    let tx = x, ty = y;
    const onMove = (e: MouseEvent) => { tx = e.clientX; ty = e.clientY; };
    const onOver = (e: MouseEvent) => {
      const t = e.target as HTMLElement;
      if (t.closest("a, button, input, textarea, [data-cursor='hover']")) el.classList.add("is-hover");
      else el.classList.remove("is-hover");
    };
    let raf = 0;
    const tick = () => {
      x += (tx - x) * 0.22;
      y += (ty - y) * 0.22;
      el.style.transform = `translate(${x}px, ${y}px) translate(-50%, -50%)`;
      raf = requestAnimationFrame(tick);
    };
    window.addEventListener("mousemove", onMove);
    window.addEventListener("mouseover", onOver);
    raf = requestAnimationFrame(tick);
    return () => {
      window.removeEventListener("mousemove", onMove);
      window.removeEventListener("mouseover", onOver);
      cancelAnimationFrame(raf);
    };
  }, []);
  return <div ref={ref} className="cursor-dot" aria-hidden />;
}

function FeatureIcon({ icon: Icon }: { icon: LucideIcon }) {
  return (
    <div className="feature-icon" aria-hidden>
      <Icon className="w-6 h-6" strokeWidth={1.75} />
    </div>
  );
}

function Nav() {
  const [menuOpen, setMenuOpen] = useState(false);
  const links = [
    ["Home", "#top"],
    ["About", "#about"],
    ["Bays", "#bays"],
    ["Pricing", "#pricing"],
    ["Memberships", "#memberships"],
    ["Contact", "#contact"],
  ];

  useEffect(() => {
    document.body.style.overflow = menuOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [menuOpen]);

  const closeMenu = () => setMenuOpen(false);

  return (
    <header className="fixed top-0 inset-x-0 z-50 backdrop-blur-md bg-background/70 border-b border-border/50">
      <div className="container-x flex items-center justify-between gap-3 h-14 sm:h-16 min-w-0">
        <a href="#top" className="flex items-center gap-1.5 sm:gap-2 font-display font-bold tracking-[0.15em] sm:tracking-[0.25em] text-base sm:text-lg shrink-0">
          FLYTE
          <span className="hidden min-[480px]:inline font-mono text-[9px] sm:text-[10px] tracking-widest text-primary border border-primary/40 px-1 sm:px-1.5 py-0.5 rounded-sm">
            TRACKMAN
          </span>
        </a>
        <nav className="hidden lg:flex items-center gap-6 xl:gap-8 text-sm text-muted-foreground">
          {links.map(([l, h]) => (
            <a key={l} href={h} className="link-underline hover:text-foreground transition-colors whitespace-nowrap">{l}</a>
          ))}
        </nav>
        <div className="flex items-center gap-2 sm:gap-3 shrink-0">
          <CtaPlaceholder className="btn-primary whitespace-nowrap">
            <span className="hidden sm:inline">Book a Bay →</span>
            <span className="sm:hidden">Book →</span>
          </CtaPlaceholder>
          <button
            type="button"
            className="lg:hidden inline-flex items-center justify-center w-10 h-10 rounded border border-border text-foreground hover:border-primary/60 transition-colors"
            aria-label={menuOpen ? "Close menu" : "Open menu"}
            aria-expanded={menuOpen}
            onClick={() => setMenuOpen((open) => !open)}
          >
            {menuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {menuOpen && (
        <nav className="mobile-nav-panel lg:hidden" aria-label="Mobile navigation">
          {links.map(([l, h]) => (
            <a key={l} href={h} className="mobile-nav-link" onClick={closeMenu}>
              {l}
            </a>
          ))}
          <div className="pt-6">
            <CtaPlaceholder className="btn-primary w-full">Book a Bay →</CtaPlaceholder>
          </div>
        </nav>
      )}
    </header>
  );
}

function SocialProofBanner() {
  const stats = [
    ["5", "TrackMan Bays"],
    ["400+", "Virtual Courses"],
    ["40+", "Data Points"],
    ["7", "Days a Week"],
  ] as const;

  return (
    <div className="social-proof-banner relative z-10 mt-auto">
      <div className="social-proof-grid">
        {stats.map(([n, l], i) => (
          <RevealOnScroll key={l} delay={i * 90} className="social-proof-stat">
            <div className="social-proof-stat-value">{n}</div>
            <div className="social-proof-stat-label">{l}</div>
          </RevealOnScroll>
        ))}
        <RevealOnScroll delay={360} className="social-proof-partner">
          <span className="social-proof-badge">Official Partner</span>
          <span className="social-proof-powered">Powered by TrackMan</span>
        </RevealOnScroll>
      </div>
    </div>
  );
}

function Hero() {
  return (
    <section id="top" className="relative min-h-[100dvh] flex flex-col overflow-hidden pt-14 sm:pt-16">
      <img
        src={trackmanUnit}
        alt="TrackMan iO simulator unit at Flyte Golf Kerry"
        className="absolute inset-0 w-full h-full object-cover opacity-40"
      />
      <div className="absolute inset-0 bg-gradient-to-b from-background/60 via-background/40 to-background" />
      <div className="absolute inset-x-0 top-1/3 h-px bg-gradient-to-r from-transparent via-primary to-transparent opacity-70" />

      <div className="container-x relative z-10 flex-1 flex flex-col items-center justify-center py-12 sm:py-16 lg:py-24 text-center">
        <RevealOnScroll>
          <div className="inline-flex max-w-full items-center justify-center gap-2 sm:gap-3 font-mono text-[9px] sm:text-[11px] tracking-[0.12em] sm:tracking-[0.3em] text-primary/90 border border-primary/30 rounded-full px-3 sm:px-4 py-1.5 mb-6 sm:mb-10">
            <span className="hidden sm:inline">POWERED BY TRACKMAN iO · 5 BAYS · KERRY</span>
            <span className="sm:hidden">TRACKMAN iO · 5 BAYS · KERRY</span>
          </div>
        </RevealOnScroll>
        <RevealOnScroll delay={80}>
          <h1 className="heading-hero font-bold max-w-5xl mx-auto px-1">
            Kerry's Perfect Indoor Golf Experience{" "}
            <span className="text-primary italic font-medium">Powered by TrackMan.</span>
          </h1>
        </RevealOnScroll>
        <RevealOnScroll delay={160}>
          <p className="mt-5 sm:mt-8 body-lg text-muted-foreground max-w-2xl mx-auto px-1">
            Tour-grade TrackMan iO technology. 400+ world-famous courses, real-time data on every shot.
            Kerry's only dedicated 5-bay golf simulator — open 7 days a week.
          </p>
        </RevealOnScroll>
        <RevealOnScroll delay={240}>
          <div className="mt-8 sm:mt-10 flex flex-col sm:flex-row flex-wrap gap-3 sm:gap-4 justify-center w-full max-w-sm sm:max-w-none mx-auto px-2">
            <CtaPlaceholder className="btn-primary w-full sm:w-auto">Book a Bay →</CtaPlaceholder>
            <a href="#about" className="btn-ghost w-full sm:w-auto">Discover More</a>
          </div>
        </RevealOnScroll>
      </div>

      <SocialProofBanner />
    </section>
  );
}

function About() {
  const features = [
    { icon: Globe, title: "Play", desc: "400+ world-famous courses — from Augusta to Ballybunion. Driving range, skills challenges, and multiplayer matches." },
    { icon: BarChart3, title: "Improve", desc: "40+ data points per shot. Club path, face angle, ball speed, spin rate — the same feedback the pros get on tour, in your hands." },
    { icon: Users, title: "Socialise", desc: "Book one bay or the whole venue. Corporate days, birthday parties, stag dos — Flyte Golf makes every occasion unforgettable." },
  ] as const;

  return (
    <section id="about" className="section-y border-t border-border">
      <div className="container-x text-center max-w-3xl">
        <RevealOnScroll>
          <div className="eyebrow mb-3 sm:mb-4">Kerry's Premier Golf Venue</div>
          <h2 className="heading-section font-bold">
            Kerry's 5 Bay Golf Simulator. <span className="text-primary italic font-medium">No Compromise.</span>
          </h2>
          <p className="mt-4 sm:mt-6 body-lg text-muted-foreground">
            Flyte is Kerry's only dedicated 5-bay indoor golf simulator — tour-grade TrackMan technology, and no tee time restrictions.
            Whether you're a scratch golfer obsessing over launch angle or a complete beginner hitting St Andrews on a Tuesday evening,
            there's a bay with your name on it.
          </p>
          <CtaPlaceholder className="btn-primary mt-6 sm:mt-8">Book a Bay →</CtaPlaceholder>
        </RevealOnScroll>
      </div>

      <div className="container-x mt-12 sm:mt-16 lg:mt-20 grid sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6">
        {features.map(({ icon, title, desc }, i) => (
          <RevealOnScroll key={title} delay={i * 100}>
            <div className="group bg-surface border border-border rounded-lg p-6 sm:p-8 hover:border-primary/60 hover:-translate-y-1 transition-all duration-500 h-full">
              <FeatureIcon icon={icon} />
              <h3 className="mt-5 sm:mt-6 text-xl sm:text-2xl font-semibold">{title}</h3>
              <p className="mt-2 sm:mt-3 text-sm sm:text-base text-muted-foreground">{desc}</p>
            </div>
          </RevealOnScroll>
        ))}
      </div>
    </section>
  );
}

function Technology() {
  const cards = [
    { n: "01", img: trackmanUnit, title: "Track It All", body: "Club speed, face angle, attack angle, spin loft, ball speed, launch angle, spin rate — 40+ parameters on every single shot, displayed in real time." },
    { n: "02", img: simulatorBay, title: "Full-Flight Tracking", body: "Optical systems capture data for a fraction of a second. TrackMan's dual Doppler radar tracks the full ball flight — typically six seconds of continuous data per shot." },
    { n: "03", img: golferSim, title: "Accuracy Matters", body: "The world's top coaches, tour players, and equipment manufacturers choose TrackMan for one reason: it delivers the most accurate data available. No exceptions." },
  ];
  return (
    <section className="section-y bg-surface border-y border-border">
      <div className="container-x">
        <RevealOnScroll>
          <div className="max-w-3xl">
            <div className="eyebrow mb-4">TrackMan Technology</div>
            <h2 className="heading-section font-bold">
              The Technology Tour Pros <span className="text-primary italic font-medium">Trust.</span>
            </h2>
            <p className="mt-6 body-lg text-muted-foreground">
              TrackMan's dual Doppler radar captures every millisecond of club and ball data — from the moment of impact to where the ball lands.
              It's the benchmark used at The Masters, the Ryder Cup, and elite training facilities worldwide.
            </p>
          </div>
        </RevealOnScroll>

        <div className="mt-10 sm:mt-14 lg:mt-16 grid md:grid-cols-3 gap-4 sm:gap-6">
          {cards.map((c, i) => (
            <RevealOnScroll key={c.n} delay={i * 120}>
              <article className="group relative overflow-hidden rounded-lg border border-border bg-background transition-all duration-500 hover:border-primary/60 hover:-translate-y-1 h-full">
              <div className="aspect-[4/3] overflow-hidden">
                <img src={c.img} alt={c.title} loading="lazy" width={800} height={600}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700" />
              </div>
              <div className="p-6">
                <div className="font-mono text-xs tracking-widest text-primary">{c.n} / 03</div>
                <h3 className="mt-3 text-xl font-semibold">{c.title}</h3>
                <p className="mt-2 text-sm text-muted-foreground">{c.body}</p>
              </div>
            </article>
            </RevealOnScroll>
          ))}
        </div>

        <div className="mt-10 sm:mt-14 lg:mt-16 grid grid-cols-2 md:grid-cols-5 gap-3 sm:gap-6 text-center">
          {[["40+", "Data Parameters"], ["6s", "Full Flight"], ["±0.1°", "Accuracy"], ["400+", "Courses"], ["#1", "Tour Tech"]].map(([n, l], i) => (
            <RevealOnScroll key={l} delay={i * 80}>
              <div className="border border-border rounded-lg py-6 transition-colors hover:border-primary/60 h-full">
                <div className="text-2xl sm:text-3xl font-display font-bold text-primary">{n}</div>
                <div className="font-mono text-[10px] uppercase tracking-widest text-muted-foreground mt-2">{l}</div>
              </div>
            </RevealOnScroll>
          ))}
        </div>
      </div>
    </section>
  );
}

function Bays() {
  return (
    <section id="bays" className="section-y">
      <div className="container-x grid lg:grid-cols-2 gap-8 lg:gap-16 items-center">
        <RevealOnScroll>
          <div className="relative rounded-lg overflow-hidden group">
            <img src={golferSim} alt="Golfer using TrackMan simulator at Flyte Golf" loading="lazy" width={1024} height={1024}
              className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105" />
          </div>
        </RevealOnScroll>
        <RevealOnScroll delay={120}>
          <div>
            <div className="eyebrow mb-4">5 Bays — Kerry</div>
            <h2 className="heading-section font-bold">
              Five Bays. <span className="text-primary italic font-medium">One Standard.</span>
            </h2>
            <p className="mt-6 body-lg text-muted-foreground">
              Every bay at Flyte Golf is equipped identically — the same TrackMan unit, the same screen, the same data.
              No premium bay. No budget bay. Just five world-class simulator experiences in the heart of Kerry.
            </p>
            <ul className="mt-8 space-y-3 text-foreground/90">
              {[
                "TrackMan technology in all 5 bays",
                "400+ courses including Irish classics",
                "Driving range & skills games modes",
                "Real-time shot data on every swing",
                "Private bay hire available",
              ].map((i) => (
                <li key={i} className="flex gap-3 items-center">
                  <span className="w-1.5 h-1.5 rounded-full bg-primary" />
                  {i}
                </li>
              ))}
            </ul>
            <CtaPlaceholder className="btn-primary mt-8">Book a Bay →</CtaPlaceholder>
          </div>
        </RevealOnScroll>
      </div>
    </section>
  );
}

function Pricing() {
  const tiers = [
    { time: "30 Minutes", price: "€30", name: "Quick Hit", desc: "Perfect for a warm-up, a practice drill, or a quick solo session.", features: ["Up to 4 players", "All 400+ courses", "Full TrackMan data", "Driving range mode"] },
    { time: "60 Minutes", price: "€60", name: "Bay Session", desc: "The most popular slot. A full hour to play, practise, or compete.", features: ["Up to 4 players", "All 400+ courses", "Full TrackMan data", "Skills game modes"], popular: true },
    { time: "90 Minutes", price: "€90", name: "Extended Play", desc: "Extra time for a full round simulation or back-to-back rounds.", features: ["Up to 4 players", "All 400+ courses", "Full TrackMan data", "Course play & range"] },
    { time: "120 Minutes", price: "€120", name: "Full Session", desc: "Maximum time for serious play, group fun, or back-to-back rounds.", features: ["Up to 4 players", "All 400+ courses", "Full TrackMan data", "Best value per hour"] },
  ];
  return (
    <section id="pricing" className="section-y bg-surface border-y border-border">
      <div className="container-x">
        <RevealOnScroll>
          <div className="text-center max-w-2xl mx-auto">
            <div className="eyebrow mb-4">Transparent Pricing</div>
            <h2 className="heading-section font-bold">Book Your <span className="text-primary italic font-medium">Bay.</span></h2>
            <p className="mt-6 body-lg text-muted-foreground">
              Per bay, per session at Kerry's only 5-bay TrackMan golf simulator. Bring up to 4 players — the rate stays the same regardless of group size.
            </p>
          </div>
        </RevealOnScroll>

        <div className="mt-10 sm:mt-14 lg:mt-16 grid sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
          {tiers.map((t, i) => (
            <RevealOnScroll key={t.time} delay={i * 100}>
              <div className={`relative rounded-lg border p-6 sm:p-8 flex flex-col transition-all duration-500 hover:-translate-y-2 hover:border-primary/70 h-full ${t.popular ? "border-primary bg-background" : "border-border bg-background"}`}>
              {t.popular && (
                <span className="absolute -top-3 left-6 font-mono text-[10px] tracking-widest bg-primary text-primary-foreground px-2 py-1 rounded">MOST POPULAR</span>
              )}
              <div className="font-mono text-[10px] uppercase tracking-widest text-muted-foreground">{t.time}</div>
              <div className="mt-4 text-4xl sm:text-5xl font-display font-bold">{t.price}</div>
              <div className="mt-2 text-primary font-semibold">{t.name}</div>
              <p className="mt-3 text-sm text-muted-foreground">{t.desc}</p>
              <ul className="mt-6 space-y-2 text-sm">
                {t.features.map((f) => (
                  <li key={f} className="flex gap-2"><span className="text-primary">✓</span>{f}</li>
                ))}
              </ul>
              <CtaPlaceholder className="btn-primary mt-8">Book Now</CtaPlaceholder>
              </div>
            </RevealOnScroll>
          ))}
        </div>
      </div>
    </section>
  );
}

function Memberships() {
  return (
    <section id="memberships" className="section-y">
      <div className="container-x">
        <RevealOnScroll>
          <div className="text-center max-w-2xl mx-auto">
            <div className="eyebrow mb-4">Memberships</div>
            <h2 className="heading-section font-bold">Play <span className="text-primary italic font-medium">Every Day.</span></h2>
            <p className="mt-6 body-lg text-muted-foreground">
              Members get 2 hours every day between 8am–5pm. Two plans, one goal — more golf.
            </p>
          </div>
        </RevealOnScroll>

        <div className="mt-10 sm:mt-14 grid md:grid-cols-2 gap-6 max-w-4xl mx-auto">
          <RevealOnScroll delay={80}>
            <div className="rounded-lg border border-border p-6 sm:p-8 lg:p-10 bg-surface transition-all duration-500 hover:-translate-y-1 hover:border-primary/60 h-full">
              <div className="font-mono text-[10px] uppercase tracking-widest text-muted-foreground">Monthly</div>
              <div className="mt-4 text-4xl sm:text-5xl font-display font-bold">€199<span className="text-base sm:text-lg text-muted-foreground font-normal"> / month</span></div>
              <p className="mt-3 text-muted-foreground">2 hrs daily · 8am–5pm · Cancel anytime</p>
              <CtaPlaceholder className="btn-ghost mt-8">Sign Up →</CtaPlaceholder>
            </div>
          </RevealOnScroll>
          <RevealOnScroll delay={160}>
            <div className="relative rounded-lg border border-primary p-6 sm:p-8 lg:p-10 bg-surface transition-all duration-500 hover:-translate-y-1 h-full">
              <span className="absolute -top-3 left-6 font-mono text-[10px] tracking-widest bg-primary text-primary-foreground px-2 py-1 rounded">BEST VALUE</span>
              <div className="font-mono text-[10px] uppercase tracking-widest text-primary">Annual</div>
              <div className="mt-4 text-4xl sm:text-5xl font-display font-bold">€1,399<span className="text-base sm:text-lg text-muted-foreground font-normal"> / year</span></div>
              <p className="mt-3 text-muted-foreground">Save €989 vs monthly · 2 hrs daily · 8am–5pm</p>
              <CtaPlaceholder className="btn-primary mt-8">Sign Up →</CtaPlaceholder>
            </div>
          </RevealOnScroll>
        </div>
      </div>
    </section>
  );
}

function Groups() {
  return (
    <section className="section-y bg-surface border-y border-border">
      <div className="container-x grid lg:grid-cols-2 gap-8 lg:gap-16 items-center">
        <RevealOnScroll>
          <div>
            <div className="eyebrow mb-4">Group Bookings</div>
            <h2 className="heading-section font-bold">
              Book the Venue. <span className="text-primary italic font-medium">Make It Yours.</span>
            </h2>
            <p className="mt-6 body-lg text-muted-foreground">
              Whether it's a corporate team day, a birthday, a stag do that actually delivers, or a golf society outing —
              Flyte Golf's private hire gives your group exclusive access to all five bays.
            </p>
            <ul className="mt-8 grid sm:grid-cols-2 gap-3 text-foreground/90">
              {["Corporate team-building days", "Birthday & celebrations", "Stag & hen experiences", "Golf society sessions", "Client entertainment", "School & college sports days"].map((i) => (
                <li key={i} className="flex gap-2 items-center text-sm"><span className="w-1.5 h-1.5 rounded-full bg-primary" />{i}</li>
              ))}
            </ul>
            <a href="#contact" className="btn-primary mt-8">Enquire About Events →</a>
          </div>
        </RevealOnScroll>
        <RevealOnScroll delay={120}>
          <div className="relative rounded-lg overflow-hidden border border-border group">
            <img src={simulatorBay} alt="Group event at Flyte Golf Kerry indoor simulator" loading="lazy" width={1024} height={1024}
              className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105" />
            <div className="absolute inset-0 bg-gradient-to-t from-background via-transparent" />
            <div className="absolute bottom-0 p-4 sm:p-6">
              <div className="font-mono text-primary text-[10px] sm:text-xs tracking-widest font-bold">UP TO 20 GUESTS</div>
              <div className="text-base sm:text-lg mt-1">Full venue hire, all 5 bays. Custom formats available.</div>
            </div>
          </div>
        </RevealOnScroll>
      </div>
    </section>
  );
}

function Testimonials() {
  const items = [
    { q: "Finally something for Kerry golfers that isn't a rain-soaked round in October. Five TrackMan bays right here in Kerry — this is exactly what we've been missing for years.", i: "CM", n: "Ciarán M.", r: "Member · Handicap 11" },
    { q: "Used TrackMan before at a one-bay venue up in Dublin. The data genuinely changed how I practise. Having five bays in Kerry is going to be a game-changer.", i: "SF", n: "Sinéad F.", r: "Member · Handicap 22" },
    { q: "Signed up for the membership straight away. Priority booking and 2 hours a day — no brainer for anyone who plays regularly. Best value in Kerry by a mile.", i: "DO", n: "Darragh O'C.", r: "Member · Handicap 6" },
  ];
  return (
    <section className="section-y">
      <div className="container-x">
        <RevealOnScroll>
          <div className="text-center max-w-2xl mx-auto">
            <div className="eyebrow mb-4">Early Feedback</div>
            <h2 className="heading-section font-bold">Kerry Golfers Are <span className="text-primary italic font-medium">Ready.</span></h2>
          </div>
        </RevealOnScroll>
        <div className="mt-10 sm:mt-14 grid md:grid-cols-3 gap-6">
          {items.map((t, i) => (
            <RevealOnScroll key={t.n} delay={i * 100}>
              <div className="rounded-lg border border-border bg-surface p-6 sm:p-8 transition-all duration-500 hover:-translate-y-1 hover:border-primary/60 h-full">
                <div className="text-primary tracking-widest">★★★★★</div>
                <p className="mt-4 text-foreground/90 leading-relaxed">"{t.q}"</p>
                <div className="mt-6 flex items-center gap-3">
                  <div className="w-10 h-10 rounded-full bg-primary/20 border border-primary/40 flex items-center justify-center text-primary font-semibold">{t.i}</div>
                  <div>
                    <div className="font-semibold">{t.n}</div>
                    <div className="text-xs text-muted-foreground">{t.r}</div>
                  </div>
                </div>
              </div>
            </RevealOnScroll>
          ))}
        </div>
      </div>
    </section>
  );
}

function Location() {
  return (
    <section className="section-y bg-surface border-y border-border">
      <div className="container-x grid lg:grid-cols-2 gap-8 lg:gap-16">
        <RevealOnScroll>
          <div>
            <div className="eyebrow mb-4">Find Us</div>
            <h2 className="heading-section font-bold">
              Right in the <span className="text-primary italic font-medium">Heart of Kerry.</span>
            </h2>
            <div className="mt-8">
              <h3 className="text-xl font-semibold">Flyte Golf</h3>
              <p className="mt-2 text-muted-foreground">Unit 1A, Manor West Retail Park,<br />Tralee, Co. Kerry, V92 XK80</p>
              <div className="mt-4 inline-flex items-center gap-2 text-sm text-primary">
                <span className="w-2 h-2 bg-primary rounded-full animate-pulse" /> Now Open
              </div>
            </div>
            <a href="https://maps.google.com/?q=Manor+West+Retail+Park,+Tralee,+Co.+Kerry" target="_blank" rel="noopener" className="btn-primary mt-8">
              Get Directions →
            </a>
          </div>
        </RevealOnScroll>
        <ul className="grid sm:grid-cols-2 gap-4 self-center">
          {["Manor West Retail Park, Tralee", "Parking available on-site", "Easy access from N21 & N22", "5 TrackMan bays", "Accessible venue", "Serving Tralee, Killarney, Listowel & all of Kerry"].map((i, idx) => (
            <RevealOnScroll key={i} as="li" delay={idx * 60}>
              <div className="p-5 border border-border rounded-lg bg-background text-sm transition-colors hover:border-primary/60 h-full">{i}</div>
            </RevealOnScroll>
          ))}
        </ul>
      </div>
    </section>
  );
}

function Contact() {
  return (
    <section id="contact" className="section-y">
      <div className="container-x">
        <RevealOnScroll>
          <div className="text-center max-w-2xl mx-auto">
            <div className="eyebrow mb-4">Get in Touch</div>
            <h2 className="heading-section font-bold">Questions? <span className="text-primary italic font-medium">We're Here.</span></h2>
            <p className="mt-6 body-lg text-muted-foreground">
              Whether you want to book a bay, enquire about membership, plan a group event, or just find out more —
              drop us a message and we'll get back to you fast.
            </p>
          </div>
        </RevealOnScroll>

        <div className="mt-10 sm:mt-14 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-2 gap-4 sm:gap-6 lg:gap-8">
          <div className="space-y-4">
            {[
              ["⛳", "Bay Bookings", "Book off-peak or peak sessions for up to 4 players per bay."],
              ["🏆", "Memberships", "2 hours daily off-peak access, priority booking, and member events."],
              ["🎉", "Group & Corporate Events", "Exclusive venue hire for teams, celebrations, and client days."],
            ].map(([e, t, d], i) => (
              <RevealOnScroll key={t} delay={i * 100}>
                <div className="flex gap-4 p-6 rounded-lg border border-border bg-surface transition-all duration-500 hover:-translate-y-1 hover:border-primary/60">
                  <div className="text-3xl">{e}</div>
                  <div>
                    <div className="font-semibold text-lg">{t}</div>
                    <div className="text-muted-foreground text-sm mt-1">{d}</div>
                  </div>
                </div>
              </RevealOnScroll>
            ))}
          </div>

          <RevealOnScroll delay={120}>
            <form
            onSubmit={(e) => { e.preventDefault(); alert("Thanks! We'll respond within one business day."); }}
            className="rounded-lg border border-border bg-surface p-6 sm:p-8"
          >
            <h3 className="text-2xl font-semibold">Send Us a Message</h3>
            <p className="text-sm text-muted-foreground mt-1">We'll get back to you within one business day.</p>
            <div className="mt-6 space-y-4">
              <input required placeholder="Full Name" className="w-full bg-background border border-border rounded px-4 py-3 focus:outline-none focus:border-primary transition-colors" />
              <input required type="email" placeholder="Email Address" className="w-full bg-background border border-border rounded px-4 py-3 focus:outline-none focus:border-primary transition-colors" />
              <input placeholder="Phone (optional)" className="w-full bg-background border border-border rounded px-4 py-3 focus:outline-none focus:border-primary transition-colors" />
              <textarea placeholder="How can we help?" rows={4} className="w-full bg-background border border-border rounded px-4 py-3 focus:outline-none focus:border-primary transition-colors" />
              <button type="submit" className="btn-primary w-full">Send Message →</button>
              <p className="text-xs text-muted-foreground text-center">We'll respond within one business day. No spam, ever.</p>
            </div>
          </form>
          </RevealOnScroll>
        </div>
      </div>
    </section>
  );
}

function FinalCta() {
  return (
    <section className="section-y bg-surface border-t border-border">
      <div className="container-x text-center">
        <RevealOnScroll>
          <h2 className="heading-section font-bold max-w-3xl mx-auto">
            Kerry's Golf Scene Just Got <span className="text-primary italic font-medium">Serious.</span>
          </h2>
          <p className="mt-6 body-lg text-muted-foreground max-w-xl mx-auto">
            Book a bay, join as a member, or bring your group. Kerry's best golf awaits.
          </p>
          <div className="mt-6 sm:mt-8 flex flex-col sm:flex-row flex-wrap gap-3 sm:gap-4 justify-center px-2">
            <CtaPlaceholder className="w-full sm:w-auto">Book a Bay →</CtaPlaceholder>
            <a href="#contact" className="btn-ghost w-full sm:w-auto">Contact Us</a>
          </div>
        </RevealOnScroll>
      </div>
    </section>
  );
}

function Footer() {
  return (
    <footer className="border-t border-border py-8 sm:py-12">
      <div className="container-x flex flex-col items-center justify-between gap-6 text-center md:flex-row md:text-left">
        <div className="flex items-center gap-2 font-display font-bold tracking-[0.15em] sm:tracking-[0.25em] text-sm sm:text-base">
          FLYTE
          <span className="font-mono text-[9px] sm:text-[10px] tracking-widest text-primary border border-primary/40 px-1 sm:px-1.5 py-0.5 rounded-sm">TRACKMAN</span>
        </div>
        <p className="text-xs sm:text-sm text-muted-foreground order-last md:order-none">© {new Date().getFullYear()} Flyte Golf, Kerry. All rights reserved.</p>
        <div className="flex flex-wrap justify-center gap-4 sm:gap-6 text-sm text-muted-foreground">
          <a href="#contact" className="link-underline hover:text-foreground">Contact</a>
          <a href="#memberships" className="link-underline hover:text-foreground">Memberships</a>
          <button type="button" className="link-underline hover:text-foreground text-muted-foreground bg-transparent border-0 p-0 font-inherit text-sm">
            Book
          </button>
        </div>
      </div>
      <div className="container-x mt-8 text-center">
        <a
          href="https://geaney.ie"
          target="_blank"
          rel="noopener"
          className="font-mono text-[11px] tracking-[0.25em] uppercase text-muted-foreground/70 hover:text-primary transition-colors link-underline"
        >
          Made By Geaney
        </a>
      </div>
    </footer>
  );
}

function Index() {
  return (
    <div className="min-h-screen bg-background text-foreground overflow-x-hidden">
      <CursorDot />
      <Nav />
      <main id="main-content">
        <Hero />
        <About />
        <Technology />
        <Bays />
        <Pricing />
        <Memberships />
        <Groups />
        <Testimonials />
        <Location />
        <Contact />
        <FinalCta />
      </main>
      <Footer />
    </div>
  );
}
