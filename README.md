# USMLE Study Hub

[Open the live study desk](https://pulse-atlas-ecg-study.mahad-musood-7140.chatgpt.site) · [Try the calcium and QT tutor](https://pulse-atlas-ecg-study.mahad-musood-7140.chatgpt.site/#tutor/calcium-qt)

USMLE Study Hub is a study app for ECG interpretation, cardiovascular physiology, renal physiology and respiratory physiology. It includes 27 lessons, 183 starter flashcards and 89 practice questions.

## Try it with a class

[Take the ECG challenge](https://pulse-atlas-ecg-study.mahad-musood-7140.chatgpt.site/start?via=github) · [Download the faculty brief](https://pulse-atlas-ecg-study.mahad-musood-7140.chatgpt.site/university-pilot.pdf) · [Request a university pilot](https://pulse-atlas-ecg-study.mahad-musood-7140.chatgpt.site/start?via=github#universities)

The student tools are free. Teaching teams can request a supported pilot with a lesson plan, an introductory session and a feedback discussion. Pricing depends on the cohort and agreed support.

## Study workflow

- Read a lesson, inspect a tracing and follow the references behind each explanation.
- Practice with multiple-choice questions, worked examples and a mistake notebook.
- Review flashcards on a spaced schedule and generate more practice from the lesson text.
- Ask the tutor for a hint or an explanation of a specific choice. Try “why not B?” and then answer the original question.
- Write your own lessons and flashcards. Progress and drafts stay in the browser. Shared lessons use a separate database.

The tutor uses lesson retrieval, guided follow-ups and calculation routines. Some features can use an available on-device language model. No external AI key is needed.

## Run locally

Use Node.js 24. The project uses built-in Node modules, including SQLite, and has no npm dependencies.

```sh
git clone https://github.com/Mahad-afk/usmle-study-hub.git
cd usmle-study-hub
npm run dev
```

Open [localhost on port 4173](http://localhost:4173). The preview server builds the app, stores its database under `.pulse-preview/` and uses a single development identity. Use it on a trusted machine only. Restart the server to rebuild after edits.

## Build and test

```sh
npm run build
npm test
node scripts/validate-artifact.mjs
```

The public challenge runs at `/start`. The preview writes trial inquiries to the local database. The production form stores consented requests in the separate `university_pilots` table. Only the site owner needs database access to review them. Do not commit or share database files.

The build bundles the browser assets into a worker in `dist/server/index.js`. Tests cover lesson references, calculations, quiz grading, tutor conversations, review scheduling and shared lesson permissions.

## Project layout

| Directory | Contents |
| --- | --- |
| `web/` | Browser UI, course content, tutor, flashcards and practice logic |
| `worker/` | Asset serving and shared lesson API |
| `drizzle/` | SQLite schema for shared lessons |
| `scripts/` | Local server, build tools, tests and artifact validation |

A production deployment needs a D1-compatible database bound as `DB` and a trusted authentication layer that sets the authenticated user header and strips client-supplied identity headers. The hosting project ID and live database are excluded from this repository.

USMLE Study Hub is an independent educational project. Clinical material should be checked against the linked references before use. It does not provide medical advice.
