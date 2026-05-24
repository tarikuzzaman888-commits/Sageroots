import { groq } from 'next-sanity'
import { client } from './sanity'

export const siteSettingsQuery = groq`*[_type == "siteSettings"][0]`
export const servicesQuery = groq`*[_type == "service"] | order(order asc){..., slug}`
export const serviceBySlugQuery = groq`*[_type == "service" && slug.current == $slug][0]`
export const testimonialsQuery = groq`*[_type == "testimonial"] | order(order asc)`
export const featuredTestimonialsQuery = groq`*[_type == "testimonial" && featured == true] | order(order asc)[0...4]`
export const scholarshipsQuery = groq`*[_type == "scholarship"] | order(order asc)`
export const postsQuery = groq`*[_type == "post"] | order(publishedAt desc)[0...$limit]{_id,title,slug,excerpt,mainImage,publishedAt,categories}`
export const postSlugsQuery = groq`*[_type == "post" && defined(slug.current)]{ "slug": slug.current }`
export const postBySlugQuery = groq`*[_type == "post" && slug.current == $slug][0]`
export const adjacentPostsQuery = groq`{
  "previous": *[_type == "post" && publishedAt < $publishedAt] | order(publishedAt desc)[0]{title,slug},
  "next": *[_type == "post" && publishedAt > $publishedAt] | order(publishedAt asc)[0]{title,slug}
}`
export const foundationCoursesQuery = groq`*[_type == "foundationCourse"] | order(order asc)`
export const teamMembersQuery = groq`*[_type == "teamMember"] | order(order asc)`
export const categoriesQuery = groq`array::unique(*[_type == "post" && defined(categories)].categories[])`

async function safeFetch<T>(query: string, params?: Record<string, unknown>, fallback: T = null as T): Promise<T> {
  try {
    return await client.fetch<T>(query, params || {})
  } catch {
    return fallback
  }
}

export async function getSiteSettings(): Promise<any> {
  return safeFetch(siteSettingsQuery, undefined, null)
}

export async function getServices(): Promise<any[]> {
  return safeFetch(servicesQuery, undefined, [])
}

export async function getServiceBySlug(slug: string): Promise<any> {
  return safeFetch(serviceBySlugQuery, { slug }, null)
}

export async function getTestimonials(): Promise<any[]> {
  return safeFetch(testimonialsQuery, undefined, [])
}

export async function getFeaturedTestimonials(): Promise<any[]> {
  return safeFetch(featuredTestimonialsQuery, undefined, [])
}

export async function getScholarships(): Promise<any[]> {
  return safeFetch(scholarshipsQuery, undefined, [])
}

export async function getPosts(limit = 12): Promise<any[]> {
  return safeFetch(postsQuery, { limit }, [])
}

export async function getPostSlugs(): Promise<any[]> {
  return safeFetch(postSlugsQuery, undefined, [])
}

export async function getPostBySlug(slug: string): Promise<any> {
  return safeFetch(postBySlugQuery, { slug }, null)
}

export async function getAdjacentPosts(publishedAt: string): Promise<any> {
  return safeFetch(adjacentPostsQuery, { publishedAt }, { previous: null, next: null })
}

export async function getFoundationCourses(): Promise<any[]> {
  return safeFetch(foundationCoursesQuery, undefined, [])
}

export async function getTeamMembers(): Promise<any[]> {
  return safeFetch(teamMembersQuery, undefined, [])
}

export async function getCategories(): Promise<string[]> {
  return safeFetch(categoriesQuery, undefined, [])
}
