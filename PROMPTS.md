# PROMPTS

This file records the exact prompts used throughout development in their actual execution order.

---

## Prompt 1

- **Phase**: Phase 1 — Repository Analysis and Test-First Development
- **Purpose**: Inspect the repository, establish the backend/frontend architecture and minimal waitlist data model, configure the test suite, write API/unit/frontend tests before implementation, run the tests to expose missing implementation (TDD red phase), record Prompt 1, and stop for review before Phase 2.

```text
# PROJECT: GAME WAITLIST CRUD API WITH ROUTE PARAMETERS

You are acting as a Senior Full-Stack Engineer, Senior UI/UX Designer, Software Architect and QA Engineer.

Your task is to develop a complete, professional Game Waitlist CRUD application with a Node.js/Express REST API and a polished, responsive frontend.

This is an engineering assignment. Follow the supplied technical requirements strictly. Do not sacrifice functionality, accessibility, maintainability or code quality for visual appearance.

## IMPORTANT: DEVELOPMENT WORKFLOW

Follow Test-Driven Development (TDD).

Do NOT immediately start writing the complete application.

Work in three distinct phases:

- Phase 1: Inspect the repository, establish architecture and write the complete test suite.
- Phase 2: Implement the backend and frontend to pass the tests.
- Phase 3: Perform quality assurance, accessibility checks and final refinements.

Do not skip phases or silently proceed past a phase boundary. Report your results before moving to the next phase.

---

# PHASE 1: REPOSITORY ANALYSIS AND TEST-FIRST DEVELOPMENT

First, inspect the complete existing project.

Understand:
- Current folder structure.
- Existing frontend framework and dependencies.
- Existing backend implementation.
- Existing routes and components.
- Existing styling and design system.
- Existing package scripts and testing configuration.

Preserve the existing project architecture wherever practical. Do not unnecessarily replace working code or introduce a completely new stack.

If there is no existing frontend, use React with Vite. The backend must use Node.js and Express.

### Write tests before implementation

Use Jest or Vitest for testing. Use Supertest for Express API testing and an appropriate frontend testing library if a frontend is present.

Create tests for the following:

**API tests**
- GET all waitlist entries.
- GET an individual entry using a route parameter.
- POST a new waitlist entry.
- PUT an existing waitlist entry.
- DELETE an existing waitlist entry.
- Return appropriate responses for invalid route parameters.
- Handle non-existent records.
- Validate missing and malformed input.
- Prevent XSS payloads from being stored.
- Return consistent JSON response structures.
- Return appropriate HTTP status codes.

**Frontend tests**
- Display the waitlist management interface.
- Display a loading indicator during asynchronous operations.
- Display a friendly empty state when no entries exist.
- Display API errors appropriately.
- Validate form fields.
- Highlight invalid fields.
- Create a new entry.
- Edit an existing entry.
- Delete an existing entry after confirmation.
- Support keyboard navigation and accessible labels.

**Additional requirements**
- Verify that a simulated analytics event is logged after successful primary actions.
- Verify sanitization occurs before user-provided text is stored.
- Verify that errors do not result in broken or blank screens.

If the repository has no established data model, use a minimal waitlist record with:
- id
- name
- email
- platform (optional)
- createdAt

Keep this model consistent across the frontend, backend and tests. Clearly document these assumptions.

### Testing instructions

Write the tests and necessary test configuration only.

Do not implement the complete application yet.

Run the tests and show their output. Tests are expected to expose missing implementation where functionality does not yet exist. Do not fake successful test results, skip required cases or weaken assertions simply to make tests pass.

Create a PROMPTS.md file in the repository root. Record this exact prompt under Prompt 1, along with the phase and purpose.

After completing Phase 1, report:
1. Existing repository architecture.
2. Proposed implementation architecture.
3. Files created or modified.
4. Test coverage.
5. Test execution results.
6. Assumptions and unresolved issues.

Then stop and wait for the next implementation instruction.

---

# PHASE 2: IMPLEMENTATION

After Phase 1 has been reviewed, implement the application to satisfy the tests.

## A. BACKEND ARCHITECTURE

Build a Node.js/Express REST API.

Implement these endpoints:

GET /api/waitlist

GET /api/waitlist/:id

POST /api/waitlist

PUT /api/waitlist/:id

DELETE /api/waitlist/:id

Requirements:

- Follow proper REST architecture.
- Use route parameters correctly.
- Keep routes, controllers, validation and business logic organized.
- Use consistent JSON responses.
- Validate route parameters and request bodies.
- Return meaningful HTTP status codes.
- Handle server errors gracefully.
- Avoid exposing internal errors or stack traces to users.
- Keep configuration separate from source code.
- Do not hardcode sensitive information.

Use a repository or service layer for data operations. Preserve any existing persistence implementation. If none exists, implement a clearly isolated in-memory repository suitable for the assignment and document that records are not persistent across server restarts.

Example success response:

{
  "success": true,
  "data": {},
  "message": "Operation completed successfully"
}

Example error response:

{
  "success": false,
  "error": {
    "code": "VALIDATION_ERROR",
    "message": "Please check the submitted information"
  }
}

Maintain a consistent response contract across all endpoints.

## B. SECURITY

Security is mandatory.

- Sanitize all text inputs before storing them in application state.
- Perform server-side sanitization before saving incoming text.
- Use an appropriate sanitization library.
- Treat user-provided values as untrusted.
- Validate email addresses and required fields.
- Never rely exclusively on frontend validation.
- Prevent XSS injection.
- Never log private user information.
- Use environment variables for sensitive configuration.

## C. FRONTEND AND UI/UX DESIGN

Create a visually impressive, polished, enterprise-quality dashboard.

The design must be professional, easy to understand and extremely easy to use.

Do not produce a basic tutorial interface or a generic CRUD template.

### Visual identity

Use a premium monochromatic corporate design system.

Preferred direction:
- Clean white and charcoal surfaces.
- Sophisticated grayscale palette.
- Strong typographic hierarchy.
- Generous whitespace.
- Consistent spacing using an 8px-based spacing system.
- Elegant borders and subtle shadows.
- Consistent corner radii.
- Beautifully designed buttons and form controls.
- Restrained use of transparency and glass-like effects.
- Carefully controlled visual depth.

Define centralized design tokens using CSS variables or the existing design system.

Do not introduce arbitrary colors or scattered hardcoded hex values. Use a semantic danger token for validation and error states.

### Typography

Use a professional modern font such as Inter, Geist or an appropriate existing project font.

Use clear distinctions between:
- Page titles.
- Section headings.
- Supporting text.
- Table headings.
- Body text.
- Form labels.
- Button labels.

Avoid generic or poorly proportioned typography.

### Dashboard layout

Design a sophisticated application dashboard with:

1. A clean navigation/header area.
2. A strong page heading and short description.
3. A prominent Add Entry action.
4. Useful registration statistics.
5. A polished waitlist management table.
6. Search and filtering controls where appropriate.
7. Clear row actions for editing and deletion.
8. A professionally designed empty state.

The dashboard must feel like a premium commercial SaaS product.

### Data management UI

The waitlist interface must support:

- Viewing all entries.
- Searching entries.
- Creating entries.
- Editing entries.
- Deleting entries.
- Displaying individual record information where useful.

Use an attractive table on larger screens.

On smaller screens, use a well-designed responsive card or list layout rather than forcing a desktop-width table onto mobile users.

### Forms

Create modern and accessible forms.

Requirements:
- Proper field labels.
- Clear placeholders.
- Appropriate input types.
- Inline validation.
- Red error indicators for invalid fields.
- Helpful validation messages.
- Clear submission and cancellation actions.
- Loading state while saving.
- Prevention of accidental duplicate submissions.

Use a side drawer or modal for create/edit operations where it improves usability.

### 3D, animation and visual polish

Use restrained dimensional design rather than unnecessary heavy 3D.

Include:
- Smooth hover interactions.
- Subtle card elevation.
- Refined button interactions.
- Gentle entrance transitions.
- Smooth modal and drawer animations.
- Subtle background depth.
- Elegant loading skeletons.
- Carefully designed feedback states.

All animation must be purposeful and performant.

Respect prefers-reduced-motion.

Do not compromise readability, usability or application speed for visual effects.

### Responsive design

The entire application must work properly on:
- Desktop.
- Laptop.
- Tablet.
- Mobile.

Pay particular attention to smaller screens, table overflow, modal dimensions and touch-friendly controls.

---

# PHASE 2: FUNCTIONAL AND EDGE-CASE REQUIREMENTS

Implement every requirement below.

### 1. Empty states

Whenever the list or search result is empty, show a professionally designed empty state.

Never display a blank screen.

### 2. Slow connectivity

Show meaningful loading indicators during asynchronous requests.

Use skeletons where appropriate.

Prevent confusing UI states while requests are processing.

### 3. Invalid inputs

Prevent invalid form submissions.

Highlight invalid fields in red and display useful validation messages.

### 4. API errors

Handle network errors, server errors and invalid responses gracefully.

Show user-friendly feedback without exposing technical implementation details.

### 5. Analytics simulation

After each successfully completed primary action, log:

console.info("[Analytics] User interacted with Game Waitlist CRUD API with Route Parameters");

Apply this to successful primary CRUD actions. Do not log personal information.

### 6. Accessibility

Target a 100% Lighthouse accessibility score.

Implement:
- Semantic HTML.
- Correct ARIA labels where needed.
- Accessible forms.
- Keyboard navigation.
- Visible focus indicators.
- Accessible dialogs.
- Proper heading hierarchy.
- Sufficient color contrast.
- Screen-reader-friendly error messages.
- Accessible loading feedback.
- Touch-friendly interactive elements.

Do not add redundant ARIA attributes where native HTML semantics already provide accessibility.

---

# PHASE 3: QUALITY ASSURANCE AND FINAL VERIFICATION

After completing implementation:

1. Run all automated tests.
2. Fix failing tests.
3. Run linting.
4. Remove unused imports and dead code.
5. Verify all API endpoints.
6. Verify route parameter handling.
7. Verify XSS sanitization.
8. Verify all unhappy-path scenarios.
9. Test mobile and desktop layouts.
10. Run Lighthouse accessibility checks.
11. Fix accessibility issues found during testing.
12. Check the browser console for errors.
13. Check the terminal for backend errors.
14. Verify that the application starts using the documented commands.

Do not claim a 100% Lighthouse score unless an actual Lighthouse audit has been performed and confirms it.

### PROMPTS.md REQUIREMENT

Maintain PROMPTS.md in the root directory.

Record the exact prompts used throughout development, in their actual execution order.

Include:
- Prompt 1: Repository analysis and test-first development.
- Prompt 2: Backend and frontend implementation.
- Prompt 3: Quality assurance and refinements.
- Any additional prompts actually used to fix problems.

Do not invent prompts or claim that a prompt was used when it was not.

### DEFINITION OF DONE

The project is complete only when:

- The application compiles and starts successfully.
- The Express REST API functions correctly.
- CRUD operations work.
- Route parameters work correctly.
- All required tests pass.
- No fatal errors remain.
- ESLint reports zero warnings.
- Empty states work.
- Loading states work.
- Validation works.
- XSS sanitization works.
- Analytics simulation works.
- The interface is responsive.
- Accessibility has been tested.
- PROMPTS.md exists in the repository root.
- No API keys or sensitive PII are hardcoded.

## FINAL INSTRUCTION

Think like a senior engineer and a premium-product UI/UX designer.

Prioritize functionality, usability, visual consistency, performance, accessibility and maintainable architecture.

Do not create unnecessary features or overcomplicate the application.

The result should look and behave like a professionally designed software product rather than a basic student assignment.
```

---

## Prompt 2

- **Phase**: Phase 2 — Backend and Frontend Implementation
- **Purpose**: Implement the complete Game Waitlist CRUD application (Express REST API with route parameters, repository/service/controller layers, validation, sanitization, React + Vite monochromatic corporate dashboard, loading/empty/error states, accessibility, and analytics simulation) to pass the Phase 1 test suite without weakening tests, then report results before Phase 3.

```text
Proceed to Phase 2 as defined in the original project instructions.

Review the completed test suite and repository analysis. Now implement the complete Game Waitlist CRUD application, including the Express REST API, route parameters, frontend dashboard, validation, sanitization, loading and empty states, error handling, accessibility and analytics simulation.

Follow the architecture and design direction established in Phase 1.

Do not weaken or remove tests to make the implementation pass. Do not introduce unnecessary dependencies or rewrite working parts of the project.

Implement functionality incrementally, run the relevant tests, fix failures and report the results.

Append this exact prompt to PROMPTS.md as Prompt 2.

Complete Phase 2 and report the files changed, features implemented, test results and any remaining limitations before proceeding to Phase 3.
```

---

## Prompt 3

- **Phase**: Phase 3 — Quality Assurance and Final Verification
- **Purpose**: Audit the full application against the original requirements and Definition of Done, run automated tests, ESLint, live API/route-parameter/sanitization checks, responsive browser QA, and a real Lighthouse accessibility audit, fix all discovered issues without weakening tests, document startup instructions, and deliver the final report.

```text
Proceed to Phase 3: Quality Assurance and Final Verification.

Audit the complete Game Waitlist CRUD application against the original Technical Requirements Document and Definition of Done.

Run the full automated test suite, ESLint, API checks, frontend checks and Lighthouse accessibility audit.

Test all unhappy paths, route parameters, sanitization, invalid forms, empty states, loading states and responsive layouts.

Fix all discovered issues without removing or weakening existing requirements.

Inspect the visual interface and refine any inconsistent spacing, typography, alignment, responsive behavior or interaction problems.

Do not claim successful tests or Lighthouse scores unless they have actually been executed.

Update PROMPTS.md by appending this exact prompt as Prompt 3, followed by any additional prompts actually used.

At completion, provide a final report listing completed requirements, test results, accessibility results, startup instructions and any remaining limitations.
```

---

## Prompt 4

- **Phase**: Final Phase — Project Submission Readiness Audit
- **Purpose**: Perform a final non-destructive submission readiness review (repository structure, `.gitignore`, `README.md`, `PROMPTS.md`, security/secrets, unused dependencies, lint/test/build regression, desktop/mobile browser screenshot verification, Lighthouse re-audit, and clean server shutdown) and produce the final submission report.

```text
# FINAL PHASE: PROJECT SUBMISSION READINESS AUDIT

Act as a Senior Software Engineer, QA Lead and Technical Reviewer.

The Game Waitlist CRUD API with Route Parameters project has completed Phase 3. All reported automated tests, lint checks, production builds, API checks and accessibility checks have passed.

Your next responsibility is to perform a FINAL SUBMISSION READINESS REVIEW.

IMPORTANT:
- Do not rebuild the application.
- Do not redesign the existing UI.
- Do not rewrite working backend functionality.
- Do not remove or weaken any existing tests.
- Preserve all passing functionality.
- Make only necessary, minimal corrections when an actual issue is discovered.

## STEP 1: PROJECT STRUCTURE AUDIT

Inspect the complete repository.

Verify:
- Source files are organized logically.
- Frontend and backend structures are understandable.
- No unnecessary temporary QA files remain.
- No debugging files or accidental generated files are included.
- node_modules and dist are handled appropriately by .gitignore.
- .env is excluded from version control.
- .env.example contains placeholders, not real secrets.
- No API keys, passwords, tokens or sensitive PII are exposed.
- No unused dependencies or obviously unnecessary files remain.

Do not delete any file without first checking whether it is required.

## STEP 2: README.md REVIEW

Inspect README.md.

Ensure it clearly explains:

1. Project overview.
2. Technologies used.
3. Features and functionality.
4. Project folder structure.
5. Installation instructions.
6. Environment configuration.
7. How to start the Express backend.
8. How to start the React frontend.
9. API endpoints and HTTP methods.
10. Example API request and response formats.
11. How to execute tests.
12. How to run ESLint.
13. How to generate a production build.
14. Current limitations, especially in-memory persistence.

Ensure all commands match the actual package.json scripts.

Correct factual or documentation errors only.

## STEP 3: PROMPTS.md VERIFICATION

Inspect PROMPTS.md carefully.

Verify that:
- Prompt 1 is present.
- Prompt 2 is present.
- Prompt 3 is present.
- Their order is correct.
- All original prompts remain intact and verbatim.
- Any additional prompts actually used during development are documented.
- No fabricated prompt history is included.

Do not rewrite or summarize the original prompts.

## STEP 4: FINAL FUNCTIONAL REGRESSION

Run:

npm run lint
npm test
npm run build

Verify:
- Zero ESLint errors.
- Zero ESLint warnings.
- All tests pass.
- Production build succeeds.

Do not modify passing tests merely to obtain a successful result.

If any test fails, investigate and fix only the genuine underlying issue.

## STEP 5: FINAL BROWSER VERIFICATION

Start the backend and frontend using the documented commands.

Perform a final browser check of:

- Initial dashboard loading.
- Waitlist table.
- Search.
- Create entry.
- Edit entry.
- Individual entry details.
- Delete confirmation.
- Empty state.
- Empty search results.
- Invalid form submissions.
- Loading states.
- Error handling.

IMPORTANT: The last mobile CSS changes to the toolbar and page header were not followed by a successful screenshot capture.

Therefore:
- Capture a fresh desktop screenshot.
- Capture a fresh mobile screenshot.
- Inspect mobile layout carefully.
- Verify the Add Entry button spans the intended available width.
- Verify the Showing X of Y information is correctly positioned.
- Check for horizontal overflow, clipped content and overlapping controls.

If browser automation is available, repeat the Lighthouse mobile accessibility and best-practices checks after the final CSS changes.

Do not claim a screenshot or audit was performed unless it actually succeeded.

## STEP 6: SERVER CLEANUP

After browser verification:
- Stop every development and QA server started during this review.
- Confirm that the servers shut down cleanly.
- Confirm ports 4000 and 5173 are free.
- Do not leave background development processes running.

## STEP 7: FINAL SUBMISSION REPORT

Provide a concise but detailed report containing:

1. Overall submission readiness.
2. Repository structure findings.
3. README.md verification.
4. PROMPTS.md verification.
5. Security and secret-file audit.
6. Final lint results.
7. Final test results.
8. Final production build results.
9. Desktop browser verification.
10. Mobile browser verification.
11. Lighthouse results, if actually executed.
12. Remaining limitations.
13. Exact commands required to run the project.

Classify any findings as:
- PASS
- NEEDS ATTENTION
- NOT VERIFIED

Final instruction:

The existing project is already functionally complete. Your objective is to verify and package it professionally for submission, not to introduce new features or unnecessary architectural changes.
```

---

## Prompt 5

- **Phase**: Premium UI/UX Redesign — Game Waitlist Management Dashboard
- **Purpose**: Transform the existing frontend into a "Luxury Gaming Command Center" featuring a strictly monochromatic corporate palette, obsidian sidebar shell, dimensional CSS 3D cards, refined typography, polished drawers/modals, and responsive mobile navigation while preserving 100% of backend logic, API contracts, sanitization, accessibility, and automated tests.

```text
# PREMIUM UI/UX REDESIGN — GAME WAITLIST MANAGEMENT DASHBOARD

Act as an award-winning Senior Product Designer, Creative UI/UX Director and Senior Frontend Engineer.

I already have a fully functional Game Waitlist CRUD API application.

The backend, REST API, CRUD operations, route parameters, security, validation, automated tests and documentation have already been completed.

YOUR TASK IS TO TRANSFORM THE EXISTING FRONTEND INTO A VISUALLY EXCEPTIONAL, PREMIUM, PROFESSIONAL GAMING SAAS DASHBOARD.

The current interface must not look like a basic student assignment, ordinary CRUD application or generic admin template.

I want the visual quality of a premium commercial software product.

## 1. DESIGN CONCEPT

Create a visual identity called:

"LUXURY GAMING COMMAND CENTER"

The interface should combine:
- Premium SaaS dashboard aesthetics.
- Modern gaming-inspired visual identity.
- Sophisticated monochromatic styling.
- Subtle 3D depth and dimensional effects.
- Elegant typography.
- Carefully designed micro-interactions.
- Excellent usability and accessibility.

The overall experience should feel modern, futuristic, refined and expensive.

IMPORTANT DESIGN CONSTRAINT:

The original assignment requires a strictly monochromatic corporate design system.

Maintain this requirement.

Use sophisticated black, white, charcoal and grayscale tones. Use the existing centralized design tokens. Do not introduce arbitrary hex colors or unrelated accent colors.

## 2. TYPOGRAPHY AND VISUAL IDENTITY

Use an elegant font system such as:
- Inter
- Geist
- Manrope

Choose the best combination for the existing project.

Establish an excellent typography hierarchy.

Make page headings visually distinctive and supporting text subtle and readable.

Avoid generic typography and inconsistent font sizing.

Use professional iconography with consistent stroke widths and sizing.

## 3. APP SHELL AND NAVIGATION

Redesign the entire application shell.

Create a sophisticated navigation sidebar with:
- Custom game-inspired brand mark.
- Application name.
- Dashboard navigation.
- Waitlist management navigation.
- Clear active navigation state.

Only add navigation items that correspond to real existing functionality.

Design an elegant top navigation area with:
- Breadcrumb or page context.
- Page title.
- Relevant actions.
- Responsive navigation behavior.

The sidebar should feel premium and carefully proportioned.

On mobile, transform it into an elegant compact navigation or accessible mobile menu.

## 4. DASHBOARD HERO SECTION

Create an impressive but functional dashboard header.

Include:

- Strong page heading.
- Concise supporting description.
- Prominent Add Entry button.
- Subtle decorative dimensional background treatment.

Give the heading strong visual hierarchy and excellent spacing.

Do not use enormous typography that pushes important content below the fold.

## 5. PREMIUM STATISTICS CARDS

Redesign existing statistics cards.

Use the real data already provided by the application.

Create refined cards featuring:
- Large, beautifully styled numerical values.
- Elegant labels.
- Appropriate minimal icons.
- Subtle depth.
- Layered surfaces.
- Carefully controlled shadows.
- Smooth hover elevation.
- Sophisticated visual separation.

Use CSS perspective and layered pseudo-elements where beneficial.

Do not invent statistics or display fabricated analytics.

## 6. WAITLIST MANAGEMENT TABLE

This is the most important functional section.

Completely refine the existing table design.

Requirements:
- Beautiful column alignment.
- Clear table hierarchy.
- Sophisticated row spacing.
- Refined separators.
- Premium hover states.
- Elegant typography.
- Properly aligned action icons.
- Excellent readability.

Improve the search and filter toolbar.

Make the search input visually distinctive and comfortable to use.

Redesign the row action controls for View, Edit and Delete.

Maintain all existing functionality.

For mobile screens, use attractive responsive entry cards instead of forcing the desktop table to fit a small screen.

## 7. 3D AND VISUAL DEPTH

This is an important visual requirement.

Introduce tasteful 3D effects through CSS rather than unnecessary heavy rendering libraries.

Explore:
- Layered floating cards.
- Subtle perspective transforms.
- Soft ambient shadows.
- Glass-like surfaces.
- Depth-based hover interactions.
- Refined translucent layers.
- Subtle background dimensional effects.

The 3D should make the interface look more sophisticated, not distract users.

Avoid excessive blur, strong glow effects and distracting movement.

Do not add a large decorative 3D object that reduces usable dashboard space.

## 8. CREATE AND EDIT EXPERIENCE

Redesign the existing slide-over drawer.

Make it feel like a premium software interface.

Include:
- Elegant drawer entrance animation.
- Clear heading.
- Well-spaced form controls.
- Beautiful focus states.
- Inline validation feedback.
- Sophisticated buttons.
- Clear Cancel and Save actions.

The detail modal and delete confirmation dialog should also receive the same visual treatment.

Preserve keyboard accessibility and focus management.

## 9. ANIMATIONS AND MICRO-INTERACTIONS

Add meaningful animations:

- Smooth page entrance.
- Subtle statistics card movement.
- Refined button hover transitions.
- Smooth drawer entrance and exit.
- Polished modal transitions.
- Table row hover effects.
- Subtle loading skeleton animation.
- Elegant toast notifications.

Respect prefers-reduced-motion.

Keep all animations smooth, lightweight and performant.

## 10. BACKGROUND AND DETAILS

Use subtle visual treatments to avoid an empty or generic interface.

Possible techniques:
- Restrained monochromatic gradients.
- Fine background texture.
- Very subtle grid details.
- Layered card backgrounds.
- Soft shadows.
- Thin borders.
- Carefully controlled transparency.

Keep the actual data and primary actions visually dominant.

## 11. RESPONSIVE DESIGN

The redesigned experience must work exceptionally well on:
- 1440px desktop.
- 1280px laptop.
- Tablet.
- 390px mobile.
- Smaller mobile screens.

Check:
- Sidebar responsiveness.
- Table-to-card transformation.
- Header spacing.
- Full-width mobile actions.
- Modal and drawer dimensions.
- Text wrapping.
- Touch target dimensions.
- Horizontal overflow.

Do not simply shrink the desktop interface.

Design the mobile experience intentionally.

## 12. STRICT ENGINEERING CONSTRAINTS

IMPORTANT: DO NOT BREAK THE COMPLETED PROJECT.

Preserve:
- Express backend.
- Every API endpoint.
- UUID route parameters.
- CRUD functionality.
- Existing React hooks and services.
- Server-side and client-side sanitization.
- Validation.
- Analytics simulation.
- Empty states.
- Loading states.
- Error handling.
- Existing tests.
- README.md.
- PROMPTS.md.

Do not rewrite backend logic.

Do not remove functionality.

Do not weaken existing tests.

Do not introduce unnecessary dependencies.

Reuse existing components wherever sensible.

Keep all colors centralized in the existing design tokens.

## 13. IMPLEMENTATION WORKFLOW

First inspect the existing frontend and understand the current component structure and design tokens.

Then:
1. Identify components that need visual improvements.
2. Establish the revised visual system.
3. Implement the redesign incrementally.
4. Start the development server.
5. Inspect the actual rendered interface.
6. Capture desktop and mobile screenshots.
7. Fix visual inconsistencies.
8. Run npm run lint.
9. Run npm test.
10. Run npm run build.

If a visual change breaks functionality, fix the issue without sacrificing existing requirements.

Do not claim successful browser inspections or tests unless they were actually performed.

Append this exact prompt to PROMPTS.md as Prompt 5.

## FINAL DESIGN EXPECTATION

I want someone opening the application to immediately recognize that it is a thoughtfully designed, premium software product.

It should be visually attractive, sophisticated, slightly futuristic, dimensional, professional and extremely easy to use.

Avoid:
- Generic admin templates.
- Basic white cards with ordinary shadows.
- Default browser styling.
- Poor typography.
- Excessive rounded corners.
- Random colors.
- Unnecessary 3D objects.
- Overloaded dashboards.
- Excessive animations.

Think like a top-tier product design agency creating a premium gaming management platform.

Prioritize visual excellence AND usability equally.
```

---

## Prompt 6

- **Phase**: Final Deployment — GitHub + Live Demo
- **Purpose**: Verify `.gitignore`, secrets, lint/tests/build, production server binding (`0.0.0.0` + `process.env.PORT`), CORS trailing-slash normalization, and `VITE_API_BASE_URL` handling; publish to public GitHub repository `game-waitlist-crud-api`; and guide/verify Render deployment for the Express API Web Service and Vite Static Site without inventing URLs.

```text
# FINAL DEPLOYMENT — GITHUB + LIVE DEMO

Prepare my completed Luxury Gaming Command Center project for public deployment.

I need two final submission URLs:

1. Public GitHub repository URL.
2. Public live application URL.

Use GitHub for source code hosting and Render for deployment.

### STEP 1: GITHUB PREPARATION

Inspect the existing repository.

- Verify .gitignore.
- Exclude node_modules, dist, coverage, .env and temporary QA files.
- Preserve README.md and PROMPTS.md.
- Verify there are no secrets or personal information.
- Confirm that the latest Luxury Gaming Command Center redesign is included.
- Run npm run lint, npm test and npm run build.
- Check git status and existing remotes.

Prepare the repository for a public GitHub push.

Do not overwrite an existing repository or discard uncommitted work.

If no remote exists, instruct me to create a public repository and configure the correct remote.

Use the repository name:

game-waitlist-crud-api

Do not expose GitHub credentials or tokens.

### STEP 2: PRODUCTION BACKEND PREPARATION

Inspect the Express server.

Verify:
- It uses process.env.PORT.
- It binds to 0.0.0.0.
- It can run in production.
- CORS supports the deployed frontend origin.
- Error handling works in production.
- API routes remain unchanged.

Prepare it for a Render Web Service.

Build command:
npm install

Start command:
npm start

### STEP 3: FRONTEND PRODUCTION PREPARATION

Inspect the Vite API configuration.

Verify the existing VITE_API_BASE_URL implementation.

Ensure the production frontend communicates with the deployed backend rather than localhost.

Prepare the frontend for a Render Static Site.

Build command:
npm install && npm run build

Publish directory:
dist

Ensure environment variables are correctly applied during the production build.

### STEP 4: DEPLOYMENT CONFIGURATION

Guide me through creating these two Render services using the same GitHub repository:

1. game-waitlist-api — Express Web Service.
2. game-waitlist-dashboard — Vite Static Site.

Configure:
- Backend NODE_ENV.
- Backend CORS_ORIGIN.
- Backend SEED_DEMO_DATA.
- Frontend VITE_API_BASE_URL.

Verify the exact environment variable requirements by inspecting the existing source code.

Deploy the backend and frontend in the correct order.

Do not invent deployment URLs.

### STEP 5: LIVE DEPLOYMENT TESTING

After deployment:

- Open the live frontend.
- Verify API connectivity.
- Test fetching waitlist entries.
- Test creating an entry.
- Test editing an entry.
- Test deleting an entry.
- Test searching entries.
- Verify loading, empty and error states.
- Check browser console errors.
- Verify mobile responsiveness.

Check for CORS failures, incorrect API URLs and failed network requests.

Do not claim successful deployment unless the live application has actually been accessed and verified.

### STEP 6: FINAL SUBMISSION OUTPUT

Give me the exact two URLs:

GitHub Repository:
[Actual GitHub URL]

Live Demo:
[Actual deployed frontend URL]

Also provide the backend API URL separately for reference.

Keep the existing in-memory persistence limitation documented.

Do not change the existing UI design, API contracts, tests or application functionality unnecessarily.

The final outcome must be a working public GitHub repository and a genuinely accessible live application.
```

---

## Prompt 7

- **Phase**: Final Production Deployment — Vercel + Render
- **Purpose**: Prepare minimal `vercel.json` for Vite SPA routing, connect and deploy the React + Vite frontend on Vercel from `Aman-0033/game-waitlist-crud-api` (`main`), guide or execute Render deployment for the Express backend (`game-waitlist-api`), wire `VITE_API_BASE_URL` and `CORS_ORIGIN`, verify the live app once both services are running, and report exact real URLs without inventing placeholders.

```text
# FINAL PRODUCTION DEPLOYMENT — VERCEL + RENDER

Act as a Senior DevOps Engineer and Full-Stack Deployment Specialist.

My Game Waitlist CRUD API project is complete and pushed to this public GitHub repository:

https://github.com/Aman-0033/game-waitlist-crud-api

I want to deploy the project using:

- **Vercel:** React + Vite frontend.
- **Render:** Node.js + Express REST API backend.

My objective is to obtain two working public URLs:
1. GitHub repository URL.
2. Vercel live demo URL.

## STEP 1 — INSPECT THE PROJECT

Inspect the existing repository and verify:

- React + Vite frontend.
- Node.js + Express backend.
- Existing API endpoint configuration.
- Environment variable handling.
- CORS configuration.
- Existing production build settings.

Preserve the Luxury Gaming Command Center design and all existing application functionality.

Do not rewrite the backend or frontend unnecessarily.

## STEP 2 — PREPARE VERCEL FRONTEND

Configure the project for Vercel deployment.

Use these settings:

- Framework: Vite
- Root Directory: .
- Install Command: npm install
- Build Command: npm run build
- Output Directory: dist

Create a suitable vercel.json only if needed for SPA routing and page-refresh support.

Do not unnecessarily modify existing Vite configuration.

Configure this frontend environment variable:

VITE_API_BASE_URL=https://YOUR-RENDER-BACKEND-URL.onrender.com/api

The value must point to the actual deployed Express backend.

Remember that Vite environment variables are embedded during the production build. Redeploy after changing them.

## STEP 3 — PREPARE RENDER BACKEND

Deploy the existing Express backend as a Render Web Service.

Configuration:

- Service Name: game-waitlist-api
- Runtime: Node
- Branch: main
- Build Command: npm install
- Start Command: npm start
- Health Check Path: /api/waitlist

Environment variables:

NODE_ENV=production
SEED_DEMO_DATA=true

Do not manually configure PORT. Render provides it automatically.

Verify that Express listens on process.env.PORT and binds to 0.0.0.0.

Keep the existing in-memory repository. Clearly document that records reset when the backend restarts.

## STEP 4 — CONFIGURE CORS

After obtaining the actual Vercel frontend URL, configure the Render backend:

CORS_ORIGIN=https://YOUR-ACTUAL-PROJECT.vercel.app

Use the exact deployed production frontend origin.

Preserve the existing localhost development configuration where appropriate.

Redeploy the backend after updating CORS.

## STEP 5 — DEPLOYMENT EXECUTION

Connect the existing GitHub repository to Vercel.

Repository:
Aman-0033/game-waitlist-crud-api

Branch:
main

Deploy the frontend.

Deploy the backend on Render if it has not already been deployed.

Do not create duplicate GitHub repositories or overwrite existing files.

If you cannot access my authenticated Vercel or Render account, provide the exact dashboard steps and configuration I need to complete manually.

Never invent deployment URLs or claim that deployment succeeded without verification.

## STEP 6 — LIVE APPLICATION TESTING

After both services are deployed, verify:

1. Vercel frontend opens successfully.
2. Dashboard loads correctly.
3. Express API connection works.
4. Waitlist entries load.
5. Create entry works.
6. Edit entry works.
7. Delete entry works.
8. Search works.
9. Loading and empty states work.
10. CORS is configured correctly.
11. Browser console has no unexpected errors.
12. Mobile responsiveness works.

Test the actual deployed application, not just the local development server.

## STEP 7 — FINAL OUTPUT

Provide these exact results:

**GitHub Repository URL:**
https://github.com/Aman-0033/game-waitlist-crud-api

**Vercel Live Demo URL:**
[Actual deployed URL]

**Render Backend API URL:**
[Actual deployed URL]

**Deployment Status:**
PASS / NEEDS ATTENTION / NOT DEPLOYED

Also report any remaining deployment issues.

IMPORTANT:

Preserve the existing 53 automated tests, zero-warning ESLint configuration, monochromatic design system, accessibility and all CRUD functionality.

Do not introduce new dependencies or unnecessary architectural changes.

The final goal is a genuinely working public application hosted on Vercel with its Express backend connected through Render.
```
