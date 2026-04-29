import { useRef, useState } from "react"
import Container from "../../ui/Container/Container"
import Badge from "../../ui/Badge/Badge"

import "./Achievement.css"
import AchievementCard from "./AchievementCard/AchievementCard"

export default function Achievements() {
  const data = [
    {
      title: "PROTECTION",
      bgImage: "/card-bg1.png",
      icon: "/icon-protection.png",
      items: ["Helmets", "Bulletproof vests", "Tactical clothing"],
      goal: 1500,
      raised: 827
    },
    {
      title: "ACCESSORIES",
      bgImage: "/card-bg2.png",
      icon: "/icon-protection.png",
      items: ["Special devices", "Radio system", "Drones"],
      goal: 1000,
      raised: 330
    },
    {
      title: "MEDICAL",
      bgImage: "/card-bg3.png",
      icon: "/icon-medical.png",
      items: ["Medicines", "Medical equipment", "Individual AID kits"],
      goal: 200,
      raised: 50
    },
    {
      title: "TRANSPORT",
      bgImage: "/card-bg4.png",
      icon: "/icon-transport.png",
      items: ["SUV", "Ambulance vehicles", "Other vehicles"],
      goal: 10000,
      raised: 6737
    }
  ]

  const ref = useRef<HTMLDivElement>(null)
  const [scroll, setScroll] = useState(0)

  const handleScroll = () => {
    if (!ref.current) return
    const { scrollLeft, scrollWidth, clientWidth } = ref.current
    const percent = scrollLeft / (scrollWidth - clientWidth)
    setScroll(percent)
  }

  return (
    <section className="achievements">
      <Container>

        <Badge>Achievements</Badge>

        <h2 className="achievements-title">
          ACHIEVEMENTS
        </h2>

        <div
          className="achievements-grid"
          ref={ref}
          onScroll={handleScroll}
        >
          {data.map((card, i) => (
            <AchievementCard key={i} {...card} />
          ))}
        </div>

        <div className="fake-scroll">
          <div
            className="fake-thumb"
            style={{ left: `${scroll * 70}%` }}
          />
        </div>

      </Container>
    </section>
  )
}