I'm building a CIN and LLPIN checker as a take-home project for FileSure.
I've attached the task. I'm starting from an empty folder.

What it does: a user pastes CINs and LLPINs, one per line. For each line the
app shows valid or not (and exactly why), company or LLP, listed or unlisted,
state, year of incorporation and company type.

Users: CAs, lawyers and business owners, first time, no instructions, on
phone and laptop.

Stack: Next.js, TypeScript, Tailwind, deployed on Vercel. No database, no login.

Before writing any code:
1. Research the CIN and LLPIN formats, including recent registrar office and
   state code changes. Give sources and point out where they disagree.
2. Give me the architecture, folder structure and a build plan in small steps.
3. List the edge cases you will test.
4. Ask me about anything unclear, then wait for my OK.

While building:
- One step at a time: parser and tests, then API, then page, then deployment.
- After each step, run the tests and show the real output.
- Don't invent CIN rules. If you are unsure, say so.
- Explain each step in simple English so I can explain it in an interview. 
add in this and give .
Here is your complete project instruction prompt, with the recommended website appearance and colour palette added. You can copy and paste it into Cursor, Antigravity, or another AI coding agent.

Project: CINCheck – Indian CIN & LLPIN Checker
I'm building a CIN and LLPIN checker as a take-home project for FileSure. I've attached the task. I'm starting from an empty folder.

1. Project Overview
Build a professional, responsive web application that validates Indian Corporate Identification Numbers (CINs) and Limited Liability Partnership Identification Numbers (LLPINs).

What it does:

Users paste multiple CINs and LLPINs, one per line.

The application validates each identifier separately.

Shows whether each identifier is valid or invalid.

Explains exactly why an identifier is invalid.

Identifies whether it belongs to a company or LLP.

Shows listed or unlisted status wherever supported by the identifier format.

Extracts state, year of incorporation and company type wherever applicable.

Supports bulk validation and clear result presentation.

Target users: Chartered Accountants (CAs), lawyers and business owners who may be using the application for the first time, on either a mobile phone or laptop.

2. Technology Stack
Next.js

TypeScript

Tailwind CSS

Next.js API routes / Route Handlers

Vitest for testing

Vercel for deployment

No database and no login or registration system. Keep the application simple, fast and easy to use.

3. Website Design and Appearance
Create a premium, modern SaaS-style website inspired by Stripe and Linear.

Colour palette:

Deep Navy: #102A43 – navigation, headings and important text.

Teal Green: #0F766E – primary buttons and highlights.

Soft White: #F8FAFC – main background.

Success Green: #16A34A – valid identifier status.

Error Red: #DC2626 – invalid identifier status.

Light Grey: #E2E8F0 – borders, dividers and table lines.

Design requirements:

Clean, professional and trustworthy appearance.

Modern typography and consistent spacing.

Rounded cards and subtle shadows.

Clear visual distinction between valid and invalid results.

Professional dashboard with summary cards.

Responsive layout for mobile, tablet and desktop.

Accessible colour contrast and readable text.

Simple navigation and intuitive user experience.

Avoid excessive animations, gradients and unnecessary decoration.

Main page design:

Navbar with CINCheck logo and About section.

Hero section with heading: "Validate CIN & LLPIN in Seconds."

Short explanation of the tool.

Large multiline input box with one identifier per line.

Sample input, Clear and Validate buttons.

Summary cards showing Total, Valid, Invalid and Duplicates.

Results table with identifier, entity type, status, listing status, state, incorporation year, company type and error explanation.

CSV export button.

Footer with a clear note explaining the difference between format validation and official company verification.

4. Before Writing Any Code
Do not start coding immediately.

First complete the following:

A. Research
Research CIN and LLPIN formats using reliable and authoritative sources, preferably MCA and relevant government documentation.

Explain the structure of a CIN.

Explain the structure of an LLPIN.

Research state and registrar office codes, including recent changes.

Identify any differences or disagreements between sources.

Distinguish format validation from checking actual company registration or current listing status.

Do not invent missing rules or assume that a syntactically valid identifier represents an active registered entity.

Provide source links and explain any uncertainty.

B. Architecture
Provide:

Overall application architecture.

Recommended folder structure.

Explanation of frontend, backend/API and validation modules.

Data flow from user input to validation results.

API endpoint design, if needed.

C. Build Plan
Break development into small, manageable steps:

Research and validation rules.

CIN and LLPIN parser implementation.

Automated tests.

API implementation.

Frontend development.

CSV export and error handling.

Responsive design review.

Security and code review.

Deployment on Vercel.

README and final documentation.

D. Edge Cases
List the edge cases that must be tested, including:

Empty input.

Spaces and blank lines.

Lowercase identifiers.

Incorrect identifier lengths.

Invalid characters.

Invalid state codes.

Invalid year values.

Incorrect company type codes.

Malformed CIN and LLPIN.

Duplicate identifiers.

Mixed CIN and LLPIN input.

Very large input lists.

Leading/trailing spaces.

Unsupported or unknown codes.

Unexpected null or malformed API input.

E. Clarification
After presenting your research, architecture, folder structure, build plan and testing strategy, ask me any essential questions.

Then STOP and WAIT for my approval. Do not write code until I explicitly approve the plan.

5. Development Rules
While building, follow a one-step-at-a-time workflow:

Step 1: Implement CIN and LLPIN parsers with unit tests.

Step 2: Run tests and show the actual terminal output.

Step 3: Implement API routes.

Step 4: Run tests and demonstrate API responses.

Step 5: Build the frontend page.

Step 6: Test the complete user workflow.

Step 7: Review responsive design, security and accessibility.

Step 8: Deploy to Vercel and verify the live application.

After every step:

Explain what you implemented in simple English.

Show the files created or modified.

Run the actual tests.

Display the real test output.

Explain any failures and fix them before moving forward.

Wait for my approval before starting the next major step.

6. Quality and Accuracy Requirements
Never invent CIN or LLPIN validation rules.

Never claim official company verification without a reliable data source.

Do not claim listed/unlisted status unless it is reliably supported.

Explain unknown or unsupported codes instead of guessing.

Keep code modular, readable and maintainable.

Use TypeScript types properly.

Handle errors gracefully.

Protect against unsafe input rendering and common web vulnerabilities.

Do not expose secrets or API keys.

Do not add unnecessary login, database or authentication features.

7. Final Deliverables
The completed project must include:

Fully functional CIN and LLPIN checker.

Responsive Next.js website.

Reliable validation logic.

Automated test suite.

CSV export functionality.

Clear error messages.

README with setup and deployment instructions.

Architecture and testing documentation.

Public GitHub repository.

Live Vercel deployment.

8. Important Instruction
Treat this as a real software engineering take-home assignment, not just a UI demonstration.

Prioritise accuracy, functionality, maintainability, usability and clear technical explanations.

Help me understand the code and decisions so I can confidently explain the entire project during my FileSure interview.

For now, complete only the research and planning phase. Do not create or modify any project files until I approve the plan.

Important: This prompt makes the AI work in phases instead of generating the entire website immediately. That is useful for your FileSure assessment because you can demonstrate research, technical decisions, testing and how you guided the AI.

Unknown codes are invalid
DC MR ME UW WR are accepted
I reuse the earlier parser and say so in the README
The limit is 1,000 lines
is this right
Mostly right, but I would make one important correction before you finalise the parser.

Your decisions are sensible for the FileSure project:

Decision

My assessment

Unknown codes are invalid

Yes if the code is genuinely absent from your documented allowlist

Accept DC, MR, ME, UW, WR

Yes These are associated with newer Registrar of Companies (RoC) jurisdictions

Reuse the earlier parser and disclose it in README

Yes Be transparent about reused code and its changes

Maximum 1,000 lines

Yes A reasonable limit for a take-home bulk checker

Important correction: Do not accept only those five newer codes and reject every other unfamiliar-looking code. The CIN jurisdiction field also includes legacy state codes and other RoC codes, including PN (Pune) and TZ (Coimbatore). The MCA announced the new RoC structure effective 16 February 2026. 

Ministry of Corporate Affairs
+2

Recommended implementation rules
Apply DC, MR, ME, UW, WR, PN and TZ to the CIN jurisdiction field (characters 7–8), alongside supported legacy codes.

Maintain an explicit, documented allowlist. Reject unsupported codes with an error such as Unsupported CIN jurisdiction code: XX.

Do not apply CIN jurisdiction codes to LLPIN parsing. LLPIN has a different structure.

Set the bulk limit to 1,000 non-empty identifier lines. Return a clear error if the limit is exceeded.

Reuse your earlier parser only after checking it against the updated rules and tests. Mention its origin and modifications in the README.

Useful references
MCA announcement – new Registrar offices effective February 2026

MCA FiLLiP instruction kit – ROC and State Mapping

Government of India – RoC-wise Company Master Data

MCA official CIN/LLP search portal

My final recommendation: Keep all four decisions, but expand your CIN code mapping to include the other recognised RoC codes. Treat the allowlist as versioned data so you can update it when MCA changes its jurisdiction structure. Also, make clear that format validation does not prove that a company is currently active or officially registered.

