import { Mail, Instagram } from "lucide-react";
import { Button } from "@/components/ui/button";

interface ContactProps {
  lang: "de" | "en";
}

export const Contact = ({ lang }: ContactProps) => {
  const content = {
    de: {
      title: "Kontakt",
      email: "E-Mail",
      instagram: "Instagram"
    },
    en: {
      title: "Contact",
      email: "Email",
      instagram: "Instagram"
    }
  };

  const t = content[lang];

  const contactMethods = [
    {
      icon: Mail,
      label: t.email,
      value: "raees.official403@gmail.com",
      href: "mailto:raees.official403@gmail.com",
      color: "neon-cyan"
    },
    {
      icon: Instagram,
      label: t.instagram,
      value: "@raees.khann007",
      href: "https://instagram.com/raees.khann007",
      color: "neon-purple"
    }
  ];

  return (
    <section id="contact" className="relative py-24 px-4">
      <div className="max-w-4xl mx-auto">
        <h2 className="text-4xl md:text-6xl font-black mb-16 text-center gradient-text animate-fade-in-up">
          {t.title}
        </h2>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {contactMethods.map((method, index) => (
            <a
              key={index}
              href={method.href}
              target={method.href.startsWith("http") ? "_blank" : undefined}
              rel={method.href.startsWith("http") ? "noopener noreferrer" : undefined}
              className="group"
            >
              <div
                className="glass-effect h-full flex flex-col items-center gap-4 py-12 px-6 rounded-2xl border border-primary/20 hover:border-primary/50 transition-all duration-300 hover:shadow-cyber animate-scale-in"
                style={{ animationDelay: `${index * 0.1}s` }}
              >
                <div className="w-16 h-16 rounded-2xl gradient-cyber flex items-center justify-center group-hover:animate-glow">
                  <method.icon className="w-8 h-8 text-primary-foreground" />
                </div>
                <div className="text-center">
                  <div className="font-bold text-xl mb-2 text-foreground">{method.label}</div>
                  <div className="text-sm text-muted-foreground group-hover:text-primary transition-colors">
                    {method.value}
                  </div>
                </div>
              </div>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
};
