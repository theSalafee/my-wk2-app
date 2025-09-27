import Navigation from './Navigation'

function Header({ links }) {
  return (
    <header className="site-header border-b border-app-muted">
      <div className="max-w-5xl mx-auto px-4 py-6 flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
        <div>
          <p className="eyebrow">Week 2 Project</p>
          <h1 className="site-title">React Study Hub</h1>
        </div>
        <Navigation links={links} />
      </div>
    </header>
  )
}

export default Header 