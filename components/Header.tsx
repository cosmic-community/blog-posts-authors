import Link from 'next/link'

export default function Header() {
  return (
    <header className="sticky top-0 z-40 w-full border-b border-gray-100 bg-white/80 backdrop-blur-md">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex h-16 items-center justify-between">
          <Link href="/" className="flex items-center gap-2 text-xl font-extrabold text-gray-900">
            <span className="text-2xl">📝</span>
            <span>Modern Blog</span>
          </Link>
          <nav className="flex items-center gap-6 text-sm font-medium">
            <Link href="/" className="text-gray-600 hover:text-brand-600 transition-colors">
              Home
            </Link>
            <Link href="/authors" className="text-gray-600 hover:text-brand-600 transition-colors">
              Authors
            </Link>
            <Link href="/categories" className="text-gray-600 hover:text-brand-600 transition-colors">
              Categories
            </Link>
          </nav>
        </div>
      </div>
    </header>
  )
}