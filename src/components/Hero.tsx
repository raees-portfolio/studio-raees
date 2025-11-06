import { Mail, Sparkles } from "lucide-react";
import { Button } from "@/components/ui/button";

interface HeroProps {
  lang: "de" | "en";
}

export const Hero = ({ lang }: HeroProps) => {
  const content = {
    de: {
      title: "Studio Raees",
      subtitle: "Futuristisches Webdesign für moderne Unternehmen",
      description: "Ich bin Raees Khan – 14 Jahre, Webdesigner und baue professionelle Webseiten mit modernster Technologie.",
      cta: "Projekt starten"
    },
    en: {
      title: "Studio Raees",
      subtitle: "Futuristic Web Design for Modern Businesses",
      description: "I'm Raees Khan – 14 years old, web designer building professional websites with cutting-edge technology.",
      cta: "Start Project"
    }
  };

  const t = content[lang];

  return (
    <section className="relative min-h-screen flex flex-col items-center justify-center px-4 py-20 overflow-hidden">
      {/* Animated background orbs */}
      <div className="absolute inset-0 -z-10">
        <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-neon-cyan/20 rounded-full blur-[100px] animate-float" />
        <div className="absolute bottom-1/3 right-1/4 w-96 h-96 bg-neon-purple/20 rounded-full blur-[100px] animate-float" style={{ animationDelay: "1s" }} />
        <div className="absolute top-1/2 right-1/3 w-64 h-64 bg-neon-pink/10 rounded-full blur-[100px] animate-float" style={{ animationDelay: "2s" }} />
      </div>

      <div className="max-w-5xl mx-auto text-center space-y-8 relative z-10">
        {/* Logo with neon effect */}
        <div className="inline-block animate-scale-in">
          <div className="relative">
            <div className="w-32 h-32 mx-auto rounded-3xl gradient-cyber flex items-center justify-center shadow-neon animate-glow">
              <span className="text-5xl font-black text-primary-foreground">SR</span>
            </div>
            <Sparkles className="absolute -top-2 -right-2 w-8 h-8 text-primary animate-pulse-glow" />
          </div>
        </div>

        <div className="space-y-6 animate-fade-in-up" style={{ animationDelay: "0.2s" }}>
          <h1 className="text-5xl md:text-7xl lg:text-8xl font-black tracking-tighter">
            <span className="gradient-text">{t.title}</span>
          </h1>
          
          <p className="text-2xl md:text-3xl font-bold text-primary">
            {t.subtitle}
          </p>
          
          <p className="text-lg md:text-xl text-muted-foreground max-w-2xl mx-auto leading-relaxed">
            {t.description}
          </p>
        </div>

        <div className="pt-8 animate-fade-in-up" style={{ animationDelay: "0.4s" }}>
          <Button 
            size="lg" 
            className="group h-14 px-8 text-lg font-bold shadow-cyber hover:shadow-neon transition-all duration-300 gradient-cyber neon-border relative overflow-hidden"
            asChild
          >
            <a href="mailto:raees.official403@gmail.com">
              <span className="relative z-10 flex items-center gap-2">
                <Mail className="w-5 h-5 group-hover:rotate-12 transition-transform" />
                {t.cta}
              </span>
              <div className="absolute inset-0 bg-gradient-neon opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
            </a>
          </Button>
        </div>

        {/* Decorative lines */}
        <div className="flex items-center justify-center gap-4 pt-12 opacity-50">
          <div className="w-20 h-px bg-gradient-to-r from-transparent to-primary" />
          <div className="w-2 h-2 rounded-full bg-primary animate-pulse-glow" />
          <div className="w-20 h-px bg-gradient-to-l from-transparent to-primary" />
        </div>
      </div>

      {/* Bottom gradient overlay */}
      <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-background to-transparent" />
    </section>
  );
};
