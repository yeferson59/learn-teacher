export function Footer() {
  return (
    <footer className="border-t bg-background/95 backdrop-blur">
      <div className="container mx-auto flex h-16 items-center justify-between px-4">
        <p className="text-sm text-muted-foreground">
          © 2026 Prompt Teacher - Plataforma educativa de Prompt Engineering
        </p>
        <div className="flex items-center gap-4 text-sm text-muted-foreground">
          <a href="#" className="hover:text-foreground">Acerca de</a>
          <a href="#" className="hover:text-foreground">Ayuda</a>
        </div>
      </div>
    </footer>
  );
}
