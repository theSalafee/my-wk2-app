function Navigation({ links }) {
  return (
    <nav className="site-nav">
      <ul className="flex flex-wrap gap-3 md:gap-6">
        {links.map((link) => (
          <li key={link.href}>
            <a className="nav-link" href={link.href}>
              {link.label}
            </a>
          </li>
        ))}
      </ul>
    </nav>
  )
}

export default Navigation
