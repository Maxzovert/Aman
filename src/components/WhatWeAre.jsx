export default function WhatWeAre() {
  return (
    <section id="what" className="section section-white">
      <div className="container grid-two">
        <div className="text-col">
          <h2>What We Are</h2>
          <p className="lead">SociisGroup organises exclusive leadership events and learning experiences for large business partners and their senior teams. We verify conduct, design invisible governance, and craft environments where leadership is practiced and proven.</p>

          <h3>We are:</h3>
          <ul className="checklist">
            <li>Private Members Club — Invitation only, limited seats per year</li>
            <li>For-Profit with Public Benefit — Verified Benefit Corporation</li>
            <li>Behavioural Governance System — The LIME Code™</li>
            <li>Overseen by Strategic Watchdog — Sociis Ethical Council™</li>
          </ul>
        </div>

        <div className="media-col">
          <img 
            src="https://images.unsplash.com/photo-1521737604893-d14cc237f11d?w=800&h=1200&fit=crop&q=80"
            alt="SociisGroup gathering" 
            loading="lazy" 
          />
        </div>
      </div>
    </section>
  )
}

