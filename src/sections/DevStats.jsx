function Stat({ k, v }) {
  return (
    <div className="rounded-2xl border border-white/10 bg-white/5 p-4">
      <p className="text-xl font-extrabold">{k}</p>
      <p className="mt-1 text-xs text-white/60">{v}</p>
    </div>
  );
}

export default function DevStats() {
  return (
    <section className="rounded-[30px] bg-black text-white px-6 py-6 border border-white/10">
      <div className="grid gap-4 md:grid-cols-4">
        <Stat k="4+ Years" v="Professional Experience" />
        <Stat k="10+" v="Projects Built" />
        <Stat k="MERN" v="React • Node • MongoDB • Laravel" />
        <Stat k="AWS/Docker" v="Deployments & CI/CD" />
      </div>
    </section>
  );
}