import { useEffect, useState, type ComponentType } from "react";
import {
  Activity,
  ArrowRight,
  Bell,
  CalendarDays,
  ChevronLeft,
  ChevronRight,
  CircleHelp,
  Droplets,
  HeartPulse,
  LocateFixed,
  MapPin,
  Menu,
  Moon,
  Plus,
  ShieldCheck,
  Sparkles,
  Target,
  X,
} from "lucide-react";

import { modules as discoveredModules } from "./.generated/mockup-components";

type ModuleMap = Record<string, () => Promise<Record<string, unknown>>>;

function _resolveComponent(
  mod: Record<string, unknown>,
  name: string,
): ComponentType | undefined {
  const fns = Object.values(mod).filter(
    (v) => typeof v === "function",
  ) as ComponentType[];
  return (
    (mod.default as ComponentType) ||
    (mod.Preview as ComponentType) ||
    (mod[name] as ComponentType) ||
    fns[fns.length - 1]
  );
}

function PreviewRenderer({
  componentPath,
  modules,
}: {
  componentPath: string;
  modules: ModuleMap;
}) {
  const [Component, setComponent] = useState<ComponentType | null>(null);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    let cancelled = false;

    setComponent(null);
    setError(null);

    async function loadComponent(): Promise<void> {
      const key = `./components/mockups/${componentPath}.tsx`;
      const loader = modules[key];
      if (!loader) {
        setError(`No component found at ${componentPath}.tsx`);
        return;
      }

      try {
        const mod = await loader();
        if (cancelled) {
          return;
        }
        const name = componentPath.split("/").pop()!;
        const comp = _resolveComponent(mod, name);
        if (!comp) {
          setError(
            `No exported React component found in ${componentPath}.tsx\n\nMake sure the file has at least one exported function component.`,
          );
          return;
        }
        setComponent(() => comp);
      } catch (e) {
        if (cancelled) {
          return;
        }

        const message = e instanceof Error ? e.message : String(e);
        setError(`Failed to load preview.\n${message}`);
      }
    }

    void loadComponent();

    return () => {
      cancelled = true;
    };
  }, [componentPath, modules]);

  if (error) {
    return (
      <pre style={{ color: "red", padding: "2rem", fontFamily: "system-ui" }}>
        {error}
      </pre>
    );
  }

  if (!Component) return null;

  return <Component />;
}

function getBasePath(): string {
  return import.meta.env.BASE_URL.replace(/\/$/, "");
}

function getPreviewExamplePath(): string {
  const basePath = getBasePath();
  return `${basePath}/preview/ComponentName`;
}

function Gallery() {
  const [active, setActive] = useState("Overview");
  const [mobileNav, setMobileNav] = useState(false);
  const [showLog, setShowLog] = useState(false);
  const [logged, setLogged] = useState(false);
  const navItems = [
    { label: "Overview", icon: Activity },
    { label: "My cycle", icon: CalendarDays },
    { label: "Insights", icon: Sparkles },
    { label: "Find a machine", icon: MapPin },
  ];

  return (
    <div className="site-shell">
      <aside className={`sidebar ${mobileNav ? "is-open" : ""}`}>
        <div className="brand">
          <div className="brand-mark">24</div>
          <span>24Hour</span>
          <button className="close-nav" onClick={() => setMobileNav(false)} aria-label="Close navigation"><X size={18} /></button>
        </div>
        <div className="profile-mini">
          <div className="avatar">AO</div>
          <div><strong>Hi, Amina</strong><span>Your private space</span></div>
          <button className="icon-button"><ChevronRight size={16} /></button>
        </div>
        <nav>
          <span className="nav-label">YOUR SPACE</span>
          {navItems.map(({ label, icon: Icon }) => (
            <button key={label} className={`nav-item ${active === label ? "active" : ""}`} onClick={() => { setActive(label); setMobileNav(false); }}>
              <Icon size={18} strokeWidth={active === label ? 2.4 : 1.8} /><span>{label}</span>
            </button>
          ))}
          <span className="nav-label nav-label-bottom">MORE</span>
          <button className="nav-item"><CircleHelp size={18} /><span>Learn & explore</span></button>
          <button className="nav-item"><ShieldCheck size={18} /><span>Privacy & settings</span></button>
        </nav>
        <div className="sidebar-note"><Moon size={17} /><div><strong>Night mode</strong><span>Made for your privacy</span></div><div className="toggle" /></div>
        <div className="sidebar-footer">Your data stays yours.<br /><u>Read our privacy promise</u></div>
      </aside>

      <main className="main-content">
        <header className="topbar">
          <button className="menu-button" onClick={() => setMobileNav(true)} aria-label="Open navigation"><Menu size={22} /></button>
          <div><span className="eyebrow">SATURDAY, 22 AUGUST 2026</span><h1>{active === "Overview" ? "Your health, at a glance" : active}</h1></div>
          <button className="notification" aria-label="Notifications"><Bell size={19} /><i /></button>
        </header>

        {active === "Overview" ? <div className="dashboard">
          <section className="welcome-row">
            <div><p className="greeting">Good morning, Amina <span>✦</span></p><p className="muted">A little check-in can go a long way.</p></div>
            <button className="primary-button" onClick={() => setShowLog(true)}><Plus size={17} /> Log something</button>
          </section>

          <section className="overview-grid">
            <article className="cycle-card card">
              <div className="card-top"><div><span className="section-kicker">YOUR CYCLE</span><h2>Day 22 <small>of 28</small></h2></div><div className="cycle-icon"><Droplets size={20} /></div></div>
              <div className="cycle-progress"><div className="progress-value" /></div>
              <div className="cycle-dates"><span><b>Last period</b> Aug 1</span><span><b>Expected next</b> Aug 29</span></div>
              <div className="cycle-status"><span className="status-dot" /> In your luteal phase <ArrowRight size={15} /></div>
            </article>
            <article className="insight-card card">
              <div className="card-top"><span className="section-kicker">A GENTLE INSIGHT</span><Sparkles className="sparkle" size={20} /></div>
              <h3>Your period may arrive in about 7 days.</h3>
              <p>Everyone’s cycle is different. Your prediction gets smarter as you log more.</p>
              <button className="text-button" onClick={() => setActive("Insights")}>Explore your insights <ArrowRight size={15} /></button>
            </article>
          </section>

          <section className="section-heading"><div><span className="section-kicker">QUICK LOG</span><h2>How are you feeling today?</h2></div><button className="see-all" onClick={() => setShowLog(true)}>View all <ArrowRight size={14} /></button></section>
          <section className="log-grid">
            {[
              { icon: HeartPulse, title: "Symptoms", text: "Headache, cramps..." },
              { icon: Moon, title: "Mood & energy", text: "How is your day?" },
              { icon: Target, title: "Sexual health", text: "Track privately" },
            ].map(({ icon: Icon, title, text }) => <button className="log-card card" key={title} onClick={() => setShowLog(true)}><span className="log-icon"><Icon size={19} /></span><span><strong>{logged && title === "Symptoms" ? "Logged today" : title}</strong><small>{logged && title === "Symptoms" ? "Thanks for checking in" : text}</small></span><Plus size={17} /></button>)}
          </section>

          <section className="section-heading machine-heading"><div><span className="section-kicker">NEAR YOU</span><h2>Find what you need</h2></div><button className="see-all" onClick={() => setActive("Find a machine")}>See all machines <ArrowRight size={14} /></button></section>
          <section className="machine-card card">
            <div className="map-art"><div className="map-grid" /><div className="map-road road-one" /><div className="map-road road-two" /><div className="map-pin"><MapPin size={21} fill="currentColor" /></div><div className="map-pin secondary"><MapPin size={17} fill="currentColor" /></div></div>
            <div className="machine-info"><div className="availability"><span className="status-dot" /> Available now</div><h3>24Hour — Umoja 3</h3><p>2.4 km away · Open 24 hours</p><div className="product-row"><span>Condoms</span><span>Pregnancy tests</span><span>Menstrual care</span></div><button className="outline-button"><LocateFixed size={16} /> Get directions</button></div>
          </section>
          <p className="disclaimer"><ShieldCheck size={14} /> 24Hour offers educational tools, not medical advice. Talk to a qualified healthcare professional about your health.</p>
        </div> : <div className="empty-view card"><div className="empty-icon"><Sparkles size={26} /></div><h2>{active}</h2><p>This space is ready to help you understand your body with more clarity and less judgment.</p><button className="primary-button" onClick={() => setActive("Overview")}>Back to overview <ArrowRight size={16} /></button></div>}
      </main>
      {showLog && <div className="modal-backdrop" onClick={() => setShowLog(false)}><div className="log-modal" onClick={(e) => e.stopPropagation()}><button className="modal-close" onClick={() => setShowLog(false)}><X size={18} /></button><span className="section-kicker">QUICK LOG</span><h2>How are you feeling?</h2><p className="muted">Your entries are private and only visible to you.</p><div className="mood-options"><button>😊<span>Good</span></button><button>😐<span>Okay</span></button><button>😔<span>Low</span></button><button>⚡<span>Energetic</span></button></div><button className="primary-button full" onClick={() => { setLogged(true); setShowLog(false); }}>Save check-in</button></div></div>}
    </div>
  );
}

function getPreviewPath(): string | null {
  const basePath = getBasePath();
  const { pathname } = window.location;
  const local =
    basePath && pathname.startsWith(basePath)
      ? pathname.slice(basePath.length) || "/"
      : pathname;
  const match = local.match(/^\/preview\/(.+)$/);
  return match ? match[1] : null;
}

function App() {
  const previewPath = getPreviewPath();

  if (previewPath) {
    return (
      <PreviewRenderer
        componentPath={previewPath}
        modules={discoveredModules}
      />
    );
  }

  return <Gallery />;
}

export default App;
