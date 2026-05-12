// src/components/Footer.jsx
import { Linkedin, Instagram, Github } from "lucide-react";

export const Footer = () => {
  return (
    <footer className="bg-background border-t border-border py-8 text-center text-foreground">
      <div className="max-w-6xl mx-auto px-6 flex flex-col items-center space-y-4">
        {/* Logo / Nama */}
        <h3 className="text-lg font-semibold text-primary">Akmal Firmansyah</h3>

        {/* Navigasi kecil */}
        <div className="flex space-x-6 text-sm text-muted-foreground">
          <a href="#about" className="hover:text-primary transition">
            Tentang
          </a>
          <a href="#skills" className="hover:text-primary transition">
            Keahlian
          </a>
          <a href="#projects" className="hover:text-primary transition">
            Proyek
          </a>
          <a href="#contact" className="hover:text-primary transition">
            Kontak
          </a>
        </div>

        {/* Sosial media */}
        <div className="flex space-x-5 text-muted-foreground text-lg">
          <a href="https://www.linkedin.com/in/akmalfirmansyah" target="_blank" rel="noopener noreferrer" className="hover:text-primary transition">
            <Linkedin />
          </a>
          <a href="https://instagram.com/akmalfirmansyah" target="_blank" rel="noopener noreferrer" className="hover:text-primary transition">
            <Instagram />
          </a>
          <a href="https://github.com/akmalfirmansyah" target="_blank" rel="noopener noreferrer" className="hover:text-primary transition">
            <Github />
          </a>
        </div>

        {/* Copyright */}
        <p className="text-xs text-muted-foreground">
          © {new Date().getFullYear()} Akmal Firmansyah. Semua hak dilindungi.
        </p>
      </div>
    </footer>
  );
};
