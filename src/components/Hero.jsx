import { useRef, useState, useEffect } from 'react'
import videoSrc from '../Assests/Sociis.mp4'

export default function Hero() {
  const videoRef = useRef(null)
  const [isMuted, setIsMuted] = useState(true)
  const [isPlaying, setIsPlaying] = useState(true)
  const [isLoaded, setIsLoaded] = useState(false)

  useEffect(() => {
    // Remove preload class on mount
    document.body.classList.remove('is-preload')
    
    // Handle video load
    if (videoRef.current) {
      videoRef.current.addEventListener('loadeddata', () => {
        setIsLoaded(true)
      })
      
      videoRef.current.addEventListener('play', () => {
        setIsPlaying(true)
      })
      
      videoRef.current.addEventListener('pause', () => {
        setIsPlaying(false)
      })
    }
  }, [])

  const toggleSound = () => {
    if (videoRef.current) {
      videoRef.current.muted = !videoRef.current.muted
      setIsMuted(videoRef.current.muted)
    }
  }

  const togglePlay = () => {
    if (videoRef.current) {
      if (videoRef.current.paused) {
        videoRef.current.play()
        setIsPlaying(true)
      } else {
        videoRef.current.pause()
        setIsPlaying(false)
      }
    }
  }

  const handleSmoothScroll = (e, targetId) => {
    e.preventDefault()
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
    <section className="hero" id="home">
      <div className="hero-video-wrapper">
        <video 
          ref={videoRef}
          id="heroVideo" 
          className="hero-video" 
          playsInline 
          autoPlay 
          muted 
          loop 
          preload="auto"
        >
          <source src={videoSrc} type="video/mp4" />
        </video>
        {!isLoaded && (
          <div className="video-loading">
            <div className="loading-spinner"></div>
          </div>
        )}
      </div>

      <div className="hero-overlay"></div>
      <div className="hero-gradient-overlay"></div>

      <div className="hero-content container">
        <div className="hero-badge">Exclusive Membership</div>
        <h1 className="hero-title">
          <span className="hero-title-line">The World's Leading</span>
          <span className="hero-title-line">Private Society For</span>
          <span className="hero-title-accent">Trustworthy Leadership</span>
        </h1>
        <p className="hero-sub">Curating leadership experiences across Business, Hospitality and Culture.</p>

        <div className="hero-actions">
          <a className="btn primary" href="#contact" onClick={(e) => handleSmoothScroll(e, '#contact')}>
            <span>Request Membership Guidance</span>
            <svg width="16" height="16" viewBox="0 0 16 16" fill="none" xmlns="http://www.w3.org/2000/svg">
              <path d="M6 12L10 8L6 4" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
            </svg>
          </a>
          <a className="btn ghost" href="#offerings" onClick={(e) => handleSmoothScroll(e, '#offerings')}>Explore Offerings</a>
        </div>

        <div className="hero-stats">
          <div className="stat-item">
            <div className="stat-number">500+</div>
            <div className="stat-label">Members</div>
          </div>
          <div className="stat-item">
            <div className="stat-number">50+</div>
            <div className="stat-label">Events</div>
          </div>
          <div className="stat-item">
            <div className="stat-number">20+</div>
            <div className="stat-label">Countries</div>
          </div>
        </div>

        <div className="video-controls" aria-hidden="false">
          <button 
            className="vc-btn" 
            title={isMuted ? "Unmute video" : "Mute video"} 
            onClick={toggleSound}
            aria-label={isMuted ? "Unmute video" : "Mute video"}
          >
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
              {isMuted ? (
                <>
                  <path d="M11 5L6 9H2V15H6L11 19V5Z" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                  <path d="M19 9L23 13M23 9L19 13" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                </>
              ) : (
                <>
                  <path d="M11 5L6 9H2V15H6L11 19V5Z" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                  <path d="M19 9C19.5 9.5 20 10.5 20 12C20 13.5 19.5 14.5 19 15" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                  <path d="M23 5C24 6 25 8.5 25 12C25 15.5 24 18 23 19" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                </>
              )}
            </svg>
          </button>
          <button 
            className="vc-btn" 
            title={isPlaying ? "Pause video" : "Play video"} 
            onClick={togglePlay}
            aria-label={isPlaying ? "Pause video" : "Play video"}
          >
            {isPlaying ? (
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                <rect x="6" y="4" width="4" height="16" fill="currentColor"/>
                <rect x="14" y="4" width="4" height="16" fill="currentColor"/>
              </svg>
            ) : (
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path d="M5 3L19 12L5 21V3Z" fill="currentColor"/>
              </svg>
            )}
          </button>
        </div>
      </div>
    </section>
  )
}

