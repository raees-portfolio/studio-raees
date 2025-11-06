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
    <section className="relative py-24 px-4">
      <div className="max-w-3xl mx-auto">
        <div className="relative overflow-hidden rounded-3xl p-12 md:p-16 text-center glass-effect border-2 border-primary/30 hover:border-primary/50 transition-all duration-300 animate-scale-in group">
          {/* Animated background */}
          <div className="absolute inset-0 bg-gradient-neon opacity-10 group-hover:opacity-20 transition-opacity" />
          
          {/* Decorative corners */}
          <div className="absolute top-4 left-4 w-8 h-8 border-t-2 border-l-2 border-primary rounded-tl-lg" />
          <div className="absolute top-4 right-4 w-8 h-8 border-t-2 border-r-2 border-primary rounded-tr-lg" />
          <div className="absolute bottom-4 left-4 w-8 h-8 border-b-2 border-l-2 border-primary rounded-bl-lg" />
          <div className="absolute bottom-4 right-4 w-8 h-8 border-b-2 border-r-2 border-primary rounded-br-lg" />
          
          <div className="relative z-10 space-y-8">
            <h2 className="text-4xl md:text-5xl font-black gradient-text">
              {t.title}
            </h2>
            
            <p className="text-lg md:text-xl text-muted-foreground leading-relaxed max-w-xl mx-auto">
              {t.subtitle}
            </p>

            <Button 
              size="lg" 
              className="h-14 px-8 text-lg font-bold gradient-cyber neon-border shadow-cyber hover:shadow-neon transition-all duration-300 group/btn"
              asChild
            >
              <a href="mailto:raees.official403@gmail.com">
                <Mail className="mr-2 h-5 w-5 group-hover/btn:rotate-12 transition-transform" />
                {t.button}
              </a>
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
};
