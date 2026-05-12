import { Briefcase, GraduationCap, Award, Code, Palette, Users } from "lucide-react";

export const AboutSection = () => {
    return (
        <section id="about" className="py-24 px-4 relative">
            <div className="container mx-auto max-w-5xl">
                <h2 className="text-3xl md:text-4xl font-bold mb-12 text-center">
                    Tentang <span className="text-primary">Saya</span>
                </h2>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-start">
                    <div className="space-y-6">
                        <h3 className="text-2xl font-semibold">Junior Web Developer & UI/UX Designer</h3>
                        <p className="text-muted-foreground">
                            Mahasiswa D3 Teknik Informatika (IPK 3.50) di Politeknik Negeri Cilacap dengan perpaduan keahlian yang komprehensif di bidang Pengembangan Web, UI/UX, dan Infrastruktur Jaringan. Tersertifikasi sebagai Junior Web Developer dan ahli Front-End (Dicoding).
                        </p>
                        <p className="text-muted-foreground">
                            Berpengalaman membangun aplikasi web end-to-end secara terstruktur menggunakan Laravel dan Tailwind CSS. Meraih Juara 2 Nasional UI/UX dan Inovasi TIK di ajang KMIPN VII. Aktif berkontribusi sebagai Mentor Web Development di organisasi PROTIC.
                        </p>
                        <p className="text-muted-foreground">
                            Terbiasa membimbing tim teknis, menerjemahkan kebutuhan sistem menjadi antarmuka yang interaktif, dan bekerja secara proaktif untuk menghasilkan produk digital yang berorientasi pada pengalaman pengguna.
                        </p>
                        <div className="flex flex-col sm:flex-row gap-4 pt-4 justify-center">
                            <a href="#contact" className="cosmic-button">
                                Kontak Saya
                            </a>
                            <a href="#" className="px-6 py-2 rounded-full border border-primary text-primary hover:bg-primary/10 transition-colors duration-300">
                                Unduh CV
                            </a>
                        </div>
                    </div>

                    <div className="grid gap-6">
                        {/* Pengembangan Web */}
                        <div className="bg-card p-6 rounded-lg shadow-xs border border-border">
                            <div className="flex items-center gap-4">
                                <span className="p-3 rounded-full bg-primary/20 text-primary">
                                    <Code className="w-6 h-6" />
                                </span>
                                <div>
                                    <h4 className="text-lg font-bold">Pengembangan Web</h4>
                                    <p className="text-muted-foreground text-sm">
                                        Full-Stack Developer dengan Laravel, Tailwind CSS, React, dan Node.js. Berpengalaman membangun marketplace dan website organisasi.
                                    </p>
                                </div>
                            </div>
                        </div>

                        {/* Desain UI/UX */}
                        <div className="bg-card p-6 rounded-lg shadow-xs border border-border">
                            <div className="flex items-center gap-4">
                                <span className="p-3 rounded-full bg-primary/20 text-primary">
                                    <Palette className="w-6 h-6" />
                                </span>
                                <div>
                                    <h4 className="text-lg font-bold">Desain UI/UX</h4>
                                    <p className="text-muted-foreground text-sm">
                                        UI/UX Designer untuk website JKB FESTIVAL. Merancang landing page intuitif dan dashboard khusus admin dengan pendekatan user-centered.
                                    </p>
                                </div>
                            </div>
                        </div>

                        {/* Mentoring */}
                        <div className="bg-card p-6 rounded-lg shadow-xs border border-border">
                            <div className="flex items-center gap-4">
                                <span className="p-3 rounded-full bg-primary/20 text-primary">
                                    <Users className="w-6 h-6" />
                                </span>
                                <div>
                                    <h4 className="text-lg font-bold">Mentor & Organisasi</h4>
                                    <p className="text-muted-foreground text-sm">
                                        Mentor Study Jam Web Basic di PROTIC. Membimbing peserta dalam HTML, CSS, JavaScript, dan prinsip UI/UX sederhana.
                                    </p>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Pendidikan */}
                <div className="mt-16">
                    <h3 className="text-2xl font-semibold text-center mb-8">
                        <GraduationCap className="inline-block w-7 h-7 mr-2 text-primary" />
                        Pendidikan
                    </h3>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        <div className="bg-card p-6 rounded-lg shadow-xs border border-border border-l-4 border-l-primary">
                            <h4 className="text-lg font-bold">Politeknik Negeri Cilacap</h4>
                            <p className="text-primary text-sm font-medium">D3 • Teknik Informatika • IPK 3.50</p>
                            <p className="text-muted-foreground text-sm mt-1">Sedang menempuh pendidikan</p>
                        </div>
                        <div className="bg-card p-6 rounded-lg shadow-xs border border-border border-l-4 border-l-primary">
                            <h4 className="text-lg font-bold">SMK Negeri 1 Binangun</h4>
                            <p className="text-primary text-sm font-medium">SMA/SMK • Teknik Komputer Jaringan</p>
                            <p className="text-muted-foreground text-sm mt-1">Lulus Mei 2024 • Nilai rata-rata: 88.06</p>
                        </div>
                    </div>
                </div>

                {/* Pengalaman */}
                <div className="mt-16">
                    <h3 className="text-2xl font-semibold text-center mb-8">
                        <Briefcase className="inline-block w-7 h-7 mr-2 text-primary" />
                        Pengalaman
                    </h3>
                    <div className="space-y-6">
                        <div className="bg-card p-6 rounded-lg shadow-xs border border-border border-l-4 border-l-primary">
                            <div className="flex flex-col sm:flex-row sm:justify-between sm:items-start mb-2">
                                <h4 className="text-lg font-bold">UI/UX Designer</h4>
                                <span className="text-sm text-muted-foreground">Januari 2026 – Februari 2026</span>
                            </div>
                            <p className="text-primary text-sm font-medium">Jurusan Komputer dan Bisnis PNC • Organisasi</p>
                            <p className="text-muted-foreground text-sm mt-2">
                                Bertanggung jawab penuh sebagai UI/UX Designer untuk pengembangan website resmi JKB FESTIVAL (https://www.jkbfest.com/). Merancang User Interface (UI) yang menarik dan penyusunan User Experience (UX) yang intuitif untuk halaman utama serta merancang mockup antarmuka dashboard khusus admin.
                            </p>
                        </div>

                        <div className="bg-card p-6 rounded-lg shadow-xs border border-border border-l-4 border-l-primary">
                            <div className="flex flex-col sm:flex-row sm:justify-between sm:items-start mb-2">
                                <h4 className="text-lg font-bold">Full-Stack Web Developer</h4>
                                <span className="text-sm text-muted-foreground">Oktober 2025 – Oktober 2025</span>
                            </div>
                            <p className="text-primary text-sm font-medium">Politeknik Negeri Cilacap • Project Base</p>
                            <p className="text-muted-foreground text-sm mt-2">
                                Bertanggung jawab penuh dalam siklus pengembangan prototipe aplikasi web marketplace PAYU, baik dari sisi back-end maupun front-end. Menginisiasi dan membangun struktur utama aplikasi web menggunakan framework Laravel dan Tailwind CSS.
                            </p>
                        </div>

                        <div className="bg-card p-6 rounded-lg shadow-xs border border-border border-l-4 border-l-primary">
                            <div className="flex flex-col sm:flex-row sm:justify-between sm:items-start mb-2">
                                <h4 className="text-lg font-bold">Mentor Study Jam Web Basic</h4>
                                <span className="text-sm text-muted-foreground">September 2025 – Desember 2025</span>
                            </div>
                            <p className="text-primary text-sm font-medium">Progammer Teknik Informatika Club • Organisasi</p>
                            <p className="text-muted-foreground text-sm mt-2">
                                Membimbing peserta dalam memahami dasar-dasar pengembangan web (HTML, CSS, JavaScript). Membantu peserta dalam praktik langsung melalui proyek mini serta memberikan arahan terkait penerapan prinsip UI/UX sederhana.
                            </p>
                        </div>

                        <div className="bg-card p-6 rounded-lg shadow-xs border border-border border-l-4 border-l-primary">
                            <div className="flex flex-col sm:flex-row sm:justify-between sm:items-start mb-2">
                                <h4 className="text-lg font-bold">Divisi Web</h4>
                                <span className="text-sm text-muted-foreground">Januari 2025 – Sekarang</span>
                            </div>
                            <p className="text-primary text-sm font-medium">Progammer Teknik Informatika Club • Organisasi</p>
                            <p className="text-muted-foreground text-sm mt-2">
                                Berkontribusi dalam pengembangan dan desain website organisasi PROTIC, termasuk pembuatan website rekrutmen. Terlibat dalam perancangan antarmuka responsif, integrasi fungsionalitas front-end, serta kolaborasi dengan tim desain dan konten.
                            </p>
                        </div>

                        <div className="bg-card p-6 rounded-lg shadow-xs border border-border border-l-4 border-l-primary">
                            <div className="flex flex-col sm:flex-row sm:justify-between sm:items-start mb-2">
                                <h4 className="text-lg font-bold">Teknisi Komputer dan Printer</h4>
                                <span className="text-sm text-muted-foreground">Juni 2022 – Desember 2022</span>
                            </div>
                            <p className="text-primary text-sm font-medium">Brayan Com • Magang</p>
                            <p className="text-muted-foreground text-sm mt-2">
                                Melakukan perawatan, perbaikan, dan instalasi perangkat komputer serta printer. Membantu diagnosis kerusakan hardware dan software, instalasi sistem operasi, serta konfigurasi jaringan dasar.
                            </p>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
};