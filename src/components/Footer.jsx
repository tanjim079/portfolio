export default function Footer() {
  return (
    <footer className="shell">
      <div className="flex items-center justify-between gap-6 border-t border-line py-8 text-sm text-muted">
        <p>© {new Date().getFullYear()} Sheikh Tanjim Ahmed</p>
        <a href="#home" className="shrink-0 transition-colors hover:text-ink">Back to top</a>
      </div>
    </footer>
  );
}
