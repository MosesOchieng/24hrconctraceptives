import { ArrowRight, Check, ChevronRight, Clock3, HeartHandshake, Lightbulb, MapPin, MapPinned, Menu, ShieldCheck, Sparkles, Target, X } from "lucide-react";
import { useState } from "react";

const features = [
  { icon: Target, title: "Cycle & menses", body: "Track dates, symptoms and moods. See patterns without pretending your body is predictable." },
  { icon: Lightbulb, title: "Sexual health insights", body: "Clear, cautious context from the information you choose to log—never a diagnosis." },
  { icon: HeartHandshake, title: "Family planning", body: "Choose what you are working toward: prevent, plan, understand, or simply explore." },
];

const products = ["Condoms", "Pregnancy tests", "Menstrual products", "Lubricants"];

const appSections = [
  { number: "01", icon: Target, eyebrow: "Cycle & menses", title: "See your cycle with more context.", body: "Keep track of dates, symptoms and moods, then see estimated windows and cycle history in one calm place.", items: ["Cycle calendar", "Next-period estimate", "Symptoms and mood tracking"], className: "bg-[#e9f5ef] text-[#087f76]" },
  { number: "02", icon: Lightbulb, eyebrow: "Sexual health", title: "Turn your notes into understanding.", body: "Log only what feels right and receive clear, cautious education about the patterns you choose to explore.", items: ["Private activity log", "Protection tracking", "Learn at your own pace"], className: "bg-[#fff0e7] text-[#d95f66]" },
  { number: "03", icon: HeartHandshake, eyebrow: "Family planning", title: "Start with the goal that is yours.", body: "The experience adapts whether you are preventing pregnancy, planning one, supporting a partner, or still figuring it out.", items: ["Prevent pregnancy", "Plan a pregnancy", "Understand your body"], className: "bg-[#e9eef8] text-[#365d91]" },
  { number: "04", icon: MapPinned, eyebrow: "24Hour near you", title: "Move from insight to care.", body: "Find a nearby 24Hour machine, check what is available, and get what you need without adding another search.", items: ["Nearby machine locator", "Live availability", "Directions when you need them"], className: "bg-[#e7f3f2] text-[#146e73]" },
];

export function LandingPage() {
  const [menuOpen, setMenuOpen] = useState(false);
  return (
    <main className="min-h-[100dvh] overflow-hidden bg-[#f4f7f3] text-[#082b38]" style={{ fontFamily: "'DM Sans', sans-serif" }}>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=DM+Sans:wght@400;500;600;700&family=Fraunces:opsz,wght@9..144,600;9..144,700&display=swap');
        .serif { font-family: 'Fraunces', Georgia, serif; }
        html { scroll-behavior: smooth; }
        .reveal { animation: rise .75s ease both; }
        .delay-1 { animation-delay: .1s; } .delay-2 { animation-delay: .2s; } .delay-3 { animation-delay: .3s; }
        @keyframes rise { from { opacity: 0; transform: translateY(18px) } to { opacity: 1; transform: translateY(0) } }
        .soft-grid { background-image: linear-gradient(rgba(15,125,116,.065) 1px, transparent 1px), linear-gradient(90deg, rgba(15,125,116,.065) 1px, transparent 1px); background-size: 32px 32px; }
        .float { animation: float 5s ease-in-out infinite; }
        @keyframes float { 0%,100% { transform:translateY(0) rotate(2deg) } 50% { transform:translateY(-10px) rotate(0deg) } }
      `}</style>

      <header className="relative z-20 mx-auto flex max-w-7xl items-center justify-between px-5 py-5 md:px-10">
        <a href="#top" className="flex items-center gap-3">
          <img src="/__mockup/images/24hour-logo.png" alt="24Hour Contraceptives" className="h-12 w-44 object-contain object-left" />
        </a>
        <nav className="hidden items-center gap-8 text-sm font-semibold text-[#41636b] md:flex">
          <a href="#companion" className="transition-colors hover:text-[#087f76]">The companion</a>
           <a href="#app-sections" className="transition-colors hover:text-[#087f76]">Inside the app</a>
          <a href="#network" className="transition-colors hover:text-[#087f76]">Find a machine</a>
        </nav>
        <a href="#download" className="hidden rounded-full bg-[#087f76] px-5 py-3 text-sm font-bold text-white shadow-[0_8px_20px_rgba(8,127,118,.2)] transition-transform hover:-translate-y-0.5 md:block">Get started <ArrowRight className="ml-2 inline h-4 w-4" /></a>
        <button aria-label="Open menu" onClick={() => setMenuOpen(!menuOpen)} className="rounded-full p-2 text-[#087f76] md:hidden">{menuOpen ? <X /> : <Menu />}</button>
        {menuOpen && <div className="absolute right-5 top-20 flex w-56 flex-col gap-4 rounded-2xl bg-white p-5 text-sm font-semibold shadow-xl md:hidden">
           <a onClick={() => setMenuOpen(false)} href="#companion">The companion</a><a onClick={() => setMenuOpen(false)} href="#app-sections">Inside the app</a><a onClick={() => setMenuOpen(false)} href="#network">Find a machine</a>
        </div>}
      </header>

      <section id="top" className="relative mx-auto grid max-w-7xl items-center gap-12 px-5 pb-20 pt-10 md:grid-cols-[1.05fr_.95fr] md:px-10 md:pb-32 md:pt-16">
        <div className="soft-grid absolute inset-0 -z-10 opacity-70" />
        <div className="absolute -left-40 top-20 h-96 w-96 rounded-full bg-[#d6eee7] blur-3xl" />
        <div className="reveal relative">
          <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-[#b6dcd5] bg-[#e9f6f0] px-4 py-2 text-xs font-bold uppercase tracking-[.18em] text-[#087f76]"><span className="h-2 w-2 rounded-full bg-[#f06468]" /> Care, anytime</div>
          <h1 className="serif max-w-xl text-5xl leading-[.98] tracking-[-.04em] text-[#082b38] md:text-7xl">Your body.<br /><span className="text-[#087f76]">Your choices.</span><br /><span className="text-[#ef666d]">Better insights.</span></h1>
          <p className="mt-7 max-w-lg text-lg leading-8 text-[#527079]">A private digital health companion for your cycle, sexual health, family-planning goals—and the care you need next.</p>
          <div className="mt-9 flex flex-wrap items-center gap-4">
            <a href="#download" className="rounded-full bg-[#ef666d] px-6 py-4 text-sm font-bold text-white shadow-[0_10px_24px_rgba(239,102,109,.22)] transition-transform hover:-translate-y-1">Explore the companion <ArrowRight className="ml-2 inline h-4 w-4" /></a>
            <a href="#network" className="rounded-full border border-[#a9cfca] bg-transparent px-6 py-4 text-sm font-bold text-[#087f76] hover:bg-white">Find a 24Hour machine</a>
          </div>
          <div className="mt-10 flex items-center gap-4 text-sm text-[#527079]"><div className="flex -space-x-2"><span className="grid h-8 w-8 place-items-center rounded-full border-2 border-[#f4f7f3] bg-[#f8b6a1] text-xs font-bold">N</span><span className="grid h-8 w-8 place-items-center rounded-full border-2 border-[#f4f7f3] bg-[#8dcac0] text-xs font-bold">K</span><span className="grid h-8 w-8 place-items-center rounded-full border-2 border-[#f4f7f3] bg-[#efcf87] text-xs font-bold">A</span></div><span>For women, men, couples—and every body in between.</span></div>
        </div>
        <div className="reveal delay-2 relative mx-auto w-full max-w-[520px]">
          <div className="absolute -right-8 top-8 h-56 w-56 rounded-full bg-[#f8d8bd] blur-2xl" />
          <div className="relative rounded-[2.5rem] border border-white/70 bg-[#dff1ec] p-4 shadow-[0_30px_70px_rgba(8,70,76,.15)]">
            <img src="/__mockup/images/24hour-app-screens.png" alt="24Hour app screens showing cycle, health insights and machine locator" className="float w-full rounded-[1.8rem]" />
            <div className="absolute -bottom-5 -left-5 flex items-center gap-3 rounded-2xl bg-[#082b38] px-4 py-3 text-white shadow-xl"><Clock3 className="h-5 w-5 text-[#ef666d]" /><span className="text-xs font-bold leading-4">Always-on care<br /><small className="font-normal text-[#b1d2cb]">built for real life</small></span></div>
          </div>
        </div>
      </section>

      <section className="border-y border-[#d7e7e2] bg-[#e9f3ed] px-5 py-8 md:px-10"><div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-5"><p className="serif text-2xl text-[#082b38]">The vending machine is the infrastructure.</p><p className="serif text-2xl text-[#087f76]">The app is the care layer.</p><p className="serif text-2xl text-[#ef666d]">Together, a 24Hour ecosystem.</p></div></section>

      <section id="companion" className="mx-auto max-w-7xl px-5 py-24 md:px-10 md:py-32">
         <div className="grid gap-14 md:grid-cols-[.8fr_1.2fr]"><div><p className="text-xs font-bold uppercase tracking-[.2em] text-[#ef666d]">More than a tracker</p><h2 className="serif mt-4 text-4xl leading-tight md:text-5xl">A little more clarity for the questions you carry.</h2><p className="mt-6 leading-7 text-[#527079]">Open 24Hour when you want to understand a change, prepare for a conversation, or find something nearby. It meets you where you are, with no judgment attached.</p></div><div className="grid gap-4 sm:grid-cols-3">{features.map((feature) => { const Icon = feature.icon; return <article key={feature.title} className="rounded-3xl border border-[#d5e6e0] bg-[#fbfcf8] p-6 transition-transform hover:-translate-y-1"><span className="grid h-11 w-11 place-items-center rounded-2xl bg-[#d9eee7] text-[#087f76]"><Icon className="h-5 w-5" /></span><h3 className="mt-7 font-bold">{feature.title}</h3><p className="mt-3 text-sm leading-6 text-[#668087]">{feature.body}</p></article>; })}</div></div>
      </section>

      <section id="app-sections" className="border-y border-[#d7e7e2] bg-[#fbfcf8] px-5 py-24 md:px-10 md:py-32">
        <div className="mx-auto max-w-7xl">
          <div className="max-w-2xl">
            <p className="text-xs font-bold uppercase tracking-[.2em] text-[#ef666d]">Inside the 24Hour app</p>
            <h2 className="serif mt-5 text-4xl leading-tight md:text-6xl">Four spaces for the things that matter.</h2>
            <p className="mt-6 leading-7 text-[#527079]">The mobile experience stays simple by giving each kind of support its own place—so you can go straight to what would help today.</p>
          </div>
          <div className="mt-12 grid gap-4 md:grid-cols-2">
            {appSections.map((section) => {
              const Icon = section.icon;
              return (
                <article key={section.number} className="group rounded-[2rem] border border-[#d5e6e0] bg-white p-7 transition-transform hover:-translate-y-1 md:p-9">
                  <div className="flex items-start justify-between gap-5">
                    <span className={`grid h-12 w-12 place-items-center rounded-2xl ${section.className}`}><Icon className="h-5 w-5" /></span>
                    <span className="serif text-4xl text-[#c8dcd6]">{section.number}</span>
                  </div>
                  <p className="mt-8 text-xs font-bold uppercase tracking-[.16em] text-[#087f76]">{section.eyebrow}</p>
                  <h3 className="serif mt-3 max-w-md text-3xl leading-tight text-[#082b38]">{section.title}</h3>
                  <p className="mt-4 max-w-lg text-sm leading-6 text-[#668087]">{section.body}</p>
                  <div className="mt-7 flex flex-wrap gap-2">
                    {section.items.map((item) => <span key={item} className="rounded-full bg-[#f1f6f2] px-3 py-2 text-xs font-semibold text-[#41636b]">{item}</span>)}
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      <section id="insights" className="relative overflow-hidden bg-[#082b38] px-5 py-24 text-[#f4f7f3] md:px-10 md:py-32"><div className="absolute right-0 top-0 h-full w-1/2 bg-[radial-gradient(circle_at_70%_40%,rgba(23,150,137,.28),transparent_58%)]" /><div className="relative mx-auto grid max-w-7xl items-center gap-14 md:grid-cols-[1fr_.9fr]"><div><p className="text-xs font-bold uppercase tracking-[.2em] text-[#f58a89]">Your 24Hour insight</p><h2 className="serif mt-5 max-w-xl text-4xl leading-tight md:text-6xl">Information that respects your uncertainty.</h2><p className="mt-6 max-w-lg leading-8 text-[#b5d1cc]">The more you choose to share, the more helpful the picture becomes. Not certainty. Not diagnosis. Just understandable context to help you make your next decision.</p><a href="#download" className="mt-8 inline-flex items-center rounded-full bg-[#f58a89] px-6 py-4 text-sm font-bold text-[#082b38] transition-transform hover:-translate-y-1">See how insights work <ArrowRight className="ml-2 h-4 w-4" /></a></div><div className="rounded-[2rem] border border-[#31616a] bg-[#103e49] p-6 shadow-2xl"><div className="flex items-center justify-between border-b border-[#31616a] pb-5"><span className="font-bold">A pattern worth knowing</span><Sparkles className="h-5 w-5 text-[#f58a89]" /></div><p className="mt-6 text-2xl font-semibold leading-snug">You’ve logged <span className="text-[#7ed2c2]">5 cycles.</span> Your average cycle length is 29 days.</p><p className="mt-5 text-sm leading-6 text-[#b5d1cc]">Your periods have been relatively consistent over the last 3 months. You usually report cramps during the first two days.</p><div className="mt-7 flex flex-wrap gap-2">{["Cycle changes", "Contraception", "STIs", "Pregnancy", "Period health"].map(x => <span key={x} className="rounded-full bg-[#1d5360] px-3 py-2 text-xs font-semibold text-[#d7eeea]">{x} <ChevronRight className="ml-1 inline h-3 w-3" /></span>)}</div></div></div></section>

      <section id="network" className="mx-auto max-w-7xl px-5 py-24 md:px-10 md:py-32"><div className="grid items-center gap-14 md:grid-cols-[.9fr_1.1fr]"><div className="relative overflow-hidden rounded-[2rem] bg-[#dcece7] p-8 md:p-12"><div className="absolute -right-10 -top-10 h-44 w-44 rounded-full bg-[#f7bfaa]" /><MapPin className="relative h-9 w-9 text-[#ef666d]" /><p className="relative mt-16 text-xs font-bold uppercase tracking-[.15em] text-[#087f76]">24Hour near you</p><h3 className="relative serif mt-3 text-4xl">Care that doesn’t end at the screen.</h3><p className="relative mt-4 max-w-sm leading-7 text-[#527079]">When you need something now, find an always-available machine and see what is in stock before you go.</p><div className="relative mt-8 rounded-2xl bg-[#fbfcf8] p-4 shadow-lg"><div className="flex items-center justify-between"><div><p className="font-bold">Umoja 3</p><p className="mt-1 text-xs text-[#087f76]">OPEN · 24/7</p></div><span className="h-3 w-3 rounded-full bg-[#42b58d]" /></div><div className="mt-4 flex flex-wrap gap-2">{products.map(p => <span key={p} className="rounded-md bg-[#e8f3ee] px-2 py-1 text-[11px] text-[#527079]">{p}</span>)}</div><a href="#download" className="mt-4 block text-right text-xs font-bold text-[#087f76]">Get directions <ArrowRight className="ml-1 inline h-3 w-3" /></a></div></div><div><p className="text-xs font-bold uppercase tracking-[.2em] text-[#ef666d]">Designed around your goals</p><h2 className="serif mt-5 text-4xl leading-tight md:text-5xl">Start with what would help.</h2><p className="mt-6 leading-7 text-[#527079]">Whether you are avoiding pregnancy, planning one, supporting a partner, or understanding your body, your experience can adapt without asking you to fit a category.</p><div className="mt-8 grid grid-cols-2 gap-3">{["My cycle", "Pregnancy planning", "Pregnancy prevention", "Sexual health", "Understanding my body", "Supporting my partner"].map(x => <div key={x} className="rounded-xl border border-[#d5e6e0] bg-white px-4 py-4 text-sm font-semibold text-[#41636b]"><Check className="mr-2 inline h-4 w-4 text-[#087f76]" />{x}</div>)}</div></div></div></section>

      <section className="bg-[#f7dfd0] px-5 py-20 md:px-10"><div className="mx-auto flex max-w-4xl flex-col items-center text-center"><ShieldCheck className="h-9 w-9 text-[#087f76]" /><h2 className="serif mt-5 text-4xl md:text-5xl">Helpful, not definitive.</h2><p className="mt-5 max-w-2xl leading-7 text-[#6d625f]">24Hour provides health education, tracking and insights—not diagnosis. Predictions are estimates, and your choices stay yours. For urgent concerns, speak with a qualified health professional.</p></div></section>

      <section id="download" className="relative overflow-hidden bg-[#f4f7f3] px-5 py-24 md:px-10 md:py-32"><div className="mx-auto max-w-5xl rounded-[2.5rem] bg-[#087f76] px-7 py-14 text-center text-white shadow-[0_25px_70px_rgba(8,127,118,.22)] md:px-20"><HeartHandshake className="mx-auto h-9 w-9 text-[#ffd1c0]" /><h2 className="serif mt-5 text-5xl leading-none md:text-7xl">Your next step,<br /><span className="text-[#ffd1c0]">on your terms.</span></h2><p className="mx-auto mt-6 max-w-lg leading-7 text-[#d4eee8]">Download 24Hour and carry a little more clarity with you. Care, anytime.</p><div className="mt-9 flex flex-wrap justify-center gap-3"><a href="#top" className="rounded-full bg-[#ffd1c0] px-7 py-4 text-sm font-bold text-[#082b38] transition-transform hover:-translate-y-1">Get started <ArrowRight className="ml-2 inline h-4 w-4" /></a><a href="#network" className="rounded-full border border-[#8bcac0] px-7 py-4 text-sm font-bold text-white hover:bg-[#159388]">Find a machine</a></div></div></section>

      <footer className="mx-auto flex max-w-7xl flex-col gap-5 px-5 pb-10 text-sm text-[#668087] md:flex-row md:items-center md:justify-between md:px-10"><img src="/__mockup/images/24hour-logo.png" alt="24Hour" className="h-10 w-36 object-contain object-left" /><p>Private questions. Better context. Always available.</p><p>© 24Hour Contraceptives</p></footer>
    </main>
  );
}