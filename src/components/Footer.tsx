export function Footer() {
  return (
    <footer className="bg-muted text-muted-foreground">
      <div className="container mx-auto py-6 px-4 sm:px-6 lg:px-8 text-center text-sm">
        <p>
          Some content and images are adapted from Wikipedia/Wikimedia Commons under the CC BY-SA 3.0 license or public domain.
        </p>
        <p className="mt-2">
          DinoDex &copy; {new Date().getFullYear()}. All Rights Reserved.
        </p>
      </div>
    </footer>
  );
}
