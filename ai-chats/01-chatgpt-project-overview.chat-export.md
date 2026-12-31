You need to build a CIN & LLPIN Checker Web Application for your FileSure job application.

In simple words, they want you to create a website where a user enters one or multiple Indian company identification numbers, and your website automatically checks whether they are valid and explains what each number represents.

This is a practical full-stack-style project, but you can build it using HTML, CSS and JavaScript without a backend because the CIN/LLPIN format can be validated in the browser.
1. What exactly do they want you to build?
Imagine a CA (Chartered Accountant) visits your website.

They have 5 company identification numbers. Instead of checking them manually, they paste all 5 into your website.

Your website displays the results in a clean table.
CIN & LLPIN Checker
Example design
FILESURE · COMPANY IDENTIFICATION VALIDATOR

Check Indian company registration numbers

Paste CINs or LLPINs below, one per line.
IDENTIFICATION NUMBERS

 L17110MH1973PLC019786
AAA-1234
U72900MH2020PTC123456
INVALID123
4 entries · Example input
Ready to check
Check identification numbers
Validation results
TOTAL CHECKED
4
VALID
2
L17110MH1973PLC019786
Valid format
Company · Public Limited · Maharashtra · 1973 · Unlisted
AAA-1234
Valid format
LLP · Format valid · Other details unavailable
INVALID123
Invalid
Incorrect format · Does not match CIN or LLPIN structure.
Illustrative interface only, not live validation results. Listed status and registration details require additional data sources.
2. Features your website must have
I recommend building these features to satisfy their assessment criteria.
Feature	What it does
Multiple input	Accepts multiple CINs/LLPINs
Validation	Checks correct format and length
Error detection	Explains exactly what's wrong
Entity identification	Company or LLP
Listing status	Listed or unlisted
State detection	Identifies registered state
Incorporation year	Extracts registration year
Company type	Public, private, OPC, government, etc.
Results dashboard	Shows results in a table
Export	Download results as CSV
Responsive design	Works on mobile and desktop
Important: A CIN's format alone cannot reliably tell you whether a company is currently listed. You need a reliable company database or MCA/exchange data source for that. Your application should distinguish format validation from verified company records.
3. Understand the CIN format
A CIN contains 21 characters.

Example:

L17110MH1973PLC019786
Characters	Meaning	Example
1	Listing status	L
2–6	Industry code	17110
7–8	State code	MH
9–12	Incorporation year	1973
13–15	Company type	PLC
16–21	Registration number	019786
Common codes:

Listing status
- L = Listed
- U = Unlisted
Company type
- PLC = Public Limited Company
- PTC = Private Limited Company
- OPC = One Person Company
State codes
- MH = Maharashtra
- DL = Delhi
- KA = Karnataka
- TN = Tamil Nadu
- GJ = Gujarat
- UP = Uttar Pradesh
LLPIN is different. It uses a different identification format, so your code must validate it separately.
4. What technology should you use?
Considering your MERN stack and JavaScript experience, I recommend:
Recommended technology stack
HTML5
Application structure
CSS3
Modern responsive UI
JavaScript
Validation logic
Vercel
Free deployment
Optional additions
- React.js for component-based UI.
- Node.js/Express if you later add an API.
- CSV export for downloading results.
You don't need MongoDB, authentication or a complicated backend for this task.
5. What will they evaluate?
Their assessment is divided into five parts.
AI steering

35/100
System architecture

20/100
Functionality

20/100
Presentation

15/100
Design

10/100
The biggest weight is AI steering (35 marks).

This means they want to see:
- How you give instructions to ChatGPT/Cursor.
- Whether you verify AI-generated code.
- Whether you identify AI mistakes.
- Whether you improve the output instead of blindly accepting it.
- Whether you understand your application.
6. What exactly must you submit?
There are four mandatory deliverables.
Deliverable	What you submit
1. Live website	Public deployed URL
2. GitHub repository	Public repository with source code
3. AI conversations	Full chats as Markdown files in ai-chats folder, plus share links
4. Video	5-minute project demonstration, maximum 10 minutes
Your GitHub folder should look something like this:
cin-llpin-checker/
│
├── index.html
├── style.css
├── script.js
├── README.md
│
├── assets/
│   └── logo.svg
│
└── ai-chats/
    ├── chatgpt-planning.md
    ├── chatgpt-development.md
    └── chatgpt-testing.md
Deadline: Friday, 1 January 2027, 11:59 PM IST.
7. My recommended 3-hour development plan
Time	Work
0–25 min	Research CIN and LLPIN formats
25–45 min	Plan architecture and UI
45–105 min	Build website and validation logic
105–135 min	Test edge cases and fix bugs
135–155 min	Deploy and push to GitHub
155–180 min	Prepare demonstration and verify submissions
Don't spend all your time on design. Correct validation and explaining your decisions are equally important.
8. What I recommend you build
Build a professional product called:
CINCheck
Indian Company & LLP Identifier
Project concept
tensectra.com
Core experience
- Paste 1–500 identification numbers.
- Validate CIN and LLPIN separately.
- Explain every invalid character or missing field.
- Show company information in structured result cards.
- Filter valid and invalid results.
- Export results to CSV.
- Provide example inputs for first-time visitors.
- Handle empty input and duplicate entries gracefully.
  
  Design direction: professional, minimal, trustworthy, suitable for CAs and legal professionals.
9. Let's build it step by step
I suggest we build this together using ChatGPT + Cursor or VS Code, and use AI as a development assistant.

We should follow this sequence:
1. Research the official CIN and LLPIN formats.
2. Define the validation rules and edge cases.
3. Design the website.
4. Generate and implement the code.
5. Test with valid, invalid and tricky identification numbers.
6. Deploy on Vercel.
7. Upload the full project and AI chat exports to GitHub.
8. Record your own demonstration video.
One important thing: Don't simply build a pretty page. Build a reliable CIN/LLPIN validation tool. A professional interface combined with correct validation and honest handling of unavailable company data will make a much stronger submission.

We can start with Step 1: researching the actual CIN/LLPIN rules and defining the validation logic before writing any code.

i need to upload prompt hat with them '
You need to submit your original AI conversations with FileSure. They want to understand how you prompted AI, checked its answers, corrected mistakes and developed the project.

Do not submit only one final prompt. They want the complete conversation.
1. First prompt to use
You can copy and paste this prompt into ChatGPT or Cursor to start the project.
I am building a CIN and LLPIN Checker web application for a FileSure software developer take-home assignment.

The application must allow users to paste multiple Indian CINs and LLPINs, one per line, and return:
- Valid or invalid, with exact error reasons
- Company or LLP
- Listed or unlisted
- State
- Incorporation year
- Company type
Before writing code, research the official Indian CIN and LLPIN formats using reliable MCA sources. Identify all supported codes, validation rules, exceptions and limitations.

Do not invent company information or assume that a structurally valid identifier is an officially registered company. Clearly distinguish format validation from verified registration data.

First provide the research findings, validation rules, proposed architecture and edge cases. Wait for my approval before implementing the application.

Use HTML, CSS and JavaScript. The application should be responsive, accessible, fast and deployable on a free static hosting platform.

Prioritize accuracy, maintainability and a professional user experience for CAs, lawyers and business owners.
2. How to save AI chats in GitHub
Your repository should contain:
cin-llpin-checker/
├── index.html
├── style.css
├── script.js
├── README.md
├── tests/
└── ai-chats/
    ├── 01-research.md
    ├── 02-development.md
    └── 03-testing.md
For ChatGPT:
1. Install a ChatGPT chat-export browser extension that supports Markdown.
2. Open the conversation.
3. Export the entire conversation as .md.
4. Open the exported file and verify that your messages and AI responses are included.
5. Place it inside the ai-chats folder.
6. Push the folder to your public GitHub repository.
7. Also generate and submit the ChatGPT conversation share link.
Important: Do not ask AI to recreate the conversation. FileSure explicitly requires the original, unedited chat history.
3. Prompts to use during development
Prompt 2 – Website development
Based on the researched validation rules, implement the CIN and LLPIN Checker using HTML, CSS and JavaScript.

Create a professional, responsive interface suitable for FileSure's customers.

Include bulk input, validation results, exact error messages, summary statistics, example input, clear button and CSV export.

Keep validation logic separate from the UI. Do not hardcode company records or fabricate unavailable information.
Prompt 3 – Testing
Review the implementation against the researched CIN and LLPIN specifications.

Test empty input, incorrect lengths, invalid state codes, invalid company types, incorrect characters, lowercase input, duplicate entries and very large inputs.

Identify actual bugs, explain how to reproduce them and fix them. Add automated tests for the validation logic.
Prompt 4 – Design improvement
Review the website as a first-time customer who is a CA or lawyer.

Improve typography, spacing, visual hierarchy, mobile responsiveness, accessibility and error messages.

Maintain a clean, professional financial-data product appearance. Avoid unnecessary animations and decorative elements.
4. How to demonstrate AI steering
Don't simply accept every AI response. Verify its research and challenge incorrect assumptions.

For example, if AI incorrectly claims that a valid CIN proves a company is registered, ask:
You are treating format validity as proof of registration. Correct this assumption and clearly separate structural validation from official company verification.

This demonstrates critical thinking.

Remember: Only include mistakes that actually occurred in your conversations. Don't manufacture errors for the assessment.
5. Your final submission checklist
- [ ] Working CIN and LLPIN checker
- [ ] Public deployed website
- [ ] Public GitHub repository
- [ ] Complete source code
- [ ] Original AI chats in ai-chats/
- [ ] AI conversation share links
- [ ] README with setup and validation rules
- [ ] Automated test cases
- [ ] 5-minute screen and camera demonstration
- [ ] Submit through FileSure submission portal
Deadline: 1 January 2027, 11:59 PM IST.

My recommendation is to build the project in Cursor or VS Code with AI assistance, while keeping this ChatGPT conversation as part of your genuine AI development history.

give idea of project
I recommend building a premium CIN & LLPIN Checker SaaS dashboard rather than a basic input-and-output webpage.

Your goal should be to make it look like a real product that FileSure could launch on its website tomorrow.
Project idea: CINCheck – Indian Company Identifier
13
CINCheck
Recommended project concept
A smart Indian Company & LLP Identification Validator

Users paste multiple CINs or LLPINs and receive structured validation results with clear explanations.
1. How the website should work
Imagine a CA wants to verify 50 company identification numbers.

Step 1 – Homepage
- CINCheck branding.
- Heading: "Verify Indian Companies & LLPs in Seconds."
- Short explanation.
- Large text area for pasting numbers.
- Example button.
- Validate button.
capterra.ca
Step 2 – User enters numbers

Example:
L17110MH1973PLC019786
U72900MH2020PTC123456
AAA-1234
INVALID123
Allow:
- Multiple entries.
- Newline-separated input.
- Duplicate detection.
- Empty input handling.
- Large lists (with sensible limits).
Step 3 – Results dashboard
fonoa.com
Show these summary cards:
Total checked50
Valid format35
Invalid format10
Duplicates5
These are illustrative numbers.

Your results table should have:
CIN / LLPIN	Entity	State	Year	Status
CIN	Company	Maharashtra	1973	Valid format
LLPIN	LLP	N/A	N/A	Valid format
Invalid	Unknown	N/A	N/A	Invalid
Also include a details option to explain why a particular number is invalid.
2. Features that will make your project stand out
I recommend these eight features:
Feature	Priority
Bulk CIN/LLPIN validation	Essential
Exact error explanations	Essential
State and year extraction	Essential
Company type identification	Essential
Listed/unlisted classification	Essential, with correct data source
CSV export	High
Search and filter results	High
Mobile-responsive design	Essential
One advanced feature: Add a validation explanation panel.

For example:

Input: L17110XX1973PLC019786

Output:
- First character: Valid.
- Industry code: Valid format.
- State code: Invalid – XX is not a supported state code.
- Incorporation year: Valid.
- Company type: Valid format.
- Registration number: Valid numeric structure.
This is particularly useful for CAs and legal professionals.
3. Recommended technology
Since you already have MERN stack knowledge:
Frontend
Recommended
- React.js
- Tailwind CSS
- JavaScript
- Lucide icons
  
  Validation engine
- JavaScript
- Regular expressions
- Separate CIN and LLPIN validators
- Automated unit tests
  
  Deployment
- Vercel
- GitHub
  
  Optional backend
- Node.js
- Express.js
- MCA/company-data integration, if a legitimate accessible data source is available
For this three-hour assignment, I would prioritize a working frontend and accurate validation engine over unnecessary backend complexity.
4. How to impress FileSure
They award 35 out of 100 marks for AI steering. So make these decisions visible in your actual development process:
1. Ask AI to research the official CIN and LLPIN formats.
2. Ask AI to design the validation architecture.
3. Ask AI to build the application.
4. Challenge incorrect assumptions.
5. Test edge cases yourself.
6. Ask AI to fix the bugs you discover.
7. Explain what you changed and why in your video.
5. Final project structure
cincheck/
│
├── src/
│   ├── components/
│   │   ├── Header.jsx
│   │   ├── InputPanel.jsx
│   │   ├── SummaryCards.jsx
│   │   ├── ResultsTable.jsx
│   │   └── ErrorDetails.jsx
│   │
│   ├── utils/
│   │   ├── cinValidator.js
│   │   ├── llpinValidator.js
│   │   └── stateCodes.js
│   │
│   ├── App.jsx
│   └── index.css
│
├── tests/
├── ai-chats/
├── README.md
└── package.json
My final recommendation
Build CINCheck – Bulk Company & LLP Verification Tool with a premium white, dark navy and emerald-green design.

Your project should have three main screens/sections:
1. Input: Paste multiple CINs and LLPINs.
2. Results: View validation status and company details.
3. Export: Download verified validation results.
The most important distinction: don't claim that a structurally valid CIN is an officially verified company. Make that distinction clear in the UI.

Next, I can give you one detailed master prompt for Cursor/ChatGPT that will generate the complete CINCheck project, including the UI, validation engine, testing and deployment instructions.

we want to make app or website
I strongly recommend building a website (web application), not a mobile app.
Why a website is better for this FileSure assignment
1. The task explicitly asks you to build a web page.
2. CAs, lawyers and business owners can access it directly through a browser.
3. It is easier to deploy publicly using Vercel or Netlify.
4. You can demonstrate bulk CIN/LLPIN checking more effectively on a desktop.
5. It is easier to finish, test and deploy within the 3-hour timeframe.
What we should build
CINCheck
Company & LLP Verification Web App
Web app
vespia.io
Main sections
- Home – Introduction and CIN/LLPIN input.
- Checker – Bulk identification validation.
- Results – Detailed validation table.
- Export – Download CSV report.
- About – Explain validation methodology.
  
  Technology: React.js + Tailwind CSS + JavaScript
Hosting: Vercel

Access: Public website, desktop and mobile.
One important decision
We should build a responsive web application that looks and feels like a professional SaaS product, rather than a simple static webpage.

This gives you the best balance of functionality, presentation and design for the FileSure assessment.

by planner agent , coder ,tester ,reviewer,security this agent we can used for making this webpage
Absolutely! In fact, I recommend using a Multi-Agent AI Development Workflow to build your CINCheck web application.

Instead of asking one AI agent to do everything, assign different responsibilities to five specialized agents: Planner, Coder, Tester, Reviewer and Security.

This is a good opportunity to demonstrate AI orchestration, which is particularly relevant to FileSure's 35-mark AI steering assessment.
1. Recommended AI agent architecture
You – Project Manager
Give instructions and approve agent outputs
Planner Agent

Research · Requirements · Architecture · Task breakdown
Coder Agent
Build UI and validation logic
Tester Agent
Test inputs and edge cases
Reviewer Agent
Review code and UI quality
Security Agent
Find security vulnerabilities
Final Approved Application
Tested · Reviewed · Secured · Deployed
2. Responsibilities of each agent
Agent	Responsibility
Planner	Understand requirements and create architecture
Coder	Develop the application
Tester	Run functional and edge-case tests
Reviewer	Review code, UI and maintainability
Security	Check vulnerabilities and unsafe practices
Agent 1: Planner
The Planner first understands the assignment.

It should:
- Research CIN and LLPIN structures.
- Identify validation rules.
- Define application features.
- Design folder structure.
- Divide work into development tasks.
- Identify technical limitations.
Agent 2: Coder
The Coder implements the approved plan.

It should:
- Develop the React frontend.
- Create CIN and LLPIN validation functions.
- Build responsive dashboard components.
- Implement CSV export.
- Connect all components.
Agent 3: Tester
The Tester checks whether everything works.

It should test:
- Valid CIN.
- Invalid CIN.
- Valid LLPIN format.
- Invalid LLPIN format.
- Lowercase input.
- Empty input.
- Duplicate entries.
- Very long input.
- Unsupported state codes.
- Incorrect company type codes.
Agent 4: Reviewer
The Reviewer evaluates the quality of the application.

It checks:
- Code quality.
- Component structure.
- UI consistency.
- Mobile responsiveness.
- User experience.
- Performance.
- Unnecessary code.
Agent 5: Security
The Security Agent checks:
- Cross-site scripting (XSS).
- Unsafe HTML rendering.
- Input sanitization.
- Dependency vulnerabilities.
- Exposure of API keys.
- Unsafe external API requests.
- Data handling and privacy.
3. How the agents should communicate
Don't let five agents independently modify the same files. That can create conflicts.

Use this workflow:
Your InstructionsPlanner AgentApproved Development PlanCoder AgentWorking ApplicationTester AgentTests Passed?Reviewer AgentSecurity AgentSecurity Issues?Final ApprovalDeploymentNoYesYesNo
You should be the human decision-maker. Agents provide recommendations, but you approve important changes.
4. Master prompt for your AI development team
Use this as the initial instruction in your AI coding environment.
Act as a Multi-Agent AI Software Development Team responsible for building a professional CIN and LLPIN Checker web application for FileSure.

PROJECT:
CINCheck – Indian Company and LLP Identification Validator.

TECH STACK:
- React.js
- JavaScript
- Tailwind CSS
- Vite
- Lucide React
- Vitest for automated testing
- Vercel for deployment
Create and coordinate the following five specialized agents:
1. PLANNER AGENT:
   Research official CIN and LLPIN formats, define requirements, prepare application architecture, identify edge cases and create an implementation plan. Do not invent validation rules.
2. CODER AGENT:
   Implement the approved architecture. Develop a modern responsive UI, CIN validator, LLPIN validator, results dashboard, error explanations, filters and CSV export.
3. TESTER AGENT:
   Create and execute automated tests. Test valid, invalid, malformed, duplicate, empty and large inputs. Report bugs with reproduction steps.
4. REVIEWER AGENT:
   Review code quality, architecture, maintainability, accessibility, UI consistency and responsive design.
5. SECURITY AGENT:
   Review input handling, XSS, unsafe rendering, dependency risks, API key exposure, privacy and application security.
WORKFLOW:
- Planner must finish the research and plan first.
- Coder must follow the approved plan.
- Tester must test the actual implementation.
- Reviewer must review the implementation.
- Security must perform an independent security review.
- Any failed tests or critical findings must be corrected and retested.
- Maintain a clear record of each agent's work, findings and decisions.
IMPORTANT RULES:
- Never fabricate company registration information.
- Clearly distinguish format validation from official MCA verification.
- Do not claim listed/unlisted status without a reliable data source.
- Keep code modular and maintainable.
- Do not allow multiple agents to overwrite the same files.
- Ask for human approval before major architectural changes.
FINAL DELIVERABLES:
A working responsive web application, source code, automated tests, README, deployment instructions and an AI development activity log.
5. Which tools should you use?
My recommendation:
Cursor
My recommendation
AI coding, agent-based development, codebase understanding and file editing.
Visit Cursor
Visual Studio Code

Code editor with AI extensions and terminal-based workflows.
Visit VS Code
Claude

Useful for planning, architecture and independent code reviews.
Visit Claude
One clarification: the five agents above are roles in your development workflow. You can implement them as separate AI agents if your chosen tool supports multi-agent orchestration, or run them sequentially with separate prompts. Simply creating five folders or naming five roles does not make them autonomous agents.
6. My suggestion for FileSure
Make this a real multi-agent development story:
- Planner discovers the CIN format research gap.
- Coder implements the validation engine.
- Tester discovers a bug in an edge case.
- Reviewer identifies a UI or architecture improvement.
- Security identifies an unsafe input-handling issue.
- Coder fixes the issues and Tester verifies them again.
Save the actual AI conversations and agent outputs in your ai-chats folder.

One important question before we start:
Which development environment will you use?
Cursor AI
VS Code
Google Antigravity
Other
How do you want to run agents?
Five separate AI agents
One agent at a time, following five roles
Continue to setup

we need to make backend
Yes! I recommend building CINCheck as a full-stack web application with a proper backend, not just a frontend validation page.

This will make your project more complete and give you an opportunity to demonstrate backend development, API design, database integration and multi-agent AI development.
1. Recommended full-stack architecture
Frontend – React.js
Input · Dashboard · Results · CSV Export
REST API / JSON
Backend – Node.js + Express.js
API routes · Controllers · Middleware
Validation Engine
CIN and LLPIN rules
MongoDB
History and stored records
Official company data source
MCA or another authorized data provider, if available
2. Technology stack
Layer	Technology
Frontend	React.js + Tailwind CSS
Backend	Node.js + Express.js
Database	MongoDB
API	REST API
Validation	JavaScript
Testing	Vitest / Jest + Supertest
Security	Helmet, rate limiting, input validation
Deployment	Vercel + Render / suitable Node hosting
3. Backend modules you should develop
I recommend six modules.

1. CIN Validation Module
- Check 21-character structure.
- Extract listing indicator.
- Extract industry code.
- Identify state code.
- Extract incorporation year.
- Identify company category.
- Explain invalid sections.
2. LLPIN Validation Module
- Validate LLPIN structure.
- Check permitted characters.
- Identify invalid length and format.
- Return exact validation errors.
3. Company Information Module
- Retrieve company information from a reliable data source.
- Show registered company details where available.
- Distinguish unavailable data from invalid identifiers.
- Determine listed/unlisted status using verified data.
4. Bulk Processing Module
- Accept multiple CINs and LLPINs.
- Validate each separately.
- Handle duplicate entries.
- Handle large input lists safely.
5. History Module
- Store previous validation requests.
- Show previous results.
- Allow users to view recent checks.
6. Export Module
- Generate CSV reports.
- Include validation status and error details.
- Include company information only when verified.
4. API endpoints
Your backend should expose these APIs:
Method	Endpoint	Purpose
POST	/api/validate/cin	Validate one CIN
POST	/api/validate/llpin	Validate one LLPIN
POST	/api/validate/bulk	Validate multiple identifiers
GET	/api/company/:cin	Retrieve company information
GET	/api/history	Retrieve previous checks
GET	/api/health	Check backend status
Example request:
{
  "identifiers": [
    "L17110MH1973PLC019786",
    "AAA-1234",
    "INVALID123"
  ]
}
Example response:
{
  "success": true,
  "summary": {
    "total": 3,
    "valid": 2,
    "invalid": 1
  },
  "results": [
    {
      "identifier": "L17110MH1973PLC019786",
      "entityType": "COMPANY",
      "valid": true,
      "state": "Maharashtra",
      "year": 1973,
      "listingIndicator": "Listed",
      "companyType": "Public"
    },
    {
      "identifier": "INVALID123",
      "entityType": "UNKNOWN",
      "valid": false,
      "errors": ["Invalid identifier format"]
    }
  ]
}
This is an illustrative response schema; production results must follow verified rules and must not infer official registration or listing status from format alone.
5. Multi-agent development team with backend responsibilities
Now your five agents can divide the work properly.
Agent	Main responsibility
Planner	Full-stack architecture, database schema, API planning
Coder	React frontend and Node.js backend
Tester	API testing, integration testing, edge cases
Reviewer	Code quality, performance, architecture
Security	API security, MongoDB security, XSS, rate limiting
I would also assign ownership:
- Planner: requirements and architecture documents.
- Coder: source code.
- Tester: test files and test reports.
- Reviewer: review reports.
- Security: security reports.
The Coder should be the only agent modifying production code unless changes are explicitly coordinated.
6. Recommended folder structure
cincheck/
│
├── frontend/
│   ├── src/
│   │   ├── components/
│   │   ├── pages/
│   │   ├── services/
│   │   └── App.jsx
│   └── package.json
│
├── backend/
│   ├── src/
│   │   ├── config/
│   │   ├── controllers/
│   │   ├── routes/
│   │   ├── services/
│   │   ├── validators/
│   │   ├── middleware/
│   │   └── app.js
│   ├── tests/
│   └── server.js
│
├── ai-chats/
├── README.md
└── .gitignore
7. One important architectural decision
Don't make MongoDB responsible for validating CINs.

The validation engine should work independently of the database.
- Validation engine: checks whether the identifier follows the correct format.
- MongoDB: stores validation history and cached verified company data, if needed.
- External data provider: supplies official registration and listing information.
This separation makes your architecture cleaner and easier to test.
My recommendation
Recommended architecture
React + Node.js + Express + MongoDB + Multi-Agent AI Workflow

This is a strong project for demonstrating your MERN stack knowledge.

One caution: the assignment is estimated at three hours. Prioritize bulk validation, correct rules, REST APIs, responsive UI and deployment first. Add persistent history and external company-data integration only if time permits.

Next step: We should first ask the Planner Agent to research the official CIN/LLPIN specifications and prepare the complete frontend, backend, database and API architecture before the Coder starts implementation.

i this we need loging
Yes, we can add Login and Registration, but I recommend making authentication optional rather than forcing users to log in before checking CINs.

For FileSure, a professional SaaS-style application with user accounts and saved validation history could be a good enhancement.
1. Recommended authentication features
CINCheck – User Authentication
dribbble.com
Login page
- Email address
- Password
- Show/hide password
- Forgot password
Registration page
- Full name
- Email address
- Password
- Confirm password
After login
- Personal dashboard
- Previous CIN/LLPIN checks
- Saved validation reports
- Profile and logout
2. Updated application workflow
Open CINCheckUser logged in?Guest CheckerUser DashboardValidate CIN / LLPINView ResultsLogged in?Option to RegisterSave Validation HistoryUser RegistrationNoYesNoYes
3. Updated technology stack
Component	Technology
Frontend	React.js
Backend	Node.js + Express
Database	MongoDB
Authentication	JWT + bcrypt
API	REST API
Security	Helmet + rate limiting
Deployment	Vercel + Render
4. Additional backend APIs
Method	Endpoint	Purpose
POST	/api/auth/register	Create account
POST	/api/auth/login	Login
POST	/api/auth/logout	Logout
GET	/api/auth/profile	User profile
POST	/api/validate/bulk	Bulk validation
GET	/api/history	User's validation history
DELETE	/api/history/:id	Delete saved history
Use hashed passwords, secure session handling, authorization checks and ownership checks for history records.
5. Updated multi-agent responsibilities
- Planner: Plan authentication, database schema and APIs.
- Coder: Implement login, registration, dashboard and backend.
- Tester: Test registration, login, logout and protected routes.
- Reviewer: Review authentication flow and user experience.
- Security: Check password storage, token handling, authorization and session security.
6. My recommendation
I would implement these three access levels:
User	Access
Guest	Check CIN/LLPIN without registration
Registered user	Check identifiers and save history
Admin	Manage users and application data, if needed
Don't make admin functionality a priority for this three-hour assignment.

One question: Do you want the website to allow users to check CINs without login, or should login be compulsory before using the checker?

My recommendation is guest access + optional login, because it lets first-time visitors use the main feature immediately.

give structure
Here is the recommended complete project structure for CINCheck, including frontend, backend, MongoDB, authentication, five AI agents, testing and security.
1. Overall project architecture
Frontend – React + Tailwind CSS
Home · Login · Register · Dashboard · CIN Checker · History
REST API
Backend – Node.js + Express.js
Routes · Controllers · Services · Middleware
Validation Engine
CIN / LLPIN
Authentication
JWT / bcrypt
Company Service
Verified data lookup
History Service
Saved user checks
MongoDB Database
Users · Validation History · Company Records
2. Complete folder structure
Use this structure in Cursor or VS Code.

cincheck/
│
├── frontend/
│   ├── public/
│   │   └── logo.svg
│   │
│   ├── src/
│   │   ├── assets/
│   │   │
│   │   ├── components/
│   │   │   ├── Navbar.jsx
│   │   │   ├── Footer.jsx
│   │   │   ├── Sidebar.jsx
│   │   │   ├── CINInput.jsx
│   │   │   ├── LLPINInput.jsx
│   │   │   ├── ResultsTable.jsx
│   │   │   ├── SummaryCards.jsx
│   │   │   └── ProtectedRoute.jsx
│   │   │
│   │   ├── pages/
│   │   │   ├── Home.jsx
│   │   │   ├── Login.jsx
│   │   │   ├── Register.jsx
│   │   │   ├── Dashboard.jsx
│   │   │   ├── Checker.jsx
│   │   │   ├── History.jsx
│   │   │   └── Profile.jsx
│   │   │
│   │   ├── services/
│   │   │   ├── authService.js
│   │   │   ├── validationService.js
│   │   │   └── historyService.js
│   │   │
│   │   ├── context/
│   │   │   └── AuthContext.jsx
│   │   │
│   │   ├── hooks/
│   │   │   └── useAuth.js
│   │   │
│   │   ├── App.jsx
│   │   ├── main.jsx
│   │   └── index.css
│   │
│   ├── .env.example
│   └── package.json
│
├── backend/
│   ├── src/
│   │   ├── config/
│   │   │   └── database.js
│   │   │
│   │   ├── models/
│   │   │   ├── User.js
│   │   │   ├── ValidationHistory.js
│   │   │   └── Company.js
│   │   │
│   │   ├── routes/
│   │   │   ├── authRoutes.js
│   │   │   ├── validationRoutes.js
│   │   │   ├── historyRoutes.js
│   │   │   └── companyRoutes.js
│   │   │
│   │   ├── controllers/
│   │   │   ├── authController.js
│   │   │   ├── validationController.js
│   │   │   └── historyController.js
│   │   │
│   │   ├── services/
│   │   │   ├── authService.js
│   │   │   ├── cinService.js
│   │   │   ├── llpinService.js
│   │   │   ├── companyService.js
│   │   │   └── exportService.js
│   │   │
│   │   ├── validators/
│   │   │   ├── cinValidator.js
│   │   │   ├── llpinValidator.js
│   │   │   └── stateCodes.js
│   │   │
│   │   ├── middleware/
│   │   │   ├── authMiddleware.js
│   │   │   ├── errorMiddleware.js
│   │   │   └── rateLimiter.js
│   │   │
│   │   ├── utils/
│   │   │   └── generateToken.js
│   │   │
│   │   ├── app.js
│   │   └── server.js
│   │
│   ├── tests/
│   │   ├── auth.test.js
│   │   ├── cin.test.js
│   │   ├── llpin.test.js
│   │   └── api.test.js
│   │
│   ├── .env.example
│   └── package.json
│
├── ai-chats/
│   ├── planner.md
│   ├── coder.md
│   ├── tester.md
│   ├── reviewer.md
│   └── security.md
│
├── docs/
│   ├── architecture.md
│   ├── api-documentation.md
│   └── testing-report.md
│
├── README.md
└── .gitignore

3. Website pages and user flow
I recommend these seven pages:
1. Home page
Public
Product introduction, features, sample checker and login/register links.
2. Login
Public
Email and password authentication.
3. Registration
Public
Name, email, password and account creation.
4. Dashboard
Protected
Total checks, valid numbers, invalid numbers and recent activity.
5. CIN/LLPIN Checker
Public or protected
Bulk input, validation, detailed errors and CSV export.
6. History
Protected
Previous validation records for the logged-in user.
7. Profile
Protected
User details, account settings and logout.
4. MongoDB database structure
Start with three collections.
Collection	Important fields
Users	name, email, passwordHash, createdAt
ValidationHistory	userId, identifiers, results, createdAt
Companies	CIN, companyName, state, incorporationYear, source, lastVerifiedAt
The Companies collection should only contain records obtained from a reliable source. Don't store invented company information.
5. API structure
Authentication APIs
POST /api/auth/register
POST /api/auth/login
POST /api/auth/logout
GET  /api/auth/profile
Validation APIs
POST /api/validate/cin
POST /api/validate/llpin
POST /api/validate/bulk
History APIs
GET    /api/history
GET    /api/history/:id
DELETE /api/history/:id
Company APIs
GET /api/company/:cin
6. Five-agent work allocation
Agent	Work assigned
Planner	Architecture, requirements, schema, API contracts
Coder	Frontend, backend, authentication and database
Tester	Unit, API and integration testing
Reviewer	Architecture, UI, performance and code quality
Security	Authentication, authorization, XSS, rate limits and data protection
The Planner should define file ownership and interfaces before development begins. Tester, Reviewer and Security should report findings; Coder implements approved fixes.
7. Development order
For your assignment, follow this order:
1. Project setup
   
   React + Vite frontend, Express backend and MongoDB connection.
2. CIN and LLPIN validation engine
   
   Research and implement accurate format rules.
3. Backend REST APIs
   
   Single and bulk validation endpoints.
4. Frontend development
   
   Landing page, checker, results and responsive dashboard.
5. Authentication
   
   Registration, login, secure sessions and protected history.
6. Testing and security
   
   Automated tests, bug fixes and security review.
7. Deployment
   
   GitHub + Vercel frontend + backend hosting + MongoDB Atlas.
My advice: Build the checker first, then authentication and history. Don't let login become the main feature—the CIN/LLPIN checker is the actual assignment.

This structure gives you a complete MERN-stack application while keeping the core validation engine independent and testable.

for this project we need log in or not if we dont add loging section
No, login is NOT compulsory for this FileSure assignment. I actually recommend building the application without login initially.
Why you don't need login
The assignment specifically asks users to:
- Paste multiple CINs and LLPINs.
- Validate their formats.
- View company information.
- Identify errors.
- Get results quickly.
It does not mention user registration, login, authentication or account management.
Recommended application structure
CINCheck
No login required
leganapp.com
Website pages
1. Home page
2. CIN/LLPIN Checker
3. Validation Results
4. About / How it works
5. Contact / Help
   
   Backend
- Node.js + Express.js
- CIN validation service
- LLPIN validation service
- Bulk validation API
- Company information lookup service
- CSV export service
  
  Database (optional)
- MongoDB for cached verified company records, if needed.
- No Users collection required.
- No authentication required.
Login vs No Login
Criteria	With login	Without login
Development time	More	Less
Backend complexity	Higher	Lower
User experience	More steps	Immediate access
Assignment requirements	Not necessary	Fully suitable
Security workload	Higher	Lower
My final recommendation
Choose this
 Build without login.

Use this architecture:

React.js + Node.js + Express.js + MongoDB (optional) + REST APIs.

Keep the application open to everyone. Users should be able to check CINs and LLPINs immediately without creating an account.

This saves development time so you can focus on what FileSure actually evaluates: AI steering, architecture, functionality, presentation and design.

You can always add login in a future version if the product requires saved user accounts.

what this project work for
The CINCheck project is designed to help people quickly validate and understand Indian company and LLP registration identification numbers.

In simple words, it works like a company identification number decoder and validator.
1. What problem does this project solve?
In India, every registered company has a CIN (Corporate Identity Number), and every LLP has an LLPIN (Limited Liability Partnership Identification Number).

For example:
- CIN: L17110MH1973PLC019786
- LLPIN: AAA-1234
A CA, lawyer, accountant or business owner may need to check multiple identification numbers.

Instead of manually examining each number, they can paste all of them into your website and get results immediately.
2. How does your project work?
CINCheck – Working process
1. User enters identification numbers
   L17110MH1973PLC019786
   
   AAA-1234
   
   INVALID123
2. Frontend sends data to backend
   
   React sends the numbers to your Node.js/Express REST API.
3. Backend validates the numbers
   
   The CIN validator and LLPIN validator check the respective formats and extract available information.
4. Backend processes the results
   
   Identifies the entity type, state, incorporation year, company classification and validation errors.
5. Website displays results
   
   The user gets a structured table with valid and invalid statuses, explanations and export options.
3. What information will it provide?
For a CIN, your application should decode the following:
Information	Example
Entity type	Company
Listing indicator	Listed indicator (L)
Industry code	17110
State	Maharashtra (MH)
Incorporation year	1973
Company category	Public limited (PLC)
Registration number	019786
Format status	Valid format
For an LLPIN, it checks its separate structure and reports whether the format is valid.

For both, the application explains exactly what is incorrect if validation fails.

Important: Format validity does not confirm that a company actually exists or is currently active. For verified registration details, directors, financials and actual listing status, you need reliable MCA or other authoritative data sources.
4. Who will use this application?
Chartered Accountants (CAs)

Validate company identification numbers while preparing financial and compliance documents.
Lawyers

Check company identification details for legal documentation.
Business owners

Understand company registration identifiers.
Financial analysts

Process and validate bulk company identification lists.
5. What is the actual benefit?
Imagine a CA receives 100 company CINs.

Without CINCheck:
- Checks each number manually.
- Identifies state and year separately.
- Finds formatting mistakes individually.
- Takes more time.
With CINCheck:
- Pastes all 100 numbers.
- Clicks Validate.
- Gets results in one table.
- Filters valid and invalid entries.
- Downloads a CSV report.
6. What makes your project valuable?
Your application combines four important capabilities:
1. Validation: Checks whether CIN/LLPIN follows the correct format.
2. Decoding: Explains what each section of the identifier means.
3. Bulk processing: Checks multiple identifiers together.
4. Reporting: Displays and exports structured results.
In one sentence for your FileSure interview:

"My project, CINCheck, is a full-stack web application that helps CAs, lawyers and business owners validate and decode multiple Indian company CINs and LLPINs in bulk, identify formatting errors, understand company identification details and export validation reports."

This is the core purpose of the project. You are building a practical business utility, not just a registration-number calculator.