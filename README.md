# DinoDex: A Wikipedia for Dinosaurs

This is a Next.js project that functions as a static mini-Wikipedia for dinosaurs. It's built with Next.js, Tailwind CSS, and MDX, featuring an offline search powered by FlexSearch.

## Getting Started

First, install the dependencies:

```bash
npm install
```

Then, run the development server:

```bash
npm run dev
```

Open [http://localhost:9002](http://localhost:9002) with your browser to see the result.

## How to Manage Content

### Adding a New Article

1.  Create a new `.mdx` file inside the `content/articles/` directory. The filename should be the slug of the article (e.g., `stegosaurus.mdx`).
2.  Add the required frontmatter at the top of the file. See the existing articles for a template.
3.  Write the article content using Markdown. You can include React components if needed.

**Frontmatter Fields:**

-   `title` (string): The full name of the dinosaur.
-   `slug` (string): The URL-friendly identifier. Must be unique.
-   `genus` (string): The genus name.
-   `period` (string): The geological period (e.g., "Late Jurassic").
-   `years` (string): The time range it lived in (e.g., "155–150 million years ago").
-   `location` (array of string): Continents or regions where fossils were found.
-   `discovered_by` (string): The person credited with the discovery.
-   `image` (string): The path to the main image in `public/images/`.
-   `summary` (string): A short, one-paragraph summary.
-   `sources` (array of `{title, url}`): A list of sources for attribution.
-   `license` (string): The license of the adapted content (e.g., "Adapted from Wikipedia CC BY-SA 3.0").

### Adding Images

1.  Find a suitable image that is either in the public domain or has a compatible license (like Creative Commons). Wikimedia Commons is a great source.
2.  Save the image to the `public/images/` directory.
3.  Reference the path in the `image` frontmatter field of the corresponding article (e.g., `/images/tyrannosaurus-rex.jpg`).

### Ensuring Correct Attribution

This project relies on content adapted from sources like Wikipedia. It is crucial to maintain proper attribution.

-   Always fill out the `sources` field in the frontmatter with a link back to the original article.
-   Verify and correctly state the license of the source material in the `license` field.
-   The footer of the website contains a global attribution statement, but per-article attribution in the `sources` section is best practice.

## Building for Production

To create a production build, which includes generating the search index, run:

```bash
npm run build
```

This will generate a fully static site in the `.next` directory. You can then serve it using:

```bash
npm run start
```
