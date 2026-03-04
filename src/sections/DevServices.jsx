const services = [
  "Frontend Development (React)",
  "Backend APIs (Node/Express)",
  "Database Design (MongoDB/MySQL)",
  "Deployment (AWS / Docker)",
];

export default function DevServices() {
  return (
    <section id="services" className="rounded-[34px] bg-[#0b0f0c] p-6 md:p-10 text-white border border-white/10">
      <div className="grid gap-8 md:grid-cols-2 md:items-center">
        <div>
          <p className="inline-flex rounded-full bg-[#b6ff3c] px-4 py-2 text-xs font-extrabold text-black">
            What I Do
          </p>

          <h3 className="mt-4 text-3xl font-extrabold">From UI to Production</h3>
          <p className="mt-3 text-sm text-white/65">
            I build complete products — clean UI, strong APIs, and production deployment.
          </p>

          <div className="mt-6 space-y-3">
            {services.map((s, i) => (
              <div
                key={s}
                className="flex items-center justify-between rounded-2xl border border-white/10 bg-white/5 px-5 py-4"
              >
                <span className="text-sm font-semibold">
                  <span className="mr-3 text-white/50">{String(i + 1).padStart(2, "0")}</span>
                  {s}
                </span>
                <span className="rounded-full bg-white/10 px-3 py-1 text-xs text-white/70">→</span>
              </div>
            ))}
          </div>
        </div>

        <div className="rounded-[28px] border border-white/10 bg-white/5 p-6">
          <p className="text-sm font-bold">Tech Stack</p>
          <div className="mt-4 flex flex-wrap gap-2">
            {["React", "Node.js", "MongoDB", "MySQL", "AWS", "Docker", "CI/CD"].map((t) => (
              <span key={t} className="rounded-full bg-white/5 border border-white/10 px-3 py-1 text-xs text-white/75">
                {t}
              </span>
            ))}
          </div>

          <div className="mt-6 rounded-2xl bg-[#b6ff3c] p-5 text-black">
            <p className="text-xs font-bold">Open to opportunities</p>
            <p className="mt-1 text-lg font-extrabold">Let’s build something great.</p>
            <a href="#contact" className="mt-3 inline-block rounded-full bg-black px-4 py-2 text-xs font-bold text-white">
              Message me
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}