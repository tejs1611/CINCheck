The task: build a CIN checker
Every Indian company has a 21-character Corporate Identity Number (CIN), for example L17110MH1973PLC019786. Every LLP has an LLPIN, for example AAA-1234. Build a web page where someone pastes a list of CINs and LLPINs, one per line, and gets back what each one means:

Valid or not (and if not, exactly what is wrong)
Company or LLP
Listed or unlisted
State
Year of incorporation
Company type (public, private, one-person company, government company, …)

Research the CIN format yourself. Then put the page online on any free host (GitHub Pages, Vercel, Netlify,

Deciding where to host the page.

I'll research the CIN and LLPIN formats first, then build and test the checker and get it online. Your message cuts off after "Netlify," so if more requirements were meant to follow, send them and I'll fold them in.

I built the checker and put it online as the artifact "CIN and LLPIN checker". It's private until you open its Share menu and allow public access.

If you want it on GitHub Pages or Netlify instead, index.html is the whole site. I don't have access to your accounts there, so that upload is yours to do:

Netlify: drag the file onto app.netlify.com/drop while signed in.
GitHub Pages: add it to a public repository, then under Settings → Pages deploy from the main branch.

For each line it shows the fields you listed, or says exactly which characters are wrong and why. You can also filter to problem lines and copy the results as CSV. The validation logic passed 29 test cases, and I looked at the page at desktop and phone widths. I couldn't confirm one-click CSV copying in my test browser, which fell back to a box you copy from by hand.

What the research turned up that affects results:

New 2026 codes: DC, MR, ME, UW and WR came in with new Registrar offices on 16 February 2026. A checker using an older state list would reject real new companies, including Nagpur's ME.
Chhattisgarh is CT: the page rejects CG and suggests CT.
FLC is disputed: many guides call it "financial lease company". I read it as a public subsidiary of a foreign company, which fits MCA's company categories better.
LLPINs carry very little: they hold no state, year or type, so the page says so instead of guessing.
"Valid" means well formed: it doesn't prove the company exists. Check that on the MCA portal.

The codes come from public guides and company records, not an official MCA master list. Your message also stopped at "Netlify,", so send the rest if there were more requirements.

Sources:

Falcon eBiz: CIN format and state codes
TaxGuru: new Registrar offices
IncorpX: LLPIN format
Real examples of the new codes: ME, UW, DC, MR, WR
Index
Code
·HTML

say who the users are, what you're building, your stack and your time limit

Checking what the user needs before starting.

Users: you didn't say, so I assumed people who handle lists of Indian company and LLP numbers, such as CAs, company secretaries, lawyers, and vendor-onboarding or compliance teams.

What I'm building: a web page where you paste CINs and LLPINs, one per line, and each is validated and decoded, with the exact problem shown for bad ones. The first version is built.

Stack: one HTML file with plain JavaScript and CSS, plus Google Fonts. There's no framework, backend or database, and the checking runs in your browser. I tested the logic with Node and the layout with Playwright. It's hosted as an artifact, and index.html can go on GitHub Pages or Netlify.

Time limit: none that I received. Your message cut off at "Netlify,", so if the limit was in the rest, send it to me.

Build only the parser. No UI yet

Extracting the core into a standalone parser module.

I'll pull the parsing logic into a standalone parser.js with no page code, then test it on its own.

parser.js is the parser on its own, with no UI code and no dependencies. It passed the same 29 cases, plus a check for blank and repeated lines.

parse(line) returns valid, errors, warnings, entity, listing, state, year, type, access and industryCode.
parseList(text) does the same for many lines, keeping line numbers and flagging repeats.

It works with require('./parser.js') in Node or a plain <script> tag in a browser. I haven't changed the page I built earlier.

Parser
Code
·JS

give inputs with expected outputs, such as AAA1234 → invalid, suggest AAA-1234.

These are the expected results from parser.js, taking the current year as 2026. Many of the inputs are made up to trigger one rule each.

Valid

Input	Expected output
L17110MH1973PLC019786	Company, listed, Maharashtra, 1973, public limited
AAA-1234	LLP, unlisted; no state or year
 l85110ka1981plc013115,	Valid after trimming spaces and comma and capitalising: listed, Karnataka, 1981, public limited
U62013ME2026PTC475068	Unlisted, Maharashtra (RoC Nagpur), 2026, private limited

Invalid

Input	Expected output
AAA1234	Missing hyphen; suggest AAA-1234
AA-1234	Needs exactly 3 letters before the hyphen
AAA-12345	Needs exactly 4 digits after the hyphen
AAA-0000	Number part 0000 is not used
U72900CG2015PTC001234	CG is not a CIN state code; suggest CT
U7290MH2015PTC123456	20 characters, 1 missing; industry code must be 5 digits
X17110MH1973PLC019786	Character 1 must be L or U
L1711OMH1973PLC019786	Industry code has a letter O where a zero may be meant
L17110MH2099PLC019786	Year is in the future
L17110MH1973ABC019786	ABC is not a known company type
L17110MH1973PLC000000	Registration number cannot be all zeros
L17110 MH1973PLC019786	Contains spaces; suggest L17110MH1973PLC019786
F01234	A foreign company number (FCRN), not a CIN or LLPIN

Valid, with a warning

Input	Expected output
L72900MH2015PTC123456	Marked listed but the type is private; check it
U62013ME2020PTC123456	ME is issued only since February 2026, so an older year is unusual
AAA-1234 twice in a list	Second line: same number as the first

Don't invent codes or add libraries without asking.

Understood. From here on I'll ask before adding any code or library.

As things stand, parser.js has no libraries, and its state and company type codes all came from the sources I researched, not from an official MCA master list. The page does load web fonts from Google Fonts, which I added without asking. I can remove them and use system fonts if you like. I used Playwright only to check the layout, and it isn't part of what you ship.

"Show the real test output" or "Which source supports this code, and is it official?"

I'll rerun the tests now so you see current output, including each case.

Test output

I reran this just now. node test.js:

29 of 29 passed
list: passed

It also prints one sample result (Reliance's number: valid, listed, Maharashtra, 1973). To show each case, I ran a one-off loop over the same inputs, printing only the first error:

"L17110MH1973PLC019786" -> valid
"AAA-1234" -> valid
"  l85110ka1981plc013115, " -> valid
"U62013ME2026PTC475068" -> valid
"U77309UW2026PTC261411" -> valid
"U63110DC2026PTC473258" -> valid
"U62020MR2026PTC474929" -> valid
"U63999WR2026PTC296876" -> valid
"U49231CT2025PTC019145" -> valid
"U40100LH2021PTC011284" -> valid
"AAB–1234" -> valid
"U72900CG2015PTC001234" -> INVALID: Characters 7 to 8: "CG" is not a state code used in CINs. Did you mean CT (Chhattisgarh)?
"U7290MH2015PTC123456" -> INVALID: A CIN has 21 characters. This has 20 (1 missing).
"X17110MH1973PLC019786" -> INVALID: Character 1 must be L (listed) or U (unlisted). Found "X".
"L1711OMH1973PLC019786" -> INVALID: Characters 2 to 6 (industry code) must be 5 digits. Found "1711O". Check for the letter O typed instead of zero.
"L17110MH2099PLC019786" -> INVALID: Characters 9 to 12 (year) must be a year from 1850 to 2026. Found "2099".
"L17110MH1973ABC019786" -> INVALID: Characters 13 to 15: "ABC" is not a known company type code (PTC, PLC, OPC, FTC, FLC, GOI, SGC, NPL, GAP, GAT, ULL, ULT).
"L17110MH1973PLC000000" -> INVALID: Characters 16 to 21 (registration number) must be 6 digits, not all zero. Found "000000".
"L17110MH1973PLC0197861" -> INVALID: A CIN has 21 characters. This has 22 (1 too many).
"AAB1234" -> INVALID: Missing hyphen. Write it as AAB-1234.
"AA-1234" -> INVALID: Before the hyphen there must be exactly 3 letters. Found "AA".
"AAA-12345" -> INVALID: After the hyphen there must be exactly 4 digits. Found "12345".
"AAA-0000" -> INVALID: The number part is 0000. LLPIN numbering does not use it.
"F01234" -> INVALID: This looks like an FCRN, the number of a foreign company. It is neither a CIN nor an LLPIN.
"123456" -> INVALID: Only digits. A CIN starts with L or U, and an LLPIN starts with three letters.
"L17110 MH1973PLC019786" -> INVALID: Contains spaces. Remove them: L17110MH1973PLC019786.
"hello world!" -> INVALID: Contains spaces. Remove them.
"ABCDEFGHIJKL" -> INVALID: A CIN has 21 characters. This has 12 (9 missing).
"-" -> INVALID: Before the hyphen there must be exactly 3 letters. Found "".

Sources for the codes

I took "this code" to mean the codes in the parser. I found no official MCA list that defines them.

Codes	Support	Official?
State codes and the 12 company types	Falcon eBiz guide	No, a private company's guide
ME, UW, DC, MR, WR	The same guide, plus one company listing for each on private database sites	No
FTC	A list on a DPIIT-related gov.in site shows FTC numbers marked as foreign subsidiaries	Government-hosted examples, not a definition
FLC	The guide says public foreign subsidiary; other sites say financial lease company	No, and disputed

Some rules also have no source that I checked. Rejecting AAA-0000, the earliest year of 1850, and the warning for One Person Companies before 2014 are my own judgement. If you want only sourced rules, I can remove the first two or turn them into warnings, and check the 2014 date.

input, expected result, actual result. Avoid "it's not working, fix it".

Here is that format, using actual results from the run above.

Input	Expected result	Actual result
L17110MH1973PLC019786	Valid	Valid
AAA1234 style: AAB1234	Invalid, suggest AAB-1234	Invalid: "Missing hyphen. Write it as AAB-1234."
U72900CG2015PTC001234	Invalid, suggest CT	Invalid: CG is not a CIN state code, suggests CT
U7290MH2015PTC123456	Invalid, 1 character missing	Invalid: 20 characters, 1 missing
L17110 MH1973PLC019786	Invalid, contains spaces	Invalid: contains spaces, suggests the joined number
F01234	Invalid, identify as FCRN	Invalid: identified as a foreign company number

All 29 test cases matched their expected result, so I have no failure to report. The tests only show that the parser follows its own rules, not that those rules match MCA's.

If you find a wrong result, send it the same way, for example: input <the number>, expected "valid, Gujarat", actual "invalid: unknown state code". If you know where the expected answer comes from, such as the MCA portal or a certificate of incorporation, include that too.

This rejects a new registrar code with an old year. A company that moved could have that. Recheck it.

Checking the warning behaviour for the date code.

I'll run that case against the current parser.

It doesn't reject it. All five new codes (DC, MR, ME, UW, WR) with the year 2015 come back valid with no errors, only a warning. This is the actual output for one:

Input	Expected result	Actual result
U62013ME2015PTC123456	Valid, since the company may have moved	Valid, with the warning "Code ME has been issued since February 2026. An older year is unusual, so confirm this number."

You're right about the move, though, and the warning doesn't mention it, so it can read like a fault. If you agree, I'd change it to: "Code ME dates from February 2026. With an earlier year, this is expected only if the CIN was reissued, for example after a registered office move."

I haven't changed any code.

try your phone, 1,001 lines, a broken CSV and pasted junk, then report what you find.

I don't have a physical phone, so I'll emulate one in a headless browser and run all the inputs against the page and the parser, without changing either.

I found one layout bug and weak handling of CSV input. This was an emulated phone-width screen (390 px) in headless Chromium, not a real phone, and I haven't changed any code.

Input	Expected	Actual
1,001 lines	All checked, no freeze	1,001 checked: 668 valid, 333 not valid, in about 0.14 s here. A real phone will be slower
AAA- followed by 5,000 nines	Error wraps on screen	Bug: the page becomes 46,579 px wide and scrolls sideways
CSV row Reliance,L17110MH1973PLC019786,Mumbai	Find the CIN, or say to paste one number per line	Weak: "not valid", with a confusing stack of errors about commas and length
1. AAA-1234 or CIN: L17110…	Ideally, read the number	Weak: not valid
Unbalanced quote "L17110…	Accept, or flag the broken quote	Valid, with the quote silently removed
HTML and spreadsheet-formula junk	Shown as text, nothing runs	Not valid, and the HTML didn't run
Emoji, control characters, look-alike letters (full-width Ｌ, Cyrillic М)	Not valid	Not valid
AAA-1234 with invisible or non-breaking spaces	Valid	Valid

With 1,001 lines the page is about 245,000 px tall, so "Problems only" is the practical way to read it. It still lists all 333 bad lines. I didn't test whether "Copy as CSV" reaches a real phone's clipboard, though it did build 1,002 rows (header included).

What I'd fix, if you agree:

Wrap long text in error messages, which should stop the sideways scrolling. This is a one-line style change.
For a line containing commas, tabs or semicolons, show one clear message: "Paste one number per line."

Picking the CIN out of a CSV row would be a new feature, so I'd only add it if you want it. To check your own phone, open the artifact there and paste a long list.

check real CINs on the MCA portal and tell the agent what you found.

The MCA's company lookup is an interactive page. I'll see what I can reach, and also look for CINs in documents published on MCA's own site.

I couldn't check any CIN on the MCA portal. It returned an error for the company lookup and for three MCA PDFs listing CINs, and the other portal address I tried wasn't one I was allowed to open. So nothing here is verified against MCA.

These are worth looking up on mca.gov.in. "Parser says" is what my code reads from the number, not an MCA record.

CIN	Parser says	MCA says
L17110MH1973PLC019786	Listed, Maharashtra, 1973, public	not checked
L85110KA1981PLC013115	Listed, Karnataka, 1981, public	not checked
U62013ME2026PTC475068	Unlisted, Nagpur, 2026, private	not checked
U77309UW2026PTC261411	Unlisted, UP-II (Noida), 2026, private	not checked
U63999WR2026PTC296876	Unlisted, Kolkata-II, 2026, private	not checked

For each, compare the company name, listing status, registrar, incorporation date and company class. Then send me any mismatch as input, expected and actual. An FLC company would be especially useful, since that code's meaning is disputed.

Pages I tried or found:

MCA company master data lookup for the first CIN
MCA NBFC company list
MCA Section 25 company list
MCA company list from its defaulters section

we can used planner agent , coder agent tester, reviwer agent , security agent for our project

Yes. The first version is built, so I'll start with the tester, reviewer and security agents, all report-only. The planner and coder come in once you've approved which fixes to make.

The tester, reviewer and security agents found one serious bug: the checker can call a wrong number valid. ııı-1234 (dotless i) is silently turned into III-1234 and passed. I reran that and the main examples below myself. No project files were changed.

Priority	Input	Expected	Actual
1. Wrong result	ııı-1234 or ſſſ-1234	Invalid	Valid
2. Freeze	A line with 80,000 commas between two letters	Quick rejection	About 10 s in the parser
3. False rejection	AAA-1234. or "AAA-1234" ,	Accept, or name only the stray character	Also claims the 4 digits are wrong
4. Hidden character	AAA-1234 plus an invisible mark	Accept, or name the mark	Invalid, naming a character you can't see
5. Unclear	LLPIN: AAA-1234	"Remove the label"	Treated as a company with 8 characters missing
6. CSV export (security agent's finding)	A tab or ; followed by =formula	Made harmless	Can become a formula if the spreadsheet splits on that character

The earlier sideways scroll and confusing CSV row errors are still open too.

The reviewer also noted that the page carries its own copy of the parser, and that test.js reports success to the system even when a case fails. The security agent found no way for pasted text to run as script, and no code that sends it anywhere.

Plan for the coder, if you approve

Fix items 1 to 4 and 6, plus the sideways scroll.
Show one "paste only the number, one per line" message for labels and CSV rows.
Build the page from parser.js, so there's only one copy.
Add tests for each fix, and make a failing test fail the run.
Send the result back to the tester and reviewer.

This adds no codes or libraries. The artifact would be updated with the fixes. Shall I go ahead?

planner agent , coder agent tester, reviwer agent , security agent 
give me

Here are prompts for the five agents, ready to copy. Put the shared rules at the top of each one.

Shared rules

Project: a web page that checks pasted Indian CINs and LLPINs, one per line.
Show: valid or not (and exactly why), company or LLP, listed or unlisted,
state, year of incorporation, company type.
Stack: plain HTML, CSS and JavaScript.
Do not invent codes or add libraries without asking.
Report problems as: input, expected result, actual result.

1. Planner

You are the planner. Read the code and the open bugs. Write a short plan:
tasks in priority order, files to change, and how each task will be tested.
Put wrong results first. Do not write code. Stop and wait for approval.

2. Coder

You are the coder. Implement only the approved plan. Keep one copy of the
parser in parser.js and build the page from it. Add a test for each fix.
List every file you changed.

3. Tester

You are the tester. Do not change project files. Run the tests, then try
edge cases: 1,001 lines, broken CSV, pasted junk, hidden characters,
look-alike letters and a phone-width screen. Show the real output.

4. Reviewer

You are the reviewer. Do not change project files. Check the changes for
bugs, unclear error messages, duplicated logic, missing tests and rules
with no cited source. Rank findings by importance, with file and line.

5. Security

You are the security reviewer. Do not change project files. Check for
script injection, CSV formula injection, data leaving the browser and
freezes on huge input. Report severity and evidence.

Order: planner → your approval → coder → tester, reviewer and security together → coder fixes what they find.

The fixes I listed earlier are still waiting for your go-ahead. Reply "go" and I'll start with the planner.


