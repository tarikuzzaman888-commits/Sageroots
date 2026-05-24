type Props = {
  eyebrow: string
  title: string
  text?: string
}

export default function SectionHeader({ eyebrow, title, text }: Props) {
  return (
    <div className="section-header">
      <div className="eyebrow">{eyebrow}</div>
      <h2>{title}</h2>
      {text ? <p>{text}</p> : null}
    </div>
  )
}

