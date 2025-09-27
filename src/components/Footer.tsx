export function Footer() {
  return (
    <footer className="bg-card border-t border-border/40">
      <div className="container mx-auto py-6 px-4 sm:px-6 lg:px-8 text-center text-sm text-muted-foreground">
        <p>
          Beberapa konten dan gambar diadaptasi dari Wikipedia/Wikimedia Commons di bawah lisensi CC BY-SA 3.0 atau domain publik.
        </p>
        <p className="mt-2">
          DinoDex &copy; {new Date().getFullYear()}. Hak Cipta Dilindungi.
        </p>
      </div>
    </footer>
  );
}
