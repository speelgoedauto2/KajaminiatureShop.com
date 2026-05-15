import { Link } from "react-router";
import { Button } from "./ui/button";
import { ExternalLink, Menu } from "lucide-react";
import { useState } from "react";


export function Header() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
      setMobileMenuOpen(false);
    }
  };

  return (
    <header className="sticky top-0 z-50 w-full border-b border-primary/15 bg-secondary/80 backdrop-blur supports-[backdrop-filter]:bg-secondary/70">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex h-16 sm:h-20 items-center justify-between gap-3">
          <Link to="/" className="flex items-center min-w-0">
            <span className="font-['Playfair_Display'] text-primary text-2xl sm:text-3xl tracking-tight leading-none truncate">
              Kaja<span className="italic">Miniature</span>Shop
            </span>
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center gap-6">
            <button
              onClick={() => scrollToSection("work")}
              className="text-sm text-muted-foreground hover:text-foreground transition-colors"
            >
              Work
            </button>
            <button
              onClick={() => scrollToSection("process")}
              className="text-sm text-muted-foreground hover:text-foreground transition-colors"
            >
              Process
            </button>
            <button
              onClick={() => scrollToSection("materials")}
              className="text-sm text-muted-foreground hover:text-foreground transition-colors"
            >
              Materials
            </button>
            <button
              onClick={() => scrollToSection("shop")}
              className="text-sm text-muted-foreground hover:text-foreground transition-colors"
            >
              Shop Links
            </button>
          </nav>

          {/* Desktop Shop Buttons */}
          <div className="hidden md:flex items-center gap-3">
            <Button variant="outline" size="sm" asChild>
              <a href="https://www.etsy.com/shop/KajaMiniatureShop" target="_blank" rel="noopener noreferrer">
                <ExternalLink className="w-4 h-4 mr-2" />
                Etsy
              </a>
            </Button>
            <Button variant="outline" size="sm" asChild>
              <a href="https://www.vinted.nl/member/168866231" target="_blank" rel="noopener noreferrer">
                <ExternalLink className="w-4 h-4 mr-2" />
                Vinted
              </a>
            </Button>
          </div>

          {/* Mobile Menu Button */}
          <button
            className="md:hidden p-2"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          >
            <Menu className="w-6 h-6" />
          </button>
        </div>

        {/* Mobile Menu */}
        {mobileMenuOpen && (
          <div className="md:hidden py-4 space-y-3 border-t">
            <button
              onClick={() => scrollToSection("work")}
              className="block w-full text-left text-sm text-muted-foreground hover:text-foreground transition-colors py-2"
            >
              Work
            </button>
            <button
              onClick={() => scrollToSection("process")}
              className="block w-full text-left text-sm text-muted-foreground hover:text-foreground transition-colors py-2"
            >
              Process
            </button>
            <button
              onClick={() => scrollToSection("materials")}
              className="block w-full text-left text-sm text-muted-foreground hover:text-foreground transition-colors py-2"
            >
              Materials
            </button>
            <button
              onClick={() => scrollToSection("shop")}
              className="block w-full text-left text-sm text-muted-foreground hover:text-foreground transition-colors py-2"
            >
              Shop Links
            </button>
            <div className="pt-3 space-y-2">
              <Button variant="outline" size="sm" className="w-full" asChild>
                <a href="https://www.etsy.com/shop/KajaMiniatureShop" target="_blank" rel="noopener noreferrer">
                  <ExternalLink className="w-4 h-4 mr-2" />
                  Etsy
                </a>
              </Button>
              <Button variant="outline" size="sm" className="w-full" asChild>
                <a href="https://www.vinted.nl/member/168866231" target="_blank" rel="noopener noreferrer">
                  <ExternalLink className="w-4 h-4 mr-2" />
                  Vinted
                </a>
              </Button>
            </div>
          </div>
        )}
      </div>
    </header>
  );
}
