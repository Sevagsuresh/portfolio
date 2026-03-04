const skills = [
  "AWS",
  "CI/CD",
  "Docker",
  "Django",
  "Laravel",
  "MongoDB",
  "MySQL",
  "Node.js",
  "React.js",
  "REST APIs",
];

export default function Skills() {
  const sorted = [...skills].sort((a, b) => a.localeCompare(b)); // ✅ alphabetical

  return (
    <section
      id="skills"
      className="rounded-[34px] bg-[#0b0f0c] p-5 sm:p-7 lg:p-10 text-white border border-white/10"
    >
      <p className="inline-flex rounded-full bg-[#b6ff3c] px-4 py-2 text-xs font-extrabold text-black">
        Skills
      </p>
      <h2 className="mt-4 text-2xl sm:text-3xl font-extrabold">
        Tech I work with
      </h2>
      <p className="mt-2 text-sm text-white/65 max-w-xl">
        Focused on building fast UIs, scalable APIs, and production deployments.
      </p>

      <div className="mt-6 flex flex-wrap gap-2">
        {sorted.map((s) => (
          <span
            key={s}
            className="rounded-full border border-white/10 bg-white/5 px-3 py-2 text-sm text-white/80 hover:bg-white/10 transition"
          >
            {s}
          </span>
        ))}
      </div>
    </section>
  );
}