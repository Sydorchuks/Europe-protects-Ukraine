import "./Footer.css"

export default function Footer() {
  return (
    <footer className="footer">

      <div className="footer-top">

        <div className="footer-left">
          Brussels, Belgium<br />
          Rue d'Arlon 53, 1000
        </div>

        <div className="footer-center">
          <img src="/logo-footer.png" alt="logo" />
        </div>

        <div className="footer-right">
          <span>info@promoteukraine.org</span>

          <div className="footer-socials">
            <img src="/facebook.svg" />
            <img src="/instagram.svg" />
            <img src="/twitter.svg" />
            <img src="/youtube.svg" />
            <img src="/linkedin.svg" />
          </div>
        </div>

      </div>

      <div className="footer-bottom">
        © 2022. Ukraine needs you. All rights reserved
      </div>

    </footer>
  )
}