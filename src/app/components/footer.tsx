import { ExternalLink } from "lucide-react";

export function Footer() {
  return (
    <footer className="w-full border-t border-primary/15 bg-secondary/80 mt-10">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-center">
          <div>
            <h3 className="font-['Playfair_Display'] text-primary text-3xl mb-2">
              Kaja<span className="italic">Miniature</span>Shop
            </h3>
            <p className="text-sm text-muted-foreground">
              Handmade miniatures in 1:6 to 1:24 scale
            </p>
          </div>
          <div className="flex flex-col md:items-end gap-4">
            <p className="text-sm text-muted-foreground">Find my work on:</p>
            <div className="flex gap-4">
              <a
                href="https://www.etsy.com/shop/KajaMiniatureShop"
                target="_blank"
                rel="noopener noreferrer"
                className="text-sm text-foreground hover:text-primary transition-colors flex items-center gap-2"
              >
                Etsy
                <ExternalLink className="w-4 h-4" />
              </a>
              <a
                href="https://www.vinted.nl/member/168866231"
                target="_blank"
                rel="noopener noreferrer"
                className="text-sm text-foreground hover:text-primary transition-colors flex items-center gap-2"
              >
                Vinted
                <ExternalLink className="w-4 h-4" />
              </a>
            </div>
          </div>
        </div>
        <div className="mt-8 pt-8 border-t text-center text-sm text-muted-foreground">
          © {new Date().getFullYear()} KajaMiniatureShop. All rights reserved.
        </div>
      </div>
    </footer>
  );
}
