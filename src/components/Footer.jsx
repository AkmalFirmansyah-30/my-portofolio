// src/components/Footer.jsx
import { Linkedin, Twitter, Instagram, Github } from "lucide-react";

export const Footer = () => {
  return (
    <footer className="bg-background border-t border-border py-8 text-center text-foreground">
      <div className="max-w-6xl mx-auto px-6 flex flex-col items-center space-y-4">
        {/* Logo / Nama */}
        <h3 className="text-lg font-semibold text-purple-400">MyPortfolio</h3>

        {/* Navigasi kecil */}
        <div className="flex space-x-6 text-sm text-muted-foreground">
          <a href="#about" className="hover:text-purple-400 transition">
            Tentang
          </a>
          <a href="#skills" className="hover:text-purple-400 transition">
            Keahlian
          </a>
          <a href="#projects" className="hover:text-purple-400 transition">
            Proyek
          </a>
          <a href="#contact" className="hover:text-purple-400 transition">
            Kontak
          </a>
        </div>

        {/* Sosial media */}
        <div className="flex space-x-5 text-muted-foreground text-lg">
          <a href="#" className="hover:text-purple-400 transition">
            <Linkedin />
          </a>
          <a href="#" className="hover:text-purple-400 transition">
            <Twitter />
          </a>
          <a href="#" className="hover:text-purple-400 transition">
            <Instagram />
          </a>
          <a href="#" className="hover:text-purple-400 transition">
            <Github />
          </a>
        </div>

        {/* Copyright */}
        <p className="text-xs text-muted-foreground">
          © {new Date().getFullYear()} MyPortfolio. Semua hak dilindungi.
        </p>
      </div>
    </footer>
  );
};
