interface FooterProps {
  lang: "de" | "en";
}

export const Footer = ({ lang }: FooterProps) => {
  const content = {
    de: {
      copyright: "© 2025 Studio Raees. Alle Rechte vorbehalten."
    },
    en: {
      copyright: "© 2025 Studio Raees. All rights reserved."
    }
  };

  const t = content[lang];

  return (
    <footer className="py-8 px-4 text-center border-t border-border">
      <p className="text-sm text-muted-foreground animate-fade-in">
        {t.copyright}
      </p>
    </footer>
  );
};
