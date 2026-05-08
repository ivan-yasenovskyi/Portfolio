export const data = {
  name: "Ivan Yasenovskyi",
  role: "Frontend Developer",
  location: "Łódź, Poland",
  email: "ivanasenovskij3@gmail.com",
  github: "https://github.com/ivan-yasenovskyi",
  linkedin: "https://linkedin.com/in/ivan-yasenovskyi-70905b253",

  facts: [
    { label: "based in", value: "Łódź, PL 🇵🇱" },
    { label: "studying", value: "CS · Univ. of Łódź" },
    { label: "year", value: "2 of 3" },
    { label: "stack", value: "React + Tailwind", accent: true },
    { label: "learning", value: "TypeScript" },
    { label: "languages", value: "UA · PL B2 · EN C1" },
    { label: "timezone", value: "UTC+1" },
  ],

  skills: [
    { name: "JavaScript", level: 0.85, cat: "language" },
    { name: "React", level: 0.85, cat: "frontend" },
    { name: "Tailwind", level: 0.88, cat: "frontend" },
    { name: "HTML/CSS", level: 0.95, cat: "frontend" },
    { name: "Python", level: 0.3, cat: "language" },
    { name: "Java", level: 0.25, cat: "language" },
    { name: "C++", level: 0.3, cat: "language" },
    { name: "SQL", level: 0.4, cat: "database" },
    { name: "Git", level: 0.8, cat: "tooling" },
  ],

  projects: [
    {
      name: "Weather Forecast App",
      year: "2025",
      stack: ["React", "Vite", "Tailwind", "OpenWeather API"],
      blurb: "City search, live temperature, dynamic icons.",
      link: "https://ivan-yasenovskyi.github.io/weather-app",
    },
    {
      name: "CarHut",
      year: "2025",
      stack: ["HTML", "CSS", "JavaScript"],
      blurb: "Responsive frontend with car filtering and rent calculator.",
      link: "https://ivan-yasenovskyi.github.io/carhut-website",
    },
    {
      name: "Todo List",
      year: "2024",
      stack: ["React"],
      blurb: "CRUD task manager.",
      link: "https://github.com/ivan-yasenovskyi",
    },
  ],

  stats: [
    { value: "3+", label: "LIVE PROJECTS" },
    { value: "62h", label: "BOOTCAMP COMPLETED" },
    { value: "5", label: "LANGUAGES SPOKEN-ISH", accent: true },
    { value: "Y2", label: "OF CS DEGREE" },
  ],
};
