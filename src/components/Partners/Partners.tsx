import "./Partners.css"

export default function Partners() {
  return (
    <section className="partners">

      <div className="partners-top">

        <div className="partners-info">

          <div className="partners-row">
            <img src="/location.svg" className="partners-icon" />
            <span>BRUSSELS, BELGIUM RUE D'ARLON 53, 1000</span>
          </div>

          <div className="partners-row">
            <img src="/mail.svg" className="partners-icon" />
            <span>INFO@PROMOTEUKRAINE.ORG</span>
          </div>

        </div>

        <div className="partners-flag">
          <img src="/flag-ukraine.png" className="partners-flag-bg" />
          <img src="/shield.png" className="partners-flag-logo" />
        </div>

      </div>

      <div className="partners-bottom">

        <h3 className="partners-title">
          TOGETHER<br />WITH
        </h3>

        <div className="partners-box">
          <img src="/promote-ukraine.png" />
          <img src="/kolo_logo.png" />
          <img src="/alde-party-logo.png.png" />
          <img src="/ucs-hub-logo.png.png" />
        </div>

      </div>

    </section>
  )
}