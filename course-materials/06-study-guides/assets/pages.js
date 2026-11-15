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
    { id: "mock1", file: "mock-quiz-1.html", num: "M", title: "Mock Quiz 1" },
    { id: "ch07", file: "chapter-07-polynomial-fraction-description.html", num: "7", title: "Polynomial Fraction Description" },
    { id: "ch08", file: "chapter-08-polynomial-fraction-applications.html", num: "8", title: "Polynomial Fraction Applications" },
    { id: "ch09", file: "chapter-09-state-feedback-and-state-estimation.html", num: "9", title: "State Feedback and Estimation" },
    { id: "ch10", file: "chapter-10-pole-placement-and-robust-tracking.html", num: "10", title: "Pole Placement, Robust Tracking" },
    { id: "mock2", file: "mock-quiz-2.html", num: "M", title: "Mock Quiz 2" },
    { id: "focus", file: "exam-focus.html", num: "F", title: "Exam Focus" },
    { id: "pe2324", file: "past-exam-ay2023-2024-sem1.html", num: "P", title: "Past Exam 2023-2024" },
    { id: "pe2425", file: "past-exam-ay2024-2025-sem1.html", num: "P", title: "Past Exam 2024-2025" },
    { id: "pe2526", file: "past-exam-ay2025-2026-sem1.html", num: "P", title: "Past Exam 2025-2026" }
  ]
};
