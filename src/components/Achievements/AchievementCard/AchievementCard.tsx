
import Button from "../../../ui/Button/Button"
import "./AchievementCard.css"

type AchievementCardProps = {
  title: string
  bgImage: string
  icon: string
  items: string[]
  goal: number
  raised: number
}

export default function AchievementCard({
  title,
  bgImage,
  icon,
  items,
  goal,
  raised
}: AchievementCardProps) {
  const percent = Math.min((raised / goal) * 100, 100)
  const toGo = goal - raised

  return (
    <div className="achievement-card">

    <div
      className="achievement-image"
      style={{ backgroundImage: `url(${bgImage})` }}
    >
      <img src={icon} className="achievement-icon" />

      <div className="achievement-label">
        {title}
      </div>
    </div>

      <ul className="achievement-list">
        {items.map((item, i) => (
          <li key={i}>{item}</li>
        ))}
      </ul>

      <div className="achievement-progress">
        <div className="bar">
          <div
            className="fill"
            style={{ width: `${percent}%` }}
          />
        </div>

        <div className="stats">
          <div>
            <span>Goals</span>
            <strong>${goal.toLocaleString()}</strong>
          </div>
          <div>
            <span>Raised</span>
            <strong>${raised.toLocaleString()}</strong>
          </div>
          <div>
            <span>To Go</span>
            <strong>${toGo.toLocaleString()}</strong>
          </div>
        </div>
      </div>

      <Button variant="outline">
        Make donation
      </Button>

    </div>
  )
}