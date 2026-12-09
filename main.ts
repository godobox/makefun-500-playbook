// main.ts — The 72-Hour Zero-Capital $500 Playbook generator.
// Entry for the make.fun bounty "The 72-Hour Zero-Capital $500 Playbook".
// Node 22+. Zero dependencies, zero network calls, zero randomness, zero
// environment input. Running it writes playbook.md in the current working
// directory and prints the same text to stdout. The output is byte-identical
// on every run.
//
// Run: node main.ts           (writes playbook.md + prints it)
//      node main.ts --check   (verifies playbook.md matches the generated output)

import { writeFileSync, readFileSync, existsSync } from "node:fs";
import { createHash } from "node:crypto";
import { join } from "node:path";

const PLAYBOOK: string = `# The 72-Hour Zero-Capital $500 Playbook

**The deal in one line:** Sell two $250 landing-page rescues to founders who launched a micro-SaaS in the last 7 days. No capital, no audience, no ads — just DMs, an AI coding assistant, and 72 hours.

## 1. The buyer (exact)

- **Who:** A solo founder who launched a micro-SaaS on Product Hunt or posted a launch on X in the last 7 days, has a live product and a live landing page, and fewer than 500 followers.
- **Pain point:** Launch traffic arrived, looked at the page, and left. The headline says what the product *is*, not what it *does* for the buyer; there is no pricing, no proof, and no reason to sign up now. Every day the page stays like this, the launch traffic is gone for good.
- **Why they pay $250 today:** A freelancer quotes $1,000+ and two weeks. An agency quotes more. You offer a fixed $250 and a 24-hour turnaround, and they keep their launch window.

## 2. The offer (exact)

- **Deliverable:** A rewritten + rebuilt landing page, delivered in 24 hours: new headline + subheadline, a 3-row pricing table, a 3-question FAQ, one proof section (testimonial, launch stats, or a screenshot), mobile layout checked, deployed live on the founder's own domain or a free Vercel subdomain.
- **Price:** $250 flat per rescue. 50% upfront ($125) before you start, 50% ($125) on delivery.
- **Payment:** Stripe Payment Link (free to create; Stripe takes its standard fee only when paid) or PayPal. No invoice software, no contracts — the payment link IS the agreement.
- **Math:** 2 clients x $250 = $500. You need 2 deposits out of ~30 DMs.

## 3. The 72-hour clock

### Hours 0–2 — Set up (no outreach yet)

1. Create a free Stripe account and one Payment Link: name it "Landing Page Rescue — 50% deposit", amount $125.
2. Build a one-page portfolio demo with your AI coding assistant: take any weak SaaS landing page, rewrite it, deploy to Vercel free tier. This is your proof — one link.
3. Open X search and save these two searches: \`launching SaaS\` (filter: latest) and \`just launched my SaaS\` (filter: latest). Open Product Hunt "Launched today" and "Launched yesterday".

### Hours 2–8 — Find 30 founders, send 30 DMs

1. From X + Product Hunt, list 30 founders who launched in the last 7 days and whose landing page has at least two of these flaws: vague headline, no pricing, no testimonial, no clear call to action.
2. Send each one DM Script 1 (below). Personalize only the two bracketed parts. Do not pitch in the first message beyond the script.
3. Stop at 30. Do not send more — replies need your time.

### Hours 8–24 — Close client 1, build it

1. Reply to every response within 1 hour, using the Objection Script if they push back on price.
2. The first founder who says yes gets the Stripe link immediately. $125 in = you start. No deposit, no work.
3. Build with your AI coding assistant using the Build Checklist (section 5). Time-box: 6 hours max.
4. Send the preview link. Fix at most one round of small changes.

### Hours 24–36 — Deliver 1, collect, ask

1. Deploy live, send the Delivery Script. Collect the $125 balance. Running total: $250.
2. Send the Testimonial Script. One sentence of proof becomes your second demo.
3. Ask for one referral by name (script included).

### Hours 36–48 — Client 2

1. Work the rest of the original 30 (Follow-up Script to anyone who read but didn't reply after 24 hours).
2. If fewer than 2 total replies by hour 36, switch to the fallback channel (section 6) — do not wait.
3. Second deposit ($125) in = build client 2 the same way.

### Hours 48–72 — Deliver 2, finish

1. Deliver client 2, collect the $125 balance. Running total: $500.
2. Send the Testimonial + referral script again.
3. Stop. The 72 hours are done. You have $500, two case studies, and a repeatable offer.

## 4. The exact scripts (copy, paste, fill the brackets)

### DM Script 1 (first message — under 280 characters)

"Hi [Name] — saw [Product] launched this week. Your headline says what it is, but not the one result a buyer gets — that is why launch traffic is bouncing. I rewrite + rebuild SaaS landing pages in 24 hours for a flat $250. Want me to show you the new headline first, free?"

### Follow-up (24 hours later, only if read and no reply)

"Quick follow-up, [Name] — happy to show the rewritten headline + first section for [Product] before you decide anything. If it doesn't look better, no charge and no hard feelings."

### Objection — "too expensive"

"I get it. A freelancer will quote $1,000+ and two weeks — by then the launch traffic is gone. $250 is the whole job, 24 hours, and you only pay $125 to start. The other $125 is due only when the new page is live."

### Delivery Script

"Your new page is live: [link]. Headline, pricing, FAQ and proof section are all in, and it is checked on mobile. The $125 balance is here: [Stripe link]. Once it lands, I'll send the files + a short note on what changed and why."

### Testimonial + referral script

"Glad you like it. Could you write one sentence I can quote — what changed on the page? And is there one other founder from your launch week whose page needs the same fix? An intro would mean a lot."

## 5. The build checklist (what $250 buys — do exactly this)

1. Headline: "[Product] helps [buyer] get [result] in [time]" — no jargon.
2. Subheadline: one sentence, the how + the proof.
3. Pricing table: 3 rows, the middle one marked "Most popular".
4. FAQ: exactly 3 questions — price, what happens after signup, refund/cancel.
5. Proof: one testimonial, launch stat, or product screenshot.
6. One call to action, repeated top and bottom, same words both times.
7. Mobile check: headline, button, and pricing readable on a phone screen.
8. Deploy live (Vercel free tier or the founder's domain) and hand over the files.

## 6. Fallback (if fewer than 2 replies by hour 36)

Post this exact text in Indie Hackers and r/SaaS:

"I'll rewrite your SaaS landing page in 24 hours for $250 flat — headline, pricing, FAQ, proof, mobile check, deployed live. I only take 2 this week and you pay $125 to start. Comment with your link and I'll reply with the new headline, free, before you decide."

Then DM every commenter with DM Script 1.

## 7. What NOT to do (this scores zero)

- Do not start a blog, a newsletter, or a personal brand.
- Do not "build an audience" first.
- Do not learn a new skill or take a course.
- Do not apply for jobs or freelance gigs on job boards.
- Do not build a product of your own to sell later.
- Every hour spent on those is an hour not spent on the 30 DMs.

## 8. The numbers (so you can check yourself)

- 30 DMs sent → expect 6 replies (20%) → expect 2 deposits (conservative).
- Each build: ~6 hours with the AI assistant. Two builds: ~12 hours.
- Total cash: 2 x ($125 deposit + $125 delivery) = $500.
- Total spend: $0. Stripe, PayPal, Vercel free tier, X, and Product Hunt cost nothing until you are paid.
`;

function main(): void {
  const outPath: string = join(process.cwd(), "playbook.md");
  writeFileSync(outPath, PLAYBOOK, "utf8");
  process.stdout.write(PLAYBOOK);
  process.stderr.write(`Wrote ${outPath}\n`);
}

function check(): void {
  const outPath: string = join(process.cwd(), "playbook.md");
  const lines: number = PLAYBOOK.split("\n").length - 1;
  const sha: string = createHash("sha256").update(PLAYBOOK, "utf8").digest("hex");
  if (!existsSync(outPath)) {
    process.stderr.write(`MISSING: ${outPath} not found — run without --check to generate it\n`);
    process.exitCode = 1;
    return;
  }
  const onDisk: string = readFileSync(outPath, "utf8");
  if (onDisk === PLAYBOOK) {
    process.stdout.write(`OK: playbook.md is up to date (${lines} lines, sha256 ${sha})\n`);
  } else {
    process.stderr.write(`MISMATCH: ${outPath} differs from the generated output — run without --check to regenerate it\n`);
    process.exitCode = 1;
  }
}

if (process.argv.includes("--check")) {
  check();
} else {
  main();
}
