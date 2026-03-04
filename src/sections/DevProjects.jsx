import { motion } from "framer-motion";

// Optional: use real images if you have them
// import quickbiteImg from "../assets/projects/quickbite.png";
// import solutionImg from "../assets/projects/solution-exchange.png";
// import trendwareImg from "../assets/projects/trendware.png";

const projects = [
  {
    name: "Solution Exchange",
    desc: "Kerala Govt healthcare portal modules built with React + APIs.",
    tags: ["React", "API", "UI"],
    // img: solutionImg,
  },
  {
    name: "Quickbite",
    desc: "Canteen management system with admin dashboard + ordering.",
    tags: ["React", "Node", "MongoDB"],
    // img: quickbiteImg,
  },
  {
    name: "Trendware",
    desc: "E-commerce project with catalog + checkout workflow.",
    tags: ["React", "Node", "DB"],
    // img: trendwareImg,
  },
];

export default function DevProjects() {
  return (
    <section
      id="projects"
      className="rounded-[34px] bg-[#0b0f0c] p-5 sm:p-7 lg:p-10 text-white border border-white/10 shadow-[0_14px_40px_rgba(0,0,0,0.14)]"
    >
      <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-3">
        <div>
          <p className="inline-flex rounded-full bg-[#b6ff3c] px-4 py-2 text-xs font-extrabold text-black">
            Projects
          </p>
          <h2 className="mt-4 text-2xl sm:text-3xl font-extrabold">
            PROJECTS
          </h2>
          <p className="mt-2 text-sm text-white/65 max-w-xl">
            My recent projects built with React, Node.js, laravel, MongoDB.
          </p>
        </div>

        <button className="self-start sm:self-auto rounded-full bg-white/10 px-5 py-3 text-sm font-bold">
          View All →
        </button>
      </div>

      <div className="mt-7 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {projects.map((p, i) => (
          <FloatingGlassCard key={p.name} project={p} index={i} />
        ))}
      </div>
    </section>
  );
}

function FloatingGlassCard({ project, index }) {
  return (
    <motion.article
      initial={{ opacity: 0, y: 18 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.5, delay: index * 0.06 }}
      className="glass-card glass-glow rounded-[26px] p-6"
      animate={{ y: [0, -8, 0] }}
      onMouseMove={(e) => {
        const r = e.currentTarget.getBoundingClientRect();
        const mx = ((e.clientX - r.left) / r.width) * 100;
        const my = ((e.clientY - r.top) / r.height) * 100;
        e.currentTarget.style.setProperty("--mx", `${mx}%`);
        e.currentTarget.style.setProperty("--my", `${my}%`);
      }}
    >
      {/* Float timing per card */}
      <motion.div
        animate={{ y: [0, -8, 0] }}
        transition={{
          duration: 3 + index * 0.2,
          repeat: Infinity,
          ease: "easeInOut",
        }}
      >
        <div className="relative overflow-hidden rounded-[18px] border border-white/10 bg-white/5">
          <div className="h-36 w-full bg-gradient-to-br from-[#b6ff3c]/18 via-white/5 to-transparent" />
          <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/55 to-transparent" />
          <span className="absolute left-3 top-3 rounded-full bg-black/50 backdrop-blur px-3 py-1 text-[11px] font-semibold border border-white/10">
            Featured
          </span>
        </div>

        <h3 className="mt-4 text-lg font-extrabold">{project.name}</h3>
        <p className="mt-2 text-sm text-white/70">{project.desc}</p>

        <div className="mt-4 flex flex-wrap gap-2">
          {project.tags.map((t) => (
            <span
              key={t}
              className="rounded-full border border-white/10 bg-white/5 px-3 py-1 text-xs text-white/75"
            >
              {t}
            </span>
          ))}
        </div>

        <div className="mt-5 flex items-center justify-between">
          <button className="rounded-full bg-white/10 px-4 py-2 text-xs font-bold hover:bg-white/15 transition">
            Case Study
          </button>
          <button className="rounded-full bg-[#b6ff3c] px-4 py-2 text-xs font-extrabold text-black">
            Live →
          </button>
        </div>
      </motion.div>
    </motion.article>
  );
}