// app/categories/[slug]/page.tsx
import Link from 'next/link'
import { notFound } from 'next/navigation'
import { getCategory, getPostsByCategory, getMetafieldValue } from '@/lib/cosmic'
import PostGrid from '@/components/PostGrid'

export default async function CategoryPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params
  const category = await getCategory(slug)

  if (!category) {
    notFound()
  }

  const posts = await getPostsByCategory(category.id)
  const name = getMetafieldValue(category.metadata?.name) || category.title
  const description = getMetafieldValue(category.metadata?.description)

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <div className="text-center mb-12">
        <div className="inline-flex h-14 w-14 items-center justify-center rounded-2xl bg-brand-50 text-3xl mb-4">
          🏷️
        </div>
        <h1 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-gray-900">{name}</h1>
        {description && <p className="mt-3 max-w-2xl mx-auto text-lg text-gray-600">{description}</p>}
      </div>

      <PostGrid posts={posts} emptyMessage={`No posts in ${name} yet.`} />

      <div className="mt-12 text-center">
        <Link href="/categories" className="text-brand-600 hover:text-brand-700 font-medium">
          ← Back to all categories
        </Link>
      </div>
    </div>
  )
}