# Job Search Studio

A concept prototype for a product interview: a trust-first redesign of an overseas job-search service. Built as a static site with plain HTML, CSS and JavaScript. No backend, no build step, no real data.

**Every person, company, number and metric is sample data.** This is not a Y-Axis product and uses no Y-Axis logo, text or claims. It is a proposal, not a statement about their current product.

## Pages

| Page | File | What it shows |
| --- | --- | --- |
| Home | `index.html` | The problem, the four changes, where AI is and is not used |
| Free Profile Check | `check.html` | 6 questions, score shown before any phone number is asked, 3 next steps |
| Client Dashboard | `dashboard.html` | Funnel, application cards with stages, stuck list, expectations card (what we do / don't promise / window / refund rule) |
| Weekly Report | `report.html` | AI-drafted weekly summary per client, with a consultant Approve step |
| Ops Dashboard | `ops.html` | Reply rate, stuck counts, lead-to-call, call-to-paid, refunds, week-4 zero-reply flag |
| Counsellor Brief | `counsellor.html` | Pre-filled brief for the first call, from the profile check |

## How it works, in plain words

- **One data file.** `assets/data.js` holds 4 sample clients and 15 sample applications. Every page reads from it, so numbers agree with each other. "Today" is fixed at 24 Nov 2026 so the demo is stable.
- **Profile check score.** A visible points model in `check.html`: experience up to 30, English up to 25, salary band up to 15, timeline up to 15, country-role demand up to 15. The explanation text is written from those points. In a real product an LLM would write that text from the same numbers; here it is templated. Either way, a counsellor reviews it before a client sees it.
- **Funnel and stuck list.** Stages are Applied, Viewed, Reply, Interview, Offer. Funnel counts are cumulative (an interview also counts as applied and viewed). "Stuck" means no update in 7 or more days and not closed.
- **Weekly report.** Generated in the browser from the week's activity: new applications, replies, interviews, stuck items, next actions. The Approve button stands in for the consultant review step.
- **Ops flags.** Plain rules, not AI: zero replies at week 4 or later, any application stuck 7+ days, any open refund request.
- **Relevance score.** Each sample application carries a score with the reason visible. Scores under 70 are flagged, never auto-removed. A human decides.

## AI policy shown in the product

"AI drafts, a consultant reviews. AI never decides." The profile-check explanation, counsellor brief and weekly report carry the label "Drafted by AI, reviewed by a counsellor/consultant". The early warning on the ops dashboard is labelled as a plain rule.

## Run it

Open `index.html` in a browser, or serve the folder:

```bash
python3 -m http.server 8000
# open http://localhost:8000
```

## Deploy

Any static host works. On Vercel: import the repo, framework preset "Other", no build command, output directory is the repo root.

## The 60-second story

"Trust is their product. Clients pay and then wait in the dark, which is where refund fights come from. I redesigned the journey so clients see every application and its stage, expectations are written down at sale, and the team measures reply rate and refunds with an early-warning rule at week 4. It is sample data, and AI only drafts while a consultant approves."
