const offerings = [
  {
    title: "Sociis Network™",
    description: "Relationships built on conduct that embed new behavioural norms inside organisations.",
    image: "https://images.unsplash.com/photo-1556761175-5973dc0f32e7?w=1200&h=800&fit=crop&q=80",
    link: "https://sociisgroup.com/sociis-network",
    alt: true
  },
  {
    title: "Sociis House",
    description: "Operational leadership learning portal connecting peers worldwide.",
    image: "https://images.unsplash.com/photo-1521737604893-d14cc237f11d?w=1200&h=800&fit=crop&q=80",
    link: "https://sociisgroup.com/sociis-house",
    alt: false
  },
  {
    title: "Iconic Experiences",
    description: "Intimate gatherings that turn principles into presence and behaviour into proof.",
    image: "https://images.unsplash.com/photo-1511578314322-379afb476865?w=1200&h=800&fit=crop&q=80",
    link: "https://sociisgroup.com/iconic-experiences",
    alt: true
  },
  {
    title: "Media & Culture",
    description: "Curated programming that supports leadership cultivation.",
    image: "https://images.unsplash.com/photo-1497366216548-37526070297c?w=1200&h=800&fit=crop&q=80",
    link: "https://sociisgroup.com/media-culture",
    alt: false
  },
  {
    title: "Sociis Ethical Council™",
    description: "Independent oversight ensuring integrity of membership and practices.",
    image: "https://images.unsplash.com/photo-1552664730-d307ca884978?w=1200&h=800&fit=crop&q=80",
    link: "https://sociisgroup.com/ethical-council",
    alt: true
  },
  {
    title: "The LIME Code™",
    description: "A behavioural standard for verifying leadership conduct and trustworthiness.",
    image: "https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?w=1200&h=800&fit=crop&q=80",
    link: "https://sociisgroup.com/lime-code",
    alt: false
  }
]

export default function Offerings() {
  return (
    <section id="offerings" className="section section-light">
      <div className="container tiles">
        {offerings.map((offering, index) => (
          <a 
            key={index}
            className={`tile tile--large ${offering.alt ? 'tile--alt' : ''}`} 
            href={offering.link}
          >
            <img 
              className="tile-media" 
              src={offering.image} 
              alt={offering.title}
              loading="lazy" 
            />
            <div className="tile-overlay">
              <h3 className="tile-title">{offering.title}</h3>
              <p className="tile-desc">{offering.description}</p>
            </div>
          </a>
        ))}
      </div>
    </section>
  )
}

