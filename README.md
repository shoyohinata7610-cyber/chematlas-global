# ChemAtlas Global

A responsive, browser-based Chemistry learning and practice site. It runs as a static site; no API key or account is required.

## Features
- Chemistry topic atlas and structured theory lessons
- Searchable, topic-filtered MCQ question bank with explanations
- Topic-focused practice sessions and saved questions
- Exam Studio with timed Chemistry mocks for JEE Main 2027, the latest published NEET UG 2026 pattern, and MHT-CET 2027
- Advanced-difficulty and custom-length Chemistry mock tests
- Question palette, answer marking, countdown timer, negative-marking score calculation, topic-wise report and answer review
- Previous-year-paper library linking to official NTA, IIT JAB and Maharashtra CET Cell sources, plus clearly labelled memory-based MHT-CET practice archives
- Local adaptive selection that gives more weight to topics where the learner's recent accuracy is lower

## Exam-pattern notes
- **JEE Main 2027:** the Chemistry section contains 25 questions in Paper 1. The Chemistry-only timer in this site is a practice pacing suggestion; the official Paper 1 is a three-hour test across Physics, Chemistry and Mathematics.
- **NEET UG:** the mock uses the latest published 2026 scheme (45 Chemistry MCQs, +4/−1). The 2027 information bulletin was not yet published at the time this build was prepared, so this should be treated as a 2026-pattern template until NTA publishes the 2027 bulletin.
- **MHT-CET 2027:** the official scheme lists 50 Chemistry MCQs (10 Std XI, 40 Std XII), one mark each and no negative marking. The Chemistry-only timer is an approximate practice split from the combined Physics–Chemistry paper.
- The Advanced Chemistry challenge uses four-option, single-correct questions from the current bank; it is not represented as a complete simulation of JEE Advanced's year-varying question formats.

## Adaptive engine — scope and limitations
The current adaptive sampler is a lightweight, browser-side statistical system. It uses question difficulty/topic tags and the learner's local past performance to adjust topic selection. It does **not** claim to be a trained machine-learning model, nor to have trained on a complete structured archive of previous-year papers. A genuine PYQ-trained ML model requires a checked, year/shift-tagged and topic-labelled historical dataset, plus quality review. The site links to paper sources rather than republishing full paper PDFs.

## Storage and scope
Saved items, locally contributed questions, and mock-test performance history are stored in the learner's browser using local storage. They are not synced to a shared cloud database.
