import { useState, useEffect } from 'react'

export default function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false)
  const [isScrolled, setIsScrolled] = useState(false)

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50)
    }
    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  const toggleMenu = () => {
    setIsMenuOpen(!isMenuOpen)
  }

  const handleNavClick = (e, targetId) => {
    e.preventDefault()
    setIsMenuOpen(false)
    const element = document.querySelector(targetId)
    if (element) {
      const headerOffset = 80
      const elementPosition = element.getBoundingClientRect().top
      const offsetPosition = elementPosition + window.pageYOffset - headerOffset

      window.scrollTo({
        top: offsetPosition,
        behavior: 'smooth'
      })
    }
  }

  return (
    <header className={`site-header ${isScrolled ? 'scrolled' : ''}`}>
      <div className="container header-inner">
        <a className="logo" href="#home" onClick={(e) => handleNavClick(e, '#home')}>
          <span className="logo-text">Sociis</span>
        </a>

        <nav className={`nav ${isMenuOpen ? 'open' : ''}`} aria-label="Primary">
          <a href="#what" onClick={(e) => handleNavClick(e, '#what')}>What We Are</a>
          <a href="#offerings" onClick={(e) => handleNavClick(e, '#offerings')}>Offerings</a>
          <a href="#house" onClick={(e) => handleNavClick(e, '#house')}>Sociis House</a>
          <a href="#people" onClick={(e) => handleNavClick(e, '#people')}>People</a>
          <a className="cta" href="#contact" onClick={(e) => handleNavClick(e, '#contact')}>Request Membership Guidance</a>
        </nav>

        <button 
          className={`nav-toggle ${isMenuOpen ? 'active' : ''}`}
          aria-label="Open menu" 
          aria-expanded={isMenuOpen}
          onClick={toggleMenu}
        >
          <span></span>
          <span></span>
          <span></span>
        </button>
      </div>
    </header>
  )
}

