import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { ExternalLink, Scissors, Coffee, Heart } from "lucide-react";
import { Link } from "react-router-dom";

interface ProjectsProps {
  lang: "de" | "en";
}

export const Projects = ({ lang }: ProjectsProps) => {
  const content = {
    de: {
      title: "Portfolio",
      projects: [
        {
          name: "Friseur Glanzpunkt",
          description: "Moderner Onepager für Friseursalon mit Services & Öffnungszeiten",
          link: "/projects/friseur",
          icon: Scissors,
          color: "neon-cyan"
        },
        {
          name: "Café Aroma",
          description: "Elegante Website mit Menü, Bildergalerie und Kontakt",
          link: "/projects/cafe",
          icon: Coffee,
          color: "neon-purple"
        },
        {
          name: "Studio Balance",
          description: "Yoga-Studio Website mit Stundenplan und Kursbuchung",
          link: "/projects/yoga",
          icon: Heart,
          color: "neon-pink"
        }
      ]
    },
    en: {
      title: "Portfolio",
      projects: [
        {
          name: "Friseur Glanzpunkt",
          description: "Modern onepager for hair salon with services & opening hours",
          link: "/projects/friseur",
          icon: Scissors,
          color: "neon-cyan"
        },
        {
          name: "Café Aroma",
          description: "Elegant website with menu, photo gallery and contact",
          link: "/projects/cafe",
          icon: Coffee,
          color: "neon-purple"
        },
        {
          name: "Studio Balance",
          description: "Yoga studio website with timetable and class booking",
          link: "/projects/yoga",
          icon: Heart,
          color: "neon-pink"
        }
      ]
    }
  };

  const t = content[lang];

  return (
    <section id="projects" className="relative py-24 px-4">
      <div className="max-w-6xl mx-auto">
        <h2 className="text-4xl md:text-6xl font-black mb-16 text-center gradient-text animate-fade-in-up">
          {t.title}
        </h2>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {t.projects.map((project, index) => (
            <Link
              key={index}
              to={project.link}
              className="group"
            >
              <Card 
                className="h-full glass-effect border-primary/20 hover:border-primary/50 transition-all duration-300 hover:shadow-cyber hover:-translate-y-2 animate-scale-in overflow-hidden relative"
                style={{ animationDelay: `${index * 0.1}s` }}
              >
                {/* Icon background */}
                <div className="absolute top-0 right-0 w-32 h-32 -mr-8 -mt-8 opacity-10">
                  <project.icon className="w-full h-full text-primary" />
                </div>

                <CardHeader className="relative z-10">
                  <div className="flex items-start justify-between mb-4">
                    <div className={`w-12 h-12 rounded-xl gradient-cyber flex items-center justify-center group-hover:animate-glow`}>
                      <project.icon className="w-6 h-6 text-primary-foreground" />
                    </div>
                    <ExternalLink className="w-5 h-5 text-primary opacity-0 group-hover:opacity-100 transition-opacity" />
                  </div>
                  <CardTitle className="text-xl group-hover:text-primary transition-colors">
                    {project.name}
                  </CardTitle>
                </CardHeader>
                <CardContent className="relative z-10">
                  <CardDescription className="text-base text-muted-foreground">
                    {project.description}
                  </CardDescription>
                </CardContent>

                {/* Hover gradient overlay */}
                <div className="absolute inset-0 bg-gradient-neon opacity-0 group-hover:opacity-5 transition-opacity duration-300" />
              </Card>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
};
