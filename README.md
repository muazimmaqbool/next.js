# Next.js Learning

A beginner-friendly guide to learning **Next.js**, a React framework for building fast, scalable, and SEO-friendly web applications.

This repository covers important Next.js concepts with simple explanations, project structure examples, practical code snippets, and hands-on implementations.

## What You'll Learn

- Introduction to Next.js and its architecture
- Project setup and folder structure
- File-based routing and dynamic routes
- Pages, layouts, and nested layouts
- Server Components and Client Components
- Data fetching and API integration
- Route Handlers and Server Actions
- SSR, SSG, CSR, and ISR
- Loading and error handling
- Navigation and routing hooks
- Authentication and authorization
- Cookies and environment variables
- Metadata and SEO optimization
- Caching and revalidation
- Image and font optimization
- Middleware / Proxy
- Next.js best practices

## Prerequisites

Basic knowledge of:

- HTML and CSS
- JavaScript (ES6+)
- React.js
- Components, Props, and State
- React Hooks
- API integration

## Getting Started

Create a Next.js application:

```bash
npx create-next-app@latest nextjs-learning
```

Navigate to the project:

```bash
cd nextjs-learning
```

Start the development server:

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

## Next.js Project Structure

Next.js uses a file-system-based approach to organize applications. The App Router uses folders and special files to define routes, layouts, loading states, and error handling.

### 1. Basic Project Structure

```text
nextjs-learning/
│
├── app/
│   ├── layout.js
│   ├── page.js
│   ├── globals.css
│   ├── loading.js
│   ├── error.js
│   ├── not-found.js
│   │
│   ├── about/
│   │   └── page.js
│   │
│   └── contact/
│       └── page.js
│
├── components/
│   ├── Header.js
│   ├── Footer.js
│   └── Button.js
│
├── public/
│   ├── images/
│   └── icons/
│
├── lib/
│   └── utils.js
│
├── next.config.js
├── package.json
└── README.md
```

### 2. Important Folders and Files

| Folder / File | Description |
|---|---|
| `app/` | Contains application routes and layouts |
| `page.js` | Defines the UI for a route |
| `layout.js` | Defines shared UI across routes |
| `loading.js` | Displays loading UI |
| `error.js` | Handles route-level errors |
| `not-found.js` | Displays a 404 page |
| `globals.css` | Global application styles |
| `components/` | Reusable UI components |
| `public/` | Static assets such as images and icons |
| `lib/` | Utility functions and shared logic |
| `next.config.js` | Next.js configuration |
| `package.json` | Project dependencies and scripts |

### 3. Routing Structure Example

```text
app/
│
├── page.js
│
├── about/
│   └── page.js
│
├── contact/
│   └── page.js
│
├── products/
│   ├── page.js
│   │
│   └── [id]/
│       └── page.js
│
└── dashboard/
    ├── layout.js
    ├── page.js
    │
    └── settings/
        └── page.js
```

**Generated URLs:**

| File | URL |
|---|---|
| `app/page.js` | `/` |
| `app/about/page.js` | `/about` |
| `app/contact/page.js` | `/contact` |
| `app/products/page.js` | `/products` |
| `app/products/[id]/page.js` | `/products/123` |
| `app/dashboard/page.js` | `/dashboard` |
| `app/dashboard/settings/page.js` | `/dashboard/settings` |

### 4. Special Next.js Files

Next.js provides special file conventions for different application features.

| File | Purpose |
|---|---|
| `page.js` | Creates a route page |
| `layout.js` | Creates a shared layout |
| `template.js` | Creates a new layout instance during navigation |
| `loading.js` | Handles loading UI |
| `error.js` | Handles runtime errors |
| `global-error.js` | Handles errors at the root layout level |
| `not-found.js` | Handles not-found pages |
| `route.js` | Creates API endpoints |
| `default.js` | Fallback UI for parallel routes |
| `middleware.js` / `proxy.js` | Request interception, depending on Next.js version |

### 5. Example: Reusable Components

Keep reusable components in a separate folder to maintain clean and organized code.

```text
components/
│
├── Header/
│   ├── Header.js
│   └── Header.module.css
│
├── Footer/
│   ├── Footer.js
│   └── Footer.module.css
│
└── Button/
    ├── Button.js
    └── Button.module.css
```

Example:

```jsx
// components/Header/Header.js

import Link from "next/link";

export default function Header() {
  return (
    <header>
      <h2>My Website</h2>

      <nav>
        <Link href="/">Home</Link>
        <Link href="/about">About</Link>
      </nav>
    </header>
  );
}
```

## Learning Resources

- [Next.js Official Documentation](https://nextjs.org/docs)
- [Next.js Learn](https://nextjs.org/learn)
- [React Documentation](https://react.dev/learn)

## Goal

The goal of this repository is to build a strong understanding of Next.js fundamentals and gradually move towards advanced concepts through practical examples and projects.

**Happy Learning! 🚀**