import "./Badge.css"

type Props = {
  children: React.ReactNode
}

export default function Badge({ children }: Props) {
  return (
    <div className="badge">
      {children}
    </div>
  )
}