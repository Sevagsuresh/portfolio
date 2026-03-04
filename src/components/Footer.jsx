export default function Footer() {
  return (
    <footer className="border-t border-white/10 py-8">
      <div className="mx-auto max-w-6xl px-4 text-sm text-white/50">
        © {new Date().getFullYear()} Sevag M.K. • Built with React
      </div>
    </footer>
  );
}