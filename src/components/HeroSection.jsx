import { ArrowDown } from "lucide-react";
import TextType from "./TextType";

export const HeroSection = () => {
  return (
    <section id="hero" className="relative min-h-screen flex flex-col items-center justify-center px-4">
      <div className="container max-w-4xl mx-auto text-center z-10">
        <div className="space-y-6">
          <h1 className="text-4xl md:text-6xl font-bold tracking-tight">
            <span className="opacity-0 animate-fade-in">Halo, Saya</span>
            <span className="text-primary opacity-0 animate-fade-in-delay-1 "> Akmal</span>
            <span className="text-gradient ml-2 opacity-0 animate-fade-in-delay-2 ">Firmansyah</span>
          </h1>

          <div className="text-lg md:text-xl text-muted-foreground max-w-2xl mx-auto opacity-0 animate-fade-in-delay-3">
            <TextType
            text={[
              "Mahasiswa D3 Teknik Informatika | Junior Web Developer",
              "Berpengalaman membangun aplikasi web end-to-end dengan Laravel & Tailwind CSS.",
              "UI/UX Designer & Front-End Developer yang berorientasi pada pengalaman pengguna.",
              "Juara 2 Nasional UI/UX dan Inovasi TIK di ajang KMIPN VII."
            ]}
            typingSpeed={60}
            pauseDuration={1500}
            showCursor={true}
            cursorCharacter="|"
            />
            </div>

          <div className="pt-4 opacity-0 animate-fade-in-delay-4">
            <a href="#projects" className="cosmic-button">
              Lihat Proyek Saya
            </a>
          </div>
        </div>
      </div>

      <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 flex flex-col items-center animate-bounce">
      <span className="text-sm text-muted-foreground mb-2"> Scroll </span>
      <ArrowDown className="h-5 w-5 text-primary" />
      </div>
    </section>
  );
};