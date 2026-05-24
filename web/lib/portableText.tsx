import Image from 'next/image'
import { PortableTextComponents } from '@portabletext/react'
import { urlFor } from './sanity'

export const portableTextComponents: PortableTextComponents = {
  types: {
    image: ({ value }) => {
      if (!value?.asset) return null
      return (
        <figure style={{ margin: '24px 0' }}>
          <Image
            src={urlFor(value).width(900).height(460).url()}
            alt={value.alt || ''}
            width={900}
            height={460}
            style={{ borderRadius: 8, margin: '0 auto', objectFit: 'cover' }}
          />
        </figure>
      )
    },
  },
  marks: {
    link: ({ children, value }) => (
      <a href={value?.href} target="_blank" rel="noopener noreferrer" style={{ color: 'var(--green)' }}>
        {children}
      </a>
    ),
  },
  block: {
    h2: ({ children }) => <h2 className="post-content-h2">{children}</h2>,
    h3: ({ children }) => <h3>{children}</h3>,
    blockquote: ({ children }) => <blockquote>{children}</blockquote>,
  },
}
