// app/posts/[slug]/page.tsx
import Link from 'next/link'
import { notFound } from 'next/navigation'
import { getPost, getMetafieldValue } from '@/lib/cosmic'

export default async function PostPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params
  const post = await getPost(slug)

  if (!post) {
    notFound()
  }

  const featuredImage = post.metadata?.featured_image
  const content = getMetafieldValue(post.metadata?.content)
  const author = post.metadata?.author
  const category = post.metadata?.category
  const title = getMetafieldValue(post.metadata?.title) || post.title
  const excerpt = getMetafieldValue(post.metadata?.excerpt)

  return (
    <article>
      {/* Header */}
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 pt-12">
        {category && (
          <Link
            href={`/categories/${category.slug}`}
            className="inline-block rounded-full bg-brand-50 px-3 py-1 text-sm font-semibold text-brand-700 hover:bg-brand-100 transition-colors"
          >
            {getMetafieldValue(category.metadata?.name) || category.title}
          </Link>
        )}
        <h1 className="mt-4 text-3xl sm:text-4xl font-extrabold tracking-tight text-gray-900">
          {title}
        </h1>
        {excerpt && <p className="mt-4 text-lg text-gray-600">{excerpt}</p>}

        {author && (
          <div className="mt-6 flex items-center gap-3 pb-8 border-b border-gray-100">
            <Link href={`/authors/${author.slug}`} className="flex items-center gap-3 group">
              {author.metadata?.avatar ? (
                <img
                  src={`${author.metadata.avatar.imgix_url}?w=96&h=96&fit=crop&auto=format,compress`}
                  alt={getMetafieldValue(author.metadata?.name) || author.title}
                  width={48}
                  height={48}
                  className="h-12 w-12 rounded-full object-cover"
                />
              ) : (
                <div className="flex h-12 w-12 items-center justify-center rounded-full bg-brand-100 text-xl">
                  👤
                </div>
              )}
              <div>
                <p className="font-semibold text-gray-900 group-hover:text-brand-600 transition-colors">
                  {getMetafieldValue(author.metadata?.name) || author.title}
                </p>
                <p className="text-sm text-gray-500">Author</p>
              </div>
            </Link>
          </div>
        )}
      </div>

      {/* Featured image */}
      {featuredImage && (
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 mt-8">
          <div className="aspect-[16/9] w-full overflow-hidden rounded-2xl bg-gray-100">
            <img
              src={`${featuredImage.imgix_url}?w=1600&h=900&fit=crop&auto=format,compress`}
              alt={title}
              width={800}
              height={450}
              className="h-full w-full object-cover"
            />
          </div>
        </div>
      )}

      {/* Content */}
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        {content ? (
          <div
            className="prose prose-lg prose-brand max-w-none prose-headings:font-bold prose-a:text-brand-600"
            dangerouslySetInnerHTML={{ __html: content }}
          />
        ) : (
          <p className="text-gray-500">No content available for this post.</p>
        )}

        <div className="mt-12 pt-8 border-t border-gray-100">
          <Link href="/" className="text-brand-600 hover:text-brand-700 font-medium">
            ← Back to all posts
          </Link>
        </div>
      </div>
    </article>
  )
}