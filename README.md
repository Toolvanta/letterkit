# Office Letter Generator (letterkit.netlify.app)

Office Letter Generator writes the everyday letters that offices, schools and banks in Pakistan and the Gulf still ask for on paper: experience letters, salary certificates, leave applications, NOCs, resignations and warnings. It is for HR officers in small companies, employees who have to draft their own letter for a manager to sign, and parents writing to a school principal. This README is the build prompt: an agent given only this file should be able to finish the site to the standard below.

## 1. Project at a glance

| Item | Value |
|---|---|
| Folder | `.` (repo root) |
| Live URL | https://letterkit.netlify.app |
| Category | B. PDF & Documents |
| Sister projects | PDF Studio (pdfweave), Docs Kit (fileconvertlab, folder `fileconvertly`), Business Document Maker (dockit), Printables (printkit) |
| Local dev port | 4191 (`npm run dev`, then http://localhost:4191) |
| Tools ready | 0 of 11 (all coming soon; the live site shows the shared coming-soon page) |
| Audience 1: HR and admin staff | The one person in a 10 to 80 person company in Lahore, Karachi, Dubai or Riyadh who also handles payroll and has no letter templates beyond an old Word file with the previous owner's name in it |
| Audience 2: employees | Someone leaving a job who needs an experience letter drafted for their manager to sign, or a salary certificate for a car loan, a tenancy contract or a Schengen visa file |
| Audience 3: students and parents | A parent writing a leave application to the principal, or a student who needs a character certificate drafted for the school office |
| Audience 4: account holders | Bank customers writing to the branch manager to close an account, block a card or ask for a statement, and consumers complaining to an electricity, gas or internet company |
| One-line promise | A correct, properly formatted letter on your own letterhead in under two minutes, printed or saved as PDF or Word, without your details leaving the browser |

## 2. Prompt for the AI agent

You are building Office Letter Generator, a static website of 11 letter tools at letterkit.netlify.app. Each tool turns a short form into a finished, printable letter: experience letters, salary certificates, leave applications, complaint letters, resignations, offer letters, NOCs, character certificates, letters to a bank manager, relieving or transfer letters and warning letters.

Your users are HR and admin staff in small companies in Pakistan and the Gulf, employees drafting a letter for someone else to sign, parents writing to schools, and bank customers. They are not writers. They want the letter to look like it came from a proper office: the right salutation, a reference number, the date in a sensible format, a signature block, the company letterhead and nothing embarrassing such as "Dear Sir/Madam" left in by mistake. Many need the same letter in Urdu or in English and Arabic side by side.

The standard to beat is the free template sites that offer a Word file to download and edit by hand, and the AI letter writers that produce long, flowery text no HR manager would sign. Beat them with structured forms, a live A4 preview that updates as you type, letters that are short and correct, validation of the details that get letters rejected (dates in the wrong order, a CNIC with a missing digit, an IBAN with a bad checksum, amounts in words that do not match the figures) and clean output to print, PDF and DOCX.

Hard constraints:

- Browser only. No server, no uploads, no database, no paid API, no AI text generation. Letter text comes from hand-written templates with merge fields.
- Next.js static export (`output: "export"`). Page shells, intros, steps and FAQs render at build time; the form and preview are client components.
- English plus 10 languages (es, pt, fr, de, ru, ar, ur, hi, id, zh) for the interface, as in section 6. Letter templates ship first in English, Urdu and Arabic.
- The identity in section 5: Lustria and Noto Serif, brand colour #6B4E3D, the studio layout and the wax seal detail. Do not reuse another project's look.
- Technical SEO from section 7 and on-page SEO from section 8, including JSON-LD and hreflang.
- The quality bar in section 9: no AI-sounding copy, no em or en dashes, typed code, tests for every formatter and validator.

Order of work: first build the shared letter engine in `lib/` (template model, merge fields, date and number formatting, amount in words, validators, print stylesheet, PDF and DOCX export) with unit tests. Then build the experience letter on `/` end to end, including letterhead and preview, and set `ready: true`. Then salary certificate, leave application and resignation letter, then the rest in the build order in section 3. Add locales after the first four tools are finished in English. Finish with the logo files, OG images and Lighthouse checks.

## 3. Tools and features

| Tool | Route | Status | Priority |
|---|---|---|---|
| Experience letter generator | `/` | Coming soon | P1 |
| Salary certificate generator | `/salary-certificate-generator/` | Coming soon | P1 |
| Leave application generator | `/leave-application-generator/` | Coming soon | P1 |
| Resignation letter generator | `/resignation-letter-generator/` | Coming soon | P1 |
| NOC letter generator | `/noc-letter-generator/` | Coming soon | P2 |
| Bank application templates | `/bank-application-templates/` | Coming soon | P2 |
| Complaint letter generator | `/complaint-letter-generator/` | Coming soon | P2 |
| Offer letter generator | `/offer-letter-generator/` | Coming soon | P2 |
| Character certificate template | `/character-certificate-template/` | Coming soon | P3 |
| Transfer/relieving letter generator | `/transfer-relieving-letter-generator/` | Coming soon | P3 |
| Warning letter generator | `/warning-letter-generator/` | Coming soon | P3 |

No tool is finished yet. Every app route is a placeholder that renders the shared `ToolPage` with a "Coming soon" line, so every tool below needs a full build.

### Shared letter engine (used by every tool)

Build this once in `lib/letter/` before any tool.

- **Template model.** A letter is an ordered list of blocks: letterhead, reference and date line, addressee, subject, salutation, body paragraphs, optional table (salary breakdown, leave dates), closing, signature block, enclosures and copy-to list. Each template is a typed object per language with merge fields such as `{employeeName}` and conditional paragraphs (`when: (d) => d.employmentType === "contract"`). Template text is written by hand and reviewed, never generated.
- **Letterhead.** Company name, address lines, phone, email, website, NTN or trade licence number (optional, free text), and a logo image picked from disk. The logo is read with `FileReader` as a data URL, scaled to at most 600 px wide in a canvas, and kept in `localStorage` only if the user ticks "Remember letterhead on this device". Three letterhead layouts: logo left, logo centred, text only.
- **Paper.** A4 (210 x 297 mm, default) or US Letter, margins 20 to 30 mm (default 25), "Leave space for printed letterhead" option that adds a top gap of 30 to 60 mm for pre-printed company paper.
- **Dates.** Date formats: `12 March 2026` (default), `12/03/2026`, `March 12, 2026`, and an optional Hijri date line using `Intl.DateTimeFormat` with the `islamic-umalqura` calendar, labelled as approximate because the official Pakistani and Saudi calendars depend on moon sighting.
- **Reference numbers.** Pattern with tokens `{YYYY}`, `{MM}`, `{SEQ}` and a prefix, for example `HR/EXP/2026/014`. The sequence counter lives in `localStorage` per tool and can be edited.
- **Amount in words.** English in the international system ("One hundred twenty thousand") and the South Asian system ("One lakh twenty thousand"), Urdu, and Arabic, with the currency name and "only" suffix. PKR defaults to the South Asian system, Gulf currencies to the international system. Fractions: paisa, fils and halala.
- **Validators.** Pakistani CNIC (13 digits, shown as 12345-1234567-1), UAE Emirates ID (15 digits starting 784, shown as 784-YYYY-NNNNNNN-N), Saudi Iqama or national ID (10 digits), IBAN with the ISO 13616 mod 97 check and country length (PK 24, AE 23, SA 24, QA 29, BH 22, KW 30, OM 23), date order (joining before leaving, start before end), and required fields. Any check digit rule beyond IBAN must be verified against the issuing authority's published rule before launch; if it cannot be verified, validate length and format only.
- **Output.** Live preview of the page at true proportions; Print with a dedicated print stylesheet (no site chrome, exact margins); Download PDF generated in the browser with `pdf-lib` loaded on demand for Latin-script letters, and the browser print dialog for Urdu and Arabic, because pdf-lib does not shape Arabic script; Download DOCX built as a minimal WordprocessingML package with `fflate` (already used by `shared/core/zip.ts`); Copy as plain text for email.
- **Signature block.** Name, designation, department, optional signature image (drawn on a canvas pad or picked from disk), optional stamp placeholder circle "Company stamp" for offices that stamp by hand.
- **Privacy.** Everything stays in the browser. Drafts are saved in `localStorage` under `letterkit:<tool>:draft`. Identity numbers (CNIC, Emirates ID, Iqama, IBAN, account numbers) are never written to storage unless the user ticks "Remember ID numbers too", which is off by default.

### Experience letter generator

Route `/`. The flagship. An employer letter confirming that a person worked at the company, in which role and for how long.

- **Default flow:** the form opens with a filled example (Ayesha Khan, Accounts Officer, Gulberg Traders, Lahore, 1 March 2022 to 31 January 2026). Changing any field updates the preview; Download PDF works straight away.
- **Inputs and controls:**
  - Letterhead (shared block above).
  - Employee name, father's or husband's name (optional, common in Pakistani letters), gender (for he/she and Mr/Ms; "Prefer not to use pronouns" writes the name instead), CNIC or Emirates ID or passport number (optional).
  - Employee ID (optional), designation, department, and an optional "Designations held" list of up to 5 rows with from and to dates, for people who were promoted.
  - Joining date and last working date (date pickers), or "Currently employed" which turns the letter into a "To whom it may concern, currently working" certificate.
  - Employment type: permanent, contract, probation, internship, part-time.
  - Key duties: up to 8 bullets, each up to 140 characters, with suggestions per department (Accounts, Sales, IT, Admin, Teaching, Nursing, Warehouse).
  - Conduct line: choose from "found honest and hard-working", "conduct was satisfactory", or none. A plain factual letter is a valid choice and is the default for contract staff.
  - Reason for leaving: none (default), resigned, contract ended, position closed. Never offers "terminated" as text in an experience letter; that belongs in HR records.
  - Closing wish on or off ("We wish her well in her future career").
  - Signatory name and designation, reference number, letter date (default today).
- **Outputs:** A4 preview; Print; PDF; DOCX; Copy text. The service length is calculated and printed as "3 years and 11 months" in the letter language.
- **Advanced options:** letter language English, Urdu or English plus Arabic side by side (two columns in one page, Arabic on the right, for Gulf employers); salary line on or off with amount and currency; "Addressed to" a specific organisation instead of "To whom it may concern".
- **Validation and edge cases:** last working date before joining date; service under one month (shows "18 days"); dates in the future (allowed for a "will be relieved on" draft, with a notice); missing designation; duty bullets that start with "I" (warns that an experience letter is written by the employer in the third person); a CNIC with 12 digits; a name in all capitals (offers title case, keeps "ul", "bin" and "bint" lower case).
- **Presets and examples:** school teacher in Faisalabad, nurse at a private hospital in Rawalpindi, sales executive in Dubai with an English and Arabic letter, software developer in Karachi, driver with a short duty list.
- **Formula or method:** service length is the calendar difference between the two dates inclusive of the last day, in years, months and days. Wording follows common Pakistani and Gulf HR practice. In the UAE the labour law requires the employer to give a service certificate on request at the end of employment (Federal Decree-Law No. 33 of 2021); quote the article in the page explainer only after checking the official text.
- **Privacy note:** the draft and letterhead stay in the browser; the ID number is not saved unless the user opts in.

**Upgrades for best in class:** batch mode for HR (paste a CSV of 50 leavers and download one ZIP of PDFs, built with `zipBlobs`), a "manager draft" share link that encodes only non-ID fields in the URL hash, and a checklist of documents to attach (relieving letter, final settlement).

### Salary certificate generator

Route `/salary-certificate-generator/`. A certificate stating current salary, usually for a bank loan, credit card, tenancy, visa or embassy file.

- **Default flow:** example filled for an employee in Islamabad with a PKR breakdown; the certificate shows a salary table and the gross in words.
- **Inputs and controls:**
  - Employee name, ID number (CNIC, Emirates ID or Iqama, optional), designation, joining date, employment status (permanent or contract with end date).
  - Purpose: bank loan, credit card, tenancy, visa application (country and embassy name fields appear), school admission, general. Purpose changes the addressee and one sentence, never the figures.
  - Currency: PKR, AED, SAR, QAR, OMR, KWD, BHD, USD. Decimal places follow the currency (KWD, BHD and OMR use 3).
  - Salary components: basic salary, house rent allowance, conveyance or transport, medical, utilities, other (rename the label). Each is a number with a period: monthly (default) or annual.
  - Deductions (optional): income tax, EOBI or social security, provident fund, loan instalment, other.
  - Show: gross only, gross and net, or full breakdown table.
  - Salary account (optional): bank name, IBAN, with a "Salary is transferred to" sentence.
- **Outputs:** certificate with table, gross and net totals, amount in words, and a line "This certificate is issued at the request of the employee without any liability on the part of the company", which is common practice and can be switched off. Print, PDF, DOCX, Copy.
- **Advanced options:** English and Arabic side by side for Gulf banks; Urdu version; annual figures column next to monthly; "Valid for 30 days from issue" line (off by default; banks set their own validity).
- **Validation and edge cases:** negative or zero basic salary; deductions larger than gross; components entered as annual while the period says monthly (a 12x jump compared with the previous value triggers a question); thousands typed with commas or with the Arabic thousands separator (`٬`); Eastern Arabic digits typed in (converted); IBAN checksum fail; amount in words rounding (words match the figure to the paisa or fils).
- **Presets and examples:** bank officer in Lahore applying for a car loan, teacher in Peshawar for a tenancy, accountant in Sharjah for a credit card with an English and Arabic certificate, nurse in Riyadh for a family visit visa.
- **Formula or method:** gross = sum of components; net = gross minus deductions; annual = monthly x 12. No tax is calculated here. If the user wants tax worked out, link to the salary tools on the sister site toolvanta-salarycalc.netlify.app instead of inventing slabs.
- **Privacy note:** salary figures and IBAN never leave the browser. Salary figures are kept in the draft; the IBAN is not saved unless the user opts in.

**Upgrades for best in class:** embassy-specific checklists kept in a dated data file (fields each embassy commonly asks for, with the source link and "last checked" date), and a verification footer with HR phone and email for bank callbacks.

### Leave application generator

Route `/leave-application-generator/`. Applications for leave from school students (written by a parent or the student) and office employees.

- **Default flow:** opens in "School" mode with a two-day sick leave example for a Class 6 student addressed to the principal; one switch moves to "Office" mode.
- **Inputs and controls:**
  - Mode: school or office.
  - School mode: student name, class and section, roll number, school name and city, written by (student or parent, with the parent's name and relation).
  - Office mode: employee name, ID, designation, department, manager's name and title.
  - Leave type: sick, casual, annual, urgent family matter, marriage (own or sibling's), bereavement, Hajj or Umrah, maternity, paternity, exam leave, other (free text).
  - From date and to date, or half day (morning or afternoon) on a single date.
  - Weekend pattern for counting days: Saturday and Sunday (most Pakistani offices), Sunday only (many Pakistani schools), Friday and Saturday (UAE, Saudi Arabia, Qatar, Kuwait, Bahrain, Oman private sector varies), or none. Public holidays can be added as dates.
  - Reason in one or two sentences, with suggested wording per type.
  - Work handover (office mode): colleague name and pending tasks.
  - Contact during leave: phone (optional).
  - Medical certificate attached: yes or no (adds "Enclosure: medical certificate").
- **Outputs:** the application in English or Urdu (the Urdu school format "بخدمت جناب پرنسپل صاحب" is the default when the letter language is Urdu), with the number of leave days written out. Print, PDF, DOCX, Copy for email or WhatsApp (plain text with line breaks).
- **Advanced options:** "Subject" line style (school style "Application for sick leave" or office style "Leave request: 12 to 14 March 2026"); include a leave balance line (days taken and remaining, entered by the user).
- **Validation and edge cases:** end date before start date; leave entirely on weekend days (reports zero working days); half day on a weekend; dates over a year away; maternity leave requested for fewer days than the user entered as company policy (shows a soft notice, no legal claim).
- **Presets and examples:** fever leave for a Grade 3 child in Multan, annual leave for a bank employee in Karachi over Eid, Umrah leave for an office worker in Jeddah, exam leave for a working student in Islamabad.
- **Formula or method:** leave days = calendar days from start to end inclusive minus days that fall on the chosen weekend or on entered holidays; half day counts 0.5. Statutory leave entitlements are not stated by the tool; if the explainer mentions them, cite the official labour law text after verification.
- **Privacy note:** draft saved in `localStorage`; nothing is sent.

**Upgrades for best in class:** a one-tap "Copy for WhatsApp" variant that is short and friendly, and remembering the school and class so a parent can make the next application in three taps.

### Resignation letter generator

Route `/resignation-letter-generator/`. Polite resignation letters with a correct last working day.

- **Default flow:** a short, courteous resignation with one month's notice, last working day calculated from today.
- **Inputs and controls:**
  - Employee name, designation, department, manager name and title, company name.
  - Resignation date (default today) and notice period as days, weeks or months (default 1 month), or a fixed last working day.
  - Tone: brief and formal (default), warm and thankful, or neutral (for a difficult exit; no praise, no complaints).
  - Reason: not stated (default), higher studies, relocation, family, health, new opportunity. The letter never names the new employer.
  - Offers: help with handover (yes or no), handover notes list of up to 6 items, willingness to train a replacement.
  - Request: early release (asks to be relieved earlier if possible), notice buyout (states the employee will settle the notice pay as per contract), or none.
- **Outputs:** letter with the calculated last working day in words and digits; a separate handover checklist page (optional); Print, PDF, DOCX, Copy for email with a suggested subject line.
- **Advanced options:** Urdu version; "Immediate resignation" variant with a reminder that contracts usually require notice; acknowledgement section at the bottom for the manager to sign and date.
- **Validation and edge cases:** last working day on a weekend (offers the previous working day); notice period of zero; notice months starting on 31 January (ends 28 or 29 February, not 3 March); resignation date in the past by more than 30 days.
- **Presets and examples:** teacher leaving at the end of the session, developer moving from Lahore to Dubai, nurse relocating for family, cashier in a Riyadh supermarket on a 30-day notice.
- **Formula or method:** last working day = resignation date + notice, using calendar months (end-of-month clamped) or days. Notice rules come from the contract; the page says so and does not quote statutory periods unless verified against Pakistan's Standing Orders or the relevant Gulf labour law.
- **Privacy note:** stays in the browser; draft in `localStorage`.

**Upgrades for best in class:** a follow-up kit: links to generate the relieving letter request and the experience letter draft with fields carried over, and a calendar file (`.ics`) for the last working day.

### NOC letter generator

Route `/noc-letter-generator/`. No Objection Certificates in the formats people actually need.

- **Default flow:** employer NOC for an employee's foreign travel, filled with an example trip from Lahore to Istanbul.
- **Inputs and controls:**
  - NOC type: employer NOC for travel or visa; employer NOC for higher studies; employer NOC for a part-time job or freelancing; employer NOC for another job (release); landlord NOC for a utility connection or address registration; parent or guardian NOC for a minor's travel or school trip.
  - Issuer details and recipient details change per type. Travel: traveller name, passport number, destination country, from and to dates, purpose (tourism, family visit, Umrah, conference), "leave has been approved" line, who pays for the trip. Studies: institution and programme, part-time or full-time, effect on duty hours. Landlord: property address, tenant name, utility company, connection type. Parent: child name, age, accompanying adult, trip dates.
  - Conditions list (optional): for example "The employee will resume duty on 20 April 2026".
- **Outputs:** NOC with subject "No Objection Certificate", Print, PDF, DOCX, Copy.
- **Advanced options:** addressed to a specific embassy or consulate; English and Arabic side by side; witness lines for landlord and parent NOCs.
- **Validation and edge cases:** return date before departure date; passport number format (letters and digits, 6 to 9 characters, warns rather than blocks); child age over 18 for a minor NOC; landlord NOC without a property address.
- **Presets and examples:** Umrah trip NOC for a government school teacher, NOC for an MBA evening programme in Karachi, landlord NOC for a K-Electric connection, NOC for a school trip to Murree.
- **Formula or method:** no calculation. Embassies and utilities each publish what they need; the tool provides a checklist per type in a dated data file with links, to be verified before launch.
- **Privacy note:** passport numbers are not saved unless the user opts in.

**Upgrades for best in class:** dual signature layout (issuer and HR head), and a printable "documents to attach" checklist under the letter.

### Bank application templates

Route `/bank-application-templates/`. Letters to the branch manager for common requests.

- **Default flow:** "Request for bank statement" for the last six months, filled with an example account at a Lahore branch.
- **Inputs and controls:**
  - Request type: account statement (date range), account maintenance certificate, cheque book, ATM or debit card block, card reissue, close account (with how to pay the balance: pay order, transfer to another IBAN), change of address, change of mobile number, stop payment of a cheque (cheque number, amount, date), convert to a salary or Asaan account, unblock or reactivate a dormant account, tax deduction certificate.
  - Bank name and branch (free text with branch code), account title, account number or IBAN (shown masked in the preview, for example PK36 •••• •••• •••• •••• 1234, with "Show in full" for printing), CNIC.
  - Applicant address and phone, date.
- **Outputs:** application with the correct subject line per request, Print, PDF, DOCX, Copy.
- **Advanced options:** joint account (two signature blocks); company account (authorised signatories with designations and a company stamp placeholder); Urdu version.
- **Validation and edge cases:** IBAN checksum; statement range longer than the bank usually allows online (notice only); stop payment for a cheque dated more than six months ago; closing an account with a pending card (asks if the card should be returned).
- **Presets and examples:** statement for a visa file, address change after moving from Rawalpindi to Islamabad, debit card lost in Karachi, closing an account in Dubai before leaving the UAE.
- **Formula or method:** none. The page states that many banks require their own form for some requests and that this letter goes with it.
- **Privacy note:** account numbers and CNIC are not saved by default.

**Upgrades for best in class:** a "lost card" fast path showing the bank's helpline field first, and attaching a list of enclosures (CNIC copy, cheque book, old card).

### Complaint letter generator

Route `/complaint-letter-generator/`. Firm, clear complaints to utilities and service providers, with an escalation path.

- **Default flow:** complaint about an inflated electricity bill, example consumer in Gujranwala, polite but firm tone.
- **Inputs and controls:**
  - Sector: electricity, gas, water and sewerage, landline and internet, mobile network, bank, courier, housing society, online shop, school, hospital, municipal services, other.
  - Company or department name (free text with suggestions such as LESCO, K-Electric, SNGPL, SSGC, WASA, PTCL, DEWA), reference or consumer number as printed on the bill, account or order number.
  - Problem type per sector (bill overcharge, no supply, low pressure, delayed refund, damaged parcel, unresolved fault, misbehaviour), dates, previous complaint numbers with dates, amount disputed and currency.
  - What you want: correction of bill, refund, repair by a date, written reply within a set number of days (7, 14, 30).
  - Tone: polite, firm (default), final notice before escalation.
  - Attachments list: bill copy, photos, previous complaint receipts.
- **Outputs:** letter, an optional timeline table of events, Print, PDF, DOCX, Copy for email.
- **Advanced options:** escalation letter to a regulator or ombudsman, prefilled from the first complaint (the regulator names and addresses live in a dated data file, for example NEPRA, OGRA, PTA, the Banking Mohtasib and the Federal Ombudsman in Pakistan, each verified before launch with its official complaint channel); Urdu version.
- **Validation and edge cases:** desired reply date in the past; amount disputed larger than the bill; no reference number (warns that companies usually need it); abusive words in free text (a gentle notice, since such letters get ignored).
- **Presets and examples:** gas low pressure in a Quetta winter, a refund not received from an online shop, a courier that lost a parcel between Lahore and Sialkot, a society that has not repaired a street light.
- **Formula or method:** none; the escalation steps come from the regulator's published process and must be checked before listing.
- **Privacy note:** stays in the browser.

**Upgrades for best in class:** a follow-up letter generator that quotes the first complaint's date and number, and a reminder `.ics` file for the reply deadline.

### Offer letter generator

Route `/offer-letter-generator/`. Offer letters for small companies that do not have an HR department.

- **Default flow:** offer for a Junior Graphic Designer in Lahore with a three-month probation and a salary annexure.
- **Inputs and controls:**
  - Candidate name and address, position, department, reporting to, work location, work mode (office, hybrid, remote).
  - Start date, acceptance deadline (default 7 days from letter date).
  - Probation: none, 1, 3 or 6 months, with salary during probation if different.
  - Salary: monthly gross with components (basic, house rent, conveyance, medical, other), currency, payment day of month.
  - Working hours and days (for example 9:00 to 18:00, Monday to Friday), weekly off.
  - Leave: annual, casual and sick days (as the company's own policy; numbers typed by the user).
  - Benefits: health cover, fuel, mobile allowance, laptop, bonus policy (free text).
  - Notice period during and after probation, confidentiality clause on or off, documents to bring on day one.
  - Signatory and acceptance block for the candidate.
- **Outputs:** offer letter with an annexure page for the salary table; Print, PDF, DOCX; Copy.
- **Advanced options:** contract role with end date; English and Arabic; a "subject to background and reference checks" clause.
- **Validation and edge cases:** start date before letter date; acceptance deadline after start date; salary components that do not add up to the entered gross (shows the difference); probation salary higher than confirmed salary.
- **Presets and examples:** sales associate at a Karachi retail chain, teacher at a private school in Hyderabad, warehouse supervisor in Jebel Ali.
- **Formula or method:** gross = sum of components; annual cost = gross x 12 plus listed annual benefits. Statutory minimum wage and social security contributions are not calculated; the explainer links to the official notification sources and states that they change and must be checked.
- **Privacy note:** stays in the browser.

**Upgrades for best in class:** a clause library with plain-language explanations shown beside each clause, and a candidate copy without internal notes.

### Character certificate template

Route `/character-certificate-template/`. Character certificates issued by schools, colleges and employers.

- **Default flow:** school character certificate for a Matric student leaving a school in Sargodha.
- **Inputs and controls:**
  - Issuer type: school, college, university department, employer.
  - Student fields: name, father's name, class or programme, roll number, board registration number, session (for example 2023 to 2025), date of birth (optional), date of leaving.
  - Employee fields: name, designation, period of service.
  - Conduct wording: good, very good, satisfactory; a factual sentence about participation in activities (optional, free text up to 200 characters).
  - Issuer: principal or head name, institution seal placeholder.
- **Outputs:** certificate on a bordered certificate page or plain letter format; Print, PDF, DOCX.
- **Advanced options:** Urdu version; batch mode for a whole class from a pasted list (name, father's name, roll number).
- **Validation and edge cases:** a session end year before the start year; a date of birth that makes the student under 10 for Matric (warns of a typing error); a note that a police character certificate is a separate government document that this tool does not and must not imitate.
- **Presets and examples:** Matric leaver, FSc student applying to a medical college, employee of a factory in Sialkot.
- **Formula or method:** none.
- **Privacy note:** student details stay in the browser; batch lists are not saved.

**Upgrades for best in class:** a print sheet of 2 certificates per A4 page for schools, and duplicate-safe serial numbers per batch.

### Transfer/relieving letter generator

Route `/transfer-relieving-letter-generator/`. Relieving letters after a resignation is accepted, and transfer letters between branches or departments.

- **Default flow:** relieving letter for an employee whose resignation was accepted, with clearance confirmed.
- **Inputs and controls:**
  - Letter type: relieving letter, internal transfer letter, transfer with promotion.
  - Relieving: employee name, ID, designation, resignation date, relieving date, clearance items (laptop returned, ID card returned, advance settled, final settlement pending or paid) as checkboxes that become sentences.
  - Transfer: from location or department, to location or department, effective date, new reporting manager, joining time allowance in days, relocation support (free text).
- **Outputs:** letter; Print, PDF, DOCX; Copy.
- **Advanced options:** copy-to list (Accounts, IT, Admin); Urdu or Arabic version.
- **Validation and edge cases:** relieving date before resignation date; transfer to the same location; final settlement marked paid with no date.
- **Presets and examples:** bank officer transferred from Multan to Bahawalpur branch, store manager moving from Deira to Al Barsha, school teacher relieved at the end of the session.
- **Formula or method:** none.
- **Privacy note:** stays in the browser.

**Upgrades for best in class:** carry fields over from the resignation letter and into the experience letter with one click.

### Warning letter generator

Route `/warning-letter-generator/`. Warning and show-cause letters that are specific, fair and documented.

- **Default flow:** first written warning for repeated late arrival, with three incident dates and a 30-day review period.
- **Inputs and controls:**
  - Letter type: verbal warning record, first written warning, second written warning, final warning, show-cause notice.
  - Employee details and manager details.
  - Issue: late arrival, absence without leave, performance below agreed targets, breach of policy (name the policy), misconduct (free text, factual).
  - Incidents: up to 10 rows of date and one-line description.
  - Previous warnings: dates and types.
  - Expected improvement: specific and measurable, with a review date.
  - Consequence line: chosen from neutral options ("further action may be taken under company policy").
  - Right to reply: days to respond (default 3 working days for a show-cause notice) and to whom.
  - Acknowledgement block for the employee's signature.
- **Outputs:** letter; Print, PDF, DOCX.
- **Advanced options:** Urdu version; a meeting record page (date, attendees, employee's explanation).
- **Validation and edge cases:** incident dates in the future; a final warning with no earlier warnings (notice, not a block); emotional or insulting language in free text (flagged); missing review date.
- **Presets and examples:** late arrivals in a Lahore call centre, absence after Eid at a factory in Faisalabad, a sales target miss at a showroom in Doha.
- **Formula or method:** none. Disciplinary steps vary by contract and law (Pakistan's Standing Orders for covered establishments, Gulf labour laws for others). The page says the letter is not legal advice and links to official texts after verification.
- **Privacy note:** stays in the browser; drafts can be cleared with one button.

**Upgrades for best in class:** a timeline view that lists all warnings for one employee kept on this device, with export and delete.

### Build order

1. Shared letter engine with tests (blocks everything).
2. Experience letter (`/`): highest search demand and defines the letterhead and preview.
3. Salary certificate: high demand from loan and visa applicants; reuses amount in words.
4. Leave application: very high school search demand in Pakistan, low effort.
5. Resignation letter: low effort, steady demand.
6. NOC letter, bank applications, complaint letter: template-heavy, low logic.
7. Offer letter, character certificate, relieving letter, warning letter.

## 4. UI and UX

**Home page.** The home page is the experience letter tool itself, with the H1, a one-paragraph intro and the tool above the fold. Below it, all 11 tools in four named groups, each card showing a miniature letter thumbnail (an SVG sketch of the letter's shape, not a screenshot):

- Leaving and joining: Experience letter, Resignation letter, Relieving or transfer letter, Offer letter.
- Certificates and NOCs: Salary certificate, NOC, Character certificate.
- Requests and complaints: Leave application, Bank applications, Complaint letter.
- HR records: Warning letter.

Then a short "How letters are written here" section (hand-written templates, reviewed wording, no AI text), the latest two blog posts, and the FAQ.

**Tool page anatomy (studio).** Desktop at 1200 px and wider:

- Left column (about 440 px): the form in collapsible sections (Letterhead, Details, Wording, Signature, Output). Each section shows a green tick or an amber dot for missing required fields.
- Right column: the "desk", a warm surface holding the A4 preview at scale, with a page-size and zoom control and the export bar (Print, PDF, DOCX, Copy) pinned above it.
- Below both: the explainer (server rendered), How to use steps, FAQ, related tools, and the sponsor list as a quiet card at the end of the desk column, never inside the letter.

**States.**

- Empty state: never blank. Each tool opens with an example letter and a "Start from blank" button that clears the fields but keeps the letterhead.
- Loading: PDF and DOCX export load `pdf-lib` or the DOCX writer on first click; the button shows "Preparing PDF" with a progress bar for batch mode. Batch mode runs in a Web Worker.
- Errors written for humans, for example "The last working day (3 Feb 2025) is before the joining date (1 Mar 2025). Check the year." Each error links to its field.
- Success: after download, a small panel offers the next letter in the sequence (after a resignation, "Draft the relieving letter request"), plus "Copy text for email".

**Mobile at 360 px.** Form and preview become two tabs, "Write" and "Preview", with a sticky bottom bar holding Preview and Download. The preview renders the page at fit-to-width; pinch zoom is allowed. Date pickers use native inputs.

**Accessibility (WCAG 2.2 AA).** Every field has a visible label and hint; errors use `aria-describedby` and an error summary at the top of the form on export attempt; the preview is an `aria-live="polite"` region summarised as text ("Letter preview updated: 4 paragraphs") rather than reading the whole letter on every keystroke; focus order follows the form; all controls reach 44 px touch targets; the signature pad has a keyboard alternative (type the name in a script style or upload an image).

**Autosave and reset.** Each tool autosaves its draft to `localStorage` 500 ms after typing stops. A "Saved on this device" note sits under the form with "Clear this letter" and, in the footer of the form, "Clear everything this site stored". The letterhead is shared across tools only when remembered.

**Undo.** Ctrl+Z works in text fields natively; for structural changes (removing a duty bullet, switching template type, Start from blank) keep a 20-step undo stack with an "Undo" toast for 6 seconds.

**Share links.** A "Share draft" link encodes non-identifying fields (no names of third parties, no ID numbers, no salary) in the URL hash, so a manager can send a draft to an employee to fill in. Off by default per letter.

**Print styles.** `@page` with the chosen size and margins, letterhead repeated only on page 1, page numbers on page 2 onwards ("Page 2 of 2"), no site chrome, signature block kept on the same page as the closing line (`break-inside: avoid`).

**Performance budget.** Under 150 KB gzip JS per tool route (pdf-lib and the DOCX writer are dynamic imports outside the budget), LCP under 2.5 s on 4G, CLS under 0.1 (the preview has a fixed aspect ratio box), INP under 200 ms (preview re-render debounced at 120 ms and kept off the main input handler).

## 5. Visual identity

**Theme name: Sealed Correspondence.** The mood comes from the registry tone "Sepia ink with wax red": an old office writing desk, sepia ink on cream paper, and one confident wax red mark that says "this is done and official". Calm, formal and warm, never antique or fussy.

**Fonts.** Exactly two families.

- **Lustria** (headings): H1 to H3, the tool names on cards and the letter subject lines in the preview. Lustria has only weight 400 and only the latin subset, so use 400 at sizes from 20 px upward and get hierarchy from size and spacing, not weight.
- **Noto Serif** (body): interface text, form labels, letter body. Weights 400 for text and 600 for labels and buttons.

```ts
// app/layout.tsx
import { Lustria, Noto_Serif } from "next/font/google";

const heading = Lustria({ subsets: ["latin"], weight: "400", variable: "--font-display", display: "swap", preload: true });
const body = Noto_Serif({ subsets: ["latin", "latin-ext", "cyrillic"], weight: ["400", "600"], variable: "--font-body", display: "swap", preload: false });
```

Lustria has no Cyrillic, so in `ru` headings fall back to Noto Serif 600.

**Colour tokens.**

| Token | Light | Dark | Use |
|---|---|---|---|
| `--tk-brand` | #6B4E3D | #6B4E3D | Sepia ink: buttons, header bar, selected states |
| `--tk-brand-ink` | #FFFFFF | #FFFFFF | Text on brand fills |
| `--tk-accent-2` | #A3262A | #E8898B | Wax red: the seal, required markers, key links |
| `--tk-bg` | #FBF6EE | #1C1612 | Page (cream paper; dark walnut desk) |
| `--tk-surface` | #FFFDF8 | #261E18 | Cards, form panel, letter sheet in light mode |
| `--tk-ink` | #2B211B | #F2E9DD | Body text |
| `--tk-muted` | #6E5E52 | #BFAE9C | Hints, captions |
| `--tk-border` | #E3D6C5 | #3D3128 | Hairlines, field borders |
| `--tk-success` | #2F6B3A | #7FC48A | Completed sections |
| `--tk-warning` | #8A5A00 | #E3B341 | Missing optional details |
| `--tk-danger` | #B42318 | #F49A92 | Errors |

Measured with `node scripts/contrast.mjs`:

| Pair | Light | Dark |
|---|---|---|
| ink on bg | 14.61:1 | 14.90:1 |
| muted on bg | 5.76:1 | 8.31:1 |
| accent-2 on bg | 6.81:1 | 7.15:1 |
| accent-2 on surface | 7.20:1 | 6.54:1 |
| brand-ink on brand | 7.55:1 | 7.55:1 |
| brand on bg (links in light mode) | 7.02:1 | not used as text |
| success, warning, danger on surface | 6.29, 5.83, 6.47:1 | 7.93, 8.42, 7.71:1 |

In dark mode the brand colour is used only as a fill with white text; links use `--tk-accent-2`. The letter sheet in the preview always stays light (#FFFDF8 with #2B211B text) because it represents paper.

**Layout: studio.**

- Header: a slim sepia bar (56 px). Logo and name on the left, set in Lustria; the tool menu is a "Letters" dropdown grouped like the home page; the language switcher is a plain text button showing the current language's native name, on the right next to a light or dark toggle.
- Home: tool first, then the four groups as rows of cards, then explainer and FAQ in a single 68-character column.
- Tool page grid: 12 columns; form spans 5, desk spans 7; below 1024 px the desk drops under the form; below 768 px it becomes the Preview tab.
- Panels: 6 px radius on cards and fields, 1 px `--tk-border` lines, no heavy shadows. The letter sheet alone gets a soft paper shadow (0 1px 2px and 0 8px 24px at 8% sepia) so it reads as a physical page on the desk.
- Icons: 1.5 px stroke line icons with round caps, drawn to match a nib pen; no filled icon sets, no emoji.
- **Signature detail: the wax seal.** When every required field of a letter is valid, a 40 px wax seal in `--tk-accent-2` with the logo's envelope motif presses onto the export bar beside Download, and the section ticks fade to complete. Until then the seal is a dashed outline. It is the only red fill on the page.
- Motion: the seal press is a 220 ms scale from 1.15 to 1 with a slight rotation of 4 degrees; section expand and collapse is 160 ms height; preview updates cross-fade 120 ms. With `prefers-reduced-motion: reduce`, the seal simply appears and nothing slides.

**How this differs from its sisters.** PDF Studio (pdfweave) is paper red with Fraunces in a sidebar layout for file operations; Docs Kit (fileconvertlab) is office blue with Outfit in a step-by-step wizard; Business Document Maker (dockit) is ledger navy and gold with Playfair Display in a split form-and-invoice layout; Printables (printkit) is craft-paper orange with rounded Fredoka in a magazine layout. Office Letter Generator is the only one in sepia and wax red, the only one that uses the studio desk with a single A4 sheet, and the only one set entirely in serifs, so its pages read like correspondence rather than software.

**Logo prompt.**

> A flat vector logo mark: a closed envelope seen from the front, its flap pointing down, sealed at the tip of the flap with a round wax seal. Envelope outline in sepia #6B4E3D, envelope fill cream #FBF6EE, wax seal solid red #A3262A with a slightly irregular edge and a simple embossed letter-fold mark in a lighter red #C2474A. Geometric, minimal, 2 px stroke at 64 px size, rounded joins, no gradients, no shadows, no text. Centred on a square canvas with generous padding. Must stay readable at 16 px: at that size the seal and the envelope's V fold are the only details.

Negative prompt: text, letters, monogram, gradient, 3D, glossy, photorealistic, drop shadow, stamp postmark, feather quill, ribbon, extra decoration, thin hairlines that vanish at small sizes.

Variants:

- Favicon: the wax seal alone with the V fold inside, red on transparent, 16, 32 and 48 px in `favicon.ico`.
- Horizontal lockup: mark on the left, "Office Letter Generator" in Lustria 400 in #2B211B, with "letterkit" never shown as text.
- Dark mode: envelope outline #F2E9DD, envelope fill #261E18, seal #E8898B.

Deliverables in `public/brand/`: `logo.svg`, `logo-dark.svg`, `lockup.svg`, `favicon.ico`, `apple-touch-icon.png` (180 x 180), `og-default.png` (1200 x 630, cream background, sepia lockup, a stack of three letters with the seal on top).

## 6. Languages

English lives at the root. Ten more locales use prefixes: `es` Spanish, `pt` Portuguese, `fr` French, `de` German, `ru` Russian, `ar` Arabic, `ur` Urdu, `hi` Hindi, `id` Indonesian, `zh` Chinese (Simplified).

**Two kinds of language.** The interface language comes from the URL. The letter language is a separate control inside each tool, because a Lahore HR officer reading the site in Urdu may still need the letter in English. Letter templates ship in English, Urdu and Arabic first; other letter languages are added only when a native speaker has written and reviewed them.

**Routing.** `app/[locale]/...` with `generateStaticParams` returning the 10 prefixes, English at `/`. English slugs are kept in every locale (`/ur/salary-certificate-generator/`). No redirect by IP or browser language; when the browser language matches a published locale, show a dismissible banner "This page is available in اردو" that remembers dismissal in `localStorage`.

**Messages.** One typed JSON file per locale in `messages/<locale>.json`, typed with the shared `MessageDict` from `shared/core/i18n.ts`. Missing keys fall back to English at runtime and fail CI through a key-parity test. Letter templates are not message strings; they are typed template modules per letter language in `lib/letter/templates/<lang>/`.

**Formatting.** All numbers, currencies and dates go through `Intl.NumberFormat` and `Intl.DateTimeFormat` with the page locale for the interface and the letter language for the letter.

- `ar`: a setting for Arabic-Indic digits (٠١٢٣) or Latin digits, default Latin for Gulf business letters, which commonly use Latin digits.
- `ur`: lakh and crore grouping for PKR (12,50,000) as an option, on by default for Urdu letters.
- `hi`: lakh grouping in `en-IN` style.
- Amount in words uses the letter language, never the interface language.

**RTL for `ar` and `ur`.** `dir="rtl"` on `<html>`, CSS logical properties throughout (`margin-inline-start`, `padding-inline`), mirrored chevrons and the back arrow, but the envelope logo is not mirrored. Number inputs, IBAN and ID fields stay `dir="ltr"`. In bilingual English and Arabic letters, each column has its own direction.

**Fonts per script.** Two families per locale at most.

- Arabic: Noto Naskh Arabic for both interface and Arabic letters, with Lustria kept only for Latin headings.
- Urdu: Noto Nastaliq Urdu with line height 2.2 for body and 1.8 for headings; Urdu letters use it at 15 pt.
- Hindi: Noto Sans Devanagari.
- Chinese: system font stack (`"PingFang SC", "Microsoft YaHei", "Noto Sans SC", sans-serif`), no web font.
- Russian: Noto Serif has Cyrillic; headings fall back to Noto Serif 600 because Lustria lacks it.

**Localised content beyond words.**

| Tool | What changes per market |
|---|---|
| Experience letter | Pronoun handling, "S/O" and "D/O" lines (Pakistan), English plus Arabic two-column layout (Gulf), Hijri date line |
| Salary certificate | Currency and decimals (KWD, BHD, OMR use 3), amount in words system, bank addressee conventions, IBAN length per country |
| Leave application | Weekend pattern (Saturday and Sunday, Sunday only, Friday and Saturday), Urdu school format, Eid and Ramadan presets |
| Complaint letter | Regulator list per country in a dated data file |
| Bank applications | Account formats, Asaan account wording (Pakistan), Arabic copy for Gulf banks |
| Offer letter | Weekly off, probation norms entered by the user, social security wording per country |
| Warning letter | Legal disclaimer naming the relevant law per country |

**Rollout order.**

| Order | Locale | Reason |
|---|---|---|
| 1 | `ur` | Pakistan is the main audience; school leave applications are searched in Urdu |
| 2 | `ar` | Gulf employers and banks expect Arabic or bilingual letters |
| 3 | `hi` | Large South Asian workforce in the Gulf searching in Hindi |
| 4 | `id` | Indonesian workers in Saudi Arabia and the Gulf |
| 5 | `fr` | North and West African workers in the Gulf |
| 6 | `es` | Broad general demand for letter templates |
| 7 | `pt` | Brazilian and Portuguese template searches |
| 8 | `ru` | Central Asian workers in the Gulf and Russia |
| 9 | `de` | Smaller fit, formal letter traditions differ |
| 10 | `zh` | Lowest fit for these letter formats |

**SEO per locale.** Translated title, meta description, H1, intro and FAQ for every tool, written natively for how people search in that language (for example Urdu "تجربہ سرٹیفکیٹ" alongside "experience letter" spelled in English, since both are used). hreflang alternates for all 11 locales plus `x-default` pointing to English, generated through `pageMetadata`. A sitemap per locale referenced from the root sitemap index.

## 7. Technical SEO

- **Rendering:** static export; page shells, H1, intro, steps, FAQ, explainer and JSON-LD are rendered at build time; the form and preview are a client island (`"use client"` in `Tool.tsx`), so the page explains the tool with JavaScript off.
- **URLs:** trailing slashes (`trailingSlash: true`), lowercase, English slugs in every locale, one canonical per page pointing to itself in its own locale.
- **Robots and sitemap:**
  - `robots.txt` allows all and points to the sitemap.
  - `sitemap.xml` lists ready tools only, with `xhtml:link` hreflang alternates and `lastModified` from `site.config.ts`.
  - Coming-soon tools are `noindex` and kept out of the sitemap until `ready: true`.
- **Metadata:** Open Graph and Twitter `summary_large_image` cards with a generated 1200 x 630 OG image per tool at build time: cream background, the tool name in Lustria, a sketch of that letter's shape and the small seal.
- **JSON-LD:**
  - `WebSite` and `Organization` (founder: Shoaib Arif as `Person`) on home.
  - `WebApplication` per tool with `applicationCategory: "BusinessApplication"`, `operatingSystem: "Any"`, `offers` price 0, `inLanguage`.
  - `BreadcrumbList` on every tool page.
  - `FAQPage` only where the FAQ is visible on the page.
  - `HowTo` on tools whose How to use steps are shown.
- **Error pages:** a custom 404 with a search box over tool names and common letter names ("NOC", "experience certificate", "leave application") and links to the four groups.
- **Performance:**
  - `display: "swap"` for both fonts; only Lustria is preloaded.
  - Card thumbnails are inline SVG; any raster image is AVIF or WebP with width and height.
  - `pdf-lib`, the DOCX writer, the signature pad and the batch worker load on demand.
- **Headers:** in `netlify.toml`, long immutable caching for `/_next/static/*`, short caching with revalidation for HTML, and security headers: `Content-Security-Policy` with `default-src 'self'`, `script-src 'self' https://www.googletagmanager.com`, `connect-src 'self' https://www.google-analytics.com https://*.analytics.google.com`, `img-src 'self' data: blob:` (logo and signature images), `frame-ancestors 'none'`; `Referrer-Policy: strict-origin-when-cross-origin`; `X-Content-Type-Options: nosniff`; `Permissions-Policy` disabling camera, microphone and geolocation.
- **Internal links:** each tool links to 3 related tools (for example resignation links to relieving and experience letters), the group hub on home, and sister sites from the shared catalog: Business Document Maker for invoices, Salary tools for payslips, Printables for school forms.
- **Monitoring:** Google Search Console and Bing Webmaster verification files in `public/`, Lighthouse CI with all four categories at 95 or more on home and two tool pages, and a link checker in CI over the exported `out/` folder.

## 8. On-page SEO

Lengths are counted in characters including spaces.

### Experience letter generator (`/`)

- Intent: an employer or employee needs a ready experience letter or certificate to print and sign.
- Keywords: experience letter format, experience certificate format, experience letter for employee, work experience letter, experience letter in Urdu.
- Title (49): Experience Letter Generator, Free Format to Print
- Description (151): Write an experience letter or certificate on your own letterhead. Pick the role and dates, preview on A4 and download PDF or Word. Nothing is uploaded.
- H1: Experience Letter Generator
- Intro: Fill in the employee's name, role and dates, and get a signed-ready experience letter on your letterhead. Service length is worked out for you, and you can download it as PDF or Word or print it straight away.
- How to use: 1. Add your letterhead or use plain paper. 2. Enter the employee and job details. 3. Choose the wording and add duties. 4. Check the preview and download.
- FAQ: What should an experience letter include? Who signs an experience letter? Can an employee write their own experience letter for the manager to sign? Is an experience letter the same as a relieving letter? Can I make the letter in English and Arabic? Is my data uploaded?
- Related: Relieving letter, Salary certificate, Resignation letter.

### Salary certificate generator (`/salary-certificate-generator/`)

- Intent: a salary certificate for a bank, visa or landlord.
- Keywords: salary certificate format, salary certificate for bank, salary certificate for visa, salary certificate in Arabic, salary slip certificate.
- Title (50): Salary Certificate Generator for Bank and Visa Use
- Description (153): Make a salary certificate with a full breakdown, amount in words and your letterhead. English, Urdu or Arabic. Print or save as PDF, all in your browser.
- H1: Salary Certificate Generator
- Intro: Enter the salary components and the purpose, and get a salary certificate with the totals in figures and words. It is ready for a bank loan, a tenancy or a visa file.
- How to use: 1. Add letterhead. 2. Enter employee details and purpose. 3. Enter salary components and currency. 4. Download PDF or print.
- FAQ: What is a salary certificate used for? Should it show gross or net salary? How long is a salary certificate valid? Can it be in Arabic and English? Why must the amount in words match? Does it calculate tax?
- Related: Experience letter, NOC letter, Bank applications.

### Leave application generator (`/leave-application-generator/`)

- Intent: a student, parent or employee needs a leave application quickly.
- Keywords: leave application for school, sick leave application, leave application for office, leave application in Urdu, application for leave.
- Title (49): Leave Application Generator for School and Office
- Description (151): Write a leave application for school or office in English or Urdu. Choose the leave type and dates, and the days are counted for you. Print or copy it.
- H1: Leave Application Generator
- Intro: Choose school or office, the type of leave and the dates, and the application is written in the right format with the number of days counted. Copy it for email or WhatsApp, or print it.
- How to use: 1. Pick school or office. 2. Enter names and class or designation. 3. Pick the leave type and dates. 4. Copy, print or download.
- FAQ: How do I write a sick leave application for school? How many days of leave should I write? What is the format of a leave application in Urdu? Do weekends count as leave days? Can I send it on WhatsApp? Should I attach a medical certificate?
- Related: Resignation letter, Character certificate, Complaint letter.

### Resignation letter generator (`/resignation-letter-generator/`)

- Intent: write a short, polite resignation with the right last day.
- Keywords: resignation letter format, simple resignation letter, resignation letter with notice period, polite resignation letter, resignation email.
- Title (52): Resignation Letter Generator with Notice Period Date
- Description (155): Write a polite resignation letter in a minute. Set the notice period and the last working day is worked out. Brief, warm or neutral tone. Free and private.
- H1: Resignation Letter Generator
- Intro: Pick a tone and notice period, and get a short resignation letter that states your last working day correctly. Nothing you type leaves your browser.
- How to use: 1. Enter your role and manager. 2. Set the notice period. 3. Pick a tone and optional handover offer. 4. Download or copy for email.
- FAQ: How long should a resignation letter be? Do I have to give a reason? How is the last working day calculated? Can I ask for early release? Should I resign by email or on paper? What happens to my experience letter?
- Related: Relieving letter, Experience letter, Leave application.

### NOC letter generator (`/noc-letter-generator/`)

- Intent: an NOC for travel, studies, a job or a utility connection.
- Keywords: noc letter format, noc from employer for visa, noc for travel, no objection certificate format, noc for higher studies.
- Title (50): NOC Letter Generator: Travel, Visa, Study and More
- Description (152): Make a No Objection Certificate for travel, visa, studies, a part-time job or a utility connection. Fill a short form, preview and print or save as PDF.
- H1: NOC Letter Generator
- Intro: Choose the kind of NOC and fill in the details. You get a properly worded No Objection Certificate with the dates and conditions in place.
- How to use: 1. Choose the NOC type. 2. Enter issuer and person details. 3. Add dates and conditions. 4. Download or print.
- FAQ: What is an NOC letter? Who issues an employer NOC for a visa? What should a travel NOC include? Does a landlord NOC need witnesses? Can a parent NOC be used for a school trip?
- Related: Salary certificate, Leave application, Bank applications.

### Bank application templates (`/bank-application-templates/`)

- Intent: a letter to the bank manager for a specific request.
- Keywords: application to bank manager, bank statement request letter, atm card block application, account closing letter, change of address letter to bank.
- Title (52): Application to Bank Manager: 12 Ready Letter Formats
- Description (149): Write a letter to your bank manager for a statement, card block, account closing, address change or cheque book. Account numbers stay on your device.
- H1: Bank Application Templates
- Intro: Pick the request, enter your account details and get a correctly addressed application to the branch manager. Account numbers are masked on screen and never uploaded.
- How to use: 1. Pick the request. 2. Enter bank, branch and account. 3. Add request details. 4. Print and sign.
- FAQ: How do I write an application to a bank manager? How do I request a bank statement? What do I write to close my account? How do I block a lost ATM card? Do banks accept typed applications?
- Related: Salary certificate, NOC letter, Complaint letter.

### Complaint letter generator (`/complaint-letter-generator/`)

- Intent: complain effectively to a utility or service provider.
- Keywords: complaint letter format, complaint letter for electricity bill, complaint letter to gas company, complaint against courier, complaint letter for refund.
- Title (49): Complaint Letter Generator for Bills and Services
- Description (156): Write a clear complaint about a wrong bill, no supply, a lost parcel or a refund. Add reference numbers and a deadline, then print or email it. Free to use.
- H1: Complaint Letter Generator
- Intro: Describe the problem, add your reference number and say what you want done. You get a firm, polite complaint with a reply deadline and a list of attachments.
- How to use: 1. Pick the sector and company. 2. Enter the reference number and dates. 3. Choose what you want and the tone. 4. Download or copy.
- FAQ: How do I write a complaint about an electricity bill? What should a complaint letter include? How long should I wait for a reply? Where do I escalate a complaint? Should I keep copies?
- Related: Bank applications, NOC letter, Leave application.

### Offer letter generator (`/offer-letter-generator/`)

- Intent: a small business needs an offer letter for a new hire.
- Keywords: offer letter format, job offer letter template, offer letter for employee, appointment letter format, offer letter with salary breakup.
- Title (49): Offer Letter Generator with Salary Annexure, Free
- Description (151): Create a job offer letter with salary breakup, probation, working hours and leave. Adds an acceptance block for the candidate. Print or save it as PDF.
- H1: Offer Letter Generator
- Intro: Enter the role, salary and terms, and get a clear offer letter with a salary annexure and an acceptance section. It suits small companies without an HR team.
- How to use: 1. Add letterhead. 2. Enter role and start date. 3. Enter salary, hours and leave. 4. Download and send.
- FAQ: What is the difference between an offer letter and an appointment letter? What should an offer letter include? How long should the acceptance deadline be? Should the salary breakup be in the letter? Is an offer letter a contract?
- Related: Experience letter, Warning letter, Salary certificate.

### Character certificate template (`/character-certificate-template/`)

- Intent: a school or employer needs to issue a character certificate.
- Keywords: character certificate format, school character certificate, character certificate for students, character certificate from employer.
- Title (48): Character Certificate Template for Schools, Free
- Description (152): Make a character certificate for a student or employee with roll number, session and conduct remarks. Plain or bordered layout, ready to print and sign.
- H1: Character Certificate Template
- Intro: Fill in the student or employee details and the conduct remark, and print a character certificate ready for signature and the school stamp.
- How to use: 1. Choose school or employer. 2. Enter the details. 3. Pick the remark and layout. 4. Print.
- FAQ: Who can issue a character certificate? What is written in a school character certificate? Is this the same as a police character certificate? Can I make certificates for a whole class?
- Related: Leave application, Experience letter, NOC letter.

### Transfer/relieving letter generator (`/transfer-relieving-letter-generator/`)

- Intent: HR needs a relieving or transfer letter.
- Keywords: relieving letter format, relieving letter after resignation, transfer letter format, employee transfer letter.
- Title (52): Relieving Letter and Transfer Letter Generator, Free
- Description (149): Write a relieving letter with clearance details or a branch transfer letter with effective date and new manager. Ready to print, save as PDF or edit.
- H1: Relieving and Transfer Letter Generator
- Intro: Choose relieving or transfer, enter the dates and details, and get a correct HR letter with clearance points or the new posting spelled out.
- How to use: 1. Pick the letter type. 2. Enter employee and dates. 3. Tick clearance items or enter the new posting. 4. Download.
- FAQ: What is a relieving letter? When is a relieving letter given? What is the difference between a relieving and an experience letter? What does a transfer letter include?
- Related: Experience letter, Resignation letter, Offer letter.

### Warning letter generator (`/warning-letter-generator/`)

- Intent: HR needs a fair, documented warning or show-cause letter.
- Keywords: warning letter format, warning letter for late coming, show cause notice format, final warning letter, warning letter to employee.
- Title (50): Warning Letter Generator: First, Final, Show Cause
- Description (154): Write a factual warning letter for late coming, absence or performance, with incident dates, a review date and an acknowledgement block. Free and private.
- H1: Warning Letter Generator
- Intro: List the incidents, the improvement you expect and the review date, and get a warning letter that is specific and fair. It includes space for the employee's signature.
- How to use: 1. Choose the warning type. 2. Add incidents with dates. 3. Set expectations and review date. 4. Print for signature.
- FAQ: How do I write a warning letter for late coming? What is a show cause notice? How many warnings before termination? Should the employee sign a warning letter? Can a warning letter be in Urdu?
- Related: Offer letter, Relieving letter, Experience letter.

### Site pages

| Page | Title | Description |
|---|---|---|
| Home | Office Letter Generator: Experience, NOC, Salary (48) | Free letter generator for offices and schools: experience letters, salary certificates, NOCs, leave and resignation letters. Private, print or PDF. (147) |
| About | About Office Letter Generator (29) | Who makes Office Letter Generator, how its letter templates are written and checked by hand, and why the details you type never leave your browser. (147) |
| Contact | Contact Office Letter Generator (31) | Email the maker of Office Letter Generator with a letter format request, a wording correction or a bug report. No forms, just a direct email address. (149) |
| Privacy | Privacy Policy, Office Letter Generator (39) | How Office Letter Generator handles your data: letters are made in your browser, drafts stay on your device and analytics run only if you agree. (144) |
| Cookies | Cookie Policy, Office Letter Generator (38) | Which cookies and local storage Office Letter Generator uses, why, how long they last, and how to change your consent or clear saved letter drafts. (147) |
| Sponsors | Sponsors of Office Letter Generator (35) | The sponsors who support Office Letter Generator and keep every letter tool free to use, with how to become a sponsor of this site and its sisters. (147) |

### Blog post outlines

1. **Slug:** `/blog/experience-letter-format-pakistan-gulf/`
   - Angle: what HR offices in Pakistan and the Gulf actually expect in an experience letter, and the small mistakes that get it questioned by an embassy or a new employer.
   - Sections: what the letter is for; required parts (letterhead, reference, dates, designation, signatory); wording that works and wording to avoid; English and Arabic letters for Gulf employers; common mistakes (wrong dates, first person, missing signatory designation); FAQ.
   - Links to: Experience letter generator, Relieving letter generator, Salary certificate generator, and Business Document Maker as the sister site.
   - Verify first: the UAE labour law article on end of service certificates, and any embassy requirements quoted, from official sources with the date checked.
2. **Slug:** `/blog/sick-leave-application-for-school/`
   - Angle: a parent's guide to writing a sick leave application for school in English and Urdu, with examples for one day, several days and a half day.
   - Sections: the standard school format; English example; Urdu example; how to count days over weekends; when to attach a medical certificate; sending it on WhatsApp versus paper; common mistakes.
   - Links to: Leave application generator, Character certificate template, and Printables for school timetables.
   - Verify first: ask two or three schools (or read their published handbooks) about whether they accept WhatsApp applications, and state only what is confirmed.

## 9. Quality bar: not vibe coded

**Writing.**

- No em dashes or en dashes anywhere, including letter templates and every locale.
- None of the banned phrases from `docs/PROJECT_RULES.md` ("unlock", "seamless", "elevate", "delve", "in today's fast-paced world", "robust" and the rest), in the site or in letter templates.
- Letter templates are short. An experience letter body is 80 to 160 words. No "It gives me immense pleasure", no "esteemed organisation", no stacked adjectives. Each template is read aloud by a person before it ships.
- No fake testimonials, no "trusted by 10,000 HR teams", no invented statistics.
- Examples use real places and plausible people: Ayesha Khan in Lahore, Bilal Ahmed in Sharjah, a school in Sargodha, LESCO and SSGC bills. Never use "John Doe" or "Acme".

**Design.**

- No gradient hero, no emoji icons, no lorem ipsum in previews (the example letter is real text).
- No default component-library look: inputs, buttons and the date picker are styled to the paper and ink theme.
- 4 px base spacing scale (4, 8, 12, 16, 24, 32, 48).
- Real empty states with an example letter and a "Start from blank" path.
- The preview must look like a real letter when printed: test on paper, A4 and Letter.

**Code.**

- TypeScript strict, no `any` in `lib/`.
- Pure functions in `lib/letter/`: `serviceLength`, `leaveDays`, `lastWorkingDay`, `amountInWords`, `formatCnic`, `validateIban`, `renderTemplate`. Unit tests use worked examples: 1 March 2022 to 31 January 2026 is 3 years and 11 months when the last day is counted; one month's notice from 31 January 2026 ends on 28 February 2026; 1,250,000 PKR is "Twelve lakh fifty thousand rupees only"; KWD 1,234.567 keeps three decimals in words; a PK IBAN with one wrong digit fails mod 97.
- Template tests: every template renders with the example data and with only required fields, in every letter language, with no unresolved `{field}` left.
- No dead code or commented-out blocks; the bundle check (`node scripts/check-bundle.mjs`) passes.

**Accuracy.**

- Every calculation has a test, and the rule source is noted in a code comment.
- Anything that changes (regulator names and complaint channels, embassy requirements, labour law references) lives in one dated file, `lib/letter/data/references.ts`, with a `lastChecked` date shown on the page where it is used. Nothing is quoted until it has been checked against the official source.
- The site states clearly that letters are templates and not legal advice.

## 10. Definition of done

- [ ] Shared letter engine in `lib/letter/` with tests for dates, amounts in words, validators and template rendering
- [ ] All 11 tools built, each with example data, validation, preview, Print, PDF, DOCX and Copy, and `ready: true` in `site.config.ts`
- [ ] Letter templates in English, Urdu and Arabic reviewed by a person for each tool
- [ ] Interface in all 11 locales, with key-parity test in CI, RTL checked for `ar` and `ur`, Nastaliq line heights checked
- [ ] hreflang on every page, locale sitemaps, `x-default` to English
- [ ] Titles and descriptions from section 8 in place and within length limits
- [ ] JSON-LD (`WebSite`, `Organization`, `WebApplication`, `BreadcrumbList`, `FAQPage`, `HowTo`) validated in the Rich Results Test
- [ ] Generated OG image per tool
- [ ] Lustria and Noto Serif loaded with `next/font/google`, tokens from section 5 applied, the wax seal detail working with reduced motion respected
- [ ] Logo files in `public/brand/` (svg, dark svg, lockup, favicon.ico, apple-touch-icon 180, og 1200 x 630)
- [ ] Keyboard-only run through every tool, screen reader check with NVDA and VoiceOver, axe with zero serious issues
- [ ] Print tested on A4 and Letter paper in Chrome, Edge and Firefox
- [ ] Unit tests pass and the bundle check passes (under 150 KB gzip JS per tool route)
- [ ] Lighthouse 95 or more in all categories on home and two tool pages, mobile and desktop
- [ ] About, Contact, Privacy, Cookies, Terms, Disclaimer and Sponsors pages live, with the shared sponsor list on every tool page and owner details from `shared/core/owner.ts`
- [ ] Consent banner and GA4 as in `docs/PROJECT_RULES.md`
- [ ] Two blog posts published with their facts verified
- [ ] Deployed to https://letterkit.netlify.app with Search Console and Bing verified
