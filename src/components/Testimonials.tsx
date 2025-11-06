import { Card, CardContent } from "@/components/ui/card";
import { Quote } from "lucide-react";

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
    <section id="testimonials" className="relative py-24 px-4">
      <div className="max-w-6xl mx-auto">
        <h2 className="text-4xl md:text-6xl font-black mb-16 text-center gradient-text animate-fade-in-up">
          {t.title}
        </h2>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {t.testimonials.map((testimonial, index) => (
            <Card 
              key={index}
              className="glass-effect relative overflow-hidden transition-all duration-300 hover:shadow-cyber hover:-translate-y-2 animate-scale-in border-primary/20 hover:border-primary/50 group"
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              <div className="absolute top-4 left-4 opacity-20 group-hover:opacity-30 transition-opacity">
                <Quote className="w-12 h-12 text-primary" />
              </div>
              
              <CardContent className="pt-16 space-y-4 relative z-10">
                <p className="text-sm md:text-base text-muted-foreground leading-relaxed">
                  {testimonial.text}
                </p>
                <p className="text-sm font-bold text-primary">
                  – {testimonial.author}
                </p>
              </CardContent>

              {/* Decorative gradient */}
              <div className="absolute bottom-0 left-0 right-0 h-1 bg-gradient-neon opacity-0 group-hover:opacity-100 transition-opacity" />
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
};
