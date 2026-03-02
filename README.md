# Interactive Web CV

A modern, interactive resume built with Next.js, TypeScript, and Tailwind CSS.

**Live:** [meharpalbasi.fyi](https://meharpalbasi.fyi)

![Next.js](https://img.shields.io/badge/Next.js-14-black)
![TypeScript](https://img.shields.io/badge/TypeScript-5.0-blue)
![Tailwind](https://img.shields.io/badge/Tailwind-3.4-38B2AC)

## Features

- 📱 **Responsive Design** — Works on mobile, tablet, and desktop
- 🎨 **Clean UI** — Built with shadcn/ui components
- ⚡ **Fast** — Static generation with Next.js
- 📊 **GraphQL API** — Optional `/graphql` endpoint for data access
- 🐳 **Docker Ready** — Containerized deployment option

## Tech Stack

- **Framework:** Next.js 14 with App Router
- **Language:** TypeScript
- **Styling:** Tailwind CSS
- **Components:** shadcn/ui (Radix primitives)
- **API:** Apollo Server (GraphQL)
- **Analytics:** Vercel Analytics
- **Deployment:** Vercel

## Quick Start

```bash
# Install dependencies
yarn install

# Run development server
yarn dev

# Open http://localhost:3000
```

## Project Structure

```
src/
├── app/              # Next.js App Router pages
│   ├── page.tsx      # Main CV page
│   └── graphql/      # GraphQL API route
├── components/       # React components
│   ├── ui/           # shadcn/ui primitives
│   └── icons/        # Social icons
├── data/
│   └── resume-data.tsx  # CV content (edit this!)
└── images/
    └── logos/        # Company and project logos
```

## Customization

Edit `src/data/resume-data.tsx` to update:

- Personal info (name, location, contact)
- Work experience
- Education
- Skills
- Projects

## Deployment

### Vercel (Recommended)

```bash
vercel deploy
```

### Docker

```bash
docker-compose up
```

## GraphQL API

Access resume data programmatically at `/graphql`:

```graphql
query {
  resume {
    name
    summary
    work {
      company
      title
    }
  }
}
```

## License

MIT
