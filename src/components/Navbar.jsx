const links = [
  { id: "projects", label: "Projects" },
  { id: "skills", label: "Skills" },
  { id: "experience", label: "Experience" },
  { id: "contact", label: "Contact" },
];

export default function Navbar() {
  const scrollTo = (id) => {
    const el = document.getElementById(id);
    el?.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  return (
    <header className="sticky top-0 z-50 border-b border-white/10 bg-[#06070a]/70 backdrop-blur">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-3">
        <button onClick={() => scrollTo("top")} className="flex items-center gap-2">
          <span className="h-2 w-2 rounded-full bg-cyan-400 shadow-[0_0_20px_2px_rgba(34,211,238,0.6)]" />
          <span className="font-semibold tracking-wide">
            Sevag<span className="text-cyan-300">.dev</span>
          </span>
        </button>

        <nav className="hidden gap-6 md:flex">
          {links.map((l) => (
            <button
              key={l.id}
              onClick={() => scrollTo(l.id)}
              className="text-sm text-white/80 hover:text-white"
            >
              {l.label}
            </button>
          ))}
        </nav>

        <nav className="pill-nav">
  <div style={{display:"flex",alignItems:"center",gap:10}}>
    <span className="brand-dot" />
    <b>YourBrand</b>
  </div>

  <div className="pill-links" style={{display:"flex",gap:18}}>
    <a href="#projects">Projects</a>
    <a href="#skills">Skills</a>
    <a href="#contact">Contact</a>
  </div>

  <button className="btn btn-accent">Let’s talk</button>
</nav>

        <button
          onClick={() => scrollTo("contact")}
          className="rounded-xl border border-cyan-400/30 bg-cyan-400/10 px-4 py-2 text-sm text-cyan-200 hover:bg-cyan-400/15"
        >
          Let’s talk
        </button>
      </div>
    </header>
  );
}