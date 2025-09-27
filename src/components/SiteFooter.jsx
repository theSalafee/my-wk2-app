function SiteFooter() {
  return (
    <footer className="site-footer border-t border-app-muted">
      <div className="max-w-5xl mx-auto px-4 py-8 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <p className="footer-text">Built for the Week 2 React workshop.</p>
        <p className="footer-credit">
          Crafted with <span aria-hidden="true">☕️</span> & Tailwind helpers.
        </p>
      </div>
    </footer>
  )
}

export default SiteFooter
