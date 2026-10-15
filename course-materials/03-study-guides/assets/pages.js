/* Page manifest for the EE7204 study guides: the single list that study.js uses to
   build the guide switcher, the per-guide progress and the previous/next links.
   Order here is reading order. "id" must equal the page's <body data-page="...">.
   Adding a page means adding one entry here and loading this file before study.js. */
window.STUDY_SITE = {
  course: "EE7204 Linear Systems",
  pages: [
    { id: "index", file: "index.html", num: "", title: "All guides" },
    { id: "ch01", file: "chapter-01-introduction-to-dynamical-systems.html", num: "1", title: "Introduction to Dynamical Systems" },
    { id: "ch02", file: "chapter-02-basics-of-linear-algebra.html", num: "2", title: "Basics of Linear Algebra" },
    { id: "ch03", file: "chapter-03-solution-of-state-space-equations.html", num: "3", title: "Solution of State-space Equations" },
    { id: "ch04", file: "chapter-04-stability.html", num: "4", title: "Stability" },
    { id: "ch05", file: "chapter-05-controllability-and-observability.html", num: "5", title: "Controllability and Observability" },
    { id: "ch06", file: "chapter-06-time-domain-synthesis.html", num: "6", title: "Time-domain Synthesis" },
    { id: "mock1", file: "mock-quiz-1.html", num: "M", title: "Mock Quiz 1" }
  ]
};
