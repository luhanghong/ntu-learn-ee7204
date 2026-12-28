/* Page manifest for the EE7204 study guides: the single list that study.js uses to
   build the guide switcher, the per-guide progress and the previous/next links.
   Order here is reading order. "id" must equal the page's <body data-page="...">.
   "file" and "ref" are paths from the folder of index.html; study.js adds the way up from a page.
   Adding a page means adding one entry here and loading this file before study.js.
   "exam" (chapter pages only) is the chapter's final-exam level, shown on its exam card, in
   the guide switcher and on the index: level is core, high, med, low or out; ev is the
   evidence in a few words; ref links the exam-focus row that holds it.
   "group" puts the page under a heading of the guide switcher: p1 (Part I), p2 (Part II) or
   final (Final exam); the labels live in study.js (GROUPS). */
window.STUDY_SITE = {
  course: "EE7204 Linear Systems",
  /* Whole-site progress backup in the Tools card of every page: the localStorage keys that
     start with these prefixes (the guide pages' answers and the Exam Trainer's state, whose
     key is CFG.storeKey in assets/trainer/trainer.js), saved as <file>-<date>.json and
     tagged with app and version so that a restore accepts only such a file. */
  backup: { app: "ee7204-progress", version: 1, file: "ee7204-progress", prefixes: ["ee7204-study:", "ee7204-trainer-"] },
  pages: [
    { id: "index", file: "index.html", num: "", title: "All guides" },
    { id: "ch01", group: "p1", file: "chapters/chapter-01-introduction-to-dynamical-systems.html", num: "1", title: "Introduction to Dynamical Systems", exam: { level: "high", ev: "steps in Q2 and Q3(a)", ref: "exam-prep/exam-focus.html#w-ch4" } },
    { id: "ch02", group: "p1", file: "chapters/chapter-02-basics-of-linear-algebra.html", num: "2", title: "Basics of Linear Algebra", exam: { level: "core", ev: "tools in every Q1 and Q2", ref: "exam-prep/exam-focus.html#w-ch23" } },
    { id: "ch03", group: "p1", file: "chapters/chapter-03-solution-of-state-space-equations.html", num: "3", title: "Solution of State-space Equations", exam: { level: "core", ev: "every Q1", ref: "exam-prep/exam-focus.html#w-ch23" } },
    { id: "ch04", group: "p1", file: "chapters/chapter-04-stability.html", num: "4", title: "Stability", exam: { level: "core", ev: "every Q3(a)", ref: "exam-prep/exam-focus.html#w-ch4" } },
    { id: "ch05", group: "p1", file: "chapters/chapter-05-controllability-and-observability.html", num: "5", title: "Controllability and Observability", exam: { level: "core", ev: "every Q2", ref: "exam-prep/exam-focus.html#w-ch5" } },
    { id: "ch06", group: "p1", file: "chapters/chapter-06-time-domain-synthesis.html", num: "6", title: "Time-domain Synthesis", exam: { level: "low", ev: "0/3 finals", ref: "exam-prep/exam-focus.html#w-ch6" } },
    { id: "mock1", group: "p1", file: "mock-quizzes/mock-quiz-1.html", num: "M", title: "Mock Quiz 1" },
    { id: "as1", group: "p1", file: "assignment-notes/assignment-01-notes.html", num: "A", title: "Assignment 1 Notes" },
    { id: "ch07", group: "p2", file: "chapters/chapter-07-polynomial-fraction-description.html", num: "7", title: "Polynomial Fraction Description", exam: { level: "core", ev: "every Q3(b) and Q4", ref: "exam-prep/exam-focus.html#w-ch78" } },
    { id: "ch08", group: "p2", file: "chapters/chapter-08-polynomial-fraction-applications.html", num: "8", title: "Polynomial Fraction Applications", exam: { level: "high", ev: "Q4 in 2/3 finals", ref: "exam-prep/exam-focus.html#w-ch78" } },
    { id: "ch09", group: "p2", file: "chapters/chapter-09-state-feedback-and-state-estimation.html", num: "9", title: "State Feedback and Estimation", exam: { level: "high", ev: "Q5 in 2025-2026", ref: "exam-prep/exam-focus.html#w-ch10" } },
    { id: "ch10", group: "p2", file: "chapters/chapter-10-pole-placement-and-robust-tracking.html", num: "10", title: "Pole Placement, Robust Tracking", exam: { level: "core", ev: "every Q5", ref: "exam-prep/exam-focus.html#w-ch10" } },
    { id: "mock2", group: "p2", file: "mock-quizzes/mock-quiz-2.html", num: "M", title: "Mock Quiz 2" },
    { id: "as2", group: "p2", file: "assignment-notes/assignment-02-notes.html", num: "A", title: "Assignment 2 Notes" },
    { id: "focus", group: "final", file: "exam-prep/exam-focus.html", num: "F", title: "Exam Focus" },
    { id: "memo", group: "final", file: "exam-prep/memory-handbook.html", num: "H", title: "Memory Handbook" },
    { id: "trainer", group: "final", file: "exam-prep/exam-trainer.html", num: "T", title: "Exam Trainer" },
    { id: "pe2324", group: "final", file: "past-exams/past-exam-ay2023-2024-sem1.html", num: "P", title: "Past Exam 2023-2024" },
    { id: "pe2425", group: "final", file: "past-exams/past-exam-ay2024-2025-sem1.html", num: "P", title: "Past Exam 2024-2025" },
    { id: "pe2526", group: "final", file: "past-exams/past-exam-ay2025-2026-sem1.html", num: "P", title: "Past Exam 2025-2026" }
  ]
};
