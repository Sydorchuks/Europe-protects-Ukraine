import "./Hero.css"

export default function Hero() {
  return (
    <section className="hero">

      <div className="hero-content">
        <h1 className="hero-title">
          <span className="blue">UKRAINE</span>
          <span className="yellow">NEEDS</span>
          <span className="black">YOU!</span>
        </h1>

        <img
          src="/powered-by.png"
          className="hero-powered"
        />
      </div>

      <img
        src="/hero-map-outline.png"
        className="hero-image"
      />

    </section>
  )
}