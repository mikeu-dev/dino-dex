const fs = require('fs');
const path = require('path');
const matter = require('gray-matter');

function getArticles() {
  const articlesDir = path.join(process.cwd(), 'content/articles');
  if (!fs.existsSync(articlesDir)) {
    console.warn("content/articles directory not found. Skipping search index build.");
    return [];
  }
  const filenames = fs.readdirSync(articlesDir).filter(name => name.endsWith('.mdx'));

  const articles = filenames.map((filename) => {
    try {
      const filePath = path.join(articlesDir, filename);
      const fileContents = fs.readFileSync(filePath, 'utf8');
      const { data, content } = matter(fileContents);

      return {
        slug: data.slug,
        title: data.title,
        summary: data.summary,
        content: content.replace(/<\/?[^>]+(>|$)/g, ""), // Strip HTML tags for cleaner search
      };
    } catch (error) {
      console.error(`Error processing ${filename}:`, error);
      return null;
    }
  }).filter(Boolean); // Filter out any nulls from errors

  return articles;
}

function buildSearchIndex() {
  console.log('Building search index...');
  const articles = getArticles();
  
  if (articles.length === 0) {
    console.log('No articles found to index.');
    // Still create an empty file so the client fetch doesn't 404
    const emptySearchData = [];
    const outputDir = path.join(process.cwd(), 'public');
    if (!fs.existsSync(outputDir)) {
        fs.mkdirSync(outputDir, { recursive: true });
    }
    fs.writeFileSync(path.join(outputDir, 'search-index.json'), JSON.stringify(emptySearchData));
    return;
  }
  
  const searchData = articles.map(article => ({
      slug: article.slug,
      title: article.title,
      summary: article.summary,
      content: article.content.substring(0, 2000) // Truncate content to keep index size reasonable
  }));
  
  const outputDir = path.join(process.cwd(), 'public');
  if (!fs.existsSync(outputDir)) {
      fs.mkdirSync(outputDir, { recursive: true });
  }
  
  fs.writeFileSync(path.join(outputDir, 'search-index.json'), JSON.stringify(searchData));
  console.log(`Search index built successfully with ${articles.length} articles.`);
}

buildSearchIndex();
