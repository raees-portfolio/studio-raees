import { Button } from "@/components/ui/button";
import { ArrowLeft, Coffee, Clock, MapPin } from "lucide-react";
import { Link } from "react-router-dom";

const CafeAroma = () => {
  return (
    <div className="min-h-screen">
      <div className="gradient-cyber py-3 px-4">
        <div className="max-w-6xl mx-auto">
          <Link to="/">
            <Button variant="ghost" size="sm" className="text-primary-foreground hover:bg-primary-foreground/20">
              <ArrowLeft className="w-4 h-4 mr-2" />
              Zurück
            </Button>
          </Link>
        </div>
      </div>

      {/* Hero */}
      <section className="relative py-24 px-4 text-center">
        <div className="absolute inset-0 -z-10">
          <div className="absolute top-1/3 right-1/4 w-64 h-64 bg-neon-purple/20 rounded-full blur-[80px]" />
        </div>
        <Coffee className="w-20 h-20 mx-auto mb-6 text-primary" />
        <h1 className="text-5xl md:text-7xl font-black mb-4 gradient-text">Café Aroma</h1>
        <p className="text-xl text-muted-foreground">Genuss in jeder Tasse</p>
      </section>

      {/* Menu */}
      <section className="py-16 px-4">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-3xl font-bold mb-8 text-center gradient-text">Unsere Spezialitäten</h2>
          <div className="grid md:grid-cols-2 gap-6">
            {[
              { name: "Espresso", desc: "Klassisch italienisch", price: "2.50€" },
              { name: "Cappuccino", desc: "Cremig & aromatisch", price: "3.80€" },
              { name: "Latte Macchiato", desc: "Sanft & mild", price: "4.20€" },
              { name: "Café Aroma Spezial", desc: "Hauskreation", price: "5.50€" }
            ].map((item, i) => (
              <div key={i} className="glass-effect p-6 rounded-xl border border-primary/20 hover:border-primary/50 transition-all">
                <div className="flex justify-between items-start mb-2">
                  <h3 className="text-lg font-bold">{item.name}</h3>
                  <span className="text-xl font-bold text-primary">{item.price}</span>
                </div>
                <p className="text-sm text-muted-foreground">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Gallery Placeholder */}
      <section className="py-16 px-4 bg-secondary/50">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-3xl font-bold mb-8 text-center gradient-text">Atmosphäre</h2>
          <div className="grid md:grid-cols-3 gap-4">
            {[1, 2, 3].map((i) => (
              <div key={i} className="aspect-square rounded-xl glass-effect border border-primary/20 flex items-center justify-center">
                <Coffee className="w-16 h-16 text-primary/30" />
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Info */}
      <section className="py-16 px-4">
        <div className="max-w-4xl mx-auto grid md:grid-cols-2 gap-8">
          <div className="glass-effect p-8 rounded-2xl border border-primary/20 text-center">
            <Clock className="w-12 h-12 mx-auto mb-4 text-primary" />
            <h3 className="text-2xl font-bold mb-4">Öffnungszeiten</h3>
            <div className="space-y-2">
              <p>Mo - Fr: 7:00 - 19:00</p>
              <p>Sa - So: 9:00 - 18:00</p>
            </div>
          </div>
          <div className="glass-effect p-8 rounded-2xl border border-primary/20 text-center">
            <MapPin className="w-12 h-12 mx-auto mb-4 text-primary" />
            <h3 className="text-2xl font-bold mb-4">Adresse</h3>
            <p>Caféstraße 45</p>
            <p className="text-muted-foreground">54321 Genussstadt</p>
          </div>
        </div>
      </section>
    </div>
  );
};

export default CafeAroma;
