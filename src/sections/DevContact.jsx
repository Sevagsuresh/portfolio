export default function DevContact() {
  return (
    <section id="contact" className="rounded-[34px] bg-[#b6ff3c] p-8 md:p-10 text-black">
      <div className="grid gap-6 md:grid-cols-2 md:items-center">
        <div>
          <h3 className="text-3xl font-extrabold">Get in Touch</h3>
          <p className="mt-3 text-sm text-black/70">
            Want a full-stack developer for React apps, APIs, or deployments? Let’s talk.
          </p>

          <div className="mt-5 flex flex-wrap gap-3">
            <a className="rounded-full bg-black px-5 py-3 text-sm font-bold text-white" href="mailto:sevagsuresh6047@gmail.com">
              Email Me
            </a>
            <a className="rounded-full bg-white px-5 py-3 text-sm font-bold border border-black/15" href="https://github.com/Sevagsuresh" target="_blank" rel="noreferrer">
              GitHub
            </a>
            <a className="rounded-full bg-white px-5 py-3 text-sm font-bold border border-black/15" href="https://linkedin.com/in/sevag-m-k-3617a41a5" target="_blank" rel="noreferrer">
              LinkedIn
            </a>
          </div>
        </div>

        <div className="rounded-[26px] bg-black/10 p-6">
          <p className="font-bold">Sevag M.K.</p>
          <p className="text-sm text-black/70">Full Stack Developer • Dubai, UAE</p>
          <div className="mt-4 space-y-1 text-sm">
            <p>Phone: +971 52 8352 998</p>
            <p>Email: sevagsuresh6047@gmail.com</p>
            <p>GitHub: github.com/Sevagsuresh</p>
            <p>LinkedIn: linkedin.com/in/sevag-m-k-3617a41a5</p>
          </div>
        </div>
      </div>
    </section>
  );
}