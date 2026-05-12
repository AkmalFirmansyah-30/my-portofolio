// src/components/ContactSection.jsx
import { Mail, Phone, MapPin, Linkedin, Instagram, Github } from "lucide-react";

export const ContactSection = () => {
  return (
    <section id="contact" className="relative py-20 bg-background text-foreground">
      <div className="max-w-6xl mx-auto px-6 lg:px-12 grid lg:grid-cols-2 gap-12">
        {/* Kiri - Informasi Kontak */}
        <div>
          <h2 className="text-4xl font-bold mb-4">
            Hubungi <span className="text-primary">Saya</span>
          </h2>
          <p className="mb-10 text-muted-foreground">
            Punya proyek atau ingin berkolaborasi? Jangan ragu untuk menghubungi saya.
            Saya selalu terbuka untuk berdiskusi tentang peluang baru.
          </p>

          <div className="space-y-6">
            <div className="flex items-center space-x-4">
              <div className="p-3 bg-primary rounded-full">
                <Mail className="w-6 h-6 text-primary-foreground" />
              </div>
              <div>
                <h4 className="font-semibold">Email</h4>
                <p className="text-muted-foreground">firmansyahakmal289@gmail.com</p>
              </div>
            </div>

            <div className="flex items-center space-x-4">
              <div className="p-3 bg-primary rounded-full">
                <Phone className="w-6 h-6 text-primary-foreground" />
              </div>
              <div>
                <h4 className="font-semibold">Telepon</h4>
                <p className="text-muted-foreground">+62 823-1333-9426</p>
              </div>
            </div>

            <div className="flex items-center space-x-4">
              <div className="p-3 bg-primary rounded-full">
                <MapPin className="w-6 h-6 text-primary-foreground" />
              </div>
              <div>
                <h4 className="font-semibold">Lokasi</h4>
                <p className="text-muted-foreground">Kab. Cilacap, Jawa Tengah</p>
              </div>
            </div>
          </div>

          {/* Sosial Media */}
          <div className="mt-10 text-center">
            <h4 className="font-semibold mb-4">Terhubung dengan Saya</h4>
            <div className="flex justify-center space-x-5 text-muted-foreground">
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
          </div>
        </div>

        {/* Kanan - Formulir */}
        <div className="bg-card p-8 rounded-xl shadow-xs border border-border">
          <h3 className="text-xl font-semibold mb-6">Kirim Pesan</h3>
          <form className="space-y-5">
            <div>
              <label className="block text-sm mb-2 font-medium">Nama Anda</label>
              <input
                type="text"
                placeholder="Nama Lengkap..."
                className="w-full px-4 py-3 bg-background border border-border rounded-lg focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary/30 transition"
              />
            </div>
            <div>
              <label className="block text-sm mb-2 font-medium">Email Anda</label>
              <input
                type="email"
                placeholder="emailanda@gmail.com"
                className="w-full px-4 py-3 bg-background border border-border rounded-lg focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary/30 transition"
              />
            </div>
            <div>
              <label className="block text-sm mb-2 font-medium">Pesan Anda</label>
              <textarea
                rows="4"
                placeholder="Halo, saya ingin membicarakan tentang..."
                className="w-full px-4 py-3 bg-background border border-border rounded-lg focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary/30 transition"
              ></textarea>
            </div>
            <button
              type="submit"
              className="w-full py-3 bg-primary hover:bg-primary/90 rounded-lg text-primary-foreground font-semibold transition shadow-md hover:shadow-lg"
            >
              Kirim Pesan ✈️
            </button>
          </form>
        </div>
      </div>
    </section>
  );
};
