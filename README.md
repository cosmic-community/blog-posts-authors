# Modern Blog

![App Preview](https://imgix.cosmicjs.com/2ef18240-8275-11f1-b83b-2552c3f550ca-autopilot-photo-1585208798174-6cedd86e019a-1784357523544.jpeg?w=1200&h=630&fit=crop&auto=format,compress)

A beautiful, modern, and fully responsive blog application powered by [Cosmic](https://www.cosmicjs.com). Browse posts, discover authors, and explore categories in an elegant reading experience.

## Features

- 📝 **Blog Posts** — Rich content with featured images, excerpts, authors, and categories
- 👤 **Author Profiles** — Dedicated pages showcasing each author's bio, avatar, and their posts
- 🏷️ **Category Pages** — Browse posts organized by topic
- 📱 **Fully Responsive** — Looks great on mobile, tablet, and desktop
- ⚡ **Server Components** — Fast, SEO-friendly rendering with Next.js App Router
- 🎨 **Modern Design** — Clean typography, smooth transitions, and thoughtful layout

## Clone this Project

Want to create your own version of this project with all the content and structure? Clone this Cosmic bucket and code repository to get started instantly:

[![Clone this Project](https://img.shields.io/badge/Clone%20this%20Project-29abe2?style=for-the-badge&logo=cosmic&logoColor=white)](https://app.cosmicjs.com/projects/new?clone_bucket=6a5b2251f3ae734acd7ce972&clone_repository=6a5b2339f3ae734acd7ce9b6)

## Prompts

This application was built using the following prompts to generate the content structure and code:

### Content Model Prompt

> "Create content models for: A blog with posts, authors, and categories"

### Code Generation Prompt

> A blog with posts, authors, and categories

The app has been tailored to work with your existing Cosmic content structure and includes all the features requested above.

## Technologies Used

- [Next.js 16](https://nextjs.org) — App Router architecture
- [React 19](https://react.dev)
- [TypeScript](https://www.typescriptlang.org)
- [Tailwind CSS](https://tailwindcss.com)
- [Cosmic](https://www.cosmicjs.com/docs) — Headless CMS

## Getting Started

### Prerequisites

- [Bun](https://bun.sh) or Node.js 18+
- A Cosmic account with a bucket containing `authors`, `categories`, and `posts` object types

### Installation

1. Clone the repository:

```bash
git clone <your-repo-url>
cd modern-blog
```

2. Install dependencies:

```bash
bun install
```

3. Set up your environment variables (these are provided automatically when cloning through Cosmic):

```env
COSMIC_BUCKET_SLUG=your-bucket-slug
COSMIC_READ_KEY=your-read-key
COSMIC_WRITE_KEY=your-write-key
```

4. Run the development server:

```bash
bun run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

## Cosmic SDK Examples

```typescript
import { cosmic } from '@/lib/cosmic'

// Fetch all posts with connected authors and categories
const { objects: posts } = await cosmic.objects
  .find({ type: 'posts' })
  .props(['id', 'title', 'slug', 'metadata'])
  .depth(1)

// Fetch a single post by slug
const { object: post } = await cosmic.objects
  .findOne({ type: 'posts', slug: 'my-post' })
  .depth(1)

// Fetch posts by category id
const { objects } = await cosmic.objects
  .find({ type: 'posts', 'metadata.category': categoryId })
  .depth(1)
```

## Cosmic CMS Integration

This application integrates directly with your Cosmic bucket using the [Cosmic SDK](https://www.cosmicjs.com/docs). It uses the `depth` parameter to resolve connected objects (authors and categories on posts) in a single query, ensuring efficient data fetching. All data is fetched server-side within React Server Components for optimal performance and security.

## Deployment Options

### Vercel

1. Push your code to a Git repository
2. Import the project into [Vercel](https://vercel.com)
3. Add your environment variables (`COSMIC_BUCKET_SLUG`, `COSMIC_READ_KEY`, `COSMIC_WRITE_KEY`)
4. Deploy

### Netlify

1. Push your code to a Git repository
2. Import the project into [Netlify](https://netlify.com)
3. Add your environment variables
4. Deploy

<!-- README_END -->