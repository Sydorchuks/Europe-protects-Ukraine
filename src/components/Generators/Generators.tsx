import Container from "../../ui/Container/Container"
import Button from "../../ui/Button/Button"
import Badge from "../../ui/Badge/Badge"
import "./Generators.css"

export default function Generators() {
  return (
    <section className="generators">
      <Container>
        <div className="generators-inner">

          <div className="generators-left">
            <Badge>Generators</Badge>

            <h2 className="generators-title">
                <span className="nowrap">
                    Light Up <span className="blue">Christmas</span>
                </span>
                <br />
                for <span className="yellow">Ukraine</span>
            </h2>

            <p className="generators-text">
              Feel free to make a donation via card payment, you can provide any
              amount of donation within one of our categories: <strong>Generators</strong>
            </p>

            <Button>Make donation</Button>
          </div>

          <div className="generators-right">
            <img src="/generator-tree.png" className="generator-image" />
          </div>

        </div>
      </Container>
    </section>
  )
}