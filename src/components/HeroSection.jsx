function HeroSection() {
  return (
    <section className="hero-section bg-panel">
      <div className="max-w-5xl mx-auto px-4 py-12 grid gap-10 md:grid-cols-[1.2fr,1fr] md:items-center">
        <div className="hero-copy">
          <h2 className="hero-title">Build confident React skills in small steps</h2>
          <p className="hero-subtitle">
            Follow along as we create a simple, responsive layout together. We will focus on
            React fundamentals while using Tailwind utility classes to handle the heavy lifting
            for spacing and layout.
          </p>
          <div className="cta-group flex flex-col gap-3 sm:flex-row">
            <a className="button primary" href="#" onClick={(event) => event.preventDefault()}>
              View Final App
            </a>
            <a className="button secondary" href="#lesson-plan">
              Explore the Lesson Plan
            </a>
          </div>
        </div>
        <div className="hero-card">
          <p className="hero-card__title">What you will practice</p>
          <ul className="hero-card__list">
            <li>Create reusable React components</li>
            <li>Structure layouts with Tailwind utilities</li>
            <li>Style with approachable custom CSS</li>
            <li>Keep the page friendly on mobile</li>
          </ul>
        </div>
      </div>
    </section>
  )
}

export default HeroSection
