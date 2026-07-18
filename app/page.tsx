import Link from 'next/link'
import { getPosts, getCategories } from '@/lib/cosmic'
import PostGrid from '@/components/PostGrid'
import CategoryCard from '@/components/CategoryCard'

export default async function HomePage() {
  const [posts, categories] = await Promise.all([getPosts(), getCategories()])
  const featured = posts[0]
  const rest = posts.slice(1)

  return (
    <div>
      {/* Hero */}
      <section className="bg-gradient-to-b from-brand-50 to-white">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-20 text-center">
          <h1 className="text-4xl sm:text-5xl font-extrabold tracking-tight text-gray-900">
            Stories, ideas & insights
          </h1>
          <p className="mt-4 text-lg text-gray-600 max-w-2xl mx-auto">
            Discover thoughtful articles from our community of writers. Fresh perspectives, delivered
            beautifully.
          </p>
        </div>
      </section>

      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-16">
        {/* Featured post */}
        {featured && (
          <section>
            <FeaturedPost post={featured} />
          </section>
        )}

        {/* Latest posts */}
        <section>
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-2xl font-bold text-gray-900">Latest Posts</h2>
          </div>
          <PostGrid posts={rest} emptyMessage="No more posts yet. Check back soon!" />
        </section>

        {/* Categories */}
        {categories.length > 0 && (
          <section>
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-2xl font-bold text-gray-900">Browse by Category</h2>
              <Link href="/categories" className="text-sm font-medium text-brand-600 hover:text-brand-700">
                View all →
              </Link>
            </div>
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {categories.map((category) => (
                <CategoryCard key={category.id} category={category} />
              ))}
            </div>
          </section>
        )}
      </div>
    </div>
  )
}

// Featured post inline component
import { Post } from '@/types'
import { getMetafieldValue } from '@/lib/cosmic'

function FeaturedPost({ post }: { post: Post }) {
  const featuredImage = post.metadata?.featured_image
  const excerpt = getMetafieldValue(post.metadata?.excerpt)
  const category = post.metadata?.category
  const author = post.metadata?.author
  const title = getMetafieldValue(post.metadata?.title) || post.title

  return (
    <Link
      href={`/posts/${post.slug}`}
      className="group grid grid-cols-1 lg:grid-cols-2 gap-8 items-center rounded-3xl border border-gray-100 bg-white overflow-hidden shadow-sm hover:shadow-xl transition-all duration-300"
    >
      <div className="aspect-[16/10] w-full overflow-hidden bg-gray-100 lg:aspect-auto lg:h-full">
        {featuredImage ? (
          <img
            src={`${featuredImage.imgix_url}?w=1200&h=750&fit=crop&auto=format,compress`}
            alt={title}
            width={600}
            height={375}
            className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
          />
        ) : (
          <div className="flex h-full min-h-[300px] w-full items-center justify-center bg-gradient-to-br from-brand-100 to-brand-200 text-6xl">
            📝
          </div>
        )}
      </div>
      <div className="p-6 lg:pr-10">
        <span className="inline-block rounded-full bg-brand-600 px-3 py-1 text-xs font-semibold uppercase tracking-wide text-white">
          Featured
        </span>
        {category && (
          <span className="ml-2 text-sm font-medium text-brand-600">
            {getMetafieldValue(category.metadata?.name) || category.title}
          </span>
        )}
        <h2 className="mt-4 text-2xl sm:text-3xl font-bold text-gray-900 group-hover:text-brand-600 transition-colors">
          {title}
        </h2>
        {excerpt && <p className="mt-3 text-gray-600 line-clamp-3">{excerpt}</p>}
        {author && (
          <div className="mt-6 flex items-center gap-3">
            {author.metadata?.avatar ? (
              <img
                src={`${author.metadata.avatar.imgix_url}?w=80&h=80&fit=crop&auto=format,compress`}
                alt={getMetafieldValue(author.metadata?.name) || author.title}
                width={40}
                height={40}
                className="h-10 w-10 rounded-full object-cover"
              />
            ) : (
              <div className="flex h-10 w-10 items-center justify-center rounded-full bg-brand-100 text-lg">
                👤
              </div>
            )}
            <span className="font-medium text-gray-700">
              {getMetafieldValue(author.metadata?.name) || author.title}
            </span>
          </div>
        )}
      </div>
    </Link>
  )
}