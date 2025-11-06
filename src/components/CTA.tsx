import { Button } from "@/components/ui/button";
import { Mail } from "lucide-react";

interface CTAProps {
  lang: "de" | "en";
}

export const CTA = ({ lang }: CTAProps) => {
  const content = {
    de: {
      title: "Willst du mit mir arbeiten?",
      subtitle: "Ich kann dir ein kostenloses Beispiel bauen – oder direkt deine bestehende Seite modernisieren.",
      button: "Jetzt Kontakt aufnehmen"
    },
    en: {
      title: "Want to work with me?",
      subtitle: "I can build you a free sample – or modernize your existing website directly.",
      button: "Get in touch now"
    }
  };

  const t = content[lang];

  return (
    <section className="py-16 md:py-24 px-4">
      <div className="max-w-2xl mx-auto">
        <div className="relative overflow-hidden rounded-2xl p-8 md:p-12 text-center shadow-elegant animate-scale-in gradient-primary">
          {/* Decorative elements */}
          <div className="absolute inset-0 bg-gradient-to-br from-primary-light/20 to-transparent" />
          
          <div className="relative z-10 space-y-6">
            <h2 className="text-3xl md:text-4xl font-bold text-primary-foreground">
              {t.title}
            </h2>
            
            <p className="text-lg text-primary-foreground/90 leading-relaxed">
              {t.subtitle}
            </p>

            <Button 
              size="lg" 
              variant="secondary"
              className="shadow-lg hover:shadow-xl transition-all duration-300 mt-4"
              asChild
            >
              <a href="mailto:raees.official403@gmail.com">
                <Mail className="mr-2 h-5 w-5" />
                {t.button}
              </a>
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
};
