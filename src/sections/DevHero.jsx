import { motion } from "framer-motion";
import profileImg from "../assets/sev.png";
import cvPdf from "../assets/Sevag.cv.pdf";

export default function DevHero() {
  return (
    <section className="rounded-[40px] bg-[#f4f4f4] shadow-[0_30px_80px_rgba(0,0,0,0.18)] overflow-hidden">
      <div className="p-4 sm:p-6 lg:p-8">
        {/* NAV */}
        <div className="flex items-center justify-between gap-3 rounded-full bg-black px-4 py-3 text-white border border-white/10">
          <div className="flex items-center gap-2">
            <span className="h-3 w-3 rounded-full bg-[#b6ff3c] shadow-[0_0_24px_rgba(182,255,60,0.8)]" />
            <span className="font-semibold tracking-wide">Sevag.dev</span>
          </div>

          <nav className="hidden lg:flex gap-6 text-sm text-white/80">
            <a className="hover:text-white" href="#projects">
              Projects
            </a>
            <a className="hover:text-white" href="#skills">
              Skills
            </a>
            <a className="hover:text-white" href="#contact">
              Contact
            </a>
          </nav>

          <a
            href="#contact"
            className="rounded-full bg-[#b6ff3c] px-4 py-2 text-sm font-extrabold text-black"
          >
            Hire Me
          </a>
        </div>

        {/* HERO */}
        <div className="mt-6 sm:mt-8 grid gap-6 lg:grid-cols-2 lg:items-center">
          {/* IMAGE SIDE (mobile first) */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            transition={{ duration: 0.7 }}
            className="relative flex justify-center lg:justify-end order-1 lg:order-2"
          >
            {/* Glow behind image */}
            <div className="absolute h-[320px] w-[320px] lg:h-[420px] lg:w-[420px] rounded-full bg-[#b6ff3c]/30 blur-[120px]" />

            {/* PNG image */}
            <img
              src={profileImg}
              alt="Sevag"
              className="relative z-10 h-[280px] sm:h-[340px] lg:h-[460px] w-auto object-contain drop-shadow-[0_25px_45px_rgba(0,0,0,0.45)]"
            />

            {/* Badges */}
            <div className="absolute left-4 top-4 rounded-full bg-[#b6ff3c] px-4 py-2 text-xs font-extrabold text-black">
              Open to work
            </div>
            <div className="absolute bottom-4 left-4 rounded-full bg-white/10 backdrop-blur px-4 py-2 text-xs font-semibold text-white border border-white/15">
              React • Node • MongoDB • AWS
            </div>
          </motion.div>

          {/* TEXT SIDE */}
          <div className="order-2 lg:order-1">
            <motion.div
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              className="inline-flex items-center gap-2 rounded-full bg-white px-4 py-2 text-xs font-bold border border-black/10"
            >
              <span className="h-2 w-2 rounded-full bg-[#b6ff3c]" />
              Full Stack Developer • MERN • Dubai
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 22 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.05 }}
              className="mt-4 sm:mt-5 leading-[1.05] tracking-tight"
            >
              {/* NAME */}
              <span className="block text-4xl sm:text-5xl lg:text-7xl font-black bg-gradient-to-r from-[#b6ff3c] via-lime-300 to-emerald-400 bg-clip-text text-transparent">
                SEVAG M.K.
              </span>

              {/* TITLE */}
              <span className="block mt-3 text-xl sm:text-2xl lg:text-3xl font-semibold text-black/80">
                Building fast, clean
              </span>

              {/* STACK */}
              <span className="block text-xl sm:text-2xl lg:text-3xl font-medium text-black/70">
                <span className="relative font-semibold text-black">
                  Full Stack
                  <span className="absolute left-0 -bottom-1 h-2 w-full bg-[#b6ff3c] -z-10 rounded-sm" />
                </span>{" "}
                web apps
              </span>
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.12 }}
              className="mt-4 text-sm sm:text-base text-black/70 max-w-xl"
            >
              I build modern React frontends, scalable Node/Express APIs, and
              deploy production-ready apps using AWS + Docker.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.18 }}
              className="mt-6 flex flex-wrap gap-3"
            >
              <a
                href="#projects"
                className="rounded-full bg-black px-5 sm:px-6 py-3 text-sm font-extrabold text-white"
              >
                View Projects
              </a>

              <a
                href="#contact"
                className="rounded-full bg-white px-5 sm:px-6 py-3 text-sm font-extrabold border border-black/10"
              >
                Contact
              </a>

              <a
                href={cvPdf}
                download="Sevag.cv.pdf"
                className="rounded-full bg-[#b6ff3c] px-5 sm:px-6 py-3 text-sm font-extrabold text-black inline-flex items-center gap-2"
              >
                Download CV <span aria-hidden>↓</span>
              </a>
            </motion.div>

            {/* Mobile nav shortcut row */}
            <div className="mt-6 flex lg:hidden gap-2">
              {["Projects", "Skills", "Contact"].map((t) => (
                <a
                  key={t}
                  href={`#${t.toLowerCase()}`}
                  className="flex-1 rounded-full bg-black/90 px-4 py-2 text-center text-xs font-bold text-white"
                >
                  {t}
                </a>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}