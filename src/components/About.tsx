import { Code2, Palette, Zap } from "lucide-react";

interface AboutProps {
  lang: "de" | "en";
}

export const About = ({ lang }: AboutProps) => {
  const content = {
    de: {
      title: "Über mich",
      paragraphs: [
        "Ich bin Raees Khan, 14 Jahre alt, und habe eine Leidenschaft für Design und Technik. Das Webdesign fasziniert mich besonders, weshalb ich mir selbst beigebracht habe, wie man moderne und benutzerfreundliche Webseiten erstellt.",
        "Mein Ziel ist es, kleinen Unternehmen einen professionellen, aber erschwinglichen Online-Auftritt zu ermöglichen. Dabei lege ich großen Wert auf eine schnelle Ladezeit, ein modernes Design und eine mobile Optimierung.",
        "Ich arbeite mit den gängigen Webtechnologien wie HTML, CSS und JavaScript, um Webseiten klar und sauber zu programmieren – ohne unnötige Komplexität."
      ],
      features: [
        { icon: Code2, title: "Sauberer Code", desc: "Professionell & wartbar" },
        { icon: Palette, title: "Modernes Design", desc: "Futuristisch & elegant" },
        { icon: Zap, title: "Blitzschnell", desc: "Optimierte Performance" }
      ]
    },
    en: {
      title: "About Me",
      paragraphs: [
        "I'm Raees Khan, 14 years old, and I have a passion for design and technology. Web design fascinates me, which is why I taught myself how to create modern and user-friendly websites.",
        "My goal is to provide small businesses with a professional yet affordable online presence. I place great importance on fast load times, modern design, and mobile optimization.",
        "I work with common web technologies like HTML, CSS, and JavaScript to code websites clearly and cleanly – without unnecessary complexity."
      ],
      features: [
        { icon: Code2, title: "Clean Code", desc: "Professional & maintainable" },
        { icon: Palette, title: "Modern Design", desc: "Futuristic & elegant" },
        { icon: Zap, title: "Lightning Fast", desc: "Optimized performance" }
      ]
    }
  };

  const t = content[lang];

  return (
    <section id="about" className="relative py-24 px-4">
      <div className="max-w-6xl mx-auto">
        <h2 className="text-4xl md:text-6xl font-black mb-16 text-center gradient-text animate-fade-in-up">
          {t.title}
        </h2>
        
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Text content */}
          <div className="space-y-6">
            {t.paragraphs.map((paragraph, index) => (
              <p 
                key={index}
                className="text-base md:text-lg text-muted-foreground leading-relaxed animate-slide-in"
                style={{ animationDelay: `${index * 0.1}s` }}
              >
                {paragraph}
              </p>
            ))}
          </div>

          {/* Feature cards */}
          <div className="space-y-4">
            {t.features.map((feature, index) => (
              <div
                key={index}
                className="glass-effect p-6 rounded-2xl border border-primary/20 hover:border-primary/50 transition-all duration-300 hover:shadow-cyber animate-slide-in group"
                style={{ animationDelay: `${(index + 3) * 0.1}s` }}
              >
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 rounded-xl gradient-cyber flex items-center justify-center group-hover:animate-glow">
                    <feature.icon className="w-6 h-6 text-primary-foreground" />
                  </div>
                  <div>
                    <h3 className="text-lg font-bold text-foreground mb-1">{feature.title}</h3>
                    <p className="text-sm text-muted-foreground">{feature.desc}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
