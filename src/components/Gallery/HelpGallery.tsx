import { useState } from "react"
import Container from "../../ui/Container/Container"
import "./HelpGallery.css"

const images = [
  "/gallery-1.png",
  "/gallery-2.png",
  "/gallery-3.png",
  "/gallery-4.png",
]

export default function HelpGallery() {
  const [active, setActive] = useState(0)

  const prev = () => {
    setActive((prev) => (prev === 0 ? images.length - 1 : prev - 1))
  }

  const next = () => {
    setActive((prev) => (prev === images.length - 1 ? 0 : prev + 1))
  }

  return (
    <section className="help">
      <Container>
        <div className="help-inner">

          <div className="help-left">
            <img src={images[active]} className="main-img" />
          </div>

          <div className="help-right">

            <div className="help-bar">
              <img src="/ua-icon.png" />
            </div>

            <h2 className="title">HOW YOUR HELP</h2>

            <h3 className="subtitle">
              LOOKS LIKE IN <span>UKRAINE</span>
            </h3>

            <div className="slider-row">
              <button className="arrow left" onClick={prev}>‹</button>

              <div className="thumbs">
                {images.map((img, i) => (
                  <div
                    key={i}
                    className={`thumb ${active === i ? "active" : ""}`}
                    onClick={() => setActive(i)}
                  >
                    <img src={img} />
                  </div>
                ))}
              </div>

              <button className="arrow right" onClick={next}>›</button>
            </div>

          </div>

        </div>
      </Container>
    </section>
  )
}