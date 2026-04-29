import { useState } from "react"
import Badge from "../../ui/Badge/Badge"
import "./Conribute.css"
import ContributeCard from "./ContributeCard"

export default function Contribute() {
  const [type, setType] = useState<"card" | "bank" | "custom">("card")
  const [active, setActive] = useState(0)

  return (
    <section className="contribute">

      <img src="/wave-top.png" className="wave wave-top" />

      <div className="contribute-container">

        <div className="contribute-left">
          <Badge>Contribute</Badge>

          <h2>WAYS TO CONTRIBUTE</h2>

          <p>
            Feel free to make a donation via card payment, you can provide any
            amount of donation within one of our categories: Protection,
            Accessories, Medical, Transport
          </p>

          <div className="buttons-wrapper">

            <div className="buttons">
              {[
                { label: "Card Payment", type: "card" },
                { label: "Bank Transfer", type: "bank" },
                { label: "Custom Contribution", type: "custom" },
              ].map((btn, i) => (
                <div key={i} className="button-row">

                  <button
                    className={active === i ? "active" : ""}
                    onClick={() => {
                      setActive(i)
                      setType(btn.type as any)
                    }}
                  >
                    {btn.label}
                  </button>

                  {active === i && (
                    <div className="dots">
                      {[1, 0.8, 0.6, 0.4, 0.2, 0.1].map((op, idx) => (
                        <span key={idx} style={{ opacity: op }} />
                      ))}
                    </div>
                  )}

                </div>
              ))}
            </div>

            <div className={`dot-indicator pos-${active}`} />

          </div>

        </div>

        <div className="contribute-right">
          <ContributeCard type={type} />
        </div>

      </div>

      <img src="/wave-bottom.png" className="wave wave-bottom" />

    </section>
  )
}