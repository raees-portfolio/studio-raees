import { Mail, Phone, Instagram } from "lucide-react";
import { Button } from "@/components/ui/button";

interface ContactProps {
  lang: "de" | "en";
}

export const Contact = ({ lang }: ContactProps) => {
  const content = {
    de: {
      title: "Kontakt",
      email: "E-Mail",
      whatsapp: "WhatsApp",
      instagram: "Instagram"
    },
    en: {
      title: "Contact",
      email: "Email",
      whatsapp: "WhatsApp",
      instagram: "Instagram"
    }
  };

  const t = content[lang];

  const contactMethods = [
    {
      icon: Mail,
      label: t.email,
      value: "raees.official403@gmail.com",
      href: "mailto:raees.official403@gmail.com"
    },
    {
      icon: Phone,
      label: t.whatsapp,
      value: "0176 40420402",
      href: "tel:+4917640420402"
    },
    {
      icon: Instagram,
      label: t.instagram,
      value: "@raees.khann007",
      href: "https://instagram.com/raees.khann007"
    }
  ];

  return (
    <section id="contact" className="py-16 md:py-24 px-4 bg-secondary/50">
      <div className="max-w-4xl mx-auto">
        <h2 className="text-3xl md:text-5xl font-bold mb-8 md:mb-12 text-center gradient-text animate-fade-in-up">
          {t.title}
        </h2>
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {contactMethods.map((method, index) => (
            <Button
              key={index}
              variant="outline"
              size="lg"
              className="h-auto flex-col gap-3 py-6 px-4 hover:border-primary hover:bg-primary/5 transition-all duration-300 animate-scale-in group"
              style={{ animationDelay: `${index * 0.1}s` }}
              asChild
            >
              <a href={method.href} target={method.href.startsWith("http") ? "_blank" : undefined} rel={method.href.startsWith("http") ? "noopener noreferrer" : undefined}>
                <method.icon className="h-8 w-8 text-primary group-hover:scale-110 transition-transform" />
                <div className="text-center">
                  <div className="font-semibold text-foreground mb-1">{method.label}</div>
                  <div className="text-sm text-muted-foreground">{method.value}</div>
                </div>
              </a>
            </Button>
          ))}
        </div>
      </div>
    </section>
  );
};
