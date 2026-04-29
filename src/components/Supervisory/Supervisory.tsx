import { useState } from "react"
import Container from "../../ui/Container/Container"
import "./Supervisory.css"

const people = [
  {
    name: "Petras Austrevicius",
    role: "MEP",
    images: ["/p1.jpg", "/p2.png", "/p3.png", "/p4.png", "/p5.png"]
  },
  {
    name: "Anna Kowalska",
    role: "Coordinator",
    images: ["/p2.png", "/p1.jpg", "/p3.png", "/p4.png", "/p5.png"]
  },
  {
    name: "John Smith",
    role: "Advisor",
    images: ["/p3.png", "/p1.jpg", "/p2.png", "/p4.png", "/p5.png"]
  },
  {
    name: "Ilia Topuria",
    role: "UFC 2 division champion",
    images: ["/p4.png", "/p1.jpg", "/p2.png", "/p3.png", "/p5.png"]
  },
  {
    name: "Lebron James",
    role: "THE BASKETBALL GOAT",
    images: ["/p5.png", "/p1.jpg", "/p2.png", "/p3.png", "/p4.png"]
  },
]

export default function Supervisory() {
  const [activePerson, setActivePerson] = useState(0)
  const [activeImage, setActiveImage] = useState(0)

  const person = people[activePerson]

  const handleSelectPerson = (index: number) => {
    setActivePerson(index)
    setActiveImage(0)
  }

  return (
    <section className="board">
      <Container>

        <span className="board-badge">Partners</span>
        <h2 className="board-title">SUPERVISORY BOARD</h2>

        <div className="board-content">

          <div className="board-left">
            <img
              src={person.images[activeImage]}
              className="board-main-img"
            />

            <img
              src="/dots-pattern.png"
              className="board-dots"
            />
          </div>

          <div className="board-right">

            <div className="board-grid">
              {person.images.map((img, i) => (
                <img
                  key={i}
                  src={img}
                  onClick={() => setActiveImage(i)}
                  className={i === activeImage ? "active" : ""}
                />
              ))}
            </div>

            <div className="board-info">
              <h3>{person.name}</h3>
              <p>{person.role}</p>

              <div className="board-dots-slider">
                {person.images.map((_, i) => (
                  <span
                    key={i}
                    className={i === activeImage ? "active" : ""}
                    onClick={() => setActiveImage(i)}
                  />
                ))}
              </div>
            </div>

            <div className="board-scroll">
              {people.map((p, i) => (
                <img
                  key={i}
                  src={p.images[0]}
                  onClick={() => handleSelectPerson(i)}
                  className={i === activePerson ? "active" : ""}
                />
              ))}
            </div>

          </div>

        </div>

      </Container>
    </section>
  )
}