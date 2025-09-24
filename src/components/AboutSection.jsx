export const AboutSection = () => {
    return (
        <section id="about" className="py-24 px-4 relative">
            <div className="container mx-auto max-w-5xl">
                <h2 className="text-3xl md:text-4xl font-bold mb-12 text-center">
                    Tentang <span className="text-primary">Saya</span>
                </h2>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
                    <div className="space-y-6">
                        <h3 className="text-2xl font-semibold">Pengembang Web</h3>
                        <p className="text-muted-foreground">
                            Dengan pengalaman lebih dari 1 tahun, saya berdedikasi menciptakan aplikasi web yang tidak hanya responsif, tetapi juga ramah pengguna dan memiliki performa optimal. Saya selalu menggunakan teknologi terbaru untuk memastikan setiap proyek berjalan dengan lancar.
                        </p>
                        <p className="text-muted-foreground">
                            Saya bersemangat dalam menciptakan solusi elegan untuk masalah yang kompleks, dan saya terus-menerus mempelajari teknologi dan teknik baru agar tetap berada di garis depan lanskap web yang terus berkembang.
                        </p>
                        <div className="flex flex-col sm:flex-row gap-4 pt-4 justify-center">
                            <a href="#contact" className="cosmic-button">
                                Kontak Saya
                            </a>
                            <a href="" className="px-6 py-2 rounded-full border border-primary text-primary hover:bg-primary/10 transition-colors duration-300">
                                Unduh CV
                            </a>
                        </div>
                    </div>

                    <div className="grid gap-6">
                        <div className="bg-card p-6 rounded-lg shadow-lg">
                            <div className="flex items-center gap-4">
                                <span className="p-3 rounded-full bg-primary/20 text-primary">
                                    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-code">
                                        <polyline points="16 18 22 12 16 6" />
                                        <polyline points="8 6 2 12 8 18" />
                                    </svg>
                                </span>
                                <div>
                                    <h4 className="text-lg font-bold">Pengembangan Web</h4>
                                    <p className="text-muted-foreground text-sm">
                                        Menciptakan situs web dan aplikasi web yang responsif dengan *framework* modern.
                                    </p>
                                </div>
                            </div>
                        </div>

                        <div className="bg-card p-6 rounded-lg shadow-lg">
                            <div className="flex items-center gap-4">
                                <span className="p-3 rounded-full bg-primary/20 text-primary">
                                    {/* Mengganti ikon paintbrush dengan tablet-smartphone */}
                                    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-tablet-smartphone">
                                        <path d="M18 10V4a2 2 0 0 0-2-2H8a2 2 0 0 0-2 2v12a2 2 0 0 0 2 2h8a2 2 0 0 0 2-2v-6" />
                                        <path d="M10 18h4" />
                                        <path d="M8 22h8" />
                                        <path d="M12 18v4" />
                                    </svg>
                                </span>
                                <div>
                                    <h4 className="text-lg font-bold">Desain UI/UX</h4>
                                    <p className="text-muted-foreground text-sm">
                                        Mendesain antarmuka pengguna yang intuitif dan pengalaman pengguna yang lancar.
                                    </p>
                                </div>
                            </div>
                        </div>

                        <div className="bg-card p-6 rounded-lg shadow-lg">
                            <div className="flex items-center gap-4">
                                <span className="p-3 rounded-full bg-primary/20 text-primary">
                                    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-clipboard-check">
                                        <rect width="8" height="4" x="8" y="2" rx="1" ry="1" />
                                        <path d="M16 4h2a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2h2" />
                                        <path d="m9 14 2 2 4-4" />
                                    </svg>
                                </span>
                                <div>
                                    <h4 className="text-lg font-bold">Manajemen Proyek</h4>
                                    <p className="text-muted-foreground text-sm">
                                        Memimpin proyek dari awal hingga selesai dengan metodologi *agile*.
                                    </p>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
};