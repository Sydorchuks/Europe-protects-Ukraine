import { useState } from "react"
import Container from "../../ui/Container/Container"
import Button from "../../ui/Button/Button"
import "./Header.css"

export default function Header() {
  const [menuOpen, setMenuOpen] = useState(false)

  return (
    <>
      <header className="header">
        <Container>
          <div className="header-inner">

            <img src="/logo.png" className="logo" />

            <nav className="header-nav">
              <a href="#">ABOUT</a>
              <a href="#">CONTRIBUTE</a>
              <a href="#">HIGHLIGHTS</a>
              <a href="#">TEAM</a>
              <a href="#">PARTNERS</a>
              <a href="#">CONTACTS</a>
            </nav>

            <div className="header-right">
              <div className="header-donate">
                <Button variant="outline">Donate now</Button>
              </div>

              <button className="burger" onClick={() => setMenuOpen(true)}>
                <img src="/burger.png" />
              </button>
            </div>

          </div>
        </Container>
      </header>

      {menuOpen && (
        <div className="mobile-menu">

          <div className="mobile-header">
            <img src="/logo.png" className="logo" />

            <button className="close" onClick={() => setMenuOpen(false)}>
              <img src="/burger-close.png" />
            </button>
          </div>

          <div className="mobile-content">

            <div className="mobile-decor">
              <img src="/flag.png" className="mobile-flag" />
            </div>

            <nav className="mobile-nav">
              <a href="#">ABOUT</a>
              <a href="#">CONTRIBUTE</a>
              <a href="#">HIGHLIGHTS</a>
              <a href="#">TEAM</a>
              <a href="#">PARTNERS</a>
              <a href="#">CONTACTS</a>

              <Button variant="outline">Donate now</Button>
            </nav>

          </div>

        </div>
      )}
    </>
  )
}