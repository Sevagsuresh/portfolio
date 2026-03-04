const exp = [
  {
    role: "React Developer",
    org: "CDIT (Kerala Govt Project)",
    time: "2021 – 2025",
    points: ["React UI modules", "API integrations", "Performance-focused UI"],
  },
  {
    role: "Full Stack Developer (Remote)",
    org: "Bright Future Technologies, Dubai",
    time: "2023 – 2025",
    points: ["Full-stack features", "Deployment support", "DB + backend work"],
  },
];

export default function Experience() {
  return (
    <section id="experience" className="py-12">
      <h2 className="text-2xl font-bold">Experience</h2>

      <div className="mt-6 grid gap-4">
        {exp.map((e) => (
          <div key={e.role} className="rounded-3xl border border-white/10 bg-white/5 p-6">
            <div className="flex flex-wrap items-baseline justify-between gap-2">
              <h3 className="text-lg font-semibold">{e.role}</h3>
              <span className="text-sm text-white/50">{e.time}</span>
            </div>
            <p className="mt-1 text-sm text-white/70">{e.org}</p>
            <ul className="mt-4 list-disc space-y-1 pl-5 text-sm text-white/65">
              {e.points.map((p) => <li key={p}>{p}</li>)}
            </ul>
          </div>
        ))}
      </div>
    </section>
  );
}