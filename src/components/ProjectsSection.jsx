import { Github, ExternalLink } from "lucide-react";
import { useState } from "react";
import { cn } from "@/lib/utils";

const projects = [
  {
    title: "Website PROTIC",
    category: "web",
    image: "/projects/protic-web.png",
    description: "Website resmi Programming Technology Informatics Club.",
    tech: ["React", "TailwindCSS", "Node.js"],
    github: "https://github.com/username/protic-web",
    demo: "https://protic.com",
  },
  {
    title: "Kalkulator Sederhana",
    category: "web",
    image: "/projects/calculator.png",
    description: "Aplikasi kalkulator berbasis web dengan UI modern.",
    tech: ["JavaScript", "HTML", "CSS"],
    github: "https://github.com/username/calculator",
    demo: "#",
  },
  {
    title: "Website Perpustakaan",
    category: "web",
    image: "/projects/library.png",
    description: "Sistem informasi perpustakaan sederhana.",
    tech: ["PHP", "MySQL", "Bootstrap"],
    github: "https://github.com/username/library",
    demo: "#",
  },
  {
    title: "Mobile PROTIC",
    category: "mobile",
    image: "/projects/protic-mobile.png",
    description: "Aplikasi mobile PROTIC untuk Android/iOS.",
    tech: ["React Native", "Expo", "Firebase"],
    github: "https://github.com/username/protic-mobile",
    demo: "#",
  },
];

const categories = ["All", "Web", "Mobile"];

export const ProjectsSection = () => {
  const [activeCategory, setActiveCategory] = useState("All");

  const filteredProjects =
    activeCategory === "All"
      ? projects
      : projects.filter(
          (p) => p.category.toLowerCase() === activeCategory.toLowerCase()
        );

  return (
    <section id="projects" className="py-24 px-4 relative">
      <div className="container mx-auto max-w-6xl text-center">
        {/* Title */}
        <h2 className="text-3xl md:text-4xl font-bold mb-4">
          Proyek <span className="text-primary">Saya</span>
        </h2>
        <p className="text-muted-foreground max-w-2xl mx-auto mb-12">
          Berikut adalah beberapa proyek terbaru saya. Setiap proyek dibuat dengan cermat, memperhatikan detail, performa, dan pengalaman pengguna.
        </p>

        {/* Filter Tabs */}
        <div className="flex justify-center gap-4 mb-12 flex-wrap">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setActiveCategory(cat)}
              className={cn(
                "px-6 py-2 rounded-full border transition-all duration-300",
                activeCategory === cat
                  ? "bg-primary text-white shadow-md"
                  : "border-primary text-primary hover:bg-primary/10"
              )}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Projects Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredProjects.map((project, idx) => (
            <div
              key={idx}
              className="bg-card rounded-xl shadow-md overflow-hidden group hover:shadow-lg hover:shadow-primary/30 transition"
            >
              {/* Image */}
              <div className="overflow-hidden bg-black flex items-center justify-center">
                <img
                  src={project.image}
                  alt={project.title}
                  className="w-full h-48 object-contain md:object-cover group-hover:scale-105 transition-transform duration-500"
                />
              </div>

              {/* Content */}
              <div className="p-6 text-left">
                {/* Tech Tags */}
                <div className="flex flex-wrap gap-2 mb-4">
                  {project.tech.map((t, i) => (
                    <span
                      key={i}
                      className="px-3 py-1 text-xs rounded-full bg-primary/10 text-primary"
                    >
                      {t}
                    </span>
                  ))}
                </div>

                <h3 className="text-xl font-semibold mb-2">
                  {project.title}
                </h3>
                <p className="text-muted-foreground text-sm mb-4">
                  {project.description}
                </p>

                {/* Actions */}
                <div className="flex gap-4">
                  <a
                    href={project.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-muted-foreground hover:text-primary transition"
                  >
                    <Github className="w-5 h-5" />
                  </a>
                  <a
                    href={project.demo}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-muted-foreground hover:text-primary transition"
                  >
                    <ExternalLink className="w-5 h-5" />
                  </a>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
