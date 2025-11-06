import { Card, CardContent } from "@/components/ui/card";
import { Star } from "lucide-react";

interface TestimonialsProps {
  lang: "de" | "en";
}

export const Testimonials = ({ lang }: TestimonialsProps) => {
  const content = {
    de: {
      title: "Feedback",
      testimonials: [
        {
          text: "Raees ist zwar noch jung, aber man merkt sofort: er hat richtig Bock aufs Programmieren. Seine erste Version unserer Seite war schon super – und er verbessert sich ständig.",
          author: "Herr Weber, Nachbar & Ladenbesitzer"
        },
        {
          text: "Ich finde es beeindruckend, wie diszipliniert Raees arbeitet. Er meldet sich immer schnell zurück und versucht echt, alles so umzusetzen wie man es sich vorstellt.",
          author: "Yasmin K., Familienfreundin"
        },
        {
          text: "Raees erinnert mich sehr daran, wie ich damals angefangen habe. Ich war auch 14, als ich mit Webdesign angefangen habe, habe einfach mit Code rumexperimentiert und kleine Projekte gebaut. Jetzt arbeite ich professionell — und ich sehe genau dasselbe Feuer in ihm. Er ist fokussiert, hat sich alles selbst beigebracht und wird jede Woche besser. Wenn er so weitermacht, wird er bald großartige Dinge bauen.",
          author: "Hassan, Cousin & professioneller Webdesigner aus Pakistan"
        }
      ]
    },
    en: {
      title: "Feedback",
      testimonials: [
        {
          text: "Raees is still young, but you can immediately tell that he's really passionate about programming. His first version of our website was already great – and he keeps improving.",
          author: "Mr. Weber, neighbor & shop owner"
        },
        {
          text: "I find it impressive how disciplined Raees works. He always gets back to me quickly and really tries to implement everything as I envision it.",
          author: "Yasmin K., family friend"
        },
        {
          text: "Raees reminds me a lot of how I started. I was also 14 when I got into web design, just messing around with code and building small projects. Now I work professionally — and I can see that same spark in him. He's focused, self-taught, and keeps getting better every week. If he keeps going like this, he'll be building amazing things very soon.",
          author: "Hassan, cousin & professional web designer from Pakistan"
        }
      ]
    }
  };

  const t = content[lang];

  return (
    <section id="testimonials" className="py-16 md:py-24 px-4">
      <div className="max-w-6xl mx-auto">
        <h2 className="text-3xl md:text-5xl font-bold mb-8 md:mb-12 text-center gradient-text animate-fade-in-up">
          {t.title}
        </h2>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {t.testimonials.map((testimonial, index) => (
            <Card 
              key={index}
              className="relative overflow-hidden transition-all duration-300 hover:shadow-elegant hover:-translate-y-1 animate-scale-in border-border/50"
              style={{ 
                animationDelay: `${index * 0.1}s`,
                background: "linear-gradient(135deg, hsl(var(--card)), hsl(180 100% 98%))"
              }}
            >
              <div className="absolute top-0 right-0 -mr-4 -mt-4 opacity-10">
                <Star className="h-24 w-24 text-primary fill-primary rotate-12" />
              </div>
              
              <CardContent className="pt-6 space-y-4">
                <p className="text-sm md:text-base text-foreground/90 leading-relaxed relative z-10">
                  {testimonial.text}
                </p>
                <p className="text-sm font-semibold text-primary">
                  – {testimonial.author}
                </p>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
};
