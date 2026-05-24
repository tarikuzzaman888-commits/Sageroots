import Image from 'next/image'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import { PortableText } from '@portabletext/react'
import { IconCalendar, IconClock, IconTag, IconUser } from '@tabler/icons-react'
import BlogSidebar from '@/components/blog/BlogSidebar'
import InnerHero from '@/components/shared/InnerHero'
import { getAdjacentPosts, getPostBySlug, getPostSlugs } from '@/lib/queries'
import { portableTextComponents } from '@/lib/portableText'
import { urlFor } from '@/lib/sanity'
import { formatDate, wordCountFromPortableText } from '@/lib/utils'

export async function generateStaticParams() {
  const slugs = (await getPostSlugs()) || []
  return slugs.map((item: any) => ({ slug: item.slug }))
}

export async function generateMetadata({ params }: { params: { slug: string } }) {
  const post = await getPostBySlug(params.slug)
  return {
    title: post?.seoTitle || post?.title || 'Blog',
    description: post?.seoDescription || post?.excerpt,
  }
}

export default async function BlogPostPage({ params }: { params: { slug: string } }) {
  const post = await getPostBySlug(params.slug)
  if (!post) notFound()
  const adjacent = await getAdjacentPosts(post.publishedAt)
  const readTime = Math.max(1, Math.ceil(wordCountFromPortableText(post.body) / 200))
  return (
    <main>
      <InnerHero title={post.title} subtitle={formatDate(post.publishedAt)} breadcrumb={[{ label: 'Blog', href: '/blog' }, { label: post.title }]} />
      <section className="single-section">
        <div className="container single-grid">
          <article className="post-article">
            {post.mainImage ? <Image className="post-featured" src={urlFor(post.mainImage).width(900).height(360).url()} alt={post.mainImage.alt || post.title} width={900} height={360} /> : null}
            <div className="post-body">
              <h1 className="post-title">{post.title}</h1>
              <div className="post-meta-bar">
                <span><IconCalendar size={15} /> {formatDate(post.publishedAt)}</span>
                <span><IconUser size={15} /> {post.author || 'Sageroots Team'}</span>
                {post.categories?.[0] ? <span><IconTag size={15} /> {post.categories[0]}</span> : null}
                <span><IconClock size={15} /> {readTime} min read</span>
              </div>
              <div className="post-content">
                <PortableText value={post.body || []} components={portableTextComponents} />
              </div>
              <div className="tag-row">{(post.categories || []).map((cat: string) => <span className="tag" key={cat}>{cat}</span>)}</div>
              <div className="post-nav">
                {adjacent.previous ? <Link className="learn-link" href={`/blog/${adjacent.previous.slug.current}`}>← {adjacent.previous.title}</Link> : <span />}
                {adjacent.next ? <Link className="learn-link" href={`/blog/${adjacent.next.slug.current}`}>{adjacent.next.title} →</Link> : <span />}
              </div>
            </div>
          </article>
          <BlogSidebar />
        </div>
      </section>
    </main>
  )
}
