import { Mail } from "lucide-react";
import { Button } from "@/components/ui/button";

interface HeroProps {
  lang: "de" | "en";
}

export const Hero = ({ lang }: HeroProps) => {
  const content = {
    de: {
      title: "Studio Raees",
      subtitle: "Ich bin Raees Khan – Schüler, Webdesigner und baue moderne Webseiten für kleine Unternehmen.",
      cta: "Kontakt aufnehmen"
    },
    en: {
      title: "Studio Raees",
      subtitle: "I'm Raees Khan – student, web designer, and I build modern websites for small businesses.",
      cta: "Get in touch"
    }
  };

  const t = content[lang];

  return (
    <section className="relative min-h-[60vh] flex flex-col items-center justify-center px-4 py-16 md:py-24 overflow-hidden">
      {/* Background decoration */}
      <div className="absolute inset-0 -z-10">
        <div className="absolute top-1/4 left-1/4 w-64 h-64 bg-primary/10 rounded-full blur-3xl animate-float" />
        <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-primary-light/10 rounded-full blur-3xl animate-float" style={{ animationDelay: "1s" }} />
      </div>

      <div className="max-w-4xl mx-auto text-center space-y-6 animate-fade-in-up">
        {/* Logo placeholder - you can add the actual logo image here */}
        <div className="w-24 h-24 mx-auto mb-6 rounded-2xl bg-gradient-primary flex items-center justify-center shadow-elegant animate-scale-in">
          <span className="text-4xl font-bold text-primary-foreground">SR</span>
        </div>

        <h1 className="text-4xl md:text-6xl lg:text-7xl font-bold tracking-tight">
          <span className="gradient-text">{t.title}</span>
        </h1>
        
        <p className="text-lg md:text-xl text-muted-foreground max-w-2xl mx-auto leading-relaxed">
          {t.subtitle}
        </p>

        <div className="pt-4">
          <Button 
            size="lg" 
            className="group shadow-elegant hover:shadow-xl transition-all duration-300"
            asChild
          >
            <a href="mailto:raees.official403@gmail.com">
              <Mail className="mr-2 h-5 w-5 group-hover:rotate-12 transition-transform" />
              {t.cta}
            </a>
          </Button>
        </div>
      </div>
    </section>
  );
};
