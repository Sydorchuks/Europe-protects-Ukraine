import { useState, useRef } from "react"
import "./Team.css"

const team = [
  {
    name: "Olena Kryvenko",
    role: "Executive on behalf of Kolo",
    img: "/team1.png",
  },
  {
    name: "Olena Kuzhym",
    role: "Executive on behalf of Promote Ukraine",
    img: "/team2.png",
  },
  {
    name: "Vasyl Kushmuns",
    role: "Humanitarian aid coordinator in Belgium",
    img: "/team3.png",
  },
  {
    name: "Bohdan Yeromenko",
    role: "IT coordinator",
    img: "/team4.png",
  },
  {
    name: "Ivanna Malchevska",
    role: "SMM specialist",
    img: "/team5.png",
  },
  {
    name: "Artem Shostak",
    role: "PR/Marketing specialist",
    img: "/team6.png",
  },
]

export default function Team() {
  const [active, setActive] = useState(0)
  const thumbsRef = useRef<HTMLDivElement>(null)

  const scrollThumbs = (index: number) => {
    if (!thumbsRef.current) return
    thumbsRef.current.scrollTo({
      left: index * 70,
      behavior: "smooth",
    })
  }

  const prevSlide = () => {
    setActive((prev) => {
      const next = prev === 0 ? team.length - 1 : prev - 1
      scrollThumbs(next)
      return next
    })
  }

  const nextSlide = () => {
    setActive((prev) => {
      const next = prev === team.length - 1 ? 0 : prev + 1
      scrollThumbs(next)
      return next
    })
  }

  const person = team[active]

  return (
    <section className="team">
      <div className="team-container">

        <span className="team-badge">Team</span>

        <h2 className="team-title">OUR TEAM</h2>

        <div className="team-slider">
          <div className="team-main-wrapper">
            <img src={person.img} className="team-main-img" />

            <button className="team-arrow left" onClick={prevSlide}>‹</button>
            <button className="team-arrow right" onClick={nextSlide}>›</button>
          </div>

          <h3>{person.name}</h3>
          <p>{person.role}</p>

          <div className="team-thumbs" ref={thumbsRef}>
            {team.map((p, i) => (
              <img
                key={i}
                src={p.img}
                className={`team-thumb ${i === active ? "active" : ""}`}
                onClick={() => {
                  setActive(i)
                  scrollThumbs(i)
                }}
              />
            ))}
          </div>

          <div className="team-progress">
            <div
              className="team-progress-bar"
              style={{ width: `${((active + 1) / team.length) * 100}%` }}
            />
          </div>
        </div>

        <div className="team-grid">
          {team.map((person, i) => (
            <div className="team-card" key={i}>
              <img src={person.img} className="team-img" />
              <h3>{person.name}</h3>
              <p>{person.role}</p>
            </div>
          ))}
        </div>

      </div>
    </section>
  )
}