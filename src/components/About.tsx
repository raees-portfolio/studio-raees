interface AboutProps {
  lang: "de" | "en";
}

export const About = ({ lang }: AboutProps) => {
  const content = {
    de: {
      title: "Über mich",
      paragraphs: [
        "Ich bin Raees Khan, 14 Jahre alt, und habe eine Leidenschaft für Design und Technik. Das Webdesign fasziniert mich besonders, weshalb ich mir selbst beigebracht habe, wie man moderne und benutzerfreundliche Webseiten erstellt.",
        "Mein Ziel ist es, kleinen Unternehmen einen professionellen, aber erschwinglichen Online-Auftritt zu ermöglichen. Dabei lege ich großen Wert auf eine schnelle Ladezeit, ein modernes Design und eine mobile Optimierung, damit jede Webseite auf allen Geräten gut aussieht.",
        "Ich arbeite mit den gängigen Webtechnologien wie HTML, CSS und JavaScript, um Webseiten klar und sauber zu programmieren – ohne unnötige Komplexität. Jede Seite, die ich erstelle, ist individuell und auf die Bedürfnisse meiner Kunden zugeschnitten."
      ]
    },
    en: {
      title: "About Me",
      paragraphs: [
        "I'm Raees Khan, 14 years old, and I have a passion for design and technology. Web design fascinates me, which is why I taught myself how to create modern and user-friendly websites.",
        "My goal is to provide small businesses with a professional yet affordable online presence. I place great importance on fast load times, modern design, and mobile optimization, so that every website looks great on all devices.",
        "I work with common web technologies like HTML, CSS, and JavaScript to code websites clearly and cleanly – without unnecessary complexity. Every page I create is unique and tailored to the needs of my clients."
      ]
    }
  };

  const t = content[lang];

  return (
    <section id="about" className="py-16 md:py-24 px-4">
      <div className="max-w-4xl mx-auto">
        <h2 className="text-3xl md:text-5xl font-bold mb-8 md:mb-12 text-center gradient-text animate-fade-in-up">
          {t.title}
        </h2>
        
        <div className="space-y-6">
          {t.paragraphs.map((paragraph, index) => (
            <p 
              key={index}
              className="text-base md:text-lg text-muted-foreground leading-relaxed text-center animate-fade-in-up"
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              {paragraph}
            </p>
          ))}
        </div>
      </div>
    </section>
  );
};
