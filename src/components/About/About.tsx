import Container from "../../ui/Container/Container"
import Badge from "../../ui/Badge/Badge"
import "./About.css"

export default function About() {
  return (
    <section className="about">
      <Container>

        <div className="about-inner">

          <div className="about-left">
            <Badge>About</Badge>

            <h2 className="about-title">
              ABOUT THE <span>PROJECT</span>
            </h2>

            <p>
              We can do more, as politicians, as citizens. Ukraine needs your help to protect hundreds and thousands of Ukrainian defenders and save millions of lives of Ukrainian citizens. This is what stops Russia from winning the war against everything Europe stands for.
            </p>
          </div>

          <div className="about-right">
            <p>
              Let’s take this campaign forward across the whole of Europe! Let’s unite, as liberal, democratic and centrist forces, to mobilise people to financially behind Ukraine. Let’s put our money where our mouth is… because small contributions can make a massive difference!
            </p>
          </div>

        </div>

      </Container>
    </section>
  )
}