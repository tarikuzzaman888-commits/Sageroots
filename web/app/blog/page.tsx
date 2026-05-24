import type { Metadata } from 'next'
import BlogCard from '@/components/blog/BlogCard'
import InnerHero from '@/components/shared/InnerHero'
import { getPosts } from '@/lib/queries'

export const metadata: Metadata = {
  title: 'Blog & Updates',
}

export default async function BlogPage() {
  const posts = (await getPosts(12)) || []
  return (
    <main>
      <InnerHero title="Blog & Updates" subtitle="Tips, guides and news for international students." breadcrumb={[{ label: 'Blog' }]} />
      <section className="blog-section">
        <div className="container blog-grid">
          {posts.map((post: any) => <BlogCard post={post} key={post._id} />)}
          {!posts.length ? <p>No posts yet. Add your first article in Sanity Studio.</p> : null}
        </div>
      </section>
    </main>
  )
}

