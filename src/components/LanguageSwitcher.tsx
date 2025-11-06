import { Button } from "@/components/ui/button";

interface LanguageSwitcherProps {
  currentLang: "de" | "en";
  onLanguageChange: (lang: "de" | "en") => void;
}

export const LanguageSwitcher = ({ currentLang, onLanguageChange }: LanguageSwitcherProps) => {
  return (
    <div className="fixed top-4 right-4 z-50 flex gap-2 animate-fade-in">
      <Button
        variant={currentLang === "de" ? "default" : "outline"}
        size="sm"
        onClick={() => onLanguageChange("de")}
        className="font-semibold"
      >
        🇩🇪 DE
      </Button>
      <Button
        variant={currentLang === "en" ? "default" : "outline"}
        size="sm"
        onClick={() => onLanguageChange("en")}
        className="font-semibold"
      >
        🇬🇧 EN
      </Button>
    </div>
  );
};
