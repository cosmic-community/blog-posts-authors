// app/authors/[slug]/page.tsx
import Link from 'next/link'
import { notFound } from 'next/navigation'
import { getAuthor, getPostsByAuthor, getMetafieldValue } from '@/lib/cosmic'
import PostGrid from '@/components/PostGrid'

export default async function AuthorPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params
  const author = await getAuthor(slug)

  if (!author) {
    notFound()
  }

  const posts = await getPostsByAuthor(author.id)
  const name = getMetafieldValue(author.metadata?.name) || author.title
  const bio = getMetafieldValue(author.metadata?.bio)
  const email = getMetafieldValue(author.metadata?.email)
  const avatar = author.metadata?.avatar

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      {/* Author header */}
      <div className="flex flex-col items-center text-center mb-12">
        {avatar ? (
          <img
            src={`${avatar.imgix_url}?w=200&h=200&fit=crop&auto=format,compress`}
            alt={name}
            width={100}
            height={100}
            className="h-24 w-24 rounded-full object-cover ring-4 ring-brand-50"
          />
        ) : (
          <div className="flex h-24 w-24 items-center justify-center rounded-full bg-brand-100 text-4xl ring-4 ring-brand-50">
            👤
          </div>
        )}
        <h1 className="mt-4 text-3xl font-extrabold tracking-tight text-gray-900">{name}</h1>
        {bio && <p className="mt-3 max-w-2xl text-gray-600">{bio}</p>}
        {email && (
          <a href={`mailto:${email}`} className="mt-3 text-sm font-medium text-brand-600 hover:text-brand-700">
            {email}
          </a>
        )}
      </div>

      <h2 className="text-2xl font-bold text-gray-900 mb-6">
        Posts by {name}
      </h2>
      <PostGrid posts={posts} emptyMessage={`${name} hasn't published any posts yet.`} />

      <div className="mt-12">
        <Link href="/authors" className="text-brand-600 hover:text-brand-700 font-medium">
          ← Back to all authors
        </Link>
      </div>
    </div>
  )
}