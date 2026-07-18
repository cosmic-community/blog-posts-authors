import Link from 'next/link'
import { Post } from '@/types'
import { getMetafieldValue } from '@/lib/cosmic'

interface PostCardProps {
  post: Post
}

export default function PostCard({ post }: PostCardProps) {
  const featuredImage = post.metadata?.featured_image
  const excerpt = getMetafieldValue(post.metadata?.excerpt)
  const author = post.metadata?.author
  const category = post.metadata?.category
  const title = getMetafieldValue(post.metadata?.title) || post.title

  return (
    <article className="group flex flex-col overflow-hidden rounded-2xl border border-gray-100 bg-white shadow-sm transition-all duration-300 hover:shadow-lg hover:-translate-y-1">
      <Link href={`/posts/${post.slug}`} className="block">
        <div className="aspect-[16/9] w-full overflow-hidden bg-gray-100">
          {featuredImage ? (
            <img
              src={`${featuredImage.imgix_url}?w=800&h=450&fit=crop&auto=format,compress`}
              alt={title}
              width={400}
              height={225}
              className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
            />
          ) : (
            <div className="flex h-full w-full items-center justify-center bg-gradient-to-br from-brand-100 to-brand-200 text-4xl">
              📝
            </div>
          )}
        </div>
      </Link>

      <div className="flex flex-1 flex-col p-5">
        {category && (
          <Link
            href={`/categories/${category.slug}`}
            className="mb-2 inline-block w-fit rounded-full bg-brand-50 px-3 py-1 text-xs font-semibold text-brand-700 hover:bg-brand-100 transition-colors"
          >
            {getMetafieldValue(category.metadata?.name) || category.title}
          </Link>
        )}

        <Link href={`/posts/${post.slug}`}>
          <h3 className="text-lg font-bold text-gray-900 line-clamp-2 group-hover:text-brand-600 transition-colors">
            {title}
          </h3>
        </Link>

        {excerpt && (
          <p className="mt-2 text-sm text-gray-600 line-clamp-3 flex-1">{excerpt}</p>
        )}

        {author && (
          <div className="mt-4 flex items-center gap-2 pt-4 border-t border-gray-50">
            {author.metadata?.avatar ? (
              <img
                src={`${author.metadata.avatar.imgix_url}?w=64&h=64&fit=crop&auto=format,compress`}
                alt={getMetafieldValue(author.metadata?.name) || author.title}
                width={32}
                height={32}
                className="h-8 w-8 rounded-full object-cover"
              />
            ) : (
              <div className="flex h-8 w-8 items-center justify-center rounded-full bg-brand-100 text-sm">
                👤
              </div>
            )}
            <span className="text-sm font-medium text-gray-700">
              {getMetafieldValue(author.metadata?.name) || author.title}
            </span>
          </div>
        )}
      </div>
    </article>
  )
}