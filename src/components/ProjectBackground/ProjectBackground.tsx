import "./ProjectBackground.css"

export default function ProjectBackground() {
  return (
    <section className="project">

      <div className="project-container">

        <span className="project-badge">Background</span>

        <h2 className="project-title">
          <span>PROJECT</span> BACKGROUND
        </h2>

        <p className="project-desc">
          This project is led by two organization, where Promote Ukraine has
          in depth expertise of the best European practice and Kolo is
          operating on the ground in Ukraine and aware on all details.
        </p>

        <div className="project-cards">

          <div className="project-card">
            <img src="/kolo_logo.png" className="project-logo" />

            <p>
              For more than eight years, the KOLO Foundation has been conducting
              large-scale medical, educational, and cultural projects. Why were
              these areas chosen? We believe that human life cannot be imagined
              without access to high-quality medical treatment, education, and
              cultural development.
            </p>

            <a href="#" className="project-link">
              <img src="/pdf-icon.png" className="project-pdf" />
              Download Presentation
            </a>
          </div>

          <div className="project-card">
            <img src="/promote-ukraine.png" className="project-logo" />

            <p>
              We help the Ukrainian voice to be heard loud and clear in the
              European Union and beyond. By telling its story, connecting the
              experts, advocating, cooperating, coordinating and helping in
              every way we can.
            </p>

            <a href="#" className="project-link">
              <img src="/pdf-icon.png" className="project-pdf" />
              Download Presentation
            </a>
          </div>

        </div>

      </div>

      <div className="project-map-wrapper">
        <div className="project-map" />
      </div>

      <div className="project-decor">
        <img src="/decor-circles.png" alt="" />
      </div>

    </section>
  )
}