'use client'

import Image from 'next/image'
import Link from 'next/link'
import { motion } from 'framer-motion'
import { IconArticle, IconArrowRight } from '@tabler/icons-react'
import { urlFor } from '@/lib/sanity'
import { formatDate, truncate } from '@/lib/utils'

export default function BlogCard({ post }: { post: any }) {
  const href = `/blog/${post.slug?.current || post.slug}`
  return (
    <motion.article className="blog-card" whileHover={{ y: -4 }}>
      <Link className="blog-thumb" href={href}>
        {post.mainImage ? (
          <Image src={urlFor(post.mainImage).width(500).height(260).url()} alt={post.mainImage.alt || post.title} fill style={{ objectFit: 'cover' }} />
        ) : (
          <IconArticle size={44} />
        )}
      </Link>
      <div className="blog-body">
        <div className="blog-meta">
          {post.categories?.[0] ? <span className="blog-cat-tag">{post.categories[0]}</span> : null}
          <span>{formatDate(post.publishedAt)}</span>
        </div>
        <h3 className="blog-title"><Link href={href}>{post.title}</Link></h3>
        <p className="blog-excerpt">{truncate(post.excerpt, 120)}</p>
        <Link className="blog-read-more" href={href}>Read more <IconArrowRight size={16} /></Link>
      </div>
    </motion.article>
  )
}

