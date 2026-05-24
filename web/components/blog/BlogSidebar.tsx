import Link from 'next/link'
import { IconBrandWhatsapp } from '@tabler/icons-react'
import { getCategories, getPosts, getSiteSettings } from '@/lib/queries'

export default async function BlogSidebar() {
  const [posts, categories, settings] = await Promise.all([getPosts(4), getCategories(), getSiteSettings()])
  return (
    <aside className="blog-sidebar">
      <div className="blog-sidebar-widget">
        <div className="logo">
          <div className="logo-mark">SR</div>
          <div>
            <div className="logo-title" style={{ color: 'var(--dark)' }}>Sageroots</div>
            <div className="logo-sub" style={{ color: '#4b7159' }}>UK education guidance</div>
          </div>
        </div>
        <p>Personalised support for UK applications, scholarships, visas and student arrival.</p>
        <Link className="btn-dark" href="/about">Learn more</Link>
      </div>
      <div className="blog-sidebar-widget">
        <h3>Recent posts</h3>
        {(posts || []).map((post: any) => (
          <Link className="recent-post-item" href={`/blog/${post.slug.current}`} key={post._id}>{post.title}</Link>
        ))}
      </div>
      <div className="blog-sidebar-widget">
        <h3>Categories</h3>
        <div className="tag-row">{(categories || []).map((cat: string) => <span className="tag" key={cat}>{cat}</span>)}</div>
      </div>
      <div className="blog-sidebar-widget">
        <h3>Need guidance?</h3>
        <p>Speak with a Sageroots advisor about your UK study options.</p>
        <a className="btn-green" href={settings?.whatsappLink || '#'}><IconBrandWhatsapp size={18} /> Chat now</a>
      </div>
    </aside>
  )
}

