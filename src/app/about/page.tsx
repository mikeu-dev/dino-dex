import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Mountain } from "lucide-react";

export default function AboutPage() {
  return (
    <div className="max-w-4xl mx-auto">
      <Card>
        <CardHeader className="text-center">
            <div className="mx-auto bg-primary text-primary-foreground rounded-full p-3 w-fit mb-4">
                <Mountain className="h-8 w-8" />
            </div>
          <CardTitle className="text-3xl font-headline">About DinoDex</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4 text-lg text-foreground/80 prose dark:prose-invert prose-p:leading-relaxed prose-a:text-accent hover:prose-a:text-accent/80">
          <p>
            DinoDex is a passion project born from a fascination with the magnificent creatures that once roamed our planet. It aims to be a fast, accessible, and modern resource for dinosaur enthusiasts, students, and the perpetually curious.
          </p>
          <p>
            This website is built as a fully static site using modern web technologies. This means it's incredibly fast, secure, and can be hosted anywhere for free. All content is written in MDX (Markdown with React components), allowing for rich, interactive articles.
          </p>
          <h3 className="font-headline text-2xl text-foreground">Our Technology</h3>
          <p>
            DinoDex is powered by a simple yet powerful stack:
          </p>
          <ul>
            <li><strong>Next.js:</strong> For static site generation and a robust React framework.</li>
            <li><strong>Tailwind CSS:</strong> For a utility-first approach to styling.</li>
            <li><strong>MDX:</strong> To write articles in Markdown with the power of React components.</li>
            <li><strong>FlexSearch:</strong> For a super-fast, client-side, offline-first search experience.</li>
            <li><strong>Genkit:</strong> For AI-powered related article suggestions.</li>
          </ul>
          <h3 className="font-headline text-2xl text-foreground">Content & Attribution</h3>
          <p>
            To provide accurate and reliable information, much of the initial content and imagery has been adapted from the vast and wonderful resource that is <a href="https://www.wikipedia.org/" target="_blank" rel="noopener noreferrer">Wikipedia</a> and <a href="https://commons.wikimedia.org/wiki/Main_Page" target="_blank" rel="noopener noreferrer">Wikimedia Commons</a>. We are committed to upholding the principles of open knowledge and provide attribution on every article page and in the site's footer. All adapted content falls under the CC BY-SA 3.0 license or is in the public domain.
          </p>
        </CardContent>
      </Card>
    </div>
  );
}
