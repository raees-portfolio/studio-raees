import { Button } from "@/components/ui/button";
import { ArrowLeft, Heart, Clock, Calendar } from "lucide-react";
import { Link } from "react-router-dom";

const StudioBalance = () => {
  return (
    <div className="min-h-screen">
      <div className="gradient-cyber py-3 px-4">
        <div className="max-w-6xl mx-auto">
          <Link to="/">
            <Button variant="ghost" size="sm" className="text-primary-foreground hover:bg-primary-foreground/20">
              <ArrowLeft className="w-4 h-4 mr-2" />
              Zurück
            </Button>
          </Link>
        </div>
      </div>

      {/* Hero */}
      <section className="relative py-24 px-4 text-center">
        <div className="absolute inset-0 -z-10">
          <div className="absolute top-1/4 right-1/3 w-64 h-64 bg-neon-pink/20 rounded-full blur-[80px]" />
        </div>
        <Heart className="w-20 h-20 mx-auto mb-6 text-primary" />
        <h1 className="text-5xl md:text-7xl font-black mb-4 gradient-text">Studio Balance</h1>
        <p className="text-xl text-muted-foreground">Finde deine innere Ruhe</p>
      </section>

      {/* Classes */}
      <section className="py-16 px-4">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-3xl font-bold mb-8 text-center gradient-text">Unsere Kurse</h2>
          <div className="space-y-6">
            {[
              { name: "Hatha Yoga", time: "Mo & Mi 18:00", level: "Anfänger" },
              { name: "Vinyasa Flow", time: "Di & Do 19:00", level: "Fortgeschritten" },
              { name: "Yin Yoga", time: "Fr 17:00", level: "Alle Level" },
              { name: "Meditation", time: "Sa 10:00", level: "Alle Level" }
            ].map((course, i) => (
              <div key={i} className="glass-effect p-6 rounded-xl border border-primary/20 hover:border-primary/50 transition-all">
                <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                  <div>
                    <h3 className="text-xl font-bold mb-1">{course.name}</h3>
                    <p className="text-muted-foreground">{course.level}</p>
                  </div>
                  <div className="flex items-center gap-2 text-primary font-semibold">
                    <Clock className="w-4 h-4" />
                    {course.time}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Schedule */}
      <section className="py-16 px-4 bg-secondary/50">
        <div className="max-w-4xl mx-auto text-center">
          <Calendar className="w-12 h-12 mx-auto mb-4 text-primary" />
          <h2 className="text-3xl font-bold mb-6 gradient-text">Wochenstundenplan</h2>
          <div className="glass-effect p-8 rounded-2xl border border-primary/20">
            <div className="grid gap-4">
              {["Montag", "Dienstag", "Mittwoch", "Donnerstag", "Freitag", "Samstag"].map((day, i) => (
                <div key={i} className="flex justify-between items-center py-2 border-b border-primary/10 last:border-0">
                  <span className="font-semibold">{day}</span>
                  <span className="text-primary text-sm">
                    {i === 5 ? "10:00 - 11:30" : i === 4 ? "17:00 - 18:30" : "18:00 - 19:30"}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-16 px-4">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-3xl font-bold mb-6">Bereit für den ersten Schritt?</h2>
          <p className="text-lg text-muted-foreground mb-8">Deine erste Stunde ist kostenlos!</p>
          <Button size="lg" className="gradient-cyber neon-border shadow-cyber">
            Probestunde buchen
          </Button>
        </div>
      </section>
    </div>
  );
};

export default StudioBalance;
