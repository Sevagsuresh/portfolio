const notes = [
  { name: "Team Lead", text: "Strong UI skills and reliable delivery." },
  { name: "Client", text: "Great communication and clean code quality." },
  { name: "Manager", text: "Quick problem solving and ownership." },
  { name: "Colleague", text: "Good teamwork and support mindset." },
];

export default function DevTestimonials() {
  return (
    <section className="rounded-[34px] bg-[#0b0f0c] p-6 md:p-10 text-white border border-white/10">
      <p className="inline-flex rounded-full bg-[#b6ff3c] px-4 py-2 text-xs font-extrabold text-black">
        Feedback
      </p>

      <h3 className="mt-4 text-3xl font-extrabold">What People Say</h3>

      <div className="mt-7 grid gap-4 md:grid-cols-2">
        {notes.map((n) => (
          <div key={n.name} className="rounded-[26px] border border-white/10 bg-white/5 p-6">
            <div className="flex items-center justify-between">
              <p className="font-bold">{n.name}</p>
              <span className="text-[#b6ff3c]">★★★★★</span>
            </div>
            <p className="mt-3 text-sm text-white/65">{n.text}</p>
          </div>
        ))}
      </div>
    </section>
  );
}