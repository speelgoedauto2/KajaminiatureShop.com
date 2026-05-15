import { Header } from "../components/header";
import { Footer } from "../components/footer";
import { Button } from "../components/ui/button";
import { Card } from "../components/ui/card";
import { ExternalLink, Ruler, Package, Sparkles, MessageCircle } from "lucide-react";
import { LightboxImage } from "../components/lightbox-image";
import { CustomRequestDialog } from "../components/custom-request-dialog";

const ETSY_URL = "https://www.etsy.com/shop/KajaMiniatureShop";
const VINTED_URL = "https://www.vinted.nl/member/168866231";
import PlantImage from "../../imports/Plant_CalatheaHoofd.png";
import PeachesImage from "../../imports/PerzikkenHoofd.png";
import CraftTableImage from "../../imports/KnutselTafelHoofd.png";
import BreadboardImage from "../../imports/BroodplankHoofd.png";
import BreadboardTwoImage from "../../imports/BroodplankHoofd-1.png";
import FlowersImage from "../../imports/BosBloemenHoofd.png";
import WateringCanImage from "../../imports/GieterHoofd.png";
import ChairImage from "../../imports/StoelHoofd-1.png";
import ChickenImage from "../../imports/KipfiletHoofd.png";
import BeansImage from "../../imports/BeansHoofd.png";

export function HomePage() {
  const featuredWorks = [
    {
      image: PlantImage,
      category: "Miniature Plants",
      title: "Calathea Plant",
      scale: "1:24",
    },
    {
      image: PeachesImage,
      category: "Miniature Food",
      title: "Fresh Peaches",
      scale: "1:20",
    },
    {
      image: FlowersImage,
      category: "Miniature Plants",
      title: "Bouquet of Flowers",
      scale: "1:12",
    },
    {
      image: WateringCanImage,
      category: "Dollhouse Details",
      title: "Watering Can",
      scale: "1:12",
    },
    {
      image: ChairImage,
      category: "Dollhouse Details",
      title: "Wooden Chair",
      scale: "1:24",
    },
    {
      image: CraftTableImage,
      category: "Dollhouse Details",
      title: "Craft Table Scene",
      scale: "1:24",
    },
    {
      image: BreadboardImage,
      category: "Handmade Accessories",
      title: "Bread Board",
      scale: "1:12",
    },
    {
      image: BreadboardTwoImage,
      category: "Handmade Accessories",
      title: "Banana Board",
      scale: "1:12",
    },
    {
      image: BeansImage,
      category: "Miniature Food",
      title: "Bowl of Peas",
      scale: "1:12",
    },
  ];

  return (
    <div className="min-h-screen">
      <Header />

      {/* Hero Section */}
      <section className="relative overflow-hidden bg-gradient-to-b from-secondary/40 via-background to-background">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16 lg:py-20">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-center">
            <div className="space-y-8">
              <div className="space-y-5">
                <p className="text-xs uppercase tracking-[0.3em] text-primary">
                  Welcome to KajaMiniatureShop
                </p>
                <h1 className="text-5xl sm:text-6xl lg:text-7xl tracking-tight leading-[1.05]">
                  Tiny worlds,
                  <br />
                  <span className="text-primary">handmade</span> with care.
                </h1>
                <p className="text-lg text-muted-foreground max-w-xl">
                  Detailed miniatures in scales 1:6 to 1:24, sculpted from polymer clay,
                  cast in resin and finished with laser cut wood. Made for collectors,
                  dollhouses and the joy of small things.
                </p>
              </div>
              <div className="flex flex-col sm:flex-row gap-4">
                <Button
                  size="lg"
                  onClick={() =>
                    document.getElementById("work")?.scrollIntoView({ behavior: "smooth" })
                  }
                >
                  View Portfolio
                </Button>
                <Button size="lg" variant="outline" asChild>
                  <a href={VINTED_URL} target="_blank" rel="noopener noreferrer">
                    Shop on Vinted
                    <ExternalLink className="ml-2 w-4 h-4" />
                  </a>
                </Button>
              </div>
            </div>
            <div className="relative w-full max-w-[420px] mx-auto lg:mx-0 lg:ml-auto">
              <div className="absolute -top-4 -left-4 w-24 h-24 rounded-full bg-primary/10 blur-2xl" />
              <div className="absolute -bottom-6 -right-6 w-32 h-32 rounded-full bg-accent/40 blur-2xl" />
              <div className="relative p-3 bg-card border border-primary/20 rounded-lg shadow-xl">
                <div className="relative aspect-square w-full rounded-md overflow-hidden border border-primary/15">
                  <LightboxImage
                    src={BreadboardTwoImage}
                    alt="Handmade miniature bread board with banana"
                    className="w-full h-full object-cover"
                  />
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Featured Work Section */}
      <section id="work" className="py-10 sm:py-14 border-t border-primary/10">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <p className="text-xs uppercase tracking-[0.25em] text-primary mb-3">Selected Pieces</p>
            <h2 className="text-3xl sm:text-4xl mb-4">Portfolio</h2>
            <p className="text-muted-foreground max-w-2xl mx-auto">
              A small selection of recent pieces, showing the kind of detail and finish I love
              to put into every miniature.
            </p>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
            {featuredWorks.map((work, index) => (
              <Card
                key={index}
                className="overflow-hidden group cursor-pointer border-border/50 hover:border-primary/40 transition-all hover:shadow-lg p-3 bg-card"
              >
                <div className="aspect-square relative overflow-hidden rounded-md border border-primary/15">
                  <LightboxImage
                    src={work.image}
                    alt={work.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                </div>
                <div className="px-2 pt-4 pb-2">
                  <p className="text-xs uppercase tracking-wide text-muted-foreground mb-1">
                    {work.category}
                  </p>
                  <div className="flex items-baseline justify-between gap-3">
                    <h3 className="text-lg">{work.title}</h3>
                    <span className="text-sm text-primary tracking-wide flex-shrink-0">
                      {work.scale}
                    </span>
                  </div>
                </div>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Scale & Detail Section */}
      <section id="process" className="py-10 sm:py-14 border-t border-primary/10">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div className="relative p-3 bg-card border border-primary/20 rounded-lg shadow-lg">
              <div className="relative h-[400px] rounded-md overflow-hidden border border-primary/15">
                <LightboxImage
                  src={FlowersImage}
                  alt="Miniature bouquet of flowers"
                  className="w-full h-full object-cover"
                />
              </div>
            </div>
            <div className="space-y-6">
              <div>
                <h2 className="text-3xl sm:text-4xl mb-4">Understanding Miniature Scale</h2>
                <p className="text-muted-foreground text-lg">
                  Every piece is made to fit a specific world. Whether you collect fashion dolls
                  or build tiny dollhouse rooms, the scale matters.
                </p>
              </div>
              <div className="space-y-4">
                <div className="flex gap-4 items-start">
                  <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center flex-shrink-0">
                    <Ruler className="w-6 h-6 text-primary" />
                  </div>
                  <div>
                    <h4 className="mb-1">1:6 Scale</h4>
                    <p className="text-sm text-muted-foreground">
                      Perfect for Barbie and fashion doll collectors.
                    </p>
                  </div>
                </div>
                <div className="flex gap-4 items-start">
                  <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center flex-shrink-0">
                    <Ruler className="w-6 h-6 text-primary" />
                  </div>
                  <div>
                    <h4 className="mb-1">1:12 Scale</h4>
                    <p className="text-sm text-muted-foreground">
                      The classic dollhouse scale, and the most common size.
                    </p>
                  </div>
                </div>
                <div className="flex gap-4 items-start">
                  <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center flex-shrink-0">
                    <Ruler className="w-6 h-6 text-primary" />
                  </div>
                  <div>
                    <h4 className="mb-1">1:24 Scale</h4>
                    <p className="text-sm text-muted-foreground">
                      Extra small and full of detail, perfect for compact scenes.
                    </p>
                  </div>
                </div>
              </div>

              {/* Custom on request */}
              <CustomRequestDialog
                trigger={
                  <button
                    type="button"
                    className="text-left w-full"
                    aria-label="Open custom request form"
                  >
                    <Card className="p-6 border-primary/20 bg-card hover:border-primary/40 hover:shadow-md transition-all cursor-pointer">
                      <div className="flex gap-4 items-start">
                        <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center flex-shrink-0">
                          <MessageCircle className="w-6 h-6 text-primary" />
                        </div>
                        <div>
                          <h4 className="mb-1">Custom Made on Request</h4>
                          <p className="text-sm text-muted-foreground">
                            Looking for something specific? I love taking on custom requests
                            and bringing your idea to life in the scale you need. Click here
                            to send me the details.
                          </p>
                        </div>
                      </div>
                    </Card>
                  </button>
                }
              />
            </div>
          </div>
        </div>
      </section>

      {/* Materials & Craft Section */}
      <section id="materials" className="py-10 sm:py-14 border-t border-primary/10">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl sm:text-4xl mb-4">Materials & Craft</h2>
            <p className="text-muted-foreground max-w-2xl mx-auto">
              Each miniature is made with materials I know and trust, chosen for the finish
              and feel they give.
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <Card className="p-8 text-center border-border/50">
              <div className="w-16 h-16 rounded-full bg-primary/10 flex items-center justify-center mx-auto mb-6">
                <Sparkles className="w-8 h-8 text-primary" />
              </div>
              <h3 className="text-xl mb-3">Polymer Clay (Fimo)</h3>
              <p className="text-muted-foreground">
                I work with Fimo polymer clay, hand sculpted and baked to create realistic food,
                plants and organic shapes with vibrant colour and fine detail.
              </p>
            </Card>
            <Card className="p-8 text-center border-border/50">
              <div className="w-16 h-16 rounded-full bg-primary/10 flex items-center justify-center mx-auto mb-6">
                <Package className="w-8 h-8 text-primary" />
              </div>
              <h3 className="text-xl mb-3">Resin</h3>
              <p className="text-muted-foreground">
                Cast and finished for smooth, glossy surfaces. Perfect for dishes, containers
                and anything that needs a glass like clarity.
              </p>
            </Card>
            <Card className="p-8 text-center border-border/50">
              <div className="w-16 h-16 rounded-full bg-primary/10 flex items-center justify-center mx-auto mb-6">
                <Ruler className="w-8 h-8 text-primary" />
              </div>
              <h3 className="text-xl mb-3">Laser Cut Wood</h3>
              <p className="text-muted-foreground">
                Cut on my Xtool S1 laser machine for clean lines and precise detail. Ideal for
                furniture, structural pieces and accessories with natural wood texture.
              </p>
            </Card>
          </div>
        </div>
      </section>

      {/* Miniatures in Context Section */}
      <section className="py-10 sm:py-14 border-t border-primary/10">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div className="space-y-6">
              <div>
                <p className="text-xs uppercase tracking-wide text-primary mb-2">
                  Context Visualization
                </p>
                <h2 className="text-3xl sm:text-4xl mb-4">Miniatures in Their World</h2>
                <p className="text-muted-foreground text-lg">
                  These tiny pieces really come alive once they sit in a styled scene. A bread
                  board on a kitchen counter, a chair next to a dollhouse window, a bouquet on
                  a tiny table. Small things, full of warmth.
                </p>
              </div>
            </div>
            <div className="relative w-full max-w-[420px] mx-auto lg:mx-0 lg:ml-auto p-3 bg-card border border-primary/20 rounded-lg shadow-lg">
              <div className="relative aspect-square w-full rounded-md overflow-hidden border border-primary/15">
                <LightboxImage
                  src={ChickenImage}
                  alt="Miniature chicken filet"
                  className="w-full h-full object-cover"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Where to Find My Work Section */}
      <section id="shop" className="py-10 sm:py-14 border-t border-primary/10">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl mx-auto text-center space-y-8">
            <div>
              <h2 className="text-3xl sm:text-4xl mb-4">Where to Find My Work</h2>
              <p className="text-lg text-muted-foreground">
                See more of my work on Vinted & Etsy. Browse and buy my handmade miniatures
                through the links below.
              </p>
            </div>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button size="lg" variant="default" asChild className="min-w-[200px]">
                <a href={ETSY_URL} target="_blank" rel="noopener noreferrer">
                  <ExternalLink className="mr-2 w-5 h-5" />
                  Visit Etsy Shop
                </a>
              </Button>
              <Button size="lg" variant="outline" asChild className="min-w-[200px]">
                <a href={VINTED_URL} target="_blank" rel="noopener noreferrer">
                  <ExternalLink className="mr-2 w-5 h-5" />
                  Visit Vinted Shop
                </a>
              </Button>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}
