import Link from 'next/link'

type Crumb = { label: string; href?: string }

type Props = {
  breadcrumb?: Crumb[]
  title: string
  subtitle: string
}

export default function InnerHero({ breadcrumb = [], title, subtitle }: Props) {
  return (
    <section className="inner-hero">
      <div className="container">
        <div className="breadcrumb">
          <Link href="/">Home</Link>
          {breadcrumb.map((item) => (
            <span key={item.label}>
              <span> / </span>
              {item.href ? <Link href={item.href}>{item.label}</Link> : <span>{item.label}</span>}
            </span>
          ))}
        </div>
        <h1>{title}</h1>
        <p>{subtitle}</p>
      </div>
    </section>
  )
}

