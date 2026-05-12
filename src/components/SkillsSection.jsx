import { useState } from "react";

const skills = [
  // Frontend / Hard Skills
  { name: "HTML/CSS", level: 90, category: "frontend" },
  { name: "JavaScript", level: 85, category: "frontend" },
  { name: "React", level: 80, category: "frontend" },
  { name: "Tailwind CSS", level: 90, category: "frontend" },
  { name: "WebFlow", level: 75, category: "frontend" },

  // Backend
  { name: "PHP", level: 85, category: "backend" },
  { name: "Laravel", level: 85, category: "backend" },
  { name: "Node.js", level: 75, category: "backend" },
  { name: "MySQL", level: 80, category: "backend" },

  // Design
  { name: "Desain Antarmuka (UI)", level: 90, category: "design" },
  { name: "Desain UX", level: 85, category: "design" },
  { name: "Desain Web", level: 88, category: "design" },
  { name: "Figma", level: 85, category: "design" },

  // Tools & Others
  { name: "Git/GitHub", level: 85, category: "tools" },
  { name: "VS Code", level: 95, category: "tools" },
  { name: "Responsive Web Design", level: 88, category: "tools" },
];

const categoryColors = {
  frontend: "from-pink-500 to-yellow-500",
  backend: "from-blue-500 to-cyan-500",
  design: "from-purple-500 to-pink-500",
  tools: "from-green-500 to-emerald-500",
};

const categoryLabels = {
  all: "Semua",
  frontend: "Frontend",
  backend: "Backend",
  design: "Desain",
  tools: "Tools",
};

export const SkillsSection = () => {
  const [filter, setFilter] = useState("all");

  const filteredSkills =
    filter === "all"
      ? skills
      : skills.filter((skill) => skill.category === filter);

  return (
    <section
      id="skills"
      className="py-24 px-4 relative bg-secondary/30 overflow-hidden"
    >
      {/* dekorasi background */}
      <div className="absolute top-10 left-10 w-40 h-40 bg-primary/10 rounded-full blur-3xl animate-pulse"></div>
      <div className="absolute bottom-10 right-10 w-52 h-52 bg-purple-500/10 rounded-full blur-3xl animate-pulse"></div>

      <div className="container mx-auto max-w-5xl relative z-10">
        <h2 className="text-3xl md:text-4xl font-bold mb-4 text-center">
          Keahlian <span className="text-primary">Saya</span>
        </h2>
        <p className="text-muted-foreground text-center max-w-2xl mx-auto mb-12">
          Hard Skills & Soft Skills yang saya miliki dari pengalaman kerja, sertifikasi, dan proyek-proyek yang telah saya kerjakan.
        </p>

        {/* Filter Buttons */}
        <div className="flex justify-center gap-3 mb-10 flex-wrap">
          {Object.entries(categoryLabels).map(([key, label]) => (
            <button
              key={key}
              onClick={() => setFilter(key)}
              className={`px-5 py-2 rounded-full text-sm font-medium transition-all ${
                filter === key
                  ? "bg-primary text-white shadow-md"
                  : "bg-muted text-foreground/70 hover:bg-primary/10"
              }`}
            >
              {label}
            </button>
          ))}
        </div>

        {/* Skill Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredSkills.map((skill, key) => (
            <div
              key={key}
              className="bg-card p-6 rounded-xl shadow-md border border-border hover:shadow-lg hover:shadow-primary/20 transition-all duration-300"
            >
              <div className="flex justify-between items-center mb-4">
                <h3 className="font-semibold text-lg">{skill.name}</h3>
                <span className="text-sm text-muted-foreground">
                  {skill.level}%
                </span>
              </div>

              {/* progress bar */}
              <div className="w-full bg-muted rounded-full h-3 overflow-hidden">
                <div
                  className={`h-3 bg-gradient-to-r ${categoryColors[skill.category]} rounded-full transition-all duration-1000 ease-out`}
                  style={{ width: `${skill.level}%` }}
                ></div>
              </div>
            </div>
          ))}
        </div>

        {/* Soft Skills */}
        <div className="mt-16">
          <h3 className="text-2xl font-semibold text-center mb-8">
            Soft <span className="text-primary">Skills</span>
          </h3>
          <div className="flex flex-wrap justify-center gap-3">
            {[
              "Problem-solving",
              "Kemampuan Komunikasi",
              "Berpikir Kritis",
              "Disiplin",
              "Manajemen Stres",
              "Kerjasama Tim",
              "Etos Kerja",
              "Mentoring",
              "Manajemen Proyek",
            ].map((softSkill, idx) => (
              <span
                key={idx}
                className="px-5 py-2 bg-primary/10 text-primary rounded-full text-sm font-medium border border-primary/20 hover:bg-primary/20 transition-colors duration-300"
              >
                {softSkill}
              </span>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
