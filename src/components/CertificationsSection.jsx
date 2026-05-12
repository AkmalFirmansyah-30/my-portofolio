import { Award } from "lucide-react";

const certifications = [
  {
    title: "Belajar Membuat Front-End Web untuk Pemula",
    issuer: "Dicoding Indonesia",
    credential: "2VX35QL53PYQ",
    date: "Januari 2026",
    description:
      "Membuat aplikasi front-end web interaktif yang dilengkapi fitur penyimpanan data. Pembelajaran berfokus pada penerapan BOM dan manipulasi DOM, penciptaan interaktivitas menggunakan event, serta pengelolaan Web Storage.",
  },
  {
    title: "Belajar Dasar Pemrograman JavaScript",
    issuer: "Dicoding Indonesia",
    credential: "EYX4KWR16PDL",
    date: "Januari 2026",
    description:
      "Menguasai dasar JavaScript untuk pengembangan aplikasi web menggunakan Node.js. Mencakup pemahaman sintaks dasar, manipulasi struktur data, paradigma OOP, Functional Programming, dan penanganan Asynchronous Process.",
  },
  {
    title: "Belajar Dasar Pemrograman Web",
    issuer: "Dicoding Indonesia",
    credential: "53XEK8D4VXRN",
    date: "Januari 2026",
    description:
      "Membahas tuntas dasar HTML dan CSS sebagai fondasi pembuatan website. Meliputi struktur dokumen HTML, pemanfaatan elemen semantik, styling menggunakan CSS, serta teknik pembuatan layout responsif menggunakan Flexbox.",
  },
  {
    title: "Belajar Dasar AI",
    issuer: "Dicoding Indonesia",
    credential: "98XWO9ELLZM3",
    date: "Januari 2026",
    description:
      "Menelaah konsep dasar Artificial Intelligence (AI) beserta contoh penerapannya. Mencakup pemanfaatan data untuk AI, pengenalan fundamental Machine Learning, dan konsep penting dalam Deep Learning.",
  },
  {
    title: "Junior Web Developer (VSGA)",
    issuer: "Digital Talent Scholarship",
    credential: "193107541110-20",
    date: "Juli 2025",
    description:
      "Sertifikasi Junior Web Developer dari Digital Talent Scholarship yang berfokus pada pengembangan kemampuan dasar membangun website interaktif dan responsif menggunakan HTML, CSS, JavaScript, serta penerapan konsep Responsive Web Design.",
  },
  {
    title: "Operating System Basic",
    issuer: "Cisco",
    credential: "N/A",
    date: "Juli 2025",
    description:
      "Berhasil menyelesaikan kursus 'Operating Systems Basics' dari Cisco Networking Academy.",
  },
  {
    title: "Mindset Digital (Micro Skill)",
    issuer: "Digital Talent Scholarship",
    credential: "2299815850-7119/MS/BLSDM.Komdigi/2025",
    date: "Juli 2025",
    description:
      "Berhasil menyelesaikan pelatihan 'Pengantar Mindset Digital I' yang diselenggarakan oleh Pusat Pengembangan Literasi Digital sebagai bagian dari program Micro Skill, Digital Talent Scholarship 2025.",
  },
  {
    title: "IT Essentials",
    issuer: "Cisco",
    credential: "N/A",
    date: "Januari 2025",
    description:
      "Berhasil menyelesaikan kursus IT Essentials yang ditawarkan oleh Politeknik Negeri Cilacap melalui program Cisco Networking Academy.",
  },
  {
    title: "CCNA: Introduction to Networks",
    issuer: "Cisco",
    credential: "N/A",
    date: "Januari 2025",
    description:
      "Berhasil menyelesaikan kursus CCNA: Introduction to Networks. Kursus ini ditawarkan oleh Politeknik Negeri Cilacap melalui program Cisco Networking Academy.",
  },
];

export const CertificationsSection = () => {
  return (
    <section id="certifications" className="py-24 px-4 relative bg-secondary/30">
      <div className="container mx-auto max-w-5xl">
        <h2 className="text-3xl md:text-4xl font-bold mb-4 text-center">
          Lisensi & <span className="text-primary">Sertifikasi</span>
        </h2>
        <p className="text-muted-foreground text-center max-w-2xl mx-auto mb-12">
          Sertifikasi dan lisensi profesional yang telah saya peroleh untuk mengembangkan kompetensi di bidang teknologi.
        </p>

        <div className="space-y-6">
          {certifications.map((cert, idx) => (
            <div
              key={idx}
              className="bg-card p-6 rounded-xl shadow-md border border-border hover:shadow-lg hover:shadow-primary/20 transition-all duration-300"
            >
              <div className="flex flex-col sm:flex-row sm:items-start gap-4">
                <div className="flex-shrink-0">
                  <span className="p-3 rounded-full bg-primary/20 text-primary inline-flex">
                    <Award className="w-6 h-6" />
                  </span>
                </div>
                <div className="flex-1">
                  <div className="flex flex-col sm:flex-row sm:justify-between sm:items-start mb-1">
                    <h3 className="text-lg font-bold">{cert.title}</h3>
                    <span className="text-sm text-muted-foreground whitespace-nowrap">
                      {cert.date}
                    </span>
                  </div>
                  <p className="text-primary text-sm font-medium mb-2">
                    {cert.issuer} • {cert.credential}
                  </p>
                  <p className="text-muted-foreground text-sm">
                    {cert.description}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
