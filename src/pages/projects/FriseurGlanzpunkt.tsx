import { Button } from "@/components/ui/button";
import { ArrowLeft, Scissors, Clock, MapPin, Phone } from "lucide-react";
import { Link } from "react-router-dom";

const FriseurGlanzpunkt = () => {
  return (
    <div className="min-h-screen">
      <div className="gradient-cyber py-3 px-4">
        <div className="max-w-6xl mx-auto flex items-center justify-between">
          <Link to="/">
            <Button variant="ghost" size="sm" className="text-primary-foreground hover:bg-primary-foreground/20">
              <ArrowLeft className="w-4 h-4 mr-2" />
              Zurück
            </Button>
          </Link>
          <div className="flex gap-4">
            <a href="tel:+4912345678"><Phone className="w-5 h-5 text-primary-foreground" /></a>
          </div>
        </div>
      </div>

      {/* Hero */}
      <section className="relative py-24 px-4 text-center">
        <div className="absolute inset-0 -z-10">
          <div className="absolute top-1/4 left-1/4 w-64 h-64 bg-neon-cyan/20 rounded-full blur-[80px]" />
        </div>
        <Scissors className="w-20 h-20 mx-auto mb-6 text-primary" />
        <h1 className="text-5xl md:text-7xl font-black mb-4 gradient-text">Friseur Glanzpunkt</h1>
        <p className="text-xl text-muted-foreground">Ihr Salon für modernes Hairstyling</p>
      </section>

      {/* Services */}
      <section className="py-16 px-4 bg-secondary/50">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-3xl font-bold mb-8 text-center gradient-text">Unsere Leistungen</h2>
          <div className="grid md:grid-cols-2 gap-6">
            {[
              { name: "Herrenschnitt", price: "25€" },
              { name: "Damenschnitt", price: "35€" },
              { name: "Färben", price: "ab 45€" },
              { name: "Styling", price: "20€" }
            ].map((service, i) => (
              <div key={i} className="glass-effect p-6 rounded-xl border border-primary/20">
                <div className="flex justify-between items-center">
                  <span className="text-lg font-semibold">{service.name}</span>
                  <span className="text-xl font-bold text-primary">{service.price}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Opening Hours */}
      <section className="py-16 px-4">
        <div className="max-w-4xl mx-auto text-center">
          <Clock className="w-12 h-12 mx-auto mb-4 text-primary" />
          <h2 className="text-3xl font-bold mb-8 gradient-text">Öffnungszeiten</h2>
          <div className="glass-effect p-8 rounded-2xl border border-primary/20 inline-block">
            <div className="space-y-2 text-left">
              <p className="flex justify-between gap-8"><span>Mo - Fr</span><span className="text-primary font-semibold">9:00 - 18:00</span></p>
              <p className="flex justify-between gap-8"><span>Samstag</span><span className="text-primary font-semibold">9:00 - 14:00</span></p>
              <p className="flex justify-between gap-8"><span>Sonntag</span><span className="text-muted-foreground">Geschlossen</span></p>
            </div>
          </div>
        </div>
      </section>

      {/* Contact */}
      <section className="py-16 px-4 bg-secondary/50">
        <div className="max-w-4xl mx-auto text-center">
          <MapPin className="w-12 h-12 mx-auto mb-4 text-primary" />
          <h2 className="text-3xl font-bold mb-4 gradient-text">Besuchen Sie uns</h2>
          <p className="text-lg text-muted-foreground mb-6">Musterstraße 123, 12345 Musterstadt</p>
          <Button size="lg" className="gradient-cyber neon-border shadow-cyber">
            Termin vereinbaren
          </Button>
        </div>
      </section>
    </div>
  );
};

export default FriseurGlanzpunkt;
