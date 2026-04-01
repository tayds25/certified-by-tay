# certified by tay

A curated directory website that collects, showcases, and reviews free design resources and tools (fonts, site inspiration, colors, typography, icons, etc.) found across the internet.

## 🚀 Objectives

- **Curated Organization:** Categorized listings of design resources for quick discovery.
- **Dedicated Showcases:** Individual pages for each resource detailing its description, ideal use cases, and direct links.
- **Modern UI/UX:** Fully responsive design with seamless Light/Dark mode toggling.
- **High Performance:** Blazing fast load times and optimized SEO utilizing React Server Components.

## 💻 Tech Stack

- **Framework:** [Next.js](https://nextjs.org/) (App Router)
- **Compiler:** React Compiler (Enabled)
- **Styling:** [Tailwind CSS v4](https://tailwindcss.com/)
- **Database:** [Neon](https://neon.tech/) (Serverless PostgreSQL)
- **ORM:** [Drizzle ORM](https://orm.drizzle.team/)
- **Deployment:** [Vercel](https://vercel.com/)

## 📂 Folder Architecture

This project follows a feature-driven organization pattern with a strict separation of concerns:

```text
src/
├── app/                    # Next.js App Router (Pages, Layouts, API routes)
│   ├── globals.css         # Tailwind v4 theme and typography tokens
│   ├── layout.tsx          # Global HTML shell and providers
│   ├── page.tsx            # Homepage and category grid
│   └── resources/          # Dynamic routes for individual resource pages
│       └── [slug]/page.tsx
│
├── components/             # React Components
│   ├── layout/             # Global layout elements (Navbar, Footer)
│   ├── ui/                 # Reusable base components (Buttons, Cards, Badges)
│   └── features/           # Domain-specific components (ResourceCard, CategoryFilter)
│
├── db/                     # Data Layer
│   ├── index.ts            # Neon connection and Drizzle initialization
│   ├── schema.ts           # Database tables (Categories, Resources, Tags)
│   └── queries.ts          # Reusable database fetch functions
│
├── lib/                    # Utilities and Helpers
│   ├── utils.ts            # Formatting functions, class mergers
│   └── constants.ts        # Static data and configuration
│
└── types/                  # Global TypeScript Definitions