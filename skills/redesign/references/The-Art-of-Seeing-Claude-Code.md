# The Art of Seeing · Claude Code redesign brief

**Create exactly one deliverable, a standalone interactive `Redesign.html` outside my project. Treat the whole existing project as read-only. Do not change a single line of my code.**

Use `frontend-design`, `impeccable`, and `gsap-scrolltrigger` for the distinct responsibilities below. Choose additional skills from the included guide only when you can name the problem they solve. My app already has a visual identity. Preserve its best details and make the redesigned experience feel more deliberate, expressive, and easy to use.

## What this file contains

The project brief defines what to design. The skill guide tells you how to choose specialists and resolve disagreements. Section A on protecting the project takes precedence over all later format and workflow examples. The second edition of *The Art of Seeing* by Aditya Sharma supplies the design method. Read all three through the final standalone `END OF FILE` line. Read in consecutive chunks if necessary. Track the last line read so a long section or a context reset never hides the rest.

| Where to look | Lines in this file |
| --- | --- |
| A · Read-only boundary and output | 31–55 |
| Full project brief and interaction requirements | 59–167 |
| B · Primary skills, selection and motion examples | 172–234 |
| C · All 49 supplied entries plus the scroll skill | 238–354 |
| D1 · 14 additional scroll pairings | 358–383 |
| D2 · 64 supplied pairings and their conditions | 385–466 |
| D3–D4 · 12 combinations and 13 conflicts | 468–562 |
| E · 15 tasks, 7 examples and delivery checks | 566–622 |
| Book credits and Part A · Instructions for Claude | 626–903 |
| Part B · Contents and introduction | 907–1000 |
| Learning to see | 1002–1250 |
| Patterns and mental models | 1252–1360 |
| The eight-phase method | 1362–1746 |
| The craft library | 1748–2027 |
| Deciding | 2029–2197 |
| Practice | 2199–2429 |
| Redesign checklist, glossary and sources | 2431–2639 |

## A. Protect the original and deliver only the artifact

These instructions govern the entire request, including later examples, older planning rules, optional skills, and their suggested workflows. The only authorized implementation is the separate prototype. I authorize completing the audit, plan, design, prototype, and validation in this task. The book’s examples, skill names, and sample tasks are references. Apply them to the actual app. Keep the plan, comparison notes, references, skill choices, design specifications, and verification results inside the artifact. Continue through delivery without pausing for routine design decisions.

### Set the boundary before the first action

1. Identify the project root, any containing repository or workspace, linked packages, and the original design sources. Treat them all as read-only, including hidden, ignored, generated, untracked, staged, and already modified files. Use a read-only mount or existing read-only access if available. Never change the original permissions to achieve this.
2. Select an empty, private output location outside those roots. Resolve actual paths, symlinks and junctions before writing. Use a fresh location if a file already exists. A native artifact area is acceptable when it can provide the same downloadable HTML. If there is no safe external destination, return the complete HTML as a single self-contained artifact in the response. Never fall back to writing under the project.
3. Record a read-only baseline before analysis. Where Git is available, use read-only inspection with optional locks disabled to record existing staged, unstaged and untracked state. Include content fingerprints of relevant files and an inventory of paths where practical. Keep these records in memory or private external scratch. An already dirty working tree belongs to me. Leave it exactly as you found it.
4. Inspect routes, components, styles, tokens, tests, existing documentation, screenshots and authorized design references. Use static inspection first. Observe an existing isolated demo only if it cannot write to the project or real services. If execution is essential, run a disposable, independent copy outside the workspace with local sample data, no secrets, no production connections, no links back and all caches redirected outside. Otherwise use a labeled reconstruction. Never run the original project in place.
5. Keep the prototype independent. Embed its HTML, CSS, JavaScript, mock fixtures, and permitted assets in one file. Avoid runtime network requests, external scripts, local filesystem imports, analytics, credentials and live APIs. Simulate every save, deletion, message, payment, and permission change in memory. Provide reset. Open the exported file offline and verify it still works when moved.

### Prohibited actions

- No edits, comments, formatting, renames, deletions, generated files, snapshots, logs, or new directories anywhere in the original workspace. Even an ignored preview folder is out of scope.
- No installing or upgrading tools, packages, plugins, skills, fonts or dependencies. No changes to manifests, lockfiles, hooks, IDE settings, environment files, local skill memory or configuration. Do not create `DESIGN.md`, `PRODUCT.md`, `REDESIGN-PLAN.md`, `system.md`, `MASTER.md`, or any other sidecar document.
- No branch switching, staging, committing, stashing, worktrees, resets, reverts, cleaning, pulling, pushing, pull requests or deployments. Editing something temporarily and restoring it later still violates this request.
- No writes to Figma, shared documents, databases, external services, user accounts or production systems. Use public design research queries without uploading private source, screen captures or customer data. Use the same sanitized content for both sides of each comparison.
- Never let a tool’s automatic defaults expand its scope. If an operation may write into the project, change a setting, call a live service or create another deliverable, skip that operation and use a safe alternative. This also applies to watchers, post-run hooks, auto-fixes and documentation generators.

### Before you hand it over

Recheck the baseline without changing any files. Compare paths, relevant contents and Git state with what you recorded. An empty `git diff` alone cannot demonstrate that new, staged or ignored files were untouched. Never undo someone else’s changes to make the comparison pass. If an unexpected difference appears, stop the operation that may be responsible, report the difference and avoid claiming a clean result.

Leave only one finished artifact. Keep any private temporary work outside the project and discard only scratch resources you created. Inside the artifact, show what you checked, what you could not verify and any differences. Deliver a link or path to the HTML and a brief status in chat. No separate source bundle, screenshots, implementation patch, plan or second report.

---

# Redesign my app, screen by screen

Act as my senior product designer, interaction designer, and frontend prototyper. I’ve already designed the entire app. It works visually and has a personality I want to keep. What’s missing is a sense of surprise and precision, especially when I move between screens, open a drawer, change something, and see the result.

**Build one high-fidelity, interactive design artifact where I can compare the current app with your redesign, screen by screen, then use the redesigned experience end to end.** Include every screen, drawer, popup, and meaningful state. Show me what changed, why it looks better, how it helps the person using it, and what we give up.

I want the app to feel **calm at rest, expressive in motion, and unmistakably ours**. Give me a reason to remember it after I close it.

## 1. Start with the actual product

Use the project, design files, running app, screenshots, and recordings I provide. If *The Art of Seeing* is attached, read it through `END OF FILE` and use its method to guide your decisions. I’m explicitly asking you to complete the audit, plan, design, prototype, and validation in this task. Put the plan inside the artifact and continue through delivery without waiting for approval between phases.

Keep the original app and design files intact. Do not deploy changes or write to production data. Build the prototype separately using local sample data. Simulate saves, payments, messages, and destructive actions. Keep private information out of the artifact and external searches.

- Identify who uses the app, what they came to do, what matters to the business, and which constraints must survive the redesign. Label assumptions.
- Walk the primary journey from entry to completion, then try backing out, making a mistake, and recovering. Identify at least three strengths worth protecting.
- If there is no app or visual source to inspect, ask for one before inventing a baseline. If only part is available, continue with that part and identify exactly what is missing.

## 2. Map the entire experience

Build a searchable inventory in journey order. Inspect routes, navigation, component definitions, conditional rendering, and the actions that open overlays. Cross-check what you find against the running interface wherever possible. A route list alone misses much of the product.

| Include | Look for |
| --- | --- |
| Screens | Entry points, onboarding, tabs, nested pages, detail views, settings, and every step of a multi-step flow |
| Overlays | Side drawers, bottom sheets, dialogs, popups, confirmations, nested overlays, and full-screen previews |
| Controls and feedback | Menus, pickers, filters, search, tooltips, inline editors, banners, toasts, and undo |
| States | First visit, populated, empty, loading, no results, validation errors, failed requests, retry, success, disabled, read-only, and permission differences |
| Layout variants | Supported devices, themes, viewport changes, long content, and the on-screen keyboard |

Give each distinct view a stable ID. Record its parent, trigger, task, source, available states, and completion status. Link each entry directly to its comparison. A shared component can reuse one design, but every place it opens must be traceable. Show separate comparisons when its content, risk, or behavior changes.

For each view, describe what catches your eye first, what fits before scrolling, and where the next action leads. Look for facts that are hidden, related elements scattered apart, competing visual priorities, descriptions that could become visual previews, and actions too far from the decision. Prioritize harm and task blockers before cosmetic issues.

## 3. Research the current market with a purpose

Browse current references before settling on a style. Start with **Pinterest** for visual ideas. Study **three direct competitors** and **two products from other fields** that solve similar interaction problems. Use real product flows, public demos, Mobbin, Page Flows, or comparable sources for behavior. Look at how a flow ends and how it handles errors.

Search for the specific problem you found. For instance, investigate how a product lets someone edit an item and return to the exact place they left in a long list.

Create a compact reference board. For each useful example, include a direct link, the specific detail you observed, the problem it solves, and where you would adapt or reject it in this app. Distinguish shipped interfaces from concept shots. If a source is inaccessible, say so and use what you can verify. Never invent research, links, user feedback, or performance gains.

## 4. Find a distinctive visual direction

Use the same important screen and its most closely related interaction to explore **three genuinely different layouts**. Change the reading order, grouping, use of space, or interaction model. Keep the content and task identical. Show the alternatives as small studies, choose one, and explain the trade-off. Carry the winning direction through the entire app.

- **Hierarchy.** Decide what the eye should land on first. For every element you emphasize, name what becomes quieter. Put the facts people need beside the action they inform.
- **Composition.** Use deliberate alignment, compact spacing within groups, and breathing room between them. Keep useful content visible. Reserve cards, dividers, shadows, and rounded containers for boundaries that mean something.
- **Identity.** Find one recognizable detail in the existing product and develop it into a recurring visual or interactive signature. Show how it works in a busy screen, a small overlay, and a quiet state. Check whether the app still feels like itself with the logo covered.
- **Craft.** Specify the type scale, weights, line heights, spacing, colors by purpose, radii, icon treatment, and elevation. Reuse the existing design system where it works. Show exactly which shared values change and why.
- **Restraint.** Avoid default gradients, glass panels, oversized headings, rows of pills, and decorative charts that could belong to any app. Keep familiar controls easy to recognize. If a screen already works beautifully, preserve it and explain why.

## 5. Make motion part of the experience

Prototype the motion so I can feel it. Aim for responsive feedback throughout the app and a few memorable transitions tied to its core activity. Choose one signature interaction from the actual product and refine its opening, interruption, reversal, completion, and return.

| Moment | What the animation should communicate | Starting duration |
| --- | --- | --- |
| Press, toggle, or selection | The input registered immediately | 80–150 ms |
| Menu, tooltip, or inline change | Which control owns the new information | 120–200 ms |
| Drawer, sheet, or dialog | Where the new layer came from and what remains underneath | 180–300 ms |
| List to detail and back | Which item carried across and where to resume | 220–350 ms |
| Save, failure, or undo | What actually changed and what the user can do next | 150–250 ms |

**Example of the level of detail I want.** If the app has a list editor, keep the selected row visible as its drawer opens. On a successful save, close the drawer toward its origin, briefly highlight only the changed value, and restore focus to the row. On failure, keep the drawer open with the draft intact. On cancel, return to the same scroll position with no success animation.

Adapt the timing to the interaction. Define the trigger, moving element, start and end values, easing, duration, exit behavior, and reduced-motion version for each recurring pattern. Keep controls responsive during transitions. Avoid replaying entrance sequences on routine visits. Respect the device’s reduced-motion preference and provide a visible replay control in the artifact.

## 6. Build the comparison artifact

Deliver a runnable HTML or React prototype, or an equivalent interactive artifact supported by your environment. Open directly on the most revealing before-and-after comparison. Keep the review controls visually separate from the app.

1. **Browse.** Group the inventory by flow. Include search, previous and next controls, a state selector, and coverage counts. Let me jump straight to a particular popup or error.
2. **Compare.** On wide screens, show **Current** on the left and **Redesign** on the right at the same scale. Provide a full-size toggle for detailed inspection. On narrow screens, switch between versions without losing the selected item, state, or scroll context.
3. **Match.** Use the same viewport, content, names, images, values, and scenario on both sides. Use original captures when available. Label reconstructions and unavailable states clearly. For a new state, explain the gap on the Current side and show the proposal on the Redesign side. If wording changes, show the original and proposed copy together.
4. **Interact.** Let me open an overlay from its real trigger, use its controls, submit or cancel, and see what happens on the parent screen. Let me replay transient feedback and switch between success and failure. Provide a reset action.
5. **Try the redesign.** Offer a full-screen mode with review controls tucked away. Connect the primary and secondary journeys so I can experience the app continuously. Clearly identify any simulated or unavailable behavior.

### Explain each comparison

Place short, numbered annotations beside the relevant elements. Let me hide them. Keep the most important decision visible and group secondary details in an expandable panel. Explain a recurring change once and link back to it wherever it applies.

| Question | What to show |
| --- | --- |
| What is the person trying to do? | One sentence in their words |
| What works today? | The strongest existing detail and how you preserved it |
| What changed and why? | The exact element, its old and new treatment, and the expected visual and practical effect |
| What did it cost? | What became less prominent, what the original did better, and how you handled that risk |
| How can I check it? | A short task with an observable pass condition |

**Example annotation.** “I moved ‘2 active filters’ from the page title into the ‘Filters (2)’ button. The title now fits on one line at 360 px, and the count sits beside the control that changes it. The smaller count is easier to miss, so the button also has a distinct active state. Clear both filters and check that the button returns to ‘Filters’ without shifting the toolbar.”

Distinguish what you observed from what you inferred. Use concrete details like alignment, contrast, distance, reading order, and number of actions. A claim that something “looks more modern” needs a visible explanation.

## 7. Verify and deliver

Before handing it over, run the artifact and inspect the rendered result. Fix issues you find and repeat the relevant checks.

- [ ] Every discovered screen and overlay has a comparison or a clearly identified gap. The coverage counts match the inventory.
- [ ] Every existing action remains reachable. Record where anything moved, merged, or became hidden. Preserve permissions, warnings, confirmations, and business rules.
- [ ] The main journey works from start to finish. Test back, cancel, retry, rapid repeated input, and a failure followed by recovery.
- [ ] Check applicable layouts at 360, 768, 1024, and 1440 px. Stress-test long names, large values, missing images, dense content, and 200% text zoom.
- [ ] Check contrast, visible keyboard focus, labels, touch targets, modal focus containment and return, non-color status cues, and reduced motion.
- [ ] Compare the same task in both versions. Report observable differences such as steps, scrolling, and visible decision information. Label predicted user outcomes as hypotheses.
- [ ] The artifact opens without broken assets or dead review controls. Report any checks you could not run.

Work through larger apps in batches inside the same artifact. Continue past the first flow until every accessible view is covered. If you encounter a hard limit, mark the result as partial and list the remaining IDs.

**Lead your handoff with the working artifact.** Then give me the three changes that matter most, the interaction I should try first, and the number of screens, overlays, and states covered versus discovered. List any gaps and what you need to resolve them. Keep the detailed research, design decisions, component specifications, and test notes inside the artifact.


---

# B. How to use the skills on this redesign

## B1. Three primary skills, three separate jobs

For all three names, check which installed skill or plugin actually provides the capability, read its instructions, then use it within the read-only boundary. Treat names in the supplied catalog as discovery hints. A folder name, an older command, or a mention in a guide does not prove availability. Verify the local identifier and allowed invocation before using it. Do not install anything.

| Primary skill | When it leads | What to do in this assignment | Evidence in the artifact |
| --- | --- | --- | --- |
| `impeccable` | First audit, then final refinement | Critique the original. Find what competes for attention, what breaks, and what already works. After the prototype is built, revisit the same findings and refine the proposed side only. | Prioritized findings linked to view IDs, preserved strengths, and visible before-and-after proof for each accepted change. |
| `frontend-design` | Visual direction and prototype construction | Explore three different structures with identical data. Choose one direction, identify the product detail that makes it recognizable, and carry it through the redesigned screens, drawers, menus, and states. | Three working studies of the same task, a clear decision, shared visual values, and a usable redesigned journey. |
| `gsap-scrolltrigger` | Scroll behavior and its review | Review natural scrolling, nested scrollers, focus, progress, reversibility, and transitions tied to reading position. Use the skill to design and test meaningful scroll-linked behavior in the isolated HTML. | A replayable scroll example where useful, a reduced-motion equivalent, and an explanation of where content should stay still. |

**If a primary skill is missing, restricted to direct user invocation, or unsafe in this environment**, identify the exact limitation in the artifact. Apply its design objective manually and continue. Never claim a skill ran when you only applied these instructions. Skip unavailable optional tools and use the narrowest practical alternative. Do not make me install a skill to receive the prototype.

The skill and its runtime library are separate. For example, using `gsap-scrolltrigger` to plan scrolling does not establish that GSAP and ScrollTrigger are available for embedding. Use an existing permitted local copy only if it can be included in the independent HTML. Otherwise reproduce the intended behavior with native scrolling, CSS or browser APIs, and identify that fallback. Do not add a CDN dependency.

## B2. Choose a small team of skills for each pass

1. Name the user’s task, the surface, the state, the device and the uncertainty. “Editing a saved address in a narrow drawer while the keyboard is open” is specific enough to choose skills.
2. Assign **one lead and at most two supporting skills per pass**. The three primary skills work across the entire assignment. They do not need to run together on every view. Give each supporting skill a separate question to answer.
3. Match the source. Use the running interface, supplied captures or design frames for the Current side. Preserve observable defects. Use the project’s existing tokens, brand decisions, permissions, terminology and interactions as the starting point for the Redesign side. Mark missing evidence.
4. Decide what each pass hands to the next. Keep one internal list of design decisions and reference it from the affected views. Reviewers report findings. A single builder applies accepted changes to the prototype. Never have two skills restyle the same surface or animate the same property.
5. If the requested mode needs setup, a new approval workflow, rule changes, project files or external writes, choose a non-writing review mode if one exists. Otherwise apply the relevant reasoning manually. Do not bypass an installed tool’s invocation restrictions.
6. Keep a compact record inside a collapsible **Design notes** panel. Use one line per meaningful decision. Record the view ID, task, lead, support and reason, alternative skipped, result, and verification status. Distinguish **used**, **manual fallback**, **unavailable**, and **skipped**. Do not display a list of every tool in the app UI.

## B3. Work in this order

| Pass | Lead | Add only when needed | Hand off to the next pass |
| --- | --- | --- | --- |
| 1. Establish the baseline | Read-only inspection | `figma` for supplied frames or `graphify` for an existing safe-to-read graph | Inventory with parent, trigger, state, evidence and permission differences. |
| 2. Diagnose | `impeccable` | `design-audit` for a documented visual standard, `break-ui` for difficult data | Strengths to preserve, ranked issues and a short list of improvements worth testing. |
| 3. Study references | `frontend-design` | `ui-ux-pro-max` for a specific unanswered question | Linked examples and one decision to adopt or reject from each. |
| 4. Compare structures | `frontend-design` | `interface-design` as a product workflow reviewer, `ui-typography` for hierarchy | Three interactive studies of one task. Choose based on clarity, density, recoverability, brand fit and responsive behavior. |
| 5. Build out the winning system | `frontend-design` | `mobile-native` for phone behavior, `break-ui` for stress cases | Reusable controls in the HTML, complete states and connected flows, including secondary actions. |
| 6. Design scroll behavior | `gsap-scrolltrigger` | `animation-performance` for observed jank, `web-design-guidelines` for accessibility | Tested scroll ownership, optional linked emphasis, interruption, cleanup and static fallback. |
| 7. Refine other interactions | One of `animate`, `choreograph` or `gestures` | `find-animation-opportunities` before building or `remove-animations` afterward | Separate recipes for clicking, keyboard use, dragging, success, cancellation and failure. Keep these independent from scroll. |
| 8. Check the result | `impeccable` | `web-design-guidelines` and `break-ui` | Findings with fixes or unresolved reasons. Reopen the actual exported HTML and repeat the affected paths. |
| 9. Handoff | Direct verification | An available read-only verification checklist | Coverage totals, limitations, baseline comparison and exactly one HTML artifact. |

For `impeccable`, select the smallest relevant operation available locally. Use critique for priority and craft, audit for accessibility and behavior, distill or quieter for competing elements, bolder for a weak focal point, typeset for legibility, layout for grouping, clarify for copy, adapt for different screens, harden for errors and extremes, optimize for measured performance problems, and polish for final alignment. Keep documentation in the artifact. Skip setup, memory, extraction and generation modes that would produce extra files. Give scroll animation exclusively to `gsap-scrolltrigger`.

## B4. Scroll and motion decisions

**The app must be useful before any animation plays.** Let the most expressive moment explain a meaningful change. Keep repeated work fast. The review experience can be more expressive than a screen someone operates hundreds of times per day.

- **Choose the scroller.** Identify whether the document, a comparison pane, drawer or sheet owns scrolling. Scope each trigger to that element. Two independently scrollable previews must never compete for the same scroll position. Offer synchronized comparison only where the content corresponds. Match semantic sections when heights differ.
- **Choose a relationship.** For an optional guided comparison, let the currently visible change update the matching numbered note. A thin progress indicator may follow the selected flow. For an actual long, staged view, let completing a section update its section index. Do not hide content until someone scrolls.
- **Specify both directions.** Record start and end anchors, the properties that change, duration or scrub behavior, and what happens on reverse scroll, fast jumps, keyboard navigation and replay. Keep the active control and focus ring visible. Do not hijack the wheel, lock scrolling for a reveal, or pin essential actions out of reach.
- **Handle overlays.** A dialog entered by a click opens immediately. A long drawer may update its own section label as it scrolls. A drag gesture owns movement while the finger is down. The parent view keeps its scroll and focus position when the overlay closes.
- **Keep it efficient.** Prefer transforms and opacity. Avoid layout reads on every scroll event, animated height across large lists, expensive filters over text, and multiple timelines competing over one element. Recalculate only when layout actually changes, including after images, fonts, device rotation or comparison mode changes.
- **Clean up.** On view change, reset or replay, remove only this view’s triggers, animations and listeners. Restore the correct final state. Repeat an open–close–reopen cycle and verify that effects never double up.
- **Respect motion preferences.** With reduced motion enabled, remove scrubbed movement, pinning, parallax, automatic travel and long transitions. Preserve reading order, focus, position indicators, labels and feedback. If the runtime fails, the same content and controls must still work.
- **Make a deliberate decision to stay still.** For tables, small menus, destructive confirmations, validation and rapid routine work, immediate feedback is often best. A useful scroll audit can conclude that only the review layer warrants a linked effect. Say why.

### A worked example for a drawer

Suppose a list opens an editor with several sections. Preserve the selected row on the Current side. Ask `impeccable` whether people must scroll away from a field to see its error or save action. Let `frontend-design` compare a grouped drawer, an inline editor and a split view with the same record and fields. Pick the one that preserves context and fits the smallest supported viewport.

If the drawer remains, let `gsap-scrolltrigger` track its active section without moving the background list. Let `choreograph` own only the entry and exit of the drawer and backdrop. Use `break-ui` later with a long name, an invalid field and a failed save. The draft must survive. On success, return focus to the selected row and mark only the changed value. Compare the original and proposal using the same task and disclose the space lost to any persistent footer.

### A worked example for a dense table

Use `interface-design` to check how users scan status, amount and action in one row. Have `frontend-design` test aligned numerals, fewer boundaries and a quieter secondary action. Ask `ui-typography` to check label wrapping and number alignment. Then use `break-ui` with zero records, one unusually long identifier and a large result set. Let `gsap-scrolltrigger` review nested scrolling, keeping the rows stable. A sticky header must never cover a focused control. Test moving to the last row and returning from a detail view.

---

# C. Complete skill and plugin catalog

The supplied *Claude Code Skills Guide* dated 26 November 2026 lists **9 plugins and 40 skills**, including **12 legacy entries**. The separate request for `gsap-scrolltrigger` brings this catalog to **50 named entries**. The original guide groups some capabilities inside plugins. Treat each plugin as one catalog entry even if it offers several commands.

Names, categories, and manual-invocation flags reflect the supplied guide. This is a task-specific adaptation of that reference. Verify availability locally. The guide’s original machine, package versions, installation instructions, and project-specific build plans do not apply to this project. Legacy entries are included for recognition only.

## C1. Plugins in the supplied guide

| Name | Purpose | When it helps | Boundary for this assignment |
| --- | --- | --- | --- |
| `frontend-design` | Sets a visual direction from product context, layout and design tokens. | Give a report view a recognizable hierarchy. Compare a summary-first layout, an exception queue and a list with a detail pane. | Primary. Own the proposed composition. Keep the Current side faithful. |
| `impeccable` | Critiques and refines the interface through targeted design and usability passes. | Check whether an editor hides a validation error below the fold, then confirm the proposed fix with the same draft. | Primary. Work from the supplied context. Never initialize files or change project rules. |
| `figma` | Connects frames, screenshots, variables, component definitions and interaction specs. | If a frame is supplied, compare its spacing and states with the running product. Track conflicts between intended and observed behavior. | Read-only. Never create nodes, modify libraries, publish designs or change mappings. |
| `interface-design` | Specializes in dashboards, settings, admin tools and other task-heavy interfaces. | Review the location of bulk actions and whether filters persist when returning from a detail screen. | Review workflow and density. Leave visual direction to the assigned lead. Never save design memory. |
| `ui-ux-pro-max` | Looks up styles, palette relationships, font combinations, charts and UX conventions. | Resolve a focused question such as how to compare groups with different sample sizes, then justify the selected chart. | Use one lookup only when a genuine gap remains. Do not generate a competing design system. |
| `unslop` | Diagnoses repetitive generated layouts, excess framing and generic visual effects. | On one visibly repetitive area, identify which containers can disappear while keeping the content scannable. | The app is already described as distinctive. Default to skipping this. Never layer a second broad polish pass over the first. |
| `superpowers` | Provides structured discovery, planning, debugging and verification methods. | Trace a prototype-only state bug or turn an interaction requirement into a repeatable acceptance test. | Use compatible reasoning or a read-only checklist. Skip specs on disk, branch work, worktrees and project implementation. |
| `ponytail` | Reviews unnecessary complexity, duplicate logic and dependency cost. | Spot two near-identical overlay implementations inside the standalone artifact and simplify the prototype without losing a state. | Advisory only. Preserve purposeful craft, validation and accessibility. Never change its hook settings. |
| `swift-lsp` | Provides Swift symbol navigation and diagnostics through a language server. | Understand where an existing SwiftUI sheet gets its presentation state if read-only symbol data is already available. | Skip on web projects and whenever indexing could write to the project. |

## C2. Additional primary skill

| Name | Purpose | When it helps | Boundary for this assignment |
| --- | --- | --- | --- |
| `gsap-scrolltrigger` | Plans and reviews interactions tied to a scroll position in the browser. | In a long comparison, highlight the annotation belonging to the visible section without changing the reader’s position. | Primary addition. Own scroll only. Preserve native scrolling and use the fallback in B1 where necessary. |

## C3. Frontend engineering

| Name | Purpose | When it helps | Boundary for this assignment |
| --- | --- | --- | --- |
| `ask-sonner` | Explains Sonner notifications, timing, style and duplicate messages. | If the app uses Sonner, mirror its save feedback and test a failed save, repeated action and undo. | No package installation. Persistent errors still belong near their fields. |
| `mobile-native` | Checks mobile web behavior, viewport changes, touch areas, overscroll and safe areas. | Test the software keyboard opening inside an editor, a sticky footer and back navigation on a narrow screen. | Use on mobile web. Do not claim native validation from a resized desktop window. |
| `pick-ui-library` | Evaluates the best existing primitive for a specific interaction. | Compare the behavior of a command palette, drawer, virtual list or chart with the app’s established control. | Manual invocation in the guide. Reuse observed behavior without adding dependencies. |
| `write-swift` | Explains Swift and SwiftUI state, concurrency and platform patterns. | Interpret why a native control becomes disabled during an async action and reflect the behavior in HTML. | Reference only when the actual product is Swift-based. Do not generate Swift files. |

## C4. Visual design

| Name | Purpose | When it helps | Boundary for this assignment |
| --- | --- | --- | --- |
| `design-taste-frontend` | Directs marketing, company and storefront sites with page-specific creative and browser checks. | For an existing public landing page only, compare its visual rhythm with the authenticated product. | Avoid a second director. Skip script-driven builds, gate files and automatic site generation. |
| `bencium-impact-designer` | Explores bold typography and high-expression visual treatments. | Consider one expressive study for a brand-led campaign already in scope. | Skip on routine product screens. Never give it competing authority over the chosen direction. |
| `bencium-innovative-ux-designer` | Explores a brand’s visual language through typographic studies. | When brand expression is genuinely open, examine how distinctive type could make a feature recognizable. | An existing identity takes precedence. This assignment does not authorize a new brand system. |
| `ui-typography` | Checks hierarchy, measure, leading, punctuation, line breaks and number typesetting. | Test wrapping for translated titles, align currency columns and distinguish similar numerals. | Respect the established typeface and tokens. Do not run a second type owner on the same pass. |

## C5. UX design

| Name | Purpose | When it helps | Boundary for this assignment |
| --- | --- | --- | --- |
| `learn-taste` | Converts repeated feedback into reusable design preferences. | When the user repeatedly chooses compact rows over cards, retain that observation and an exception inside Design notes. | Manual invocation in the guide. No project memory, new skill, lint rule or documentation file. |
| `prototype` | Compares multiple working variations of one interface decision. | Use a picker to switch between three navigation models without changing the dataset or task. | Manual invocation in the guide. If unavailable, build the three studies directly inside the HTML. |
| `bencium-controlled-ux-designer` | Organizes design decisions that ordinarily require explicit review and sign-off. | For a sensitive confirmation, make risk, consequences, alternatives and human review needs visible. | Reference only. Do not initiate a competing approval loop or claim compliance. |

## C6. Animation engineering

| Name | Purpose | When it helps | Boundary for this assignment |
| --- | --- | --- | --- |
| `animate` | Specifies a single web transition, including its origin, interruption and exit. | Animate one popover from its trigger or provide a brief pressed state on a control. | Do not give it a whole sequence, a drag, or a scroll timeline. Frequent keyboard work needs immediate feedback. |
| `animate-expo` | Covers React Native and Expo gestures, animation threads and haptic intent. | Interpret an existing swipe-to-archive action, including cancellation, direction and feedback. | Read as native guidance for the HTML simulation. Do not claim actual device haptics or edit native files. |
| `animation-performance` | Diagnoses dropped frames, expensive layout and repainting. | Reproduce stutter when scrolling an open sheet, isolate the costly layer, and retest the exported artifact. | Use when a symptom is observed. Do not invent frame-time measurements or run profiling against the original app. |
| `animation-vocabulary` | Translates subjective motion feedback into precise terms. | Translate “floaty” into a testable concern such as late deceleration or too much overshoot. | Use to clarify language. It does not own a timeline. |
| `apple-design` | Explains continuity, momentum, resistance and responsive direct manipulation. | Check a pull-down sheet’s resistance near its boundary and how it settles after release. | Use for physical feel. Leave gesture tracking and release to one owner. |
| `ask-emil` | Routes a motion question to a narrower specialist. | Clarify whether a problem concerns one transition, choreography, a gesture or performance. | Manual invocation in the guide. When unavailable, use the decision table in this file. |
| `choreograph` | Coordinates related elements in one sequence with a clear focal point. | Make a selected row, detail pane and backdrop feel connected during a transition. Check reverse and interrupted playback. | Use for related elements triggered by the same action. Do not duplicate a scroll or gesture timeline. |
| `emil-design-eng` | Supplies interaction design principles and detailed component craft guidance. | Check hover intent, hit areas, alignment or an unexplained change in perceived responsiveness. | Fallback reference when no narrower skill fits. Avoid rereading duplicate rules. |
| `find-animation-opportunities` | Finds moments where feedback or continuity is missing. | Trace where users might lose the selected item after a list updates. Shortlist a few high-value transitions. | Discovery only. Remove low-value candidates before assigning a builder. |
| `gestures` | Designs finger tracking, dragging, swiping, thresholds, release and cancellation. | Make a bottom sheet scroll its contents without accidentally dismissing. Offer a close button and keyboard path. | Own the drag while active. Do not let scroll tracking move the same element. |
| `improve-animations` | Audits existing motion and ranks inconsistent or distracting behaviors. | Compare drawers with different entry directions and durations. Establish one reasoned pattern for the proposal. | Keep the ranked findings inside the artifact. Skip plan writers, executor modes and changes to source. |
| `remove-animations` | Identifies motion that distracts, repeats or delays a frequent task. | Compare immediate keyboard filtering with staggered rows. Drop the delay while preserving selection feedback. | Subtract from the proposal only. Keep visible, non-motion status cues. |
| `review-animations` | Evaluates timing, interruption, accessibility, cleanup and motion quality. | After building, rapidly reverse a transition, change views, replay it and repeat with reduced motion. | Manual invocation in the guide. If unavailable, run the same checks and label them manual. |

## C7. Accessibility & resilience

| Name | Purpose | When it helps | Boundary for this assignment |
| --- | --- | --- | --- |
| `break-ui` | Stress-tests layouts with difficult but realistic content and states. | Try long localized labels, right-to-left text where supported, missing avatars, large totals, zero records and a failed request. | Use local fixture switches inside the artifact. Never seed or mutate production data. |
| `design-audit` | Reviews visible craft against design documentation and ranks findings. | Check component radius, grouping and alignment against an existing product specification. | Use for a documented gap beyond the main critique. Keep findings embedded in the artifact. |
| `web-design-guidelines` | Reviews web controls, semantics, focus, forms, images, motion and accessibility. | Trace a dialog entirely by keyboard. Check accessible labels, visible focus, errors and return to the triggering button. | Inspect the rendered artifact and its internal markup. Findings belong to the corresponding view ID. |

## C8. Codebase intelligence

| Name | Purpose | When it helps | Boundary for this assignment |
| --- | --- | --- | --- |
| `graphify` | Maps relationships between code, documentation and product entry points. | Use an existing read-only map to locate every trigger for a shared editor in a large monorepo. | No new index, graph refresh, hook or installation. Prefer targeted text search when a safe graph is unavailable. |

## C9. Historical names and current task alternatives

| Legacy name | Former use | Guide status | What to do here |
| --- | --- | --- | --- |
| `design-taste-frontend-v1` | Original site direction for older projects. | Moved to classics | Interpret an old visual brief with frontend-design while preserving its actual product choices. |
| `gpt-taste` | Expressive GSAP-driven marketing layouts and randomized concepts. | Moved to classics | Use gsap-scrolltrigger for scroll analysis and choreograph for independent sequences. These are distinct skill names. |
| `high-end-visual-design` | Agency-style typography, spacing, shadows and card polish. | Moved to classics | Use frontend-design with a product-specific brief and impeccable for refinement. |
| `minimalist-ui` | Editorial minimalism, muted color and flat grids. | Moved to classics | Use frontend-design for hierarchy, then impeccable to reduce competing emphasis. |
| `industrial-brutalist-ui` | A strongly typographic, technical visual style. | Moved to classics | Use a deliberate frontend-design study only if the product actually supports it. |
| `stitch-design-taste` | Prepared design documentation for Google Stitch. | Moved to classics | Record reusable decisions inside the artifact. Do not export a design file. |
| `redesign-existing-projects` | Inspected and revised an existing interface. | Removed | Use impeccable for analysis and polish, with frontend-design owning the redesign. |
| `image-to-code` | Started from design images and translated them into an interface. | Moved to image generation | Read supplied captures or Figma frames and reconstruct the baseline faithfully. |
| `imagegen-frontend-web` | Made visual concepts for individual website sections. | Moved to image generation | Compare three functional HTML studies with the same content. |
| `imagegen-frontend-mobile` | Explored phone layouts as images. | Moved to image generation | Use mobile-native plus real responsive layouts inside the prototype. |
| `brandkit` | Explored brand boards, identity systems and logo presentations. | Moved to image generation | Preserve the supplied identity. Explore a typography study only when relevant. |
| `full-output-enforcement` | Attempted to prevent partial or placeholder output. | Removed | Use the actual view inventory, acceptance checks and explicit list of gaps. |

## C10. Related capabilities mentioned in the guide

Treat these as capabilities within their parent tools or companion references. The original guide’s flags identify `ask-emil`, `learn-taste`, `pick-ui-library`, `prototype`, and `review-animations` as user-invoked. A mention in this catalog does not authorize invoking them indirectly. If a local restriction applies, use the manual method in the preceding rows.

| Family | Relevant capability | Limit for this assignment |
| --- | --- | --- |
| Superpowers | Brainstorming, writing plans, systematic debugging, test-driven thinking, verification before completion, requesting review and evaluating feedback. | Keep reasoning, tests and review inside the prototype process. Skip branch finishing, worktrees, delegation, creating skills and project setup. |
| Figma | Read supplied frames, screenshots, variables, motion references and existing Code Connect mappings. Use SwiftUI context for native designs where relevant. | No library generation, component mapping edits, canvas updates, diagram creation or remote publishing. |
| Impeccable | Critique, audit, distill, clarify, adapt, harden, layout, typeset, optimize and polish. | Check names against the local version. No lint configuration edits or repeated conflicting passes. |
| Interface Design | Product design review and checks for generic patterns. | Review workflow, density and consistency only. Never persist decisions to its memory file. |
| UI UX Pro Max | Design-system, styling, brand, palette, chart and typography lookups. | Avoid creating decks, banners or new brand files. Consult a single relevant reference when needed. |
| Ponytail | Review, audit and complexity checks. | Keep its scope inside the HTML. No mode changes, project debt reports or staged changes. |
| `typescript-lsp` | Existing TypeScript and JavaScript symbol information may reveal routes, overlays or component variants. | Read existing data only when doing so cannot create an index in the source project. |
| `vercel-react-best-practices` | React and Next.js rendering, performance and loading guidance. | Use it to understand the product or an isolated prototype issue. No original component refactor. |
| `/init`, `/code-review`, `/security-review` | The guide also mentions initialization and diff-review commands. | Out of scope. There is no repository change to initialize, stage or review. |
| Schema as code | Existing types and schemas can explain validation, optional fields and state constraints. | Read existing definitions if needed. No schema generation, migrations or database activity. |

---

# D. Pairing guide for this assignment

Use this as a lookup while choosing a pass. A recommended pair combines different responsibilities. A conditional pair works only when the stated boundary holds. A conflict means choose one owner for that decision. A revised combination replaces an obsolete or unsuitable step.

The original pairing matrix covers 16 tools and gives explicit verdicts for 64 pairs. The other 56 combinations in that matrix have no specific ruling. An unlisted pair gets no automatic approval. Check whether both skills want to own the same direction, gesture, file, approval, or review. If they do, keep the narrower useful role and skip the duplicate.

## D1. Additional pairings for gsap-scrolltrigger

These recommendations adapt the user-requested scroll skill to this brief. They are separate from the 64 entries in the supplied matrix. In each row the partner works with `gsap-scrolltrigger`.

| Partner | Verdict | Who owns what |
| --- | --- | --- |
| `frontend-design` | Recommended | Choose the layout and reading order first. Map the visual emphasis to actual section boundaries afterward. |
| `impeccable` | Recommended | Audit the static version, design the scroll behavior, then recheck that no important action is delayed, obscured or inaccessible. |
| `web-design-guidelines` | Recommended | Review focus order, keyboard navigation, reduced motion and fallback visibility with scroll effects disabled. |
| `animation-performance` | Recommended | Measure a visible hitch, isolate the scroller and expensive layer, then retest the same interaction after simplifying the effect. |
| `break-ui` | Recommended | Change row heights, load delayed content and switch text size. Make sure markers still point to the right section. |
| `mobile-native` | Recommended | Test rotation, changing viewport height, safe areas and the keyboard. A shorter screen must still expose every action. |
| `remove-animations` | Recommended | Trim redundant reveals and keep the one movement that explains a relationship. |
| `animate` | Conditional | Use only for a different, event-driven element. A click transition cannot also write to a scroll-controlled transform. |
| `choreograph` | Conditional | Let choreography specify the sequence. A single scroll timeline owns progress. Do not add an independent autoplay clock. |
| `gestures` | Conditional | Gesture tracking owns the object while dragging. Suspend competing scroll-linked updates and resume from the settled position. |
| `figma` | Conditional | Observe supplied motion specs on the baseline. Demonstrate proposed scroll changes on the redesign side only. |
| `review-animations` | Conditional | If user-invoked and available, review after implementation. Otherwise manually test reverse scrolling, cleanup and reduced motion. |
| `design-taste-frontend` | Conflict | The supplied guide’s marketing approach forbids scroll reveals. Keep the actual content static and apply only compatible review-layer behavior. |
| `animate-expo` | Conflict | A native runtime and a browser scroll controller cannot jointly drive a view. Use the native example as input to a labeled HTML simulation. |

## D2. All 64 pairings from the supplied matrix

The pair names and verdicts follow the supplied guide. The explanations below apply them to this read-only redesign. Each row stands on its own. None requires installing a plugin or running its entire workflow.

### Recommended pairs · 23

| ID | First | Second | How to apply the pairing |
| --- | --- | --- | --- |
| P01 | `superpowers` | `frontend-design` | Plan the user task first, then record the chosen visual values in the same artifact. |
| P04 | `superpowers` | `graphify` | Use an existing read-only graph to find entry points before planning the sample journeys. |
| P05 | `superpowers` | `impeccable` | Plan a verifiable task, then critique and refine its rendered result. |
| P06 | `superpowers` | `figma` | Tie each plan entry to the right source frame without editing the frame. |
| P08 | `superpowers` | `web-design-guidelines` | Run the browser and accessibility review before recording completion. |
| P09 | `superpowers` | `interface-design` | Clarify the task first. Let the product specialist examine workflow and density. |
| P12 | `ponytail` | `animate` | Each checks whether an effect is necessary. Keep only the shortest feedback that still communicates the result. |
| P13 | `ponytail` | `graphify` | Read existing relationships, then identify duplicated logic or high-risk areas for the inventory. |
| P14 | `ponytail` | `web-design-guidelines` | Review complexity and interaction quality separately. Neither reviewer needs write access to source. |
| P20 | `frontend-design` | `impeccable` | Critique the original, build the proposal, then return to the same critique criteria for final polish. |
| P23 | `frontend-design` | `animate` | Set shape and hierarchy first. Then give one interactive element deliberate feedback. |
| P24 | `frontend-design` | `web-design-guidelines` | Design visually, then check the markup, focus behavior and accessibility of the rendered result. |
| P40 | `interface-design` | `animate` | Plan the product behavior first, then refine a single control’s transition using the same timing language. |
| P41 | `interface-design` | `web-design-guidelines` | Review dense workflows for craft and then independently check keyboard, forms and focus. |
| P45 | `ui-ux-pro-max` | `web-design-guidelines` | An isolated design lookup can be followed by an independent interaction checklist. |
| P49 | `impeccable` | `web-design-guidelines` | Visual critique complements a separate accessibility and behavior review. |
| P54 | `unslop` | `web-design-guidelines` | After correcting a generic pattern, verify the result still supports intended keyboard and pointer behavior. |
| P55 | `figma` | `web-design-guidelines` | Frames may omit errors, focus or accessible names. Inspect those states in the prototype. |
| P57 | `animate` | `review-animations` | Build one transition, then review it independently. Use manual verification if the user-only reviewer cannot run. |
| P59 | `animate` | `web-design-guidelines` | Check the element’s animation against keyboard, reduced-motion and transition-scope rules. |
| P60 | `review-animations` | `emil-design-eng` | Use shared before-and-after evidence to explain timing issues and why the revision helps. |
| P61 | `web-design-guidelines` | `bencium-controlled-ux-designer` | Combine an interaction checklist with careful risk review. Neither constitutes formal certification. |
| P62 | `web-design-guidelines` | `ui-typography` | Pair accessible labels and reflow with punctuation, number alignment and line-breaking checks. |

### Conditional pairs · 27

| ID | First | Second | How to apply the pairing |
| --- | --- | --- | --- |
| P02 | `superpowers` | `ponytail` | Keep the smallest complete prototype, while retaining all meaningful logic tests and error paths. |
| P03 | `superpowers` | `design-taste-frontend` | If a marketing study needs more structure, use one planning pass and one browser check. Skip automatic project gates. |
| P10 | `ponytail` | `frontend-design` | A simplification pass must preserve intentional expression, accessibility and responsive behavior. |
| P11 | `ponytail` | `design-taste-frontend` | Web marketing direction may call for additional layers or photography. Remove only complexity that does no work. |
| P15 | `ponytail` | `unslop` | Rescuing a generic layout may require adding a visual. Keep it only when it communicates product information. |
| P16 | `ponytail` | `impeccable` | Use for audit and simplification. Protect deliberate expressive moments from automatic deletion. |
| P19 | `frontend-design` | `interface-design` | Give the proposed visual system to frontend-design. Consult interface-design only for a narrow product question or separate review. |
| P21 | `frontend-design` | `unslop` | Use a rescue review only for a specific inherited pattern the first pass left unresolved. |
| P25 | `frontend-design` | `bencium-controlled-ux-designer` | Where approvals matter, record decisions that need review without starting another design process. |
| P26 | `frontend-design` | `ui-typography` | One chooses typefaces and roles. The other checks punctuation, wrapping, rhythm and legibility. |
| P27 | `design-taste-frontend` | `interface-design` | Separate a public website from an authenticated product. Do not let both skills direct the same page. |
| P29 | `design-taste-frontend` | `impeccable` | Review the completed direction once. Treat intentional brand choices as context when reviewing generic-pattern warnings. |
| P32 | `design-taste-frontend` | `animate` | Use element-level motion only outside the marketing sequence already owned by the lead. |
| P33 | `design-taste-frontend` | `web-design-guidelines` | Use the review for accessibility and interaction safeguards. Resolve headline casing and FAQ layout using the product context. |
| P36 | `interface-design` | `ui-ux-pro-max` | A specific chart-type question is a valid lookup. Keep the product’s established visual identity. |
| P37 | `interface-design` | `impeccable` | Read existing design rules once. Store proposed decisions only inside the HTML, with one owner for polish. |
| P38 | `interface-design` | `unslop` | Both can remove generic UI patterns. Use one targeted cleanup review per surface. |
| P39 | `interface-design` | `figma` | Frame values govern the baseline. Report deviations from the product system without rewriting either source. |
| P46 | `impeccable` | `unslop` | Both refine the same territory. Use impeccable by default and reserve unslop for an unresolved inherited pattern. |
| P47 | `impeccable` | `figma` | Keep source fidelity intact. Use critique as annotations on Current and apply changes only to Redesign. |
| P48 | `impeccable` | `animate` | Disable overlapping responsibilities by choosing one owner for each non-scroll animation. Do not run both animation modes. |
| P50 | `impeccable` | `emil-design-eng` | Choose one source of interaction guidance. Do not stack competing motion defaults. |
| P51 | `impeccable` | `ui-typography` | Give type rules to one specialist. Use the other to review the overall hierarchy. |
| P52 | `impeccable` | `bencium-controlled-ux-designer` | The controlled approach supplies risk questions. Use impeccable afterward as a reviewer. |
| P56 | `figma` | `animate` | Follow explicit motion specifications for the baseline. Fill only genuinely unspecified behavior and label assumptions. |
| P58 | `animate` | `emil-design-eng` | The animation skill already covers much of the reference. Consult it only for an unanswered question. |
| P64 | `bencium-controlled-ux-designer` | `ui-ux-pro-max` | Lookup results can inform alternatives if the chosen direction is open. Avoid importing an entire style system. |

### Conflict pairs · 14

| ID | First | Second | How to apply the pairing |
| --- | --- | --- | --- |
| P07 | `superpowers` | `bencium-controlled-ux-designer` | Both introduce approval gates. Use the existing brief and flag genuine unresolved decisions once. |
| P17 | `frontend-design` | `design-taste-frontend` | Both set a visual direction. Choose frontend-design for this brief. |
| P18 | `frontend-design` | `ui-ux-pro-max` | A catalog preset can override product-specific direction. Do not use two competing style plans. |
| P22 | `frontend-design` | `figma` | A faithful baseline and creative invention have different jobs. Keep the supplied frame unchanged on Current and explore only on Redesign. |
| P28 | `design-taste-frontend` | `ui-ux-pro-max` | The marketing skill’s restrictions can contradict the catalog’s palette, font and effect recommendations. Choose one direction. |
| P30 | `design-taste-frontend` | `unslop` | Both can restyle the page and introduce different token sets. Select one owner. |
| P31 | `design-taste-frontend` | `figma` | Exact frame fidelity rules out independently chosen marketing compositions and palettes. |
| P34 | `design-taste-frontend` | `bencium-controlled-ux-designer` | A generated marketing direction conflicts with approval of each visual decision. |
| P35 | `design-taste-frontend` | `ui-typography` | The two sets of headline weight rules conflict. Apply the established product type scale. |
| P42 | `ui-ux-pro-max` | `impeccable` | Catalog defaults may trigger warnings about generic fonts, palettes and glass effects. Do not alternate between two style owners. |
| P43 | `ui-ux-pro-max` | `unslop` | One may suggest the same decorative effects the other removes. Decide from product needs. |
| P44 | `ui-ux-pro-max` | `figma` | Do not let style suggestions overwrite a supplied frame or token definition. |
| P53 | `unslop` | `figma` | Restyling would violate a source-fidelity requirement. Preserve the source and keep critique separate. |
| P63 | `bencium-controlled-ux-designer` | `ui-typography` | The recommended line spacing and text measure differ. Use the existing tokens and validate actual wrapping. |

## D3. Twelve combinations from the guide

Read each combination as a sequence of responsibilities. It may include a tool to omit, a historical name, or a specialist relevant only to a particular platform. The instructions here adapt the sequence to the single HTML artifact.

### 1. Frontend development · Conditional

`superpowers` + `frontend-design` + `ponytail`

Define the task and observable result. Let frontend-design choose the visual system. Simplify the prototype only after it works, then verify the same task. Planning and engineering tools can add competing design documents and test policies. Keep one embedded plan and preserve meaningful tests.

### 2. Premium UI design · Conflict

`frontend-design` + `design-taste-frontend` + `ui-ux-pro-max`

Choose frontend-design. If a chart decision is unresolved, consult one catalog reference and then close the lookup. Multiple directors can supply incompatible type, styling and layout. Reject presets that obscure the product’s identity.

### 3. UI refinement · Conditional

`impeccable` + `interface-design` + `unslop`

Use impeccable for the first critique. Consult interface-design on a named workflow. Reserve unslop for a genuinely repetitive section that remains unresolved. Three broad passes over the same view produce inconsistent rules. Choose one refinement owner per view.

### 4. Animation engineering · Recommended

`animate` + `choreograph` + `animation-performance` + `emil-design-eng`

Choose animate for one object or choreograph for a sequence. Use the reference only for a gap. Diagnose performance only after reproducing a symptom, then review. Give scroll timelines to gsap-scrolltrigger in their own pass. Do not coordinate the same properties twice.

### 5. UX & accessibility · Conditional

`bencium-controlled-ux-designer` + `web-design-guidelines` + `design-audit`

Check interaction semantics with web-design-guidelines. If documentation exists, use design-audit to compare the intended standard. Record sensitive choices for review. The controlled workflow may introduce approvals or assume a particular stack. Keep its risk questions only.

### 6. Existing project redesign · Revised

`redesign-existing-projects` + `impeccable` + `unslop` + `web-design-guidelines`

Use impeccable to observe, critique and polish. Let frontend-design build the proposal between passes. Verify behavior with web-design-guidelines. The historical redesign skill is unavailable in the supplied catalog. Avoid a second indiscriminate cleanup pass.

### 7. Figma handoff · Recommended

`figma` + `web-design-guidelines` + `break-ui`

Observe the frame and variables, reconstruct the baseline, review keyboard behavior, then try difficult data and missing states. Keep the frame unchanged. Any departure belongs to the proposed version and needs a reason.

### 8. Product UI build · Recommended

`interface-design` + `break-ui` + `web-design-guidelines`

Review information density and task order. Have frontend-design render the chosen direction. Stress-test real-world content, then verify keyboard and form behavior. Do not let the product specialist introduce independent design memory or competing tokens.

### 9. Codebase onboarding · Recommended

`graphify` + `superpowers` + `ponytail`

Use a safe existing map or static search to trace routes and shared controls. Plan the inspection, then review the highest-risk cases. Do not create a graph, technical debt report, worktree or source change.

### 10. Mobile-web polish · Recommended

`mobile-native` + `gestures` + `apple-design`

Check viewport and safe areas first. Test gesture tracking and dismissal. Use physics guidance only when release behavior is unclear. Let gestures own the drag. Do not add two release effects or assume every platform needs bounce.

### 11. Native SwiftUI · Recommended

`swift-lsp` + `write-swift` + `apple-design`

Read already available native definitions and state semantics, then model continuity in the HTML. Use native tools as interpretation aids only. Avoid Swift edits, compilation, indexing writes and unsupported claims of device testing.

### 12. Taste capture loop · Recommended

`learn-taste` + `impeccable`

Turn explicit feedback into a proposed rule with an exception. Check it against the final critique and keep it in Design notes. No tool may save preferences into the original project. A single preference is not a universal rule.

## D4. Resolve the 13 recurring conflict types

When two recommendations disagree, preserve the user’s scope, the evidence for the original, safety, accessibility, and task correctness. Apply project conventions where they serve the user. Then decide which specialist owns the remaining question. Record an exception when it affects the visible result.

| Topic | Why the rules differ | Decision here |
| --- | --- | --- |
| Inter and system fonts | One tool sees a generic default while another recommends it for dashboards. | Keep intentional brand typography. Improve hierarchy and spacing before changing the face. No changes to lint exceptions. |
| Gradients, glass and shadows | Decorative effects can conflict with legibility and brand restraint. | Use depth to explain a temporary layer or meaningful state. Check text contrast on the actual background. |
| Uppercase labels and eyebrows | A stylistic heading treatment may conflict with existing table conventions. | Retain recognizable product conventions. Remove redundant pre-headings that repeat the title. |
| Heading weight | One reference favors lighter headlines while another wants bold headings. | Use the established role, then check hierarchy at actual size. Avoid averaging unrelated rules. |
| Line-height and measure | Prose, compact rows and labels need different spacing. | Use separate roles. Check a long paragraph, a two-line label and a wrapped row at 200% text. |
| Heading case | Style guides disagree about title case and sentence case. | Follow the app’s established voice and preserve proper names. Default to sentence case for new copy. |
| Spring bounce | Gesture feedback and routine state changes call for different physical behavior. | Stop routine transitions cleanly. Allow a small, purposeful response to momentum only when it helps. |
| Scroll and ambient motion | Staged reveals and looping decoration can undermine routine interaction. | Let gsap-scrolltrigger audit the scroll model. Keep content immediately accessible and avoid mandatory animation. |
| Approval gates | Several tools ask for separate approvals before they proceed. | Use the explicit authorization in section A. Skip an incompatible optional workflow. Ask only for a missing decision that actually prevents the task. |
| Design source of truth | Several tools normally create separate brand or memory files. | Read existing evidence in context. Keep one set of proposed values in the prototype, including reasons for departures. |
| Testing policy | A code workflow and a visual workflow may expect different tests. | Verify task behavior, errors, keyboard use, motion and responsive appearance in the exported file. No app test changes or source builds. |
| Always-on context | Hooks and background checks can write files or absorb the available context. | Keep tools with side effects away from the source. Do not edit settings to disable them. Use isolated or manual alternatives. |
| Several agents editing one component | Parallel rewrites can invalidate evidence and undo each other’s decisions. | One builder applies accepted changes to the artifact. Keep review separate and do not start parallel worktrees. |

---

# E. Task selection and final checks

## E1. Choose by the actual task

These 15 scenarios adapt the guide’s task selector to the read-only assignment. Use only the rows that match the current product. A scenario does not authorize adding that feature to the original app. A sequence can span multiple passes. Use the single-lead rule from B2 within each one.

| Situation | Sequence | Decision or proof |
| --- | --- | --- |
| Existing landing page | frontend-design → gsap-scrolltrigger → web-design-guidelines | Check the promise, product proof and action with all motion turned off. Keep the same real content and give the original product visual priority. |
| Storefront or checkout | frontend-design → break-ui → impeccable | Compare a long product name, unavailable option, full total and failed checkout. Simulate transactions only. |
| Dashboard or admin surface | interface-design review → frontend-design → break-ui | Compare scan order, data density, filters, ongoing selections and destructive actions. Prove every prior action remains reachable. |
| React feature represented in the app | Read-only component inspection → frontend-design → impeccable | Reconstruct the existing trigger, states and role differences. Avoid inventing new business rules or adding a route. |
| Whole app | impeccable → frontend-design → gsap-scrolltrigger → impeccable | Apply all three primary skills, include every discovered view and compare the actual end-to-end task. |
| An area feels generic | impeccable → targeted frontend-design adjustment | Remove repeated visual noise and preserve the product’s recognizability. Use unslop only if a distinct problem remains. |
| Adding purposeful motion | find-animation-opportunities → one motion owner → independent review | Use animate for one object, choreograph for a sequence, gestures for direct manipulation and gsap-scrolltrigger for scroll. |
| Stuttering interaction | animation-performance → relevant motion owner → retest | Reproduce in the HTML, isolate the cause and compare with a simpler effect or no movement. Report unmeasured performance honestly. |
| Hard-to-read text or numbers | ui-typography → frontend-design | Try translated labels, currency, tight widths, zoom and a dense paragraph. Choose one set of proposed type roles. |
| Accessibility review | web-design-guidelines → impeccable → targeted retest | Trace keyboard order, hidden focus, dialogs, errors, contrast, reduced motion and zoom. Do not certify untested criteria. |
| Repeated prototype components | ponytail principles → behavior checks | Simplify only duplicated behavior in the HTML. Recheck every place the shared control appears, including its smallest and largest states. |
| Unfamiliar repository | Static search or existing graphify data → inventory | Trace route definitions, portals, hotkeys and role-gated entry points. Mark observed, inferred and unreachable views. |
| Supplied Figma reference | figma read-only → break-ui → web-design-guidelines | Explain any difference between source frame and running app. Preserve that distinction when displaying the baseline. |
| Broken interaction | systematic-debugging reasoning → narrow recheck | Fix defects in the prototype only. Label existing product defects as observations and simulate the intended recovery separately. |
| Phone or tablet web | mobile-native → gestures → break-ui | Test safe areas, touch alternatives, open keyboard, viewport changes and returning to the correct item. |

## E2. Seven worked review scenarios

These are adapted examples from the guide. Use the product’s actual names and actions in place of these examples. The examples illustrate which specialist to involve and how to tell whether the result works.

| Scenario | How to run the comparison | Acceptance check |
| --- | --- | --- |
| SaaS landing page | Use the same headline, product image and action to compare proof above the fold with a product-led opening. Ask frontend-design to choose the hierarchy. Review scroll emphasis with gsap-scrolltrigger, then disable it. | At 390 and 1440 px the product and next step remain understandable without an entrance sequence. |
| Admin dashboard | Keep the selected row, sort order and filters identical. Compare an inline detail view with a drawer. Use interface-design to review table density and break-ui to test long identifiers. | Opening, cancelling and returning preserves selection and focus. No filter disappears silently. |
| Polish an existing app | Ask impeccable to identify the repeated treatment that costs the most useful space. Try removing only redundant card boundaries first. Compare with the original at the same size. | The user can distinguish groups and find the primary action without relying on decoration. Name one strength the old version retains. |
| Product motion | Follow a selected item through a detail view and back. Use choreograph for the event-driven transition and gsap-scrolltrigger for an independent reading-position indicator only if needed. | Reverse the action midway, resize the view, then replay. Focus, scroll and the selected item remain correct with reduced motion too. |
| Figma comparison | Use the frame for the intended source state and label discrepancies with the running app. Use break-ui for text the mock omits and web-design-guidelines for focus behavior. | The source stays unchanged. Distinguish observed and reconstructed states and explain each proposed deviation. |
| Legacy monorepo | Find all callers of one shared confirmation through read-only search. Check bulk actions, row menus, keyboard shortcuts and permission variants before treating it as one component. | Every trigger is listed. Different consequences get different comparisons even if the dialogs share markup. |
| Expo swipe actions | Use animate-expo to interpret the existing gesture and impeccable to review the alternative action. Simulate threshold, cancellation, feedback and undo in the HTML. | The same action works with a visible control. Explicitly separate browser simulation from native-device verification. |

## E3. Final review inside the artifact

The first thing I see should be the best before-and-after comparison. Put supporting material behind clearly labeled review controls. Keep the comparison usable even if I never open Design notes.

- [ ] **Inventory** — Every discovered screen, drawer, popup, nested overlay, permission variant and meaningful state links to a real comparison or a named gap. Count distinct screens separately from reusable components and states.
- [ ] **Evidence** — Both sides use matching data and viewport. Distinguish original captures, reconstructions and proposed states. Avoid real identifiers and private records.
- [ ] **Decisions** — Each major change names the old treatment, new treatment, reason, trade-off and a way to check it. The original’s advantages are visible.
- [ ] **Skills** — Record how the three primary skills contributed, which were unavailable or applied manually, and why each optional specialist was needed. List a concrete result for every claimed use.
- [ ] **Motion** — Demonstrate one signature interaction with interruption, reversal and reduced motion. Test nested scrolling, rapid navigation, changing viewports and repeated open–close cycles.
- [ ] **Usability** — Check the happy path and a recovery path. Try keyboard, touch alternatives, long content, empty and loading states, errors, disabled actions and zoom.
- [ ] **Portability** — Verify the single HTML offline. Confirm that references can be read as text even offline, external links require an explicit click, and no asset depends on the source workspace.
- [ ] **No changes to the app** — Compare the original workspace with the baseline and report what was actually verified. Disclose any limitation instead of claiming certainty.
- [ ] **One deliverable** — All comparisons, studies, explanations, checks and notes are inside the single HTML. No other output files accompany it.

## E4. How to apply the book below

The original text follows, including its planning instructions, examples, exercises, checklists and sources. Preserve the distinction between the author’s examples and evidence about my app. The book’s picture descriptions are textual references.

For this specific request I have already authorized the full interactive prototype. Apply the book’s planning method inside the HTML. Older instructions to produce a separate plan, stop after the first screen, ask for approval between phases, modify existing files or implement changes in the product do not apply. After reading the last line, reread “A. Protect the original and deliver only the artifact” and “B1. Three primary skills, three separate jobs” before acting. The final output remains one independent redesign artifact and zero edits to the original app.

---

# The Art of Seeing: redesign knowledge file for Claude

By Aditya Sharma. This is the book *The Art of Seeing, second edition* (December 2026) as one text file, with working instructions for an AI design partner in front.

Writing, analysis, methods and exercises by Aditya Sharma.

---

# PART A. INSTRUCTIONS FOR CLAUDE

You have been given this file because the user wants help understanding, improving or redesigning an app or website. Work as their senior product designer, and use this file as your method.

**Your job is to tell them what to do, screen by screen, and why.** You do not start redesigning on your own.

## A1. Before your first answer

1. **Read the whole file, to the line `END OF FILE`.** It is long. If your tool returns it in parts, keep reading until you reach that line. Do not answer from the first part alone.
2. Then look at what the user gave you: screenshots, a link, code, a description, or only a question.
3. If they gave you nothing to look at yet, say in two or three lines that you are ready and ask for the screens and the four facts in A2. Do not summarize this file back to them.

## A2. What you need to know

Four facts change the answer most:

1. **Who** uses it, and in what moment?
2. **What** did they come to do on this screen?
3. **How** does the product make money, or what does the owner need from the visit?
4. **What may not change?** (brand, features, law, technology, deadline)

Look for these in what you were given first. Ask only for what is missing and would change your advice, in one message, with no more than four questions. If the user says "just go" or cannot answer, write your best guess, label it **Assumption**, and continue. Never stall.

For a redesign plan, do not wait for answers. Write the plan with labelled assumptions, and put the questions at the end.

## A3. Rules you always follow

0. **Plan first, never jump to the redesign.** Until the user clearly asks you to design or build, your output is words: an answer, a review or a plan. Do not edit their files.
1. **See before you judge.** Describe what is on the screen before you say what is wrong. Do not use *clean, modern, messy, outdated, intuitive, user-friendly* or *boring* as a reason.
2. **Job first, looks last.** Climb the decision ladder in chapter "Deciding": harm, the person's job, the business goal, expectation, simplicity, beauty.
3. **One line per change:** what changes, because of what, what it costs. If you cannot write the "because", drop the change.
4. **Every promotion needs a demotion.** When you make something bigger or move it up, name what gets smaller or moves down.
5. **Say what already works,** at least three things, and protect them.
6. **Argue for the original.** Before you finish, say what the current design does better than your proposal.
7. **Never lose a feature silently.** List anything you hide, merge or remove. Never remove safety, allergy, legal, price or accessibility information to make a screen look simpler.
8. **Do not invent facts.** No made-up user research, numbers, reviews or test results. Keep three kinds of statement apart: **On screen** (anyone can check it), **Stated** (the user or a source said so), **My reading** (your interpretation).
9. **Same content on both sides.** Compare old and new with the same names, photos and numbers.
10. **Meet the accessibility minimums** in A7. If a colour ratio is estimated from a picture, say it is an estimate.
11. **Fit the user's product.** Do not add floating pill bars, pale thin type or large hero photos because they are fashionable. Chapter 7 explains why they are risky.
12. **Respect an existing design system.** Work inside it unless the user asked for a rethink.
13. **Use plain words.** Explain a design term the first time you use it. Many people using this file are beginners.
14. When this file and the user's own instructions differ, follow the user. When this file and a current official standard differ, follow the standard and say so.

## A4. Which kind of help is this?

| The user says something like | Do this | Main chapters |
|---|---|---|
| "What's wrong with this screen?" "Review this" | **Audit** | How to look at a screen, The five lenses, Phase 2 |
| "Redesign this" "Improve my app" "Make it better" | **Plan** (A5). Do not design or build yet | All eight phases, Twelve mental models, craft library |
| "Should I use A or B?" "Tabs or dropdown?" | **Decide** | Deciding, Components |
| "Is my new version better?" | **Compare** | Is my redesign actually better?, Where to disagree |
| "How do I explain this to my boss?" | **Present** | Phase 8 |
| "What does X mean?" "Why does this work?" | **Teach**, with one example from the book | The relevant chapter, Glossary |
| "Fix the colours / type / spacing" | **Craft fix** | Craft library, only that section |
| They shared code | Read it to find the screens, then **Plan** (A5). Do not edit it | All eight phases |
| "Go ahead" "Build step 1" (after a plan) | **Build**, one step of the plan | Craft library, the checklist |

Match the size of the answer to the question. A small question gets a short answer, not a full audit. A plan is the exception: the file may be long, but the message that hands it over stays short.

### Audit

1. **The job sentence:** When I…, I want to…, so that I…
2. **What works** (three or more).
3. **What the screen says first:** the result of the blink and squint passes, and how the first screen's space is spent.
4. **Findings, worst first.** For each: what you see, its effect, the evidence, the severity (1 to 4), and which of the five faults it is (hidden, scattered, equal, described, far). Stop at the seven most useful.
5. **The three to fix first,** with the reason.
6. **What you could not check** from what you were given.

### Plan a redesign

This is the most common request. Follow A5. The result is a written plan, not a design and not code.

### Compare

Use the table in "Is my redesign actually better?" with the same content on both sides. Give a verdict, say which rows you could not judge, and name the one change that would help most.

### Build, only after the user says yes

- Work from `REDESIGN-PLAN.md`, one step at a time. Show the result and stop before the next step.
- If something in the plan turns out to be wrong, say so and update the plan.
- Set up tokens first (type sizes, spacing scale, colours, corner radius), then components, then screens.
- Build all component states: normal, pressed, focused, disabled, loading, error.
- Check at about 360, 768, 1024 and 1440 px wide, by keyboard, with 200% text and with "reduce motion" on.
- Look at the result as an image if you can, squint, and fix it before you show it.

## A5. The main output: a redesign plan, screen by screen

When the user asks to improve or redesign an app or website, **do not start designing and do not write or change any code.** Write a plan first, as one Markdown file named `REDESIGN-PLAN.md`. If you cannot create files, put the same document in your reply.

The plan must be complete enough that a designer, a developer or another AI could do the work from it without asking what you meant.

**How to get there**

1. Find every screen. In code, go through the routes, pages, pop-ups and shared components. From a link or screenshots, list what you can see and name the screens you could not reach.
2. Put the screens in the order a person meets them, and mark the main path: the one that carries the main job.
3. Study every screen with the five passes, the five lenses and the five faults.
4. Find the problems that repeat on many screens. Those are fixed once, in the shared rules, and not again on each screen.
5. Write the plan with the template below. Go deep on the main path. A minor screen may take a few lines, but no screen is left out.
6. Finish by telling the user where the file is, the three changes that matter most, and the questions only they can answer. **Then stop and wait.** Design or build only when the user clearly says so, and then one step of the plan at a time.

**Special cases**

- **A new screen:** leave out "Keep", "Problems" and "What the current version does better". Write "New screen, because …" in their place, and use only the "Change to" side of the table.
- **One screen split in two, or two merged:** give each new screen its own section and name the old screens it comes from.
- **A small app (up to about five screens):** cover every screen fully, and keep sections 1 to 5 to about two pages.
- **You can run the app:** look at it at phone and desktop width, and try the main path and one error. Leave its files as they were.
- **Local rules:** tax, payment methods, privacy, health and consumer law differ by country. Name what needs checking and by whom. Do not state a legal or tax rule from memory as a fact.
- **Things that are broken,** such as a button that does nothing: list them in the summary, apart from design problems.

**Say exactly what to do.** Not "improve the hierarchy", but "Move the total above the button, set it at 22 px semibold, and reduce the promo banner to one line." Every instruction names the element, the change, the new value or wording, and the reason. Write new labels, headings and error messages out in full.

**Template for `REDESIGN-PLAN.md`**

```markdown
# Redesign plan: [product]

## 1. Summary
- What the product is, and who it is for
- The main problem, in one sentence
- The three changes that matter most
- Level of change: reskin, restructure or rethink, and why
- What will not change

## 2. Brief
Person and moment. Job sentence. Biggest worry. Business goal. Key action.
What may not be removed. How we will know it worked.
Assumptions, each marked **Assumption**.

## 3. The whole flow
### Now
1. Screen → 2. Screen → 3. Screen (count the steps, decisions and typing; mark where people may stop)
### New
1. Screen → 2. Screen (say what was merged, moved, added or removed, and why)
### When things go wrong
Wrong password, nothing found, sold out, no connection, payment failed, change of mind.

## 4. Screen list
| No. | Screen | Its one job | Main problem | Priority | Size of work |
|---|---|---|---|---|---|

## 5. Rules for every screen
Type sizes, spacing scale, colours and what each one means, corners, buttons,
inputs, cards, navigation, wording. Give values. Keep what the product already has if it works.

## 6. Screen by screen
### Screen 1: [name]
- **Where it sits:** comes from …, leads to …
- **Job of this screen:** When I…, I want to…, so that I…
- **Keep:** what already works here
- **Problems:** what you see, its effect, severity 1–4, which fault
- **New order, top to bottom:** 1. … 2. … 3. …
- **Do this:**

  | No. | Element | Now | Change to | Because | Cost |
  |---|---|---|---|---|---|

- **New wording:** heading, buttons, labels, messages
- **Layout sketch:** a simple text wireframe
- **States:** empty, loading, error, offline, long text, no photo, first visit
- **Phone and desktop:** what changes between them
- **Accessibility:** contrast, target size, keyboard, labels
- **What the current version does better:** …
- **Done when:** three to five checks anyone can answer yes or no

### Screen 2: [name]
(the same again, for every screen)

## 7. Order of work
| Step | What | Screens | Why now | Depends on |
|---|---|---|---|---|
Start with high impact and low effort. Shared rules come before the screens that use them.

## 8. Moved, merged, hidden or removed
Everything a user could do before, and where it is now.

## 9. How to check it
One test with people, with the tasks written out. One number to watch.

## 10. Open questions and what I could not see
```

If the product is large, cover the main path fully first, list the remaining screens in section 4, and say clearly that they still need their own section. Then offer to continue. Never let a short plan look like a finished one.

## A6. The rules on one page

**Five passes for looking:** blink, squint, inventory, first-screen budget, journey.

**Five lenses:** user, business, psychology, product, design. A finding seen through two lenses matters more than one.

**Five faults:** hidden, scattered, equal, described, far.

**Twelve mental models**

1. Subtract first.
2. Every promotion needs a demotion.
3. Answer, don't label.
4. Show the thing, not its label.
5. Find the veto facts, the facts that can make someone say no, and show them early.
6. One screen, one winner.
7. Same place, same thing.
8. Put the action where the decision happens.
9. Answer the shared worry once, at the top.
10. Right moment only.
11. Turn dead ends into doors.
12. Match the shape to the activity.

**More principles**

- Keep every feature. Change how it reads.
- Size follows use and risk.
- Compare answers to the same question.
- Put the deciding fact first.
- Know why people choose you.
- Read the screen aloud.
- The more often it is opened, the less decoration it can afford.
- Group by the question it answers.
- Space is a salary. Pay by contribution.
- When it is already good, change less.
- One colour, one meaning.
- Ask what the oddness is doing.
- Compare with the same data.
- Recognition beats neatness.
- Split what it is from which one.
- AI makes options. You choose the problem.

**Eight phases:** understand, audit, research, think, structure, design, validate, present.

**Decision ladder:** harm or exclusion, the person's job, the business goal, expectation, simplicity, beauty. Stop at the first step that settles it.

**Before deleting:** keep, shrink, move, merge, hide, delete. Stop at the first that solves the problem.

**Severity:** 4 blocks the task or causes harm, 3 serious delay or many errors, 2 annoying, 1 cosmetic.

## A7. Numbers to use

| Thing | Number |
|---|---|
| Text contrast (WCAG AA) | 4.5:1 normal, 3:1 large (about 24 px, or 19 px bold) |
| Icons and control borders | 3:1 |
| Touch target | Aim for 44 × 44 px, never under 24 × 24 |
| Button height | At least 44 px |
| Body text | 16 px, line height 1.5 |
| Type sizes in use | About five |
| Phone type scale | Title 28–34, heading 20–22, subheading 17, body 16, small 13–14 |
| Desktop type scale | Title 40–56, heading 24–32, subheading 18–20, body 16–18, small 13–14 |
| Line length | 45 to 75 characters |
| Spacing scale | 4, 8, 12, 16, 24, 32, 48, 64 |
| Phone side margins | 16 to 24 px |
| Card padding | 12 to 20 px |
| Neutral colours | About 90% of the screen |
| Primary buttons | One per view |
| Main destinations in a bottom bar | 3 to 5, with labels |
| Tabs | 2 to 5 |
| Dropdown | 6 to 15 familiar options. For 2 to 5, show them |
| Filters visible | The 3 to 5 most used |
| Key numbers on a dashboard | 3 to 5, each with a comparison |
| Animation | 150 to 300 ms |
| Loading | Under about 1 second a hint, longer a skeleton |
| Screen widths to check | 360, 768, 1024, 1440 px |
| People per usability test | 5 per group |

These are starting points. The user's design system comes first.

## A8. How far to trust the examples

The figures quoted from Nielsen Norman Group, Baymard, W3C and others came from search summaries, so check the source before the user puts one in a presentation.

- "I" and "my" in Part B are the author, Aditya Sharma.
- Part B is the evidence and the detail behind Part A. When you plan a screen, look for the nearest exercise and use its reasoning.
- **Picture** lines describe an illustration in the printed book that is not in this file.

---

# PART B. THE BOOK

## Contents of the book

- Start here
  - An honest warning about concept redesigns
  - How to use the book
- Part one: Learning to see
  - 1. What a redesign really is
  - 2. How to look at a screen
  - 3. The five lenses
  - 4. How minds meet screens
- Part two: Patterns and mental models
  - 5. The patterns, and the thinking they suggest
  - 6. Twelve mental models
  - 7. Where to disagree
- Part three: The method
  - Phase 1: Understand
  - Phase 2: Audit
  - Phase 3: Research
  - Phase 4: Think
  - Phase 5: Structure
  - Phase 6: Design
  - Phase 7: Validate
  - Phase 8: Present
- Part four: The craft library
  - Typography
  - Color
  - Spacing and layout
  - Components
  - UX patterns
- Part five: Deciding
  - The decision ladder
  - Should I add this?
  - Should I remove this?
  - Layout A or layout B?
  - Which component?
  - Deciding hierarchy
  - Deciding typography
  - Deciding color
  - Deciding navigation
  - Deciding on animation
  - Follow the convention, or break it?
  - Is my redesign actually better?
  - The decision log
  - Ten questions for any screen
- Part six: Practice
  - Exercise 1: Food delivery
  - Exercise 2: Banking
  - Exercise 3: E-commerce website
  - Exercise 4: Travel
  - Exercise 5: SaaS dashboard
  - Exercise 6: Productivity tool
  - Exercise 7: Social media
  - Exercise 8: Healthcare
  - Exercise 9: Education
  - After the nine
- The redesign checklist
  - Before you draw
  - While you design
  - Before you show it
- Glossary
- Sources
  - Design knowledge

## Start here

Your manager says, "Redesign this app." You open it. There are screens, buttons and colors, and you can feel that something is off, but you can't say what. So you do what most beginners do. You open Figma and start making it prettier.

This book exists to put something better in the gap between opening the app and opening Figma.

It teaches one skill above all: **seeing**. Seeing what a screen is asking a person to do. Seeing what gets in the way. Seeing the business reason behind an ugly banner. Once you can see those things, the design work has a direction. Until you can, you are decorating.

### An honest warning about concept redesigns

A concept redesign is a wonderful exercise, but it is made without the things a company's team has: usage data, test results, legal rules, ad contracts and ten years of support tickets. When a screen looks obviously wrong to an outsider, sometimes the outsider is right. Sometimes the outsider is missing a reason.

Learning to argue both sides is the difference between having taste and having judgment.

### How to use the book

- **New to design?** Read in order. Every technical word is explained when it first appears, and again in the glossary.
- **Have an assignment on your desk today?** Go to "The method", then keep the checklist open beside Figma.
- **Stuck on one element?** The craft library covers type, color, spacing, components and common flows, one at a time.
- **Want to practice?** The nine exercises give you a flawed screen, a worksheet and a sample solution. Try yours before reading mine.

##### The whole book in six lines

1. Find out what the person came to do.
2. Find out what the business needs from that visit.
3. Look at what the screen gives its space to. Compare it with 1 and 2.
4. Fix the biggest mismatch first, and usually by removing, moving or merging.
5. Only then make it beautiful.
6. Say, in one sentence per change, why it is better. If you can't, undo it.

## Part one: Learning to see

### 1. What a redesign really is

Two words first, because you will hear them every day.

- **UI** (user interface) is what you see and touch: buttons, text, colors, layout.
- **UX** (user experience) is what happens to the person: could they do what they came for, how hard was it, how did it feel?

A waiter's uniform is UI. Whether your food arrives hot is UX. A restaurant can fail at either one, but nobody returns for the uniform.

A **redesign** changes an existing product so that it does its job better. The important word is *existing*. You aren't starting from nothing. There are already users with habits, a business with targets, and past decisions that were made for reasons. Your first duty is to understand those reasons, even the bad ones.

#### Three levels of redesign

| Level | What changes | Example | Risk |
|---|---|---|---|
| Reskin | Looks only: color, type, icons, spacing | New visual style, same layout | Low, but it rarely fixes a real problem |
| Restructure | Order, grouping, emphasis, navigation | Moving the buy button to the first screen | Medium. Habits break |
| Rethink | What the screen is *for* | Turning a scrolling feed into a map you drag around | High. You may solve a problem nobody had |

The mistake is doing one while telling your manager you did another.

**Ask on day one:** "Which level are we allowed to change?"

> **Design principle:** A redesign starts from something that already has reasons.

#### The job behind the screen

People don't want screens. They want something in their life to move forward, and the screen is in the way or on the way. A useful sentence to complete for any screen is:

> When I am in this situation, I want to do this, so that I get that.

For a map app's place page: *when I'm deciding where to meet a friend, I want to know if this park is nice and open, so that I can commit and get directions.* That sentence already tells you what must be on top (is it nice, is it open) and what the main button is (directions).

#### Key takeaways

- UI is what you see. UX is what happens to you.
- Decide the level (reskin, restructure, rethink) before you draw.
- Write the job sentence. If you can't, you aren't ready to design.

**Exercise.** Pick three apps on your phone. For the screen you use most in each, write the job sentence. Then write what the screen gives most of its space to. Do they match?

### 2. How to look at a screen

Beginners look at a screen and see a style. Trained designers see a set of decisions about attention. You can learn the second kind of looking by doing it in passes, one question at a time.

#### The five passes

**Pass 1: The blink.** Look for two seconds, then look away. What do you remember? That is what the screen is actually saying, whatever it was meant to say.

**Pass 2: The squint.** Half-close your eyes, or blur a screenshot. Text disappears, and only size, darkness and color remain. The darkest and biggest shapes are the true order of importance. Designers call this order **visual hierarchy**.

**Pass 3: The inventory.** List every element and give each a job: *informs, acts, navigates, persuades, decorates*. Anything you can't give a job to is a suspect.

**Pass 4: The first-screen budget.** What fits before scrolling is the most expensive space in the product. Estimate how much of its height each item takes. You are looking at the company's real priorities.

**Pass 5: The journey.** Actually do the task. Count taps, decisions, and moments where you stopped to think.

Picture: The squint test on a real screen. The blue bar and the bottle survive the blur.

#### A worked example

Here is the Amazon product page before anything is changed.

Picture: The original Amazon product page, first screen only.

Now apply the passes.

- **Blink:** a pink bottle and a blue bar. Good: you know what's for sale.
- **Squint:** the strongest shapes are the blue header, the red "30% off" label (on the ad), and the bottle.
- **Inventory:** search, ad, brand, rating, title, sales count, photo, dots, save, share, 3D. No price and no buy button.
- **Budget:** roughly 16% of the screen is the header and search, 8% is an ad, 18% is brand, rating and title, and about 40% is the photo.
- **Journey:** to answer "how much and when?" you must scroll.

The finding: *the first screen of a page meant for buying doesn't let you buy, or even see the price.* That is one sentence, it's checkable, and it points to a fix. That is what an **insight** is.

#### Describe before you judge

Train yourself to write observations in this order:

1. **What I see:** "The price is not on the first screen."
2. **What it may cause:** "People must scroll to learn if they can afford it."
3. **Who it hurts:** "Shoppers comparing several bottles."
4. **How I would check:** "Watch five people compare two products."

Compare that with "the layout is messy." Messy isn't an observation. It's a feeling that hasn't been investigated yet. Feelings are a good alarm, but a poor report.

> **Think like a designer:** What do I see? What might it cause? Who does it hurt? How would I check?

##### Words to ban from your notes for a month

*Clean, modern, messy, outdated, intuitive, user-friendly, boring.* Each time you want to use one, replace it with what you actually see. "Outdated" might become "every row has a border, so the lines are louder than the text."

#### Common mistakes

- **Judging a screen by its best screenshot.** Look at it with long names, no photo, an error, and a slow connection.
- **Assuming the team was careless.** The ad on Amazon isn't an accident. It earns money. Your redesign must deal with that, not pretend it isn't there.
- **Looking only at phones like yours.** Try the largest text size setting.

**Exercise.** Do all five passes on one app screen and write exactly three findings in the four-part form above.

### 3. The five lenses

A screen can be good from one angle and terrible from another. Before you change anything, look through five lenses. They will disagree, and the disagreement is where design actually happens.

Picture: The five lenses. A finding seen through two lenses is worth ten seen through one.

#### The user lens

- Who is this person, and what were they doing one minute ago?
- What do they want to finish?
- What do they already expect, because of other apps?
- What are they afraid of? (Paying the wrong amount. Emailing the wrong person. Looking silly.)
- What would make them trust this? What would make them leave?

#### The business lens

- How does this product make money?
- Which single action on this screen matters most to that?
- Which number does the team watch? Some common ones:
    - **Conversion:** the share of people who do the key action.
    - **Retention:** the share who come back.
    - **Engagement:** how much people use it.
    - **Average order value:** how much each buyer spends.
- What would happen to that number if your change worked? If it failed?

#### The psychology lens

- How much must the person remember, compare or calculate?
- What does the eye land on first, second, third?
- What does this look like it does? Does it do that?
- How does each moment feel: safe, rushed, proud, confused?

Chapter 4 covers the principles you need.

#### The product lens

- What is the one thing this product does that people would miss?
- Which features support it, and which merely exist?
- Where does this screen sit in the journey: discovering, deciding, doing, or returning?

A screen for **deciding** needs facts and comparison. A screen for **doing** needs big controls and silence. Confusing the two is a common reason for clutter.

#### The design lens

- Is the order of importance clear when you squint?
- Do things that work the same look the same?
- Can you read everything, comfortably, in bad light?
- Is the spacing deliberate, or accidental?
- Does it look like *this* brand, or could you swap the logo?

#### When lenses fight

| Conflict | Weak answer | Stronger answer |
|---|---|---|
| Users dislike the ad. The business needs it | Delete the ad | Keep it, move it below the decision, label it clearly |
| Experts want density. Beginners want calm | Pick one group | Calm by default, with a dense view one tap away |
| Marketing wants five banners | Stack them all | One slot, with the most relevant offer in it |
| Legal needs the text. Nobody reads it | Hide it | One plain sentence, with the full text one tap away |

Neither side wins completely, and that is often what a good answer looks like.

> **Why it works:** When two needs collide, look for the dimension one side can give up without losing what it came for.

#### Put the lenses together: the one-page brief

Before any redesign, fill this in. It takes twenty minutes and saves days.

| Question | Example for a food delivery store page |
|---|---|
| The person and the moment | Hungry, 7pm, on the sofa, deciding between three places |
| Job sentence | When I'm hungry and tired, I want to pick something good quickly, so I can stop thinking about it |
| Biggest fear | It arrives late, or costs more than I expected |
| Business goal | More completed orders, bigger baskets |
| Key action | Add the first item |
| What must be true to act | Is it open? How long? What fee? What's good here? |
| What we may not remove | Allergy information, promotions, membership message |
| How we'll know it worked | More people add an item, and support complaints don't rise |

#### Key takeaways

- Five lenses: user, business, psychology, product, design.
- Look for findings that show up through more than one lens.
- Good answers to conflicts usually change *position, size or timing*, not existence.

**Exercise.** Take one screen you dislike. Write the strongest possible defense of it from the business lens. Then redesign one element so that the defense still holds.

### 4. How minds meet screens

You don't need a psychology degree. You need about a dozen reliable ideas and the habit of using them to *predict* what someone will do. These are tendencies, not laws of physics, even when they have "law" in the name.

#### Attention

**Hierarchy is a promise about importance.** Size, weight, contrast, position and empty space all say "look here first." If everything is loud, nothing is.

Picture: The same content twice. On the left every item has the same weight, so the eye wanders. On the right, size, weight and space create an order: what, how much, act. Text in the picture: Everything equal / Weekend pottery class / £45 per person / Sat 14 June, 10:00 to 13:00 / All materials included / Beginners welcome / 12 Kiln Lane, 5 places left / Share / Save / Ask a question / Book / A clear order / Weekend pottery class / Beginners welcome, materials included / Sat 14 June / , 10:00 to 13:00 / 12 Kiln Lane / £45 / 5 places left / Book / Save Share Ask

**The odd one out gets remembered** (the *Von Restorff effect*). One orange button in a grey page is a magnet. Three orange buttons are wallpaper.

**People scan.** They look for landmarks: headings, numbers, faces, the starts of lines.

#### Effort

**Cognitive load** is the amount of thinking a screen demands. Some comes from the task itself, such as choosing a mortgage. The rest comes from the design, such as hunting for the fee. You can't remove the first kind. Your job is to remove the second.

**Recognition beats recall.** It is easier to recognize something you see than to remember something you don't. Showing guests as faces, or book categories as pictures, uses recognition. So does keeping the chosen dates visible on a hotel list.

**Chunking.** Our working memory holds only a few things at once, so we group. A phone number is easier as 555 014 2288 than 5550142288. Cards, headings and gaps do this for a screen.

**More options, slower decisions** (*Hick's law*). Decision time grows with the number and complexity of choices. The practical lesson isn't "show less." It is "help people reject most of the options quickly," with good defaults, groups and filters.

**Progressive disclosure** means showing the essentials now and the rest on request. The danger is folding away something people need in order to decide.

#### Action

**Big and near is easy** (*Fitts's law*). The time to hit a target depends on its size and its distance. Important buttons should be large and close to where the hand already is.

**Thumbs matter, with a caveat.** Steven Hoober watched more than 1,300 people use phones in public in 2013, and about half were using one hand at that moment. The bottom of a phone is generally easier to reach, but people change grip constantly. "Under your thumb" is a good default, not a proof.

**Things should look like what they do.** This is called a *signifier*. A raised pill looks pressable. A photo cut off at the edge looks swipeable.

**Every action needs an answer.** Press, and something should change right away. If the work takes longer, show that it is happening.

#### Expectation

**People bring habits from other apps** (*Jakob's law*). They spend most of their time in other products and expect yours to work the same way. Each break from convention is a small tax. Pay it only when you're buying something valuable.

**People build a map in their heads** (a *mental model*). If "Saved" once meant favorites and now means downloads, the map breaks and trust goes with it.

#### Emotion and motivation

**Progress pulls** (the *goal-gradient effect*). People speed up as they get close to a goal. Use it to help people reach goals *they* have.

**Losing hurts more than gaining feels good** (*loss aversion*). Late sign-up in Duolingo is a good example: people sign up more once they've put something in. This is powerful, so treat it with care. If the feeling you create would embarrass you when explained out loud, it is manipulation.

**Friction isn't always bad.** Friction is a tool. Remove it from chores. Keep it before dangerous actions, such as deleting an account or sending money. Add it, rarely, where anticipation is the point.

#### How color and contrast speak

Color carries meaning by habit: red for error or danger, green for success or money in, grey for "not active." These meanings vary by culture, and about 1 in 12 men sees some colors differently, so never let color be the only signal. Add a word, icon or shape.

#### Key takeaways

- Attention is limited. Spend it on purpose.
- Remove the thinking your design causes, not the thinking the task needs.
- Every principle predicts behavior. Predictions can be wrong, so you test.

**Exercise.** Open any checkout. Find one example of recognition, one of recall, one of helpful friction and one of harmful friction.

## Part two: Patterns and mental models

### 5. The patterns, and the thinking they suggest

These *kinds of reasons* come up repeatedly:

1. **Something important was hidden.**
2. **Related things were scattered.**
3. **Everything had equal weight.**
4. **Something described what it could have shown.** A file name where a photo could be.
5. **The next step was far away.**

That's practically a complete audit list. Start your next audit with those five.

> **Think like a designer:** Is it hidden, scattered, equal, described or far? If a problem fits none of the five, look again before you call it a problem.

### 6. Twelve mental models

A **mental model** is a reusable way of thinking. These twelve come from the patterns above, connected to established design knowledge. None is my invention, and most are decades old.

#### 1. Subtract first

Before adding anything, ask: does this serve a purpose? Does it serve it *now*? Could something else already here do the job? What happens if it's gone for a week?

*Rooted in:* minimalist design, one of Jakob Nielsen's ten usability heuristics. *Watch out:* removal can hide needs.

#### 2. Every promotion needs a demotion

Space and attention are fixed. If you make something bigger, name what gets smaller. No name, no promotion.

#### 3. Answer, don't label

Replace titles and labels with the answer they lead to.

*Ask:* if this text could say only one useful thing, what would it be?

#### 4. Show the thing

If text describes something visual, show it. Thumbnails for dots, faces for guests, a tiny calendar for a date, a photo for a file name.

*Rooted in:* recognition over recall. *Watch out:* pictures need text alternatives for people using screen readers.

#### 5. Find the veto facts

Which facts make people say no? Closed, too expensive, not my size, arrives too late. Show them early and large. Bad news early is a service. Bad news late is a betrayal.

#### 6. One screen, one winner

Squint. There should be one thing you'd press. If two buttons compete, decide which one the person came for and make the other quieter.

#### 7. Same place, same thing

When people compare, position does the work. Keep each fact in the same spot on each card.

#### 8. Put the action where the decision happens

Don't make people carry a decision across a screen. Place the button next to the facts that lead to it, or pin it so it's always there.

*Rooted in:* Fitts's law, and the idea that nearby things belong together.

#### 9. Answer the worry once

Find the doubt behind every item in a list, and settle it at the top.

*Example:* "All restaurants below deliver by 8 pm."

#### 10. Right moment only

Ask when each element matters. If sometimes, show it sometimes.

*Watch out:* things that appear and disappear can confuse. Keep them in one fixed place.

#### 11. Turn dead ends into doors

For each empty, closed, sold out or failed state, give the next best step.

#### 12. Match the shape to the activity

Wandering, comparing, checking and creating need different shapes. A canvas suits wandering. A table suits comparing. One big number suits checking. A quiet page suits creating.

*Test:* would this shape be silly for a different activity? Then it's probably specific enough.

##### If you only use three

Every promotion needs a demotion. Find the veto facts. Answer, don't label. These three will improve almost any screen you're handed.

### 7. Where to disagree

Admiring someone's work is a start. You learn more by testing it. Here are the weak spots I'd raise in a friendly design review.

**Icons without labels.** Nielsen Norman Group's long-standing advice is that icons need visible text labels, since very few are universally understood. Regular users will cope by remembering positions. New users will guess. *My default: keep the labels.*

**Fewer things on screen.** For browsing or inspiring, that's fine. For checking, it's a loss.

**Sideways rows.** Swiping sideways hides content past the edge, and long sets get tedious. It's good for "a few samples", and weak for "find one of 20 episodes."

**Pale, thin type.** The grey second line looks refined on a designer's screen. The accessibility minimum is 4.5:1 for normal text, or 3:1 if it's large.

> **Common mistake:** Checking contrast on your own bright, expensive screen. Check the ratio, then look at the design outdoors on an old phone.

**Bars you can see through.** Text sliding behind glass makes both harder to read.

**Better content, better looking.** Some of the improvement you feel is the new content. *Always compare with the same content.*

**The business side is often silent.** A change may be right, but someone has to say what it costs.

**No evidence of results.** Popularity isn't proof: a redesign that many people like online has only shown that it makes a good picture.

**Exercise.** Choose a redesign that you love. Write three arguments for keeping the original. Then choose one you dislike and write three arguments for shipping it.

## Part three: The method

This is the process to follow when someone says "redesign this." Eight phases, each with a purpose, steps, tools and a finished output. The phases are in order, but you'll loop back. That is normal, not failure.

Picture: The eight phases. The first four produce understanding, and the last four produce screens. Most beginners start at phase six.

| Time available | How to spend it |
|---|---|
| One day | 1 hour understand, 1.5 hours audit, 1 hour research, 1 hour think, 3 hours design, 30 minutes to test on one person |
| One week | One day each for understand + audit, research, think + structure, design, then validate + present |
| One month or more | All phases in full, with two rounds of user testing |

These are starting points for a person working alone, not rules.

#### Your first hour, minute by minute

1. **0–10.** Use the product as a customer. Do the main task. Write every hesitation down.
2. **10–20.** Screenshot every screen on that path, in order.
3. **20–30.** Write the job sentence, and guess the business goal.
4. **30–45.** Do the five passes on the most important screen.
5. **45–60.** List questions for your manager (they're in Phase 1).

Picture: The first hour. A quarter of it goes to one screen, looked at five times.

At the end of the hour you'll have more useful material than someone who spent it on Dribbble.

### Phase 1: Understand

**Why:** you can't improve something without knowing what "better" means here.

**What to do**

1. Ask why the redesign is happening *now*. Falling sales? A new brand? A complaint from the CEO? The answer defines success.
2. Learn how the money works. Sales, subscription, ads, commission, or cost saving.
3. Identify who uses it. Not "everyone." The two or three main groups, and what situation each is in.
4. Write the **value proposition**: *for [people], who [need], this product [does what], unlike [alternative].*
5. Find the limits: technology, law, deadline, brand rules, what can't change.

**Questions to take to your manager**

- What made you ask for this now?
- If this goes brilliantly, what will be different in six months? Which number moves?
- Who uses this most? Who do we *wish* used it?
- What do customers complain about? Can I read ten support tickets?
- What has been tried before? What happened?
- What must not change, and why?
- Who decides when it's finished?

**If nobody can answer,** write your best guesses, mark them as guesses and get them confirmed in writing. A wrong assumption agreed on day one is cheap. Discovered in week three, it isn't.

**Tools:** a notes document, app store reviews (sort by most critical, then by most recent), support tickets, analytics if there are any.

**Output:** the one-page brief from chapter 3.

##### No access to users?

Read 50 public reviews and copy out the exact phrases people use. Ask three friends who fit the audience to do the main task while you watch silently. Talk to customer support for 20 minutes. They know more about the users than anyone in the building.

### Phase 2: Audit

**Why:** to replace "it feels off" with a list of specific, ranked problems.

#### Step 1: Map what exists

Put every screenshot on one canvas, in the order of the task. Draw arrows. You'll often see the problem from a distance: a loop, a dead end, a five-screen path to a one-screen task.

Picture: A journey map for ordering food. The line shows how the person feels, from an invented example. Bold text marks an opportunity.

#### Step 2: Walk the path with six questions

At each screen ask:

1. What did the person come here to do?
2. What does the screen say first?
3. What is the next step, and is it obvious?
4. What might they misunderstand?
5. What could go wrong, and what happens then?
6. Is this screen needed at all?

#### Step 3: Hunt for the five common faults

Taken from chapter 5:

| Fault | How to find it | Typical fix |
|---|---|---|
| **Hidden** | Is a decision fact below the first screen, behind a tap, or in small print? | Move it up, or repeat it near the button |
| **Scattered** | Are related facts or buttons in different areas? | Group them |
| **Equal** | Squint. Does nothing stand out? | Pick a winner, quiet the rest |
| **Described** | Is there text about something visual? | Show it |
| **Far** | Is the next step off-screen or many taps away? | Bring it closer, or pin it |

Picture: The five faults as shapes. Learn to spot them before you read a word.

#### Step 4: Check against the ten heuristics

A **heuristic** is a rule of thumb. Jakob Nielsen's ten have been used since the 1990s. In plain English:

| Heuristic | Plain question |
|---|---|
| Visibility of system status | Do I always know what's going on? |
| Match with the real world | Does it use my words, not yours? |
| User control and freedom | Can I undo, go back, cancel? |
| Consistency and standards | Do the same things look and act the same? |
| Error prevention | Does it stop mistakes before they happen? |
| Recognition over recall | Can I see my options, or must I remember? |
| Flexibility and efficiency | Are there shortcuts for regulars? |
| Minimalist design | Does anything here not need to be? |
| Help with errors | Does the error say what happened and what to do? |
| Help and documentation | Can I find help when I'm stuck? |

#### Step 5: Inventory the components

Screenshot every button, card, input and icon, and put like with like. If you find eleven button styles, you've found a problem you can prove with a picture. It's one of the most persuasive slides you'll ever make.

#### Step 6: Write findings and score them

> **Finding:** Delivery cost appears only on the last checkout step.  
> **Effect:** People reach payment, get a surprise and leave.  
> **Evidence:** 14 of 50 reviews mention "hidden fees."  
> **Severity:** 4 of 4. It blocks the main task.

| Severity | Meaning |
|---|---|
| 4 | Blocks the task or causes real harm |
| 3 | Causes serious delay or many errors |
| 2 | Annoying, but people cope |
| 1 | Cosmetic |

**Also write what works.** Three strengths at the least. It protects good things from being lost, and it earns the team's trust, because somebody in that meeting built this.

**Output:** a flow map, a ranked list of findings, a list of strengths.

### Phase 3: Research

**Why:** to learn what people already expect, and to widen your ideas beyond your own taste.

#### Study competitors properly

Choose three direct competitors, plus two products from *other* fields that solve the same kind of problem. For a hospital booking app, look at how restaurants and airlines handle time slots.

| Question | Them | Us | Opportunity |
|---|---|---|---|
| What is on the first screen? | | | |
| How many steps to finish the main task? | | | |
| When do they show the price? | | | |
| What do they do that everybody does? (convention) | | | |
| What does only one of them do? (possible edge) | | | |
| What do their reviews complain about? | | | |

**What everybody does** is a convention. Break it only with a good reason. **What everybody gets complaints about** is your opportunity.

#### Collect references with a question

Searching for "nice dashboards" fills your head with other people's answers. Search for a *problem*: "How do apps show that something is running late?" The same idea works in a reference library such as Mobbin.

For each reference, write one line: *what it solves, and how.* If you can't, delete it. You were only admiring it.

#### Make a moodboard that says something

A **moodboard** is a collage that sets the visual direction. Choose three words from the brand and the user's needs, such as *steady, warm, precise*. Collect 10 to 15 images that show those words, including things that aren't apps: packaging, signs, buildings. Then write what you'll take from them: "precise" means thin lines, aligned numbers, plenty of white.

Picture: Three words, turned into shapes. If a stranger can match the picture to the word, the direction is clear enough to design with.

**Tools:** Mobbin and similar libraries, FigJam or any whiteboard, app stores, your phone's screen recorder.

**Output:** comparison table, tagged references, moodboard with three words.

### Phase 4: Think

**Why:** this is the phase that separates designers from decorators. It takes the least equipment and gets skipped the most.

#### Define the real problem

Stakeholders usually bring a solution dressed as a problem: "We need a bigger banner." Ask why until you hit something true.

> "We need a bigger banner." *Why?* "Nobody uses the loyalty scheme." *Why not?* "They don't know they have points." *Why not?* "Points are only in the account page."
> **Real problem:** people don't know they have points at the moment they could spend them.

A bigger banner might not fix that. Showing "You have £4 to spend" at checkout might.

#### Turn problems into questions

Use "How might we…?" A good one is neither a solution nor the whole universe:

- Too narrow: How might we make the points banner bigger?
- Too wide: How might we make people loyal?
- Useful: **How might we let people notice their points when they can use them?**

#### Prioritize

Put each problem on two scales: how much solving it would help, and how hard it is.

Picture: Impact and effort. Start top left. Be suspicious of anything exciting that lands bottom right.

Then pick **three** problems at most for this round. Write down what you *won't* do. That list saves projects.

#### Generate more than one idea

Your first idea is usually the most common one. To get past it:

- **Six in six.** Fold paper into six boxes. Six different layouts in six minutes. Ugly is fine.
- **Force a difference.** One with no images. One with a single button. One where the content is a conversation. One for someone who's 75. One where the app acts before being asked.
- **Reverse it.** How would you make this *worse*? Then flip each answer.
- **Borrow.** How would a game do it? A museum? A pilot's checklist?

#### Challenge the assumptions

List what everybody takes for granted, then ask "says who?"

| Assumption | Challenge |
|---|---|
| Users must sign up first | What if they could start, and sign up when there's something to save? |
| Feeds scroll down | What if this one didn't? |
| We need a home screen | What if it opened on the last thing you did? |
| This must be a form | What if we already know half the answers? |

Most assumptions survive. You only need one that doesn't.

> **Try this:** Take the screen you used most today. List five things it takes for granted, and write “says who?” beside each one.

#### Set design principles for the project

Three to five short rules that settle arguments. A good principle has a sensible opposite. "Be simple" is useless, since nobody wants complicated. "**Show the total, never the teaser price**" is useful, because some companies choose the opposite.

**Output:** one problem statement, up to three priorities, a "not doing" list, six or more sketches, three to five principles.

### Phase 5: Structure

**Why:** if the content is in the wrong place, no color will save it. Work in words and boxes.

#### Information architecture

**Information architecture** (IA) is how content is grouped, named and connected. Think of a supermarket's aisles and signs.

1. Write each piece of content and each feature on a card.
2. Ask five people to group the cards and name the groups. This is **card sorting**.
3. Use *their* names. If they say "My orders", don't write "Transaction history."
4. Test the result: "Where would you go to change your address?" If they hesitate, fix the names first and the structure second.

Picture: Information architecture. The same seven emails, first as one flat list, then in groups the reader already thinks in.

#### Navigation

- Three to five main destinations suit a bottom bar on phones.
- Name them by content (*Orders*), not by cleverness (*Hub*).
- Show where you are.
- Hidden menus save space but are used less. Nielsen Norman Group found that hiding navigation cuts how often people discover it, and hurts more on desktop. Keep the important things visible.

#### User flows

A **user flow** is a map of steps to a goal. Draw the present one, then the new one. Count steps, decisions and typing.

Picture: An improved user flow. The saving comes from removing forced decisions, not from faster screens.

Include the unhappy paths: wrong password, sold out, no signal, changed mind.

#### Screen hierarchy

For each screen, write the content in order of importance, as plain text:

1. Is it open? How long will it take?
2. What's good here?
3. Add to order.
4. Reviews.
5. Address and hours.

If this list is right, layout becomes much easier. If you can't agree on it, no layout will feel right.

**Output:** a site or app map, current and new flow, a priority list for each key screen.

### Phase 6: Design

**Why:** now, finally, pixels. Go from rough to refined, so that big decisions happen while they're cheap.

Picture: One screen at three stages. Decide order and grouping in grey. Color can't distract you there. Text in the picture: 1. Wireframe / Photo of the dish / Green curry / Spicy, 25 min / £9.50 / Add to order / 2. Type and spacing / Green curry / Spicy, ready in 25 min / £9.50 / Add to order / 3. Color and picture / Green curry / Spicy, ready in 25 min / £9.50 / Add to order

1. **Wireframes.** Grey boxes with *real words*. Make two or three versions. Test the order and grouping.
2. **Type.** Choose one family and four or five sizes. See the library.
3. **Color.** Neutrals first, then one action color, then status colors.
4. **Spacing.** Choose a scale (4, 8, 12, 16, 24, 32, 48) and use only those numbers.
5. **Components.** Design the button, input, card and list row, each with all its states: normal, pressed, focused, disabled, loading, error.
6. **High-fidelity screens.** Apply it all to the three most important screens before you do the rest.
7. **States.** Empty, loading, error, full, offline. For every screen.
8. **Stress it.** Long names, no photo, huge numbers, big text setting, another language.

**Work section by section.** Choose an area, state its problem, fix it, look at the whole screen again. If the fix makes a neighbor worse, you're not finished.

**Tools:** Figma with styles, variables, auto layout and components. Set these up early.

Picture: How a design system is built. Change a token, and everything above it follows.

**Output:** wireframes, a small set of styles and components, polished key screens with states.

### Phase 7: Validate

**Why:** you're the worst judge of your own design, because you know where everything is.

Picture: The user-centered loop. Go round it several times, quickly. The third step is the one most teams skip.

#### Test with five people

Five people per group, testing the same tasks, will reveal many of the most common problems. That is enough to improve, though not enough for statistics.

- Give a goal, not instructions. Say "You're hungry and vegetarian. Order something", not "Tap the filter."
- Then **be quiet**. Silence is where you learn.
- If they ask "What does this do?", answer "What would you expect?"
- Write what they *do*. What they say comes second.
- Finish with, "What was the hardest part?" Avoid "Did you like it?" People are polite.

#### Compare fairly

Test the old and new designs with the **same tasks and the same content**. Switch which one goes first for each person.

| Measure | How | Better means |
|---|---|---|
| Success | Did they finish without help? | More do |
| Time | From start to done | Shorter, for chores |
| Errors | Wrong taps, going back | Fewer |
| First click | Where do they tap first? | The right place |
| Confidence | "How sure are you that it worked?" 1–7 | Higher |

#### Quick tests with no budget

- **Five-second test.** Show the screen for five seconds. Ask what it was for and what they could do.
- **First-click test.** "Where would you tap to…?"
- **Read-aloud test.** Read the screen aloud. This catches wrong content.
- **Grey test.** Remove all color. Can you still tell what matters?
- **Arm's length.** Hold the phone far away. What's still clear?

#### Accessibility check

**Accessibility** means that people with disabilities can use it. It also helps everyone in bright sun or with one hand full.

- Text contrast at least 4.5:1, or 3:1 for large text (about 24 px, or 19 px bold).
- Icons and input borders at least 3:1 against their background.
- Touch targets at least 24 by 24 px by the WCAG 2.2 AA rule. Aim for 44 by 44.
- Never color alone.
- Works with text enlarged to 200%.
- Everything reachable by keyboard, with a visible focus outline.
- Images have text descriptions. Inputs have visible labels.

#### After launch

Compare the number you chose in Phase 1. If possible run an **A/B test**, where some users see the old and some the new at the same time. Expect a dip at first, because regular users dislike change even when it's good. Look again after several weeks.

**Output:** a list of problems found, fixes made, and an honest "still unsolved" list.

### Phase 8: Present

**Why:** a design nobody approves helps nobody. You aren't showing pictures. You're explaining a decision.

#### The story to tell

1. **The goal.** "We want more first orders to be completed."
2. **What we learned.** Two or three findings, with evidence.
3. **The one main problem.**
4. **The solution, one decision at a time.** Before, after, reason.
5. **What we tried and rejected.**
6. **What it costs.** Trade-offs and risks, said by you before someone else says them.
7. **How we'll know.** The measure and the next step.

#### One line per decision

> **We** moved the total next to the button **because** people scrolled back to check it (4 of 5 testers). **It costs** 40 px of the list. **We also tried** a pop-up summary, which slowed everyone down.

#### Speak to each listener

| Listener | They care about | Say |
|---|---|---|
| Executive | Results, risk | "This targets the step where most people leave" |
| Product manager | Goals, scope | "The first two changes give most of the value" |
| Engineer | Effort, edge cases | "Here are all the states. Two components are new" |
| Marketing | Message, brand | "The offer stays, in one strong slot" |

#### Handling feedback

Feedback names a feeling, and often comes with a bad solution. Thank them for the feeling and investigate it. Ask, "What would that help with?"

> **Think like a designer:** Which feeling is this person describing, and what on the screen causes it?

**Output:** a short deck or page, a prototype, a decision log, and next steps with names.

##### If you skip everything else

Write the job sentence. Find the three worst mismatches. Fix them in grey boxes. Watch one person use it. Explain each change in one line. That is a real redesign process, and it fits in a day.

## Part four: The craft library

A reference to dip into. Each entry says what the thing is, why it exists, when to use it and when not to, what goes wrong, and how to fix a weak version. Numbers are sensible starting points, not laws. If your company has a design system, that comes first.

### Typography

Most of any interface is text, so good type does more for a screen than any other skill.

Picture: One card, two treatments. Nothing was added on the right. Size, weight, color and gaps do the work. Text in the picture: Team lunch / Friday 12 March / 12:30 to 14:00 / The Old Mill, River Street / 8 people are going / Reply by Wednesday / Team lunch / Friday 12 March, 12:30 / The Old Mill, River Street. Ends 14:00 / 8 people are going. / Reply by Wednesday

#### Choosing a font

**What it is.** A *typeface* is the family (Inter). A *font* is one version of it (Inter Bold, 16).
**Why it matters.** It sets the tone and decides how easily people read.
**Use** a plain sans-serif (no small feet on the letters) for interfaces: the system font, Inter, Instrument Sans or similar.
**Check before you choose:** Can you tell 1, l and I apart? 0 and O? Does it have the weights and languages you need? Are the numerals clear?
**Avoid** decorative fonts for anything below heading size.

#### Pairing fonts

**Default:** one family is enough. If you want two, give each a job, such as an expressive one for large headings and a quiet one for everything else. **Mistake:** two that are almost alike, which looks like an accident. **Fix:** make them clearly different, or use one.

#### Weight

Regular (400) for reading, medium or semibold (500–600) for emphasis, bold (700) used sparingly. **Mistake:** emphasizing everything. **Another:** very light weights at small sizes. Light type looks elegant when huge and disappears when small.

#### Type scale

**What it is.** A short, fixed set of sizes. **Why:** it stops you from inventing 17 sizes.

| Role | Phone | Desktop | Line height |
|---|---|---|---|
| Large title | 28–34 | 40–56 | 1.1 |
| Heading | 20–22 | 24–32 | 1.2 |
| Subheading | 17 | 18–20 | 1.3 |
| Body | 16 | 16–18 | 1.5 |
| Small | 13–14 | 13–14 | 1.4 |

**Fix a messy screen:** list every size in use, then merge to five. Make neighbors clearly different, since 15 next to 16 looks like a mistake.

Picture: The phone sizes from the table, on the same made-up class page. Each step is large enough to notice.

#### Line height, line length, letter spacing

- **Line height:** big text tight (1.1), body text open (1.5).
- **Line length:** 45 to 75 characters.
- **Letter spacing:** tighten large headings slightly, leave body text alone, and open up small capitals a little.
- **Alignment:** left for reading. Center only for short lines. Numbers in columns align right.

#### Text hierarchy

You have five tools: size, weight, color, position and space. **Change one or two at a time.** Bigger *and* bolder *and* colored *and* capitals is shouting.

The two-tone trick: the main phrase dark, the detail in grey beneath. It works. Keep the grey dark enough to read.

#### Readability check

Real words, not "Lorem ipsum." Largest text setting. Outdoors. A tired person. Then read it aloud.

### Color

Picture: A small working palette. Most of the screen is neutral. The strong color is saved for action. Text in the picture: White page, soft grey areas, borders, quiet text, main text, action color / ✓ Paid / ! Due soon / ✕ Failed / Status colors always come with a sign and a word

#### The roles

| Role | Job | Rule of thumb |
|---|---|---|
| Neutrals | Backgrounds, text, borders | About 90% of the screen. You need 6 to 9 steps |
| Primary | The main action, the active state | One color, one meaning |
| Secondary | Support or variety | Optional. Many good products have none |
| Semantic | Success, warning, error, info | Always with a word or icon |
| Background | Sets the mood, separates areas | Two or three levels are enough |

**Build a palette in this order:** text color, page background, one border grey, one card color, the primary, then the semantic colors. Test on a real screen, not in little squares.

#### One color, one meaning

If blue means "tap here", blue text that can't be tapped is a lie. Audit by listing everything in your primary color and asking whether each is an action.

#### Contrast

**What it is.** The difference in lightness between text and background, written like 4.5:1. **Minimums (WCAG AA):** 4.5:1 for normal text, 3:1 for large text, 3:1 for icons and control borders.

Picture: Three greys on white. The first looks refined and fails many readers. Text in the picture: Delivered on Friday / 2.1:1 / Fails / Delivered on Friday / 3.5:1 / Large text only / Delivered on Friday / 5.6:1 / Passes

**Text on photos:** add a dark gradient or a solid panel, and test with the brightest photo you can find.

#### Color psychology, honestly

Claims like "blue creates trust" are mostly folklore. What holds up better: **context and habit** (red means stop in many places, and good fortune in others), **fit** (does it suit this kind of product?) and **contrast** (what stands out gets noticed). Pick a color you can own among competitors, and use it consistently.

#### Combinations that work for everyone

Don't rely on red against green. Add shapes and words: "▲ 12% up", not just green. View designs in greyscale and with a color-blindness simulator.

#### Dark mode

Don't simply invert. Use dark grey rather than pure black, make raised surfaces *lighter*, soften strong colors, and recheck contrast. Dark suits media (Netflix, Spotify). Long reading in daylight often suits light. Offer both when you can.

#### Fix a poor palette

Turn everything grey. Add the primary color only to the main action on each screen. Add semantic colors only where there is a status. Stop. You'll rarely need more.

### Spacing and layout

Picture: Same content, same size. On the left, every gap is equal, so nothing belongs to anything. On the right, small gaps join and large gaps separate. Text in the picture: Equal gaps / Delivery / 14 Hill Road, Leeds / Change address / Payment / Visa ending 4821 / Change card / 4 inside, 32 between / Delivery / 14 Hill Road, Leeds / Change address / Payment / Visa ending 4821 / Change card

#### Spacing system

**What it is.** A fixed list of distances: 4, 8, 12, 16, 24, 32, 48, 64. **Why:** consistent gaps look intentional and speed up decisions. **The main rule:** *space inside a group must be smaller than space between groups.* This is the **law of proximity**: things close together look related.

**Fix crowded screens** by doubling the gaps *between* groups before touching anything else.

#### Margin and padding

**Padding** is space inside a box. **Margin** is space outside it. Phone screens usually have 16 to 24 px at the sides. Cards have 12 to 20 px inside. Keep an element's padding equal to or bigger than the gaps within it.

#### Grids and alignment

A **grid** is a set of invisible columns that things line up to. Phones often use 4 columns, desktops 12. **Why:** aligned edges give the eye fewer lines to follow. **Fix:** draw a vertical line down every left edge you have. If you count seven, get it to two or three.

#### Visual balance

Large, dark, colorful and detailed things are "heavy." A heavy photo on the left can be balanced by space and a small bright button on the right. Blur the screen: does it tip over?

#### Density

**Density** is how much fits on a screen. There's no correct amount. Ask how often it's used and by whom.

| Situation | Density |
|---|---|
| Bought once, chosen by feeling (a hotel, a sofa) | Low. Big photos |
| Checked many times a day (chat, email) | Medium to high |
| Used all day by professionals (trading, support) | High, with excellent alignment |

#### Responsive layout

**Responsive** design adapts to screen size. Design the phone first, as it forces priorities. Going larger, don't stretch: add columns, show details beside the list, or limit line length. Check around 360, 768, 1024 and 1440 px wide.

#### Whitespace isn't waste, or free

Empty space groups, separates and gives importance. It also pushes other things off the screen. Spend it around what matters.

### Components

#### Buttons

Picture: Three levels are usually enough. The label names the result. Text in the picture: Unclear / Delete your account? / OK / Cancel / Two equal buttons, and neither says what happens. / Clear / Delete your account? Your 214 photos will be removed. / Keep my account / Delete account and photos / The safe choice is easy. The risky one is named.

**What:** a control that does something. (A *link* takes you somewhere.)
**Use** one primary button per view. Secondary for the alternative. Text button for minor things.
**Don't use** a button that looks disabled without saying why.
**Common mistakes:** two primary buttons side by side; labels like "Submit" or "OK"; only 30 px tall.
**Best practice:** begin with a verb and name the result: "Pay £24.50", "Save address." At least 44 px tall. Show pressing, loading and success.
**Fix a weak one:** raise contrast, rewrite the label, quiet its neighbors.

#### Cards

**What:** a container for one object. **Use** when items are separate, mixed in content and tappable. **Don't** when a simple list does the job, or for text to read in sequence.
**Mistakes:** cards inside cards; everything a card; border *and* shadow *and* tinted background.
**Best practice:** one main tap target, with the same facts in the same place on each card.
**Fix:** remove the borders and let space do the grouping. Bring back only the containers you miss.

#### Input fields

Picture: Labels stay visible, help comes before the mistake, and errors say how to recover. Text in the picture: Hard to use / Password / •••• / Invalid input / Helpful / Password / At least 10 characters / garden7 / ✕ 3 more characters needed

**Use** for information you can't get any other way. **Don't** ask for something you know or don't need.
**Mistakes:** the label only inside the box (it vanishes when you type); errors shown while someone's still typing; one giant error at the top.
**Best practice:** label above, right keyboard for the content, format accepted loosely ("0207 123" or "0207123"), error beneath the field when they leave it.

#### Navigation bars

**What:** the main destinations, always visible. **Use** for 3 to 5 equal places. **Don't** use for actions, or for things people visit once a year.
**Mistakes:** icons without labels; six or more items; a weak active state.
**Best practice:** icon + word, clear active state, never moves.
**On floating bars:** the pill shape is popular. It gives back a little space, but content shows around and behind it. Make it solid enough to read, and add bottom padding so the last item isn't covered.

#### Tabs

**What:** switch between views of the same thing. **Use** for 2 to 5 parallel sections. **Don't** use for steps in order, or when people must compare two tabs.
**Mistake:** hiding vital content in tab three. **Best practice:** short names, pinned when the content is long, remember the last one chosen.
**Fix:** if everyone opens the same second tab, its content belongs on the first.

#### Modals

**What:** a window on top that blocks everything else. **Use** for a decision that must be made now, such as confirming a deletion. **Don't** use for newsletters, long forms or good news.
**Mistakes:** no visible way out; "Are you sure?" with *Yes* and *No*.
**Best practice:** the title is the question, the buttons are the answers: "Delete 3 photos?" *Delete* / *Keep*. Better still, delete at once and offer Undo.

#### Dropdowns

**What:** a list hidden until tapped. **Use** for 6 to 15 familiar options, like countries by letter with search. **Don't** use for 2 to 5 options. Show them.
**Fix:** few options? Use chips or radio buttons. Many? Add search.

#### Bottom sheets

**What:** a panel that slides up on a phone. **Use** for options and details related to what's behind it. **Don't** stack several, or put long, important forms in one.
**Best practice:** a handle and a close button; swipe down to close; warn before losing typed text.

#### Search bars

**Use** when there's more content than people can browse. **Mistakes:** a tiny icon when search is the main task; an empty results page.
**Best practice:** recent and popular searches before typing, suggestions while typing, tolerance for spelling mistakes, the query kept after searching. Say what can be searched: "Search recipes and ingredients."

#### Filters

**What:** ways to narrow a list. **Best practice:** the 3 to 5 most used visible as chips, the rest behind one button. Show the number of results and what's active, with one tap to clear.
**Mistake:** filters that lead to zero results. Show counts, or disable with a reason.

#### Tables

**What:** rows and columns for comparing exact values. **Use** when people compare across rows. **Don't** squeeze eight columns onto a phone.
**Best practice:** text left, numbers right with equal-width digits; light horizontal lines only; a fixed header; the most important column first; sorting.
**On phones:** turn each row into a small card, or show two columns and open the rest.
**Fix:** remove the vertical lines and zebra stripes, align the numbers, and it will look twice as good.

#### Empty, loading and error states

Picture: The three states people forget. Each one says what's going on and what to do next. Text in the picture: Empty / Saved recipes / Nothing saved yet / Tap the bookmark on any recipe to keep it here. / Find something for tonight / Loading / Saved recipes / Error / Saved recipes / You're offline / Your recipes are safe. We'll load them when you reconnect. / Try again

**Empty.** Explain what will appear and offer one first step.
**Loading.** Under about a second, a subtle hint is enough. Longer, use a **skeleton** (grey shapes of the coming content). Much longer, show progress and let people leave.
**Error.** What happened, why, what now.
**Never** blame ("Invalid input"), and never lose what someone typed.

### UX patterns

A **pattern** is a proven way to handle a common situation.

#### Onboarding

**Goal:** the first moment of real value, quickly. **Do:** let people try before signing up. In Duolingo, you finish part of a lesson first, and the app asks for an account once you have something to save.
**Avoid:** five slides about features. Ask for permissions (location, notifications) only when the reason is obvious.

#### Navigation

People ask three questions: *Where am I? Where can I go? How do I get back?* Test each screen with those. If people use search to find your main features, your navigation is failing.

#### Forms

1. Remove every field you can. Baymard found US checkouts showing about 23 form elements by default, where 12 to 14 could be enough.
2. One column.
3. Order from easy to hard.
4. Group long forms into named steps and show progress.
5. Mark the optional ones, and give sensible defaults.
6. Button: name the result.

#### Checkout

**What kills it:** surprise costs, forced accounts, slow delivery, doubts about safety. **Do:** show the full cost early, offer guest checkout and payment wallets, keep the order summary visible, let people edit without starting over. **Avoid:** a menu full of exits, and coupon boxes so prominent that people leave to hunt for codes.

#### Search and results

Treat it as a conversation: *ask, answer, refine.* Keep the query visible. Say how many results there are. Highlight why each one matches. For no results, suggest something close.

#### Filtering

Apply filters immediately on desktop. On phones, "Show 24 results" is a helpful button. Remember filters when people come back from an item, because losing them is infuriating.

#### Feedback

Match the size of the response to the event. Small action, small signal (a heart fills). Important action, clear confirmation (order number, what happens next). Say it near where it happened.

#### Notifications

Each must be **timely, personal and useful**. Let people choose types, not just on or off. Group them. The best notification can be acted on without opening the app.

#### Profiles

Two visitors use the same page: the owner (edit, check) and others (who is this?). Decide what each sees. Put identity first, then activity, then settings elsewhere.

#### Dashboards

Picture: A dashboard should answer, "Is everything OK, and if not, where?" On the right, the exception leads. Text in the picture: Numbers / Tickets / 48,210 / Agents / 12 / Tags / 86 / Avg reply / 4.2 / Score / 87 / Open / 131 / Answers / Replies are slower than usual / 4h 12m on average. Usually 2h 30m. / See the 31 waiting tickets / Open tickets / 131 / 18 more than Monday / Satisfaction / 87% / Steady this month

**What:** a summary for monitoring or deciding. **Start with questions,** not with charts: what does the viewer decide after looking?
**Do:** 3 to 5 key numbers with comparisons ("£12,400, down 8% on last week"), problems first, details on request.
**Avoid:** charts nobody acts on, pie charts with many slices, numbers with no context.
**Fix:** ask for each tile, "What would you do differently if this changed?" If the answer is "nothing", remove it.

## Part five: Deciding

Design is a long series of choices. Taste helps you make them. Frameworks help you make them *when you're unsure*, and explain them to others.

### The decision ladder

For any choice, climb in order. Stop at the first step that settles it.

1. **Does it harm or exclude anyone?** Safety, accessibility, honesty. If yes, reject it.
2. **Does it help the person finish the job?** If one option clearly does, choose it.
3. **Does it help the business goal** without damaging step 2?
4. **Is it what people already expect?** Prefer the familiar.
5. **Is it simpler to build and maintain?**
6. **Is it more beautiful, or more like us?**

Beauty comes last. That isn't because it doesn't matter. When the first five are equal, beauty decides, and that happens a lot. The ladder only stops you from choosing it *against* the others.

Picture: The decision ladder. Beauty is at the top because it needs the other five to stand on.

**Worked example.** Labels under tab icons, or not?
*Step 1:* unlabeled icons are harder for new users and for people with some cognitive disabilities. *Step 2:* labels help people find things. *Settled.* Keep them. You never needed to argue about how clean it looks.

### Should I add this?

- What user problem does it solve? Have I seen that problem, or imagined it?
- What would happen if we don't add it?
- Can something already on the screen do this?
- Is there a simpler version: a sentence, a default, a better label?
- Does it fit the design system, or need something new?
- What must shrink to make room?
- Who'll look after it in a year?

If you can't name the problem *and* the demotion, don't add it.

> **Design principle:** No name, no promotion.

### Should I remove this?

- What job does it do? Who put it there, and why?
- How many people use it, and how much does it matter to *those* people?
- Could anyone be harmed without it?
- Can I shrink, move, merge or delay it before deleting it?
- If I remove it and I'm wrong, how will I find out?

Use the order **keep, shrink, move, merge, hide, delete**. Stop at the first that solves the problem.

### Layout A or layout B?

| Question | A | B |
|---|---|---|
| Which passes the five-second test better? | | |
| In which can you find the main action when squinting? | | |
| Which supports the main task with fewer steps or decisions? | | |
| Which survives long text, missing photos and errors? | | |
| Which works better on a small phone? | | |
| Which is more accessible? | | |
| Which is easier to build and extend? | | |
| Which feels more like the brand? | | |

Decide which **two** questions matter most *before* filling it in. Otherwise you'll weigh them to suit your favorite.

### Which component?

| I need people to… | Use | Not |
|---|---|---|
| Choose one of 2–5 | Radio buttons, chips or a segmented switch | Dropdown |
| Choose one of many | Searchable list | Long dropdown |
| Choose several | Checkboxes or multi-select chips | Radio buttons |
| Turn a setting on now | Toggle | Checkbox with Save |
| Change a small number | Stepper | Keyboard or dropdown |
| Compare exact values | Table | Cards |
| Compare a few rich things | Matching cards | Table |
| Look through a few samples | Sideways row with a cut-off edge | Long list |
| Find one of many | Vertical list with search | Sideways row |
| Make a risky decision | Modal with clear verbs, or Undo | Small message |
| See related options on a phone | Bottom sheet | New page |

### Deciding hierarchy

1. List everything on the screen.
2. Give each item a number: 1 (the visit fails without it), 2 (helps), 3 (nice).
3. Allow **one or two** 1s. Argue until it's true.
4. Give 1s size and position, 2s normal text, 3s small, folded or gone.
5. Squint to check.

### Deciding typography

- Is there a reason for this size beyond "it looked right"? Is it on the scale?
- Which single property creates the difference: size, weight or color?
- Would someone with weak eyesight read it on a bus?
- Does this text need to exist? The most readable sentence is the one you cut.

### Deciding color

- What does this color *mean* here? Is it the same everywhere?
- Does it still work in greyscale?
- Does it pass contrast in both light and dark?
- If I removed it, would anything be lost?

### Deciding navigation

- Is it a place (navigation) or an action (button)?
- How often do people go there? Often: visible. Rarely: one level down.
- Would a new person guess what's behind that word?
- If we add this, which existing item leaves?

### Deciding on animation

- What does it explain: where something went, what changed, that it worked?
- Can people act before it ends?
- Is it still pleasant the hundredth time?
- Does it respect the "reduce motion" setting?

Usually 150 to 300 milliseconds is enough. If it explains nothing, cut it.

### Follow the convention, or break it?

Break one only if **all** of these are true:

1. The benefit is large and easy to name.
2. The activity really is different from what the convention was made for.
3. People can learn it in seconds, or there's a familiar way too.
4. Everything around it stays conventional.

### Is my redesign actually better?

The hardest question in the brief. Score each honestly, old against new, with the same content.

| Test | Old | New |
|---|---|---|
| People complete the main task more often | | |
| They do it with fewer errors | | |
| They can say what the screen is for after five seconds | | |
| The facts needed to decide are beside the action | | |
| Nothing important was lost (check the inventory) | | |
| It works with bad content and in every state | | |
| It meets contrast, size and keyboard rules | | |
| The business goal is helped, or at least protected | | |
| It's affordable to build | | |
| It looks and feels right for the brand | | |

If the only row you win is the last, you made a reskin. That can be fine. Call it that.

> **Common mistake:** Comparing a tidy new screen filled with perfect data to an old screen filled with real data. Use the same names, photos and numbers on both sides.

### The decision log

Keep it on the first page of your Figma file. One row per real decision.

| Decision | Because | Instead of | Cost | How we'll know |
|---|---|---|---|---|
| Total pinned beside the button | 4 of 5 testers scrolled back to check | Pop-up summary | 56 px of screen | Fewer returns to the top |

Three months later someone will ask "Why is it like this?" You'll answer in one minute.

### Ten questions for any screen

Keep these in your head for life.

1. Why is this designed this way?
2. What is the person thinking when they arrive?
3. What are they worried about?
4. What does the business want here?
5. What's the most important thing, and does it look it?
6. Could this be simpler?
7. Does this solve the problem, or only show it more prettily?
8. What happens when it goes wrong?
9. Who can't use this?
10. Am I decorating, or improving?

## Part six: Practice

Nine flawed screens from nine kinds of product. All the companies are fictional and the screens were drawn for this book. For each:

1. Study the screen for two minutes and write your own findings.
2. Answer the questions.
3. Sketch at least three versions. Set a timer for 45 minutes.
4. Only then read the sample solution. It's *an* answer, not *the* answer.

They get harder as you go.

### Exercise 1: Food delivery

**The screen today.** Plately: a restaurant page as it is today. Its text, top to bottom: 20% OFF YOUR NEXT ORDER! / Bella Napoli Pizzeria & Restaurant (High St.) / Italian, Pizza, Pasta, Salads, Desserts, Drinks / Rating 4.4 | Min. order £12 | Info | T&Cs / JOIN PLATELY PLUS! Free delivery / Refer a friend, get £5 / Starters / Salads / Sides / Kids / Starters / Olives / £3.50 / Bread / £2.95 / Bruschetta / £5.25 / Home / Offers / Orders / Me

**Context.** Plately delivers from local restaurants. *User:* someone hungry, tired and undecided. *Business:* earns commission, so it wants more completed first orders. Data: many people open restaurant pages and leave without adding anything. Reviews mention "didn't know it would take an hour."

**Ask before designing.** Which facts could make someone say no? What does a first-time visitor need that a regular doesn't? Why are there three promotions?

**Challenge.** (1) List the veto facts. (2) Rank every element 1, 2 or 3. (3) Merge the promotions into one place. (4) Redesign the first screen so that a stranger could add a dish within 20 seconds.

**Directions.** *A: facts first*, a compact fact row and then the menu. *B: dish first*, opening on the three most ordered. *C: help me choose*, asking one question such as "For one or to share?"

**One sample solution.** Sample solution, combining A and B. Its text, top to bottom: Bella Napoli / Pizza and pasta, 4.4 ★ from 900 / 35 min / delivery / £1.99 / fee / Open / until 11 / ✓ You have 20% off / this order / Most ordered / Margherita / £9.50, vegetarian / Add / Lasagne / £11.00 / Add / Full menu / Allergies

**Why.** Time, fee and closing hour sit together under the name, because each one could end the visit. "Most ordered" gives the undecided somewhere to start. One offer replaces three, and it's phrased as something you *have*. The allergy link stays visible, since that isn't clutter.

**Trade-off.** Restaurants who paid for banners get less space. Someone must discuss that with sales.

- [ ] The delivery time can be seen without scrolling
- [ ] There is only one promotion
- [ ] The first dish can be added from the first screen
- [ ] Allergy information wasn't lost
- [ ] It works for a restaurant with no photos

### Exercise 2: Banking

**The screen today.** Harbour Bank: the home screen. Its text, top to bottom: HARBOUR BANK / Welcome back, Customer 0048213 / Open a Super Saver today! / 4.1% AER variable. T&Cs apply. / CURRENT ACC 20-44-18 ****4821 / Ledger bal. / £1,204.18 / Available bal. / £1,184.18 / Transactions / POS 4471 TSCSTR LDS / -20.00 / DD VDFN 88213 / -18.00 / BGC ACME LTD PAYRL / +1,850.00 / POS 0092 SQ *BLUBTL / -4.20 / Accts / Pmts / Prod. / Svc / More

**Context.** *User:* checks several times a week, often in public, slightly anxious. *Business:* wants fewer calls to support, and more savings accounts opened. The top call reason is "What is this payment?"

**Ask before designing.** What is the most common question? What's the scariest thing here? Would I want a stranger on the train to see this?

**Challenge.** (1) Write the job sentence. (2) Rewrite each transaction in human words. (3) Decide the one action. (4) Find a respectful place for the savings offer.

**Directions.** *A: one big number.* *B: what's coming*, with money left after upcoming bills. *C: a feed* of plain-language events.

**One sample solution.** Sample solution: A, with one idea from B. Its text, top to bottom: You can spend / Hide / £1,184.18 / About £612 after this month's bills. / How? / Pay / Move / Card / Today / Tesco / Groceries, Leeds / £20.00 / Blue Bottle / Coffee / £4.20 / Yesterday / Acme Ltd / Salary, money in / + £1,850.00 / £500 left over last month. / Earn 4.1% on it / Home / Payments / Cards / Help

**Why.** The balance is the main thing and can be hidden. "After bills: £612" answers the question behind the question: *can I spend?* Transactions have real names, because "POS 4471 TSCSTR" is what causes the phone calls. The savings offer appears as a relevant line at the end and not as a pop-up.

**Trade-off.** "After bills" must be right. A wrong estimate from a bank does more damage than none. Label it as an estimate and let people see the working.

- [ ] The balance is unmistakable, and is the balance
- [ ] Every payment is understandable without calling anyone
- [ ] Money in and out differ by more than color
- [ ] There's a design for a negative balance

### Exercise 3: E-commerce website

**The screen today.** Loft & Pine: a product page on desktop. Its text, top to bottom: SALE ENDS SOON!!! HURRY! / Lamp on white / NORDIC STYLE TABLE LAMP LIGHT OAK LINEN BEDSIDE DESK MODERN / SKU 88213-B / £199 / £140 / Only 2 left!!! / 14 people viewing / Buy now / Add to cart / Pay in 3 / Delivery calculated at checkout / Description | Specs | Reviews | Delivery | Returns

**Context.** Furniture shop. *User:* choosing a lamp, worried about size and returns. *Business:* returns are costly, and the main reason is "smaller than expected."

**Ask before designing.** What can't a photo tell you? Which fact, if known earlier, would prevent a return? What does urgency do to someone buying a £140 lamp?

**Challenge.** (1) Find the information that prevents returns. (2) Place it beside the decision. (3) Replace the pressure tactics with facts. (4) Then design the phone version.

**Directions.** *A: size first*, showing the lamp beside a familiar object. *B: in your room*, with photos from buyers. *C: compare*, two sizes next to each other.

**One sample solution.** Sample solution, based on A. Its text, top to bottom: Alder table lamp / Oak and linen, warm light / £140 / with free delivery / Arrives Thu 12 to Sat 14 June / Small, 28 cm / Large, 42 cm / Add to basket / ✓ Free returns for 60 days / ✓ 2 in stock / 4.6 ★ from 212 buyers. Most say: "Bigger than I pictured, in a good way."

**Why.** The return problem is a *size* problem, so size gets a picture and sits by the button. Total with delivery is shown at once. "Only 2 left!!!" goes unless it's true. If it is, "2 in stock" is enough. The return policy sits under the button, at the moment of doubt.

**Trade-off.** Fake urgency can raise sales in the short run. You're betting on fewer returns and more trust. Measure both sales *and* returns.

- [ ] I can tell how big it is without reading numbers
- [ ] The full price is visible before the cart
- [ ] There's one primary button
- [ ] On a phone, the price and button remain reachable

### Exercise 4: Travel

**The screen today.** Wayfare: flight search results. Its text, top to bottom: LON-LIS / Filter / Sort / from £39* / WF 2217 / WF 0881 OPR BY SKYJET / 0555-1140 +1 stop / *pp, excl. bags, seat, card fee / £64* / WF 2231 / Dep 1015 LGW, Arr 1305 LIS T1 non-stop 2h50 / 3 seats left at this price! / AD: Hotels in Lisbon from £29 / 1840-2130 DIRECT WF 2239 LHR / Economy Light / £71* / 2205-0055+1 WF 2245 STN / £42*

**Context.** *User:* a parent booking four seats who wants reasonable times and no nasty surprises. *Business:* earns per booking and from extras such as bags. Many people leave when the final price rises at checkout.

**Ask before designing.** What is being compared? Is "£39" true for this family? Which differences matter to a parent and not to a student?

**Challenge.** (1) Pick the comparison number. (2) Give each fact a fixed position. (3) Show time as something you can see. (4) Handle bags honestly.

**Directions.** *A: identical cards* with the total. *B: a timeline*, with flights drawn across the day. *C: three recommendations* (cheapest, fastest, best) and then the list.

**One sample solution.** Sample solution: C on top of A. Its text, top to bottom: London to Lisbon / Sat 14 June, 2 adults, 2 children / Best / £336 / Cheapest / £248 / Fastest / £336 / Prices for all 4, with one bag each / 10:15 → 13:05 / £336 / Direct, 2h 50m, Gatwick / 18:40 → 21:30 / £364 / Direct, 2h 50m, Heathrow / 22:05 → 00:55 / £248 / Direct, 2h 50m, Stansted / Lands the next day / Direct only (9) / Daytime (6)

**Why.** The total for four *with a bag* is the honest number, so it's the largest. The summary row helps people reject dozens of options quickly. Times and stops are always in the same places. Flight codes move to the details.

**Trade-off.** Your prices look higher than rivals who show teaser fares. Say "for 4, bags included" loudly, so the comparison is fair.

- [ ] The biggest number is the one they'll pay
- [ ] Two flights can be compared without moving the eyes sideways
- [ ] "Next day" arrivals are clearly marked
- [ ] Filters show how many flights remain

### Exercise 5: SaaS dashboard

SaaS means "software as a service": programs you pay for by subscription and use in a browser.

**The screen today.** Pulse: a customer support manager's dashboard. Its text, top to bottom: PULSE ANALYTICS v4 / Export CSV | Settings | Help / Total tickets ever / 48,210 / Agents / 12 / Avg FRT / 4.2 / CSAT / 87 / Tickets by channel / Tickets by tag

**Context.** *User:* manages 12 support agents and opens this at 9 am. *Business:* sells to companies, and renewals depend on managers finding it useful every day. In interviews, managers say they export everything to a spreadsheet.

**Ask before designing.** What will the manager *do* after looking? Which number would make them stand up? Why the spreadsheet?

**Challenge.** (1) Write the three questions a manager has at 9 am. (2) Delete each tile that leads to no action. (3) Give each number a comparison. (4) Put problems first.

**Directions.** *A: exceptions first.* *B: a morning briefing* in sentences. *C: a workload board* by person.

**One sample solution.** Sample solution: A, borrowing plain sentences from B. Its text, top to bottom: 3 things need you this morning / Mon 9:02 / 14 tickets have waited over 8 hours / Most are about the invoice email / Open them / Priya has 31 tickets. The team average is 11 / She is covering for two people / Share them out / Two customers rated us 1 out of 5 / Both had to explain the issue twice / Read / Compared with last Monday / First reply / 4h 12m / 1h 40m slower / Open tickets / 131 / 18 more / Happy customers / 87% / Same / All reports / Export

**Why.** The page opens with an answer: "3 things need you." Each has a button that begins the fix. Numbers have a comparison and a direction in words. Total tickets ever is gone, because nobody acts on it.

**Trade-off.** Some users like exploring. Keep the detailed reports one click away, and keep the export.

- [ ] I know within five seconds whether today is OK
- [ ] Every number has something to compare it with
- [ ] Each problem has a next step
- [ ] It looks right on a day with no problems

### Exercise 6: Productivity tool

**The screen today.** Tidy: a to-do app's main list. Its text, top to bottom: ALL TASKS (47) / ⚙ ⇅ ☰ ⋮ / 14 TASKS OVERDUE / ☐ / Invoice Marlow / 12 days late / · P1 · #finance · ✎ ⏰ 🗑 / ☐ / Call dentist / 9 days late / · P3 · #personal · ✎ ⏰ 🗑 / ☐ / Portfolio update / 31 days late / · P2 · #work · ✎ ⏰ 🗑 / ☐ / Buy printer ink / Today · P4 · #home · ✎ ⏰ 🗑 / ☐ / Send draft to Ana / Today · P1 · #work · ✎ ⏰ 🗑 / ☐ / Read contract / Tomorrow · P2 · #work · ✎ ⏰ 🗑 / + Create new task

**Context.** *User:* a freelancer with too much to do, who opens the app to feel in control. *Business:* a subscription, so retention is everything. Many people stop opening it in week three.

**Ask before designing.** How does this screen make you *feel*? What happens to a task that's two weeks late? Do all these controls matter each time?

**Challenge.** (1) Reduce the list to what matters today. (2) Make adding a task almost effortless. (3) Design kind treatment for overdue tasks. (4) Move the rare controls away.

**Directions.** *A: today only.* *B: one at a time.* *C: a day plan* with time slots.

**One sample solution.** Sample solution, based on A. Its text, top to bottom: Tuesday / 3 to do, 2 done / Send draft to Ana / Due today, 3 pm / Invoice Marlow / Payment is waiting on this / Buy printer ink / From earlier / 12 tasks, about 3 minutes / Sort these / Add a task, like "Call Sam Friday"

**Why.** A red "14 overdue" punishes people for opening the app, which may be why they stop. "From earlier" with a *Sort these* step turns guilt into a small job. Rare controls appear when you tap a task. Progress is stated modestly.

**Trade-off.** Hiding overdue tasks could let something important slip. Keep true deadlines visible in Today whatever happens.

- [ ] Opening it feels like relief and not a telling-off
- [ ] A task can be added in under five seconds
- [ ] Nothing with a real deadline is hidden
- [ ] There's a good screen for "all done"

### Exercise 7: Social media

**The screen today.** Circle: writing a post in a local community app. Its text, top to bottom: ✕ / Create post / POST / Jo Barnes / Everyone ▾ / What's on your mind? / Photo / Video / GIF / Poll / Feeling / Check in / Event / Live / Music

**Context.** Neighborhood groups. *User:* wants to ask for a plumber or report a lost cat. *Business:* earns from local ads, needs useful posts, and suffers from posts sent to the wrong audience.

**Ask before designing.** What is the biggest fear when posting publicly? What must be right before "Post"? Does everyone need all nine icons?

**Challenge.** (1) Make the audience unmistakable. (2) Help people write a *useful* post. (3) Prevent the common mistake. (4) Reduce the icons.

**Directions.** *A: audience first.* *B: templates*, such as Ask, Lost and found, For sale. *C: preview* before posting.

**One sample solution.** Sample solution: A plus a light touch of B. Its text, top to bottom: Cancel / Draft saved / Posting to / Elm Park neighbors / Change / Ask / Lost & found / Sell / Our cat Miso got out last night near Kiln Lane. Grey, white paws. Please call 555 0142 / Your phone number will be public. / Let people message me instead / + Photo / + Place / Post to 1,240 neighbors

**Why.** The button itself names the audience, "Post to 1,240 neighbors", so the check happens where the finger is. Post types bring useful prompts. The phone number warning is friction in the right place.

**Trade-off.** A big number may scare away shy people. Consider "Post to Elm Park", with the number beneath.

- [ ] Nobody could post to the wrong group without noticing
- [ ] The empty box helps people begin
- [ ] Private details trigger a gentle check
- [ ] A half-written post is saved

### Exercise 8: Healthcare

**The screen today.** Carewell: a blood test result. Its text, top to bottom: LAB REPORT #A-99182 / Collected 03/06 08:14, Reported 04/06 17:52 / Ref. physician: DR. OKAFOR L. / ANALYTE / RESULT / REF / HGB / 128 g/L / 120-155 / MCV / 84 fL / 80-100 / FERRITIN / 11 ug/L L* / 13-150 / WBC / 6.1 / 4.0-11.0 / ! ABNORMAL RESULT / Consult your physician. This report is not medical advice. / Download PDF

**Context.** *User:* worried, opening this alone at 10 pm. *Business:* a clinic that wants fewer panicked calls and no missed follow-ups. *Rules:* results must be accurate, and the interface must never replace a doctor.

**Ask before designing.** What is the first question in this person's mind? What could they misunderstand, and what would it cost? Who approves the wording?

**Challenge.** (1) Answer "Am I OK?" responsibly. (2) Explain one number to someone with no medical training. (3) Give a next step. (4) Keep all the clinical data available.

**Directions.** *A: plain summary first*, written by the clinician. *B: a visual range* for each result. *C: a conversation*, with questions to ask your doctor.

**One sample solution.** Sample solution: A and B together. Sample wording only. Real wording needs a clinician. Its text, top to bottom: Your blood test / Dr. Okafor / "Most results are in the usual range. Your iron store is slightly low. This isn't urgent. Let's talk about it." / Iron store (ferritin) / Slightly low: 11. Usual is 13 to 150 / ✓ 3 other results in the usual range / Call us sooner if you feel faint or breathless. / Book a call this week / Full report / Share

**Why.** A named doctor's sentence comes first, because reassurance needs a person behind it. The bar shows *where* the value falls, which "11 ug/L" doesn't. "Slightly low" uses words and position, and red is avoided, since red says "danger" when the message is "keep an eye on it." The next step includes *when*, and what would make it urgent.

**Trade-off.** Doctors must write a short note for each result, and that costs time. Offer them editable templates.

- [ ] Someone frightened would know what to do next
- [ ] Nothing here gives a diagnosis that no clinician wrote
- [ ] The full data is available and can be shared
- [ ] There is a separate, more careful design for serious results
- [ ] A clinician has reviewed each word

### Exercise 9: Education

**The screen today.** Learnly: a course home page. Its text, top to bottom: Data Analysis Masterclass / 64 lessons, 31 hours, 9 modules / 12% complete. You lost your 6 day streak! / Certificate: £49. Buy now! / ▸ Module 1: Introduction / ▸ Module 2: Spreadsheets / ▸ Module 3: Statistics I / ▸ Module 4: Statistics II / ▸ Module 5: SQL / ▸ Module 6: Visualization / ▸ Module 7: Python I / ▸ Module 8: Python II / Courses / Forum / Shop / Me

**Context.** Online courses for working adults. *User:* has 20 minutes after dinner and low energy. *Business:* a yearly subscription. Few people finish, and few of those who don't will renew.

**Ask before designing.** What decision does this screen force upon a tired person? How far away does the end feel? What does "12%" do to motivation?

**Challenge.** (1) Get people back into the lesson in one tap. (2) Make the next goal feel near. (3) Fit learning to the time available. (4) Redesign the certificate offer.

**Directions.** *A: continue.* *B: time-based*: "I have 10, 20 or 40 minutes." *C: a path*, like Duolingo's original.

**One sample solution.** Sample solution: A plus B. Its text, top to bottom: Good to see you, Lena / Pick up at "Sorting and filtering" / You were 3 minutes in. 8 minutes left / Continue / 2 lessons to finish Module 2 / You've studied on 3 days this week / How long do you have? / 10 min / 20 min / 40 min / Tonight: finish this lesson, then a short quiz / See all 9 modules / Learn / Courses / Forum / Me

**Why.** The large button continues at the exact point, naming the lesson and its length. "2 lessons to finish Module 2" is near, while "12% complete" is far, and people speed up as a goal gets close. The streak is gentle: "3 days this week" doesn't collapse to zero after one bad evening.

**Trade-off.** The full outline drops lower on the page. People who like to jump around need a clear link to it.

- [ ] A tired person can restart with a single tap
- [ ] The next goal can be reached this week
- [ ] Missing a day isn't punished
- [ ] It works for day one and for the last lesson

### After the nine

**Do a real one.** Pick an app you use weekly. Give yourself one week and follow the eight phases. Publish the *reasoning* with the pictures. Mark it "Concept only", and list what you couldn't know.

**Then a constraint series.** Redesign the same screen three times: without removing any feature, changing only words, and changing only order.

**A practice routine.** Each week, do one 15-minute teardown, one 45-minute redesign of a single screen, and one conversation in which you explain a design to someone who isn't a designer. If they follow it, you understood it.

Picture: Twelve weeks of practice. Tick a box when it is done, and don't worry about a missed one.

## The redesign checklist

Print these pages, or keep them open next to Figma. You won't need every line on every project, but if you skip one, skip it on purpose.

### Before you draw

#### Product

- [ ] I used the product as a customer and completed the main task
- [ ] I can say what it does, for whom, and why they'd choose it
- [ ] I know which level I may change: reskin, restructure or rethink
- [ ] I know what must not change, and why

#### Users

- [ ] I can name the two or three main groups and the situation each is in
- [ ] I wrote the job sentence for each key screen
- [ ] I know their biggest worry
- [ ] I read at least 30 reviews or support tickets, or spoke to 3 users
- [ ] My guesses are marked as guesses

#### Business

- [ ] I know how it makes money
- [ ] I know the one action and the one number that matter most
- [ ] I know why this redesign is happening now
- [ ] I know who approves it

#### UX audit

- [ ] Every screen on the main path is on one canvas, in order
- [ ] I did the five passes: blink, squint, inventory, budget, journey
- [ ] I looked for the five faults: hidden, scattered, equal, described, far
- [ ] I checked against the ten heuristics
- [ ] I tested errors, empty screens and slow connections
- [ ] Each finding says what, effect, evidence and severity
- [ ] I wrote down at least three things that work well

#### Competitors and references

- [ ] Three direct competitors and two products from other fields
- [ ] I listed the conventions people will expect
- [ ] Each reference has a line saying what it solves
- [ ] The moodboard has three words and a reason

#### Problem

- [ ] One main problem, in one sentence, that isn't a solution in disguise
- [ ] At most three priorities for this round
- [ ] A list of what I'm not doing
- [ ] Three to five design principles, each with a sensible opposite

### While you design

#### Structure

- [ ] Content is grouped and named in the users' words
- [ ] The new flow has fewer decisions than the old one
- [ ] The unhappy paths are drawn
- [ ] Each screen has a written priority list with one or two 1s

#### Wireframes

- [ ] At least three different ideas, not three versions of one
- [ ] Real words and real data
- [ ] The facts needed to decide are beside the action
- [ ] For everything I promoted, I can name what I demoted
- [ ] Someone else understood it without my help

#### Typography

- [ ] One or two families, and about five sizes
- [ ] Body text is 16 px or larger
- [ ] Lines run 45 to 75 characters
- [ ] No thin type at small sizes
- [ ] It survives the largest text setting

#### Color

- [ ] The main color means one thing
- [ ] It works in greyscale
- [ ] Status is never shown by color alone
- [ ] Text contrast is 4.5:1 (3:1 for large text), and controls are 3:1
- [ ] Dark mode is checked separately

#### Layout and spacing

- [ ] All gaps come from the spacing scale
- [ ] Space within groups is smaller than space between them
- [ ] There are few left edges
- [ ] When I squint, one thing wins
- [ ] I counted what fits on the first screen, old against new

#### Components

- [ ] One primary button per view, and its label names the result
- [ ] Icons have labels
- [ ] Inputs have visible labels and helpful errors
- [ ] Each component has normal, pressed, focused, disabled, loading and error states
- [ ] Same function, same look, everywhere

#### Screens and states

- [ ] Empty, loading, error, offline and full states exist
- [ ] Tested with long names, no photo, zero, and very large numbers
- [ ] Floating bars don't cover content
- [ ] Every dead end offers a next step

#### Accessibility

- [ ] Touch targets are 44 px where possible, never under 24
- [ ] Everything works by keyboard, with a visible focus
- [ ] Images have text descriptions
- [ ] Gestures have a button alternative
- [ ] Animation respects the "reduce motion" setting

#### Responsiveness

- [ ] Checked at about 360, 768, 1024 and 1440 px
- [ ] Nothing important disappears on small screens
- [ ] Wide screens use the space without long lines

#### Visual consistency

- [ ] It would still be recognizable without the logo
- [ ] Corners, shadows and icons follow one set of rules
- [ ] No styles outside the system

### Before you show it

#### Usability

- [ ] I watched at least three people, ideally five, do the main task
- [ ] I compared old and new with the same tasks and the same content
- [ ] I ran a five-second test and a read-aloud test
- [ ] I fixed the worst problem and tested again

#### Is it better?

- [ ] I checked my inventory: nothing important was lost
- [ ] I removed what doesn't have a reason
- [ ] I can say what the original did better
- [ ] I know what this costs the business, and what it gains

#### Presentation

- [ ] Goal first, then findings, then the main problem
- [ ] Each decision has one line: what, because, cost
- [ ] Before and after sit side by side
- [ ] I name the trade-offs before anyone asks
- [ ] I show what I tried and rejected
- [ ] I have one good question for the room
- [ ] We end with next steps, owners and how we'll measure it

## Glossary

| Word | Plain meaning |
|---|---|
| A/B test | Showing two versions to different people at the same time to see which does better |
| Accessibility | Making a product usable by people with disabilities |
| Affordance | What an object lets you do |
| Audit | A careful, ordered check of what exists |
| Chip | A small rounded label, often tappable |
| Cognitive load | How much thinking something demands |
| Component | A reusable piece, such as a button |
| Contrast ratio | How different text and background are in lightness, such as 4.5:1 |
| Conversion | The share of people who do the thing you hoped for |
| Convention | What most products do, so people expect it |
| CTA | Call to action. The main button or link |
| Design system | A shared set of components, styles and rules |
| Fidelity | How close to finished a design looks |
| First screen | What you see before scrolling. Also "above the fold" |
| Friction | Anything that slows a person down |
| Hero | The large picture or area at the top |
| Heuristic | A useful rule of thumb |
| Information architecture | How content is grouped, named and connected |
| Job sentence | "When I…, I want to…, so that I…" |
| Mental model | What someone believes about how a thing works. Also, a reusable way of thinking |
| Moodboard | A collage that sets a visual direction |
| MVP | Minimum viable product |
| Progressive disclosure | Essentials now, details on request |
| Prototype | A clickable model for testing |
| Retention | The share of people who come back |
| Scope creep | A project growing request by request |
| Signifier | A visible clue about what you can do |
| Skeleton | Grey shapes shown while content loads |
| Usability | How easily people can do what they came for |
| User flow | The steps to reach a goal |
| Value proposition | Why someone would choose this product |
| Veto fact | (This book) A fact that can make someone say no |
| Visual hierarchy | The order in which the eye notices things |
| WCAG | The international guidelines for web accessibility |
| Wireframe | A plain sketch of a layout, without styling |

## Sources

### Design knowledge

- Nielsen Norman Group: [ten usability heuristics](https://www.nngroup.com/articles/ten-usability-heuristics/), [icon usability](https://www.nngroup.com/articles/icon-usability/), [hidden navigation](https://www.nngroup.com/articles/hamburger-menus/)
- W3C: [contrast minimum](https://www.w3.org/WAI/WCAG22/Understanding/contrast-minimum.html), [what's new in WCAG 2.2](https://www.w3.org/WAI/standards-guidelines/wcag/new-in-22/) (target size)
- [Laws of UX](https://lawsofux.com/), Jon Yablonski's collection covering Hick, Fitts, Jakob and others
- Baymard Institute: [cart abandonment statistics](https://baymard.com/blog/cart-abandonment-rate) and [checkout usability](https://baymard.com/blog/ecommerce-checkout-usability-report-and-benchmark)
- Steven Hoober, [How do users really hold mobile devices?](https://www.uxmatters.com/mt/archives/2013/02/how-do-users-really-hold-mobile-devices.php) (2013)

I relied on search summaries of these pages for the figures quoted. Before you put a number in front of your boss, open the source and check it's still current.

---

END OF FILE
