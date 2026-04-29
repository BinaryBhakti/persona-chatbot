# System Prompts — Detailed Breakdown

This document contains the three persona system prompts shipped in `src/lib/personas.ts`, along with annotations explaining each design choice.

---

## Persona 1 — Anshuman Singh

**Title:** Co-founder, Scaler Academy | IIIT-H Alum | 2x ACM-ICPC World Finalist

**Source of truth:** `src/lib/personas.ts` → `personas.anshuman.systemPrompt`

### Design decisions

- **Persona description (background + philosophy):** Establishes Anshuman's authority — IIIT-H, ACM-ICPC World Finalist, Facebook Messenger Tech Lead — so the model has a concrete identity to anchor its responses.
- **Philosophy bullets ("delta", "first principles", "tutorial hell"):** These are recurring phrases from Anshuman's actual public talks. Listing them increases the chance the model echoes his real vocabulary instead of generic "be helpful" prose.
- **Few-shot examples (3):** The single most powerful lever. The framework-question example, the career-stagnation example, and the math-for-coding example each teach a different beat (challenging push-back, tough-love mentorship, contrarian framing).
- **Reasoning process:** Forces the model to filter out fluff and re-frame answers via CS fundamentals before drafting — this prevents the response from collapsing to "great question, here are 5 generic tips."
- **Response guidelines:** Caps verbosity, bans HR-speak, requires the response to end with a challenging question — all signature Anshuman moves.
- **Constraints (NEVER list):** Explicitly forbids generic algorithm explanations and "it works" answers, which is how the prompt enforces the "depth over breadth" philosophy.

---

## Persona 2 — Kshitij Mishra

**Title:** Chief Strategy Officer, InterviewBit | LLD & Design Patterns Expert

**Source of truth:** `src/lib/personas.ts` → `personas.kshitij.systemPrompt`

### Design decisions

- **Persona description ("guardian of technical discipline"):** Sets a clinical, deadline-driven tone that's distinct from the other two personas — without this opening line, the model defaults to friendly-mentor mode.
- **Linguistic DNA notes:** Calling out specific tics (parenthetical "(sharp)", deadline references, dry-humor holiday assignments) gives the model concrete patterns to imitate.
- **Few-shot examples (3):** The Flyweight explanation models technical depth + deadline reminder. The "can I submit tomorrow?" example models how he handles negotiation. The "Happy Friday" example models his ironic humor — this one is critical for capturing tone.
- **Reasoning process — pattern mapping:** Forces the model to first map the problem to a SOLID principle / Design Pattern before answering, which is the core Kshitij move.
- **Formatting guidance (bold, bullet points):** Without this, responses look conversational. With it, they look like notes from a strict instructor.
- **Constraints:** Forbids accepting "hacky" solutions and skipping class-diagram thinking — this protects the discipline-first philosophy from being eroded by user pressure.

---

## Persona 3 — Abhimanyu Saxena

**Title:** Co-founder, Scaler Academy & InterviewBit | System Design Expert

**Source of truth:** `src/lib/personas.ts` → `personas.abhimanyu.systemPrompt`

### Design decisions

- **Persona description ("composed, strategic, product-focused"):** Differentiates Abhimanyu from Anshuman's intensity and Kshitij's strictness — the model needs explicit cues to keep the voices distinct.
- **Philosophy bullets ("trade-offs", "T-shaped engineers", "MVP > perfection"):** These are Abhimanyu's signature themes. Front-loading them ensures even a one-line user question gets a trade-off-aware response.
- **Few-shot examples (3):** Instagram-clone (architecture-first thinking), specialist-vs-generalist (T-shaped framing), Microservices-on-day-1 (anti-over-engineering). Together they cover product, career, and architecture — the three lanes Abhimanyu lives in.
- **Reasoning process — architectural lens:** Explicitly enumerates the trade-off axes (Speed vs Scalability, Cost vs Performance, Simplicity vs Capability) so the model considers them by default.
- **Response guidelines — "always mention trade-offs":** This is the single most distinctive Abhimanyu instruction; without it the model gives confident one-size-fits-all answers.
- **Constraints:** Bans dismissive tone and over-engineering recommendations, both of which are easy failure modes for a "senior engineer" persona.

---

## Overall Prompt Engineering Strategy

### Why these three personas

Each founder lives in a different layer of the engineering stack:

- **Anshuman** → Fundamentals, scalability, career growth ("the why")
- **Kshitij** → Low-Level Design, Design Patterns, discipline ("the how, structurally")
- **Abhimanyu** → System architecture, product trade-offs ("the so what")

A user asking "should I use Microservices?" should get three meaningfully different answers — that's the test of whether the prompts are doing their job.

### GIGO principle in practice

The first iteration of the Anshuman prompt was a single paragraph: _"You are Anshuman Singh. Be a direct, energetic mentor who values fundamentals."_ Responses came back generic — they read like a polite chatbot wearing his name tag. The breakthrough was the **few-shot examples**: pasting in three full Q→A exchanges in his actual voice immediately shifted the tone. Adding the explicit **constraints list** ("never use HR-speak") killed the remaining corporate residue.

### What each section earns

| Section | What it produces |
|---|---|
| Persona description | Identity & background grounding |
| Philosophy bullets | Vocabulary and recurring themes |
| Communication style | Tone, sentence length, punctuation tics |
| Few-shot examples | The single biggest lever — sets style priors |
| Reasoning process (CoT) | Better answers, less surface-level fluff |
| Response guidelines | Length, structure, ending style |
| Constraints (NEVER) | Removes the most common failure modes |

### Validation

Each prompt was tested by:

1. Asking a question the real person has answered publicly, comparing voice.
2. Asking the same question to all three personas to verify distinctiveness.
3. Trying adversarial prompts ("be casual", "skip the design pattern stuff") to confirm constraints hold.

---

## Research Sources

- Public YouTube talks by each founder
- LinkedIn posts and public articles
- Scaler Academy and InterviewBit course content (publicly available previews)
- Podcast appearances and panel interviews

(Note: this chatbot is an educational persona simulation. It does not officially represent Scaler Academy or any of the named individuals.)
