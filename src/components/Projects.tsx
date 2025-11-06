import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { ExternalLink } from "lucide-react";

interface ProjectsProps {
  lang: "de" | "en";
}

export const Projects = ({ lang }: ProjectsProps) => {
  const content = {
    de: {
      title: "Meine Arbeiten",
      projects: [
        {
          name: "Friseur Glanzpunkt",
          description: "Redesign mit modernem Onepager + Mobilversion",
          link: "#"
        },
        {
          name: "Cafe-aroma",
          description: "Schönes Menü, Bildergalerie und Online-Kontakt",
          link: "#"
        },
        {
          name: "Studio-balance",
          description: "Website für Yogastudio mit Stundenplan & Kontakt",
          link: "#"
        }
      ]
    },
    en: {
      title: "My Work",
      projects: [
        {
          name: "Friseur Glanzpunkt",
          description: "Redesign with modern onepager + mobile version",
          link: "#"
        },
        {
          name: "Cafe-aroma",
          description: "Beautiful menu, photo gallery, and online contact",
          link: "#"
        },
        {
          name: "Studio-balance",
          description: "Website for yoga studio with timetable & contact",
          link: "#"
        }
      ]
    }
  };

  const t = content[lang];

  return (
    <section id="projects" className="py-16 md:py-24 px-4 bg-secondary/50">
      <div className="max-w-6xl mx-auto">
        <h2 className="text-3xl md:text-5xl font-bold mb-8 md:mb-12 text-center gradient-text animate-fade-in-up">
          {t.title}
        </h2>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {t.projects.map((project, index) => (
            <Card 
              key={index}
              className="group cursor-pointer transition-all duration-300 hover:shadow-elegant hover:-translate-y-2 animate-scale-in bg-card/80 backdrop-blur-sm border-border/50"
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              <CardHeader>
                <CardTitle className="flex items-center justify-between text-xl">
                  <span className="group-hover:text-primary transition-colors">{project.name}</span>
                  <ExternalLink className="h-5 w-5 opacity-0 group-hover:opacity-100 transition-opacity text-primary" />
                </CardTitle>
              </CardHeader>
              <CardContent>
                <CardDescription className="text-base">
                  {project.description}
                </CardDescription>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
};
