import "./Title.css"

interface TitleProps {
  children: React.ReactNode
  withLine?: boolean
}

export default function Title({ children, withLine }: TitleProps) {
  return (
    <div className="title-wrapper">
      {withLine && <div className="title-line" />}
      <h2 className="title">{children}</h2>
    </div>
  )
}