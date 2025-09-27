# **App Name**: DinoDex

## Core Features:

- MDX Article Rendering: Render dinosaur articles from MDX files with frontmatter parsing.
- Static Site Generation: Generate static HTML pages for each dinosaur article at build time.
- Infobox Display: Display key dinosaur facts (period, location, etc.) in a sidebar infobox.
- Offline Search: Implement offline search using FlexSearch, indexing article content during build time to improve search tool effectiveness.
- Article List with Search: Homepage displays all articles in alphabetical order, with a search box to refine content by tool, enhancing content discoverability and user engagement.
- Related Article Suggestions: Generates related article suggestions using embeddings. By creating vector embeddings for each article based on the contents, and using cosine similarity to find semantically related documents. Showing suggested articles improve content discoverability and user engagement.
- Dark Mode Toggle: Add a toggle to switch between light and dark color themes.

## Style Guidelines:

- Primary color: Dark grayish-blue (#546E7A) to evoke a sense of natural history and seriousness.
- Background color: Very light grayish-blue (#ECEFF1), offering a muted and unobtrusive backdrop that ensures comfortable readability.
- Accent color: Muted teal (#4DB6AC) to provide subtle contrast without overpowering the overall color scheme, creating a harmonious feel.
- Body and headline font: 'PT Sans', a humanist sans-serif for a blend of modern readability and subtle warmth, suitable for both headlines and body text.
- Code font: 'Source Code Pro' for displaying code snippets.
- Responsive layout with a clean, readable design, using Tailwind CSS grid and flexbox.
- Subtle animations on page transitions and search interactions.