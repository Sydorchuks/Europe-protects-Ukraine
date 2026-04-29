import "./ContributeCard.css"

type Type = "card" | "bank" | "custom"

type Props = {
  type: Type
}

export default function ContributeCard({ type }: Props) {
  if (type === "card") {
    return (
      <div className="contribute-card">
        <div className="card-header">
          <img src="/icon-card.png" />
          <h5>Donate via card payment</h5>
        </div>

        <div className="card-body">
          <p className="label">Make donation to purpose:</p>

          <div className="radio-group">
            {["Generators", "Accessories", "Medical", "Transport", "Protection"].map((item) => (
              <label key={item}>
                <input type="radio" name="donation" />
                {item}
              </label>
            ))}
          </div>
        </div>

        <button className="donate-btn">
          Make donation →
        </button>
      </div>
    )
  }

  if (type === "bank") {
    return (
      <div className="contribute-card">
        <div className="card-header">
          <img src="/icon-card.png" />
          <h5>Donate via bank transfer</h5>
        </div>

        <div className="card-body text">
          <p><strong>General donation - all purposes:</strong></p>
          <p>Account number: BE63 0019 2755 5708</p>
          <p>Reference: Ukraine needs you</p>
          <p>SWIFT/BIC: GEBABEBBXXX</p>
          <p>Account holder: Promote Ukraine</p>
          <p>Bank: BNP Paribas Fortis</p>
        </div>
      </div>
    )
  }

  return (
    <div className="contribute-card">
      <div className="card-header">
        <img src="/icon-card.png" />
        <h5>Custom contribution</h5>
      </div>

      <div className="card-body text">
        <p>
          If you have a particular ideas on what to do donate and want to discuss it with our team,
          please contact us via following email.
        </p>

        <p><strong>Contact details:</strong></p>
        <p>ukraineneedsyou@promoteukraine.org</p>
      </div>
    </div>
  )
}