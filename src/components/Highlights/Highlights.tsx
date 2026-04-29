import "./Highlights.css"

export default function Highlights() {
  return (
    <section className="highlights">
      <div className="container">

        <span className="highlights-badge">Highlights</span>
        <h2 className="highlights-title">HIGHLIGHTS</h2>

        <div className="highlights-grid">

          <div className="highlights-card">
            <img src="/p1-highlight.png" className="highlights-img" />
            <h3>
              Important message of support for Ukraine
            </h3>
            <a href="#" className="highlights-link">
              Visit the source
              <span className="arrow" />
            </a>
          </div>

          <div className="highlights-card">
            <img src="/p2-highlight.png" className="highlights-img" />
            <h3>
              Join our effort to provide much-needed assistance to..
            </h3>
            <a href="#" className="highlights-link">
              Visit the source 
              <span className="arrow" />
            </a>
          </div>

          <div className="highlights-card">
            <div className="video-wrapper">
              <img src="/p3-highlight.png" className="highlights-img" />
              <div className="play" />
            </div>

            <h3>
              Video message from ALDE members
            </h3>

            <a href="#" className="highlights-link">
              Visit the source
              <span className="arrow" />
            </a>
          </div>

        </div>

      </div>
    </section>
  )
}