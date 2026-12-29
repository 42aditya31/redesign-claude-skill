# The Art of Seeing · Claude Code redesign brief

**Create exactly one deliverable, a standalone interactive `Redesign.html` outside my project. Treat the whole existing project as read-only. Do not change a single line of my code.**

Use `frontend-design`, `impeccable`, and `gsap-scrolltrigger` for the distinct responsibilities below. Choose additional skills from the included guide only when you can name the problem they solve. My app already has a visual identity. Preserve its best details and make the redesigned experience feel more deliberate, expressive, and easy to use.

## What this file contains

The project brief defines what to design. The skill guide tells you how to choose specialists and resolve disagreements. Section A on protecting the project takes precedence over all later format and workflow examples. The complete second edition of *The Art of Seeing* by Aditya Sharma supplies the design method. Read all three through the final standalone `END OF FILE` line. Read in consecutive chunks if necessary. Track the last line read so a long section or a context reset never hides the rest.

| Where to look | Lines in this file |
| --- | --- |
| A · Read-only boundary and output | 31–55 |
| Full project brief and interaction requirements | 59–167 |
| B · Required skills, selection and motion examples | 172–234 |
| C · All 49 supplied entries plus the scroll skill | 238–354 |
| D1 · 14 additional scroll pairings | 358–383 |
| D2 · 64 supplied pairings and their conditions | 385–466 |
| D3–D4 · 12 combinations and 13 conflicts | 468–562 |
| E · 15 tasks, 7 examples and delivery checks | 566–622 |
| Book credits and Part A · Instructions for Claude | 626–907 |
| Part B · Contents and introduction | 911–1045 |
| Learning to see | 1047–1331 |
| Reading redesigns and case studies | 1333–2736 |
| The eight-phase method | 2738–3132 |
| The craft library | 3134–3449 |
| Deciding | 3451–3621 |
| Practice | 3623–3853 |
| Redesign checklist, glossary and sources | 3855–4063 |

## A. Protect the original and deliver only the artifact

These instructions govern the entire request, including later examples, older planning rules, optional skills, and their suggested workflows. The only authorized implementation is the separate prototype. I authorize completing the audit, plan, design, prototype, and validation in this task. The book’s cases, skill names, and sample tasks are references. Apply them to the actual app. Keep the plan, comparison notes, references, skill choices, design specifications, and verification results inside the artifact. Continue through delivery without pausing for routine design decisions.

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

## B1. Three required skills, three separate jobs

For all three names, check which installed skill or plugin actually provides the capability, read its instructions, then use it within the read-only boundary. Treat names in the supplied catalog as discovery hints. A folder name, an older command, or a mention in a guide does not prove availability. Verify the local identifier and allowed invocation before using it. Do not install anything.

| Required skill | When it leads | What to do in this assignment | Evidence in the artifact |
| --- | --- | --- | --- |
| `impeccable` | First audit, then final refinement | Critique the original. Find what competes for attention, what breaks, and what already works. After the prototype is built, revisit the same findings and refine the proposed side only. | Prioritized findings linked to view IDs, preserved strengths, and visible before-and-after proof for each accepted change. |
| `frontend-design` | Visual direction and prototype construction | Explore three different structures with identical data. Choose one direction, identify the product detail that makes it recognizable, and carry it through the redesigned screens, drawers, menus, and states. | Three working studies of the same task, a clear decision, shared visual values, and a usable redesigned journey. |
| `gsap-scrolltrigger` | Scroll behavior and its review | Review natural scrolling, nested scrollers, focus, progress, reversibility, and transitions tied to reading position. Use the skill to design and test meaningful scroll-linked behavior in the isolated HTML. | A replayable scroll example where useful, a reduced-motion equivalent, and an explanation of where content should stay still. |

**If a required skill is missing, restricted to direct user invocation, or unsafe in this environment**, identify the exact limitation in the artifact. Apply its design objective manually and continue. Never claim a skill ran when you only applied these instructions. Skip unavailable optional tools and use the narrowest practical alternative. Do not make me install a skill to receive the prototype.

The skill and its runtime library are separate. For example, using `gsap-scrolltrigger` to plan scrolling does not establish that GSAP and ScrollTrigger are available for embedding. Use an existing permitted local copy only if it can be included in the independent HTML. Otherwise reproduce the intended behavior with native scrolling, CSS or browser APIs, and identify that fallback. Do not add a CDN dependency.

## B2. Choose a small team of skills for each pass

1. Name the user’s task, the surface, the state, the device and the uncertainty. “Editing a saved address in a narrow drawer while the keyboard is open” is specific enough to choose skills.
2. Assign **one lead and at most two supporting skills per pass**. The three required skills work across the entire assignment. They do not need to run together on every view. Give each supporting skill a separate question to answer.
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
| `frontend-design` | Sets a visual direction from product context, layout and design tokens. | Give a report view a recognizable hierarchy. Compare a summary-first layout, an exception queue and a list with a detail pane. | Required. Own the proposed composition. Keep the Current side faithful. |
| `impeccable` | Critiques and refines the interface through targeted design and usability passes. | Check whether an editor hides a validation error below the fold, then confirm the proposed fix with the same draft. | Required. Work from the supplied context. Never initialize files or change project rules. |
| `figma` | Connects frames, screenshots, variables, component definitions and interaction specs. | If a frame is supplied, compare its spacing and states with the running product. Track conflicts between intended and observed behavior. | Read-only. Never create nodes, modify libraries, publish designs or change mappings. |
| `interface-design` | Specializes in dashboards, settings, admin tools and other task-heavy interfaces. | Review the location of bulk actions and whether filters persist when returning from a detail screen. | Review workflow and density. Leave visual direction to the assigned lead. Never save design memory. |
| `ui-ux-pro-max` | Looks up styles, palette relationships, font combinations, charts and UX conventions. | Resolve a focused question such as how to compare groups with different sample sizes, then justify the selected chart. | Use one lookup only when a genuine gap remains. Do not generate a competing design system. |
| `unslop` | Diagnoses repetitive generated layouts, excess framing and generic visual effects. | On one visibly repetitive area, identify which containers can disappear while keeping the content scannable. | The app is already described as distinctive. Default to skipping this. Never layer a second broad polish pass over the first. |
| `superpowers` | Provides structured discovery, planning, debugging and verification methods. | Trace a prototype-only state bug or turn an interaction requirement into a repeatable acceptance test. | Use compatible reasoning or a read-only checklist. Skip specs on disk, branch work, worktrees and project implementation. |
| `ponytail` | Reviews unnecessary complexity, duplicate logic and dependency cost. | Spot two near-identical overlay implementations inside the standalone artifact and simplify the prototype without losing a state. | Advisory only. Preserve purposeful craft, validation and accessibility. Never change its hook settings. |
| `swift-lsp` | Provides Swift symbol navigation and diagnostics through a language server. | Understand where an existing SwiftUI sheet gets its presentation state if read-only symbol data is already available. | Skip on web projects and whenever indexing could write to the project. |

## C2. Additional required skill

| Name | Purpose | When it helps | Boundary for this assignment |
| --- | --- | --- | --- |
| `gsap-scrolltrigger` | Plans and reviews interactions tied to a scroll position in the browser. | In a long comparison, highlight the annotation belonging to the visible section without changing the reader’s position. | Required addition. Own scroll only. Preserve native scrolling and use the fallback in B1 where necessary. |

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
| Whole app | impeccable → frontend-design → gsap-scrolltrigger → impeccable | Apply all three required skills, include every discovered view and compare the actual end-to-end task. |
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
- [ ] **Skills** — Record how the three required skills contributed, which were unavailable or applied manually, and why each optional specialist was needed. List a concrete result for every claimed use.
- [ ] **Motion** — Demonstrate one signature interaction with interruption, reversal and reduced motion. Test nested scrolling, rapid navigation, changing viewports and repeated open–close cycles.
- [ ] **Usability** — Check the happy path and a recovery path. Try keyboard, touch alternatives, long content, empty and loading states, errors, disabled actions and zoom.
- [ ] **Portability** — Verify the single HTML offline. Confirm that references can be read as text even offline, external links require an explicit click, and no asset depends on the source workspace.
- [ ] **No changes to the app** — Compare the original workspace with the baseline and report what was actually verified. Disclose any limitation instead of claiming certainty.
- [ ] **One deliverable** — All comparisons, studies, explanations, checks and notes are inside the single HTML. No other output files accompany it.

## E4. How to apply the book below

The entire original text follows, including its planning instructions, examples, exercises, checklists and sources. Preserve the distinction between the author’s examples and evidence about my app. The book’s picture descriptions are textual references.

For this specific request I have already authorized the full interactive prototype. Apply the book’s planning method inside the HTML. Older instructions to produce a separate plan, stop after the first screen, ask for approval between phases, modify existing files or implement changes in the product do not apply. After reading the last line, reread “A. Protect the original and deliver only the artifact” and “B1. Three required skills, three separate jobs” before acting. The final output remains one independent redesign artifact and zero edits to the original app.

---

# The Art of Seeing: redesign knowledge file for Claude

By Aditya Sharma. This is the whole book *The Art of Seeing, second edition* (December 2026) as one text file, with working instructions for an AI design partner in front.

Credit: redesign concepts and quoted design notes by Mahsa Nasiri (@uidesignmahsa). All other writing, analysis, methods and exercises by Aditya Sharma.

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
11. **Fit the user's product.** The case studies are examples of *reasoning*, not a style to copy. Do not add floating pill bars, pale thin type or large hero photos because they appear here. Chapter 10 explains why they are risky.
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
| "What does X mean?" "Why does this work?" | **Teach**, with one example from the cases | The relevant chapter, Glossary |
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
3. Answer, don't label. ("7 new this morning", not "Notifications")
4. Show the thing, not its label.
5. Find the veto facts, the facts that can make someone say no, and show them early.
6. One screen, one winner.
7. Same place, same thing.
8. Put the action where the decision happens.
9. Answer the shared worry once, at the top.
10. Right moment only.
11. Turn dead ends into doors.
12. Match the shape to the activity.

**More principles from the cases**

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

The 27 redesigns are concepts. Nobody has tested them with users as far as the author knows, so never tell the user that one of them "increased" anything. Use them to explain *why* an idea may work and what it costs. Measurements in the cases were estimated from video frames. The figures quoted from Nielsen Norman Group, Baymard, W3C and others came from search summaries, so check the source before the user puts one in a presentation.

In the case studies:

- **(stated)** means the redesign's designer gave this reason. **(inferred)** means it is the author's interpretation.
- **Designer's note** is a quotation from the designer. **On screen** can be checked by looking. **My reading** is the author's view.
- "I" and "my" in Part B are the author, Aditya Sharma.
- Part B is the evidence and the detail behind Part A. When you plan a screen, look for the nearest case study or exercise and use its reasoning.
- **Picture** lines describe an illustration in the printed book that is not in this file.

---

# PART B. THE BOOK

## Contents of the book

- Start here
  - How this book was made
  - What I could not see
  - Three kinds of evidence
  - An honest warning about concept redesigns
  - How to use the book
- Part one: Learning to see
  - 1. What a redesign really is
  - 2. How to look at a screen
  - 3. The five lenses
  - 4. How minds meet screens
- Part two: Reading redesigns
  - 5. How these redesigns work
  - 6. Twelve redesigns in depth
  - 7. Fifteen shorter case files
  - 8. The patterns, and the thinking they suggest
  - 9. Twelve mental models
  - 10. Where to disagree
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

### How this book was made

The teaching material is 27 redesigns of apps you probably have on your phone. In each one, a familiar screen is changed piece by piece, and most changes come with a short reason. That makes them good to learn from. Most portfolios show you only the result. Here you can follow the order of the decisions and test each reason for yourself.

For every redesign I did the same work:

| Step | What it involved |
|---|---|
| Collect | One clear picture of the original and one of the redesign, at the same size |
| Measure | Counting rows, estimating the share of the screen each part gets, checking contrast |
| Compare | A table of what changed in layout, type, color, navigation, components, spacing and flow |
| Argue back | What the original does better, and another way to solve the same problem |

### What I could not see

- **Results.** These are concepts. I have no usage data, sales figures or test results for them.
- **Private process.** I have not seen the sketches, rejected versions or working files behind them.
- **The whole product.** Each study covers one or two screens, and not everything around them.

### Three kinds of evidence

It is easy to look at a nice design and invent a genius reason for it. To stop that happening, every claim about a redesign is labeled as one of three things:

> **Designer's note:** This reason was given with the redesign, in the designer's own words.

> **On screen:** You can check this by looking at the frames. Nobody's opinion is needed.

> **My reading:** This is my interpretation as the author. It may be wrong, and the designer may disagree.

In tables, the same idea appears as small tags: (stated) for the designer's reasons, (inferred) for mine.

When you analyze other people's work, keep these three apart in your own notes. Most bad design criticism comes from mixing them up.

Pictures follow the same rule. Every app screen is a real frame of the original or the redesign. Everything drawn for this book, such as diagrams and the exercise screens, says so in its caption.

### An honest warning about concept redesigns

The redesigns in this book are concepts. That matters. A concept redesign is a wonderful exercise, but it is made without the things a company's team has: usage data, test results, legal rules, ad contracts and ten years of support tickets. When a screen looks obviously wrong to an outsider, sometimes the outsider is right. Sometimes the outsider is missing a reason.

So this book doesn't treat the redesigns as correct answers. In every case study you'll find a section on **what the original does better**. Learning to argue both sides is the difference between having taste and having judgment.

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

Most of the redesigns in this book are restructures wearing a reskin. The Amazon page changes the *order* of things. The Pinterest home is a rethink: the feed becomes a canvas. Both can be good. The mistake is doing one while telling your manager you did another.

**Ask on day one:** "Which level are we allowed to change?"

> **Design principle:** A redesign starts from something that already has reasons.

#### The job behind the screen

People don't want screens. They want something in their life to move forward, and the screen is in the way or on the way. A useful sentence to complete for any screen is:

> When I am in this situation, I want to do this, so that I get that.

For a map app's place page: *when I'm deciding where to meet a friend, I want to know if this park is nice and open, so that I can commit and get directions.* That sentence already tells you what must be on top (is it nice, is it open) and what the main button is (directions). Now read the reasoning behind the redesign of that exact page:

> **Designer's note:** "The photos open the page so you see the place first. Rating and opening hours sit in two cards, so you know in one look if it's good and if it's open. And Directions is the main button, right under your thumb."

The layout follows the job, in the same order the person thinks.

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

Picture: The squint test on real screens. In the original, the blue bar and the bottle survive the blur. In the redesign, the bottle, the name and the yellow button do.

#### A worked example

Here is the Amazon product page before anything is changed.

Picture: The original Amazon product page, first screen only. The marked points are listed in the Amazon case study.

Now apply the passes.

- **Blink:** a pink bottle and a blue bar. Good: you know what's for sale.
- **Squint:** the strongest shapes are the blue header, the red "30% off" label (on the ad), and the bottle.
- **Inventory:** search, ad, brand, rating, title, sales count, photo, dots, save, share, 3D. No price and no buy button.
- **Budget:** roughly 16% of the screen is the header and search, 8% is an ad, 18% is brand, rating and title, and about 40% is the photo.
- **Journey:** to answer "how much and when?" you must scroll.

The finding: *the first screen of a page meant for buying doesn't let you buy, or even see the price.* That is one sentence, it's checkable, and it points to a fix. That is what an **insight** is.

Picture: The first-screen budget, measured on both versions. Lime marks what changed owner: the space of the ad and part of the photo now pays for the price and the buttons. Shares are estimates.

> **Designer's note:** "A long title that reads like a list of keywords, and the photos hide behind small dots. Scroll down, and the price, the delivery, and the buttons are buried in long text."

The designer's note arrives at the same diagnosis in under 40 words. Notice what it *doesn't* say: "it looks outdated." It names what is hidden and what it is hidden behind.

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

Look at the fear question in the redesigned Outlook compose screen:

> **Designer's note:** "Every recipient gets an avatar with initials, so a wrong person in Cc is easy to spot before you send." And: "your sending account sits under the title so you never send from the wrong address."

Neither change makes the screen faster. Both remove a specific fear. That is the user lens at work.

#### The business lens

- How does this product make money?
- Which single action on this screen matters most to that?
- Which number does the team watch? Some common ones:
    - **Conversion:** the share of people who do the key action.
    - **Retention:** the share who come back.
    - **Engagement:** how much people use it.
    - **Average order value:** how much each buyer spends.
- What would happen to that number if your change worked? If it failed?

Some of the redesigns use this lens openly:

> **Designer's note:** On Zara, "Complete the look" becomes one card with "add all three, which grows the basket."

And sometimes the business lens is missing from the story. The Amazon concept has no sponsored ad at the top. The screen is better for shoppers, but a real team would have to answer for the lost income. More on this in chapter 10.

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

See how the Expedia redesign handles a promotion: "The sale banner shrinks to one line, so more hotels fit on the screen." The business keeps its message and the user gets the space back. Neither side wins completely, and that is often what a good answer looks like.

> **Why it works:** The banner still carries its message. It lost height, not meaning. When two needs collide, look for the dimension one side can give up without losing what it came for.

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

> **Designer's note:** About Zara's sale list: "Every piece had the same weight, so nothing stood out."

Picture: A likely path across the redesigned Google Maps page, from one fact to the next.

**The odd one out gets remembered** (the *Von Restorff effect*). One orange button in a grey page is a magnet. Three orange buttons are wallpaper. In the Reddit redesign, "Join is the only orange button" in the community panel. But orange also marks the upvotes near the title. That works because each area has just one.

**People scan.** They look for landmarks: headings, numbers, faces, the starts of lines. The note on the Expedia redesign puts it simply: "people scan a hotel page, they don't read it."

#### Effort

**Cognitive load** is the amount of thinking a screen demands. Some comes from the task itself, such as choosing a mortgage. The rest comes from the design, such as hunting for the fee. You can't remove the first kind. Your job is to remove the second.

Picture: Cognitive load as distance. The shaded part is everything a person must pass before the first hotel begins.

**Recognition beats recall.** It is easier to recognize something you see than to remember something you don't. Showing guests as faces, or book categories as pictures, uses recognition. So does keeping the chosen dates visible on a hotel list.

> **Designer's note:** On Expedia, "Your dates sit right under the city, so you can check the trip without opening the search."

**Chunking.** Our working memory holds only a few things at once, so we group. A phone number is easier as 555 014 2288 than 5550142288. Cards, headings and gaps do this for a screen.

**More options, slower decisions** (*Hick's law*). Decision time grows with the number and complexity of choices. The practical lesson isn't "show less." It is "help people reject most of the options quickly," with good defaults, groups and filters.

**Progressive disclosure** means showing the essentials now and the rest on request. Folding Zara's shipping text into four rows is an example. The danger is folding away something people need in order to decide.

#### Action

**Big and near is easy** (*Fitts's law*). The time to hit a target depends on its size and its distance. Important buttons should be large and close to where the hand already is.

**Thumbs matter, with a caveat.** Steven Hoober watched more than 1,300 people use phones in public in 2013, and about half were using one hand at that moment. The bottom of a phone is generally easier to reach, but people change grip constantly. "Under your thumb" is a good default, not a proof.

**Things should look like what they do.** This is called a *signifier*. A raised pill looks pressable. A photo cut off at the edge looks swipeable. The Zara redesign uses that second one: "a peek of the next photo tells you there's more, without a single label."

**Every action needs an answer.** Press, and something should change right away. If the work takes longer, show that it is happening.

#### Expectation

**People bring habits from other apps** (*Jakob's law*). They spend most of their time in other products and expect yours to work the same way. Each break from convention is a small tax. Pay it only when you're buying something valuable.

> **Real-world example:** Pinterest as a canvas breaks a strong habit, so the redesign keeps the red, the rounded pins, the tab bar and a switch back to the normal feed. One break, surrounded by the familiar.

**People build a map in their heads** (a *mental model*). If "Saved" once meant favorites and now means downloads, the map breaks and trust goes with it.

#### Emotion and motivation

**Progress pulls** (the *goal-gradient effect*). People speed up as they get close to a goal. This is behind Starbucks' "58 Stars to your next reward" and Duolingo's daily ring in the redesigned versions. Use it to help people reach goals *they* have.

**Losing hurts more than gaining feels good** (*loss aversion*). Late sign-up in Duolingo is a good example: people sign up more once they've put something in, "because now they have progress to lose." This is powerful, so treat it with care. If the feeling you create would embarrass you when explained out loud, it is manipulation.

**Friction isn't always bad.** Here is one of the most thoughtful lines in the collection. The *Later Me* concept has you scratch a surface to reveal an old letter:

> **Designer's note:** "In most app design we remove friction. Here the effort is the moment, like unwrapping a gift, so one tap would have ruined it."

Friction is a tool. Remove it from chores. Keep it before dangerous actions, such as deleting an account or sending money. Add it, rarely, where anticipation is the point.

#### How color and contrast speak

Color carries meaning by habit: red for error or danger, green for success or money in, grey for "not active." These meanings vary by culture, and about 1 in 12 men sees some colors differently, so never let color be the only signal. Add a word, icon or shape.

#### Key takeaways

- Attention is limited. Spend it on purpose.
- Remove the thinking your design causes, not the thinking the task needs.
- Every principle predicts behavior. Predictions can be wrong, so you test.

**Exercise.** Open any checkout. Find one example of recognition, one of recall, one of helpful friction and one of harmful friction.

## Part two: Reading redesigns

### 5. How these redesigns work

The redesigns in this part follow a steady recipe, which is itself worth studying:

1. **The original.** One familiar screen.
2. **Section by section.** One area is marked at a time. What changes is named, usually with a reason, and the new version replaces the old in place.
3. **Before and after.** The two full screens, back to back.

The second step is the lesson. Nobody unveils a finished picture. The work moves down the screen and settles one decision at a time. You should work the same way, and present the same way (see Phase 8).

#### Six working rules

These notes come from the same body of design work, and they are worth pinning above your desk:

> **Designer's note:** "Ask why before you open Figma. Your first idea is rarely the best one."

> **Designer's note:** "Keep a short decision log in your Figma file: what you chose and why."

> **Designer's note:** "Write the one job the product must do in a single sentence, and check every new request against it."

> **Designer's note:** "The design isn't about saying yes to every single change, it's about knowing what really matters."

> **Designer's note:** Two habits to drop: "Starting every project on Dribbble. Designing without real content."

> **Designer's note:** "For each decision, prepare one line: what we chose, what we tried instead, and why this one won."

#### The words that keep returning

I searched the reasons given for all 27 product redesigns for repeated phrases. The result is a list of what the work cares about.

| Phrase family | Redesigns that use it | What it tells you |
|---|---|---|
| "so you…" (a change tied to a benefit) | 19 of 27 | Changes are explained by their effect on a person |
| "at a glance", "one look", "instantly" | 18 of 27 | Speed of understanding is the main measure of quality |
| "one tap" | 14 of 27 | Speed of action comes second |
| "thumb" | 8 of 27 | Reach is a regular argument |
| "scan" | 6 of 27 | People are expected to skim |

If you remember one thing from this chapter, make it this: **measure a screen by how quickly someone understands it, then by how quickly they can act.** The first comes before the second.

#### How the case studies are laid out

Each has the original's job, what already worked, what got in the way, a before-and-after table, the thinking, what the original does better, another possible answer, and an idea you can reuse. The first twelve go deep. The next fifteen are shorter.

"Before" pictures show the screens the redesigns started from. They may be older versions of the apps, or recreations.

### 6. Twelve redesigns in depth

#### Amazon: the product page

**Screen:** Product page. A shopper has found a bottle. The page has one purpose: help them decide, then let them buy without surprises.

**Marked on the original**

- **An ad comes first.** It sells a competing bottle, above the product itself.
- **A four-line title.** Useful facts sit inside a string of search keywords.
- **A large photo.** Clear and confident. This part works.
- **Dots.** They say more photos exist, but not what is in them.
- **No price in sight.** Price, delivery and buttons are all below this screen.

**Marked on the redesign**

- **Thumbnails.** Each one shows what you will get by tapping.
- **Two-tone name.** What it is in black, which one it is in grey.
- **Three delivery facts.** A paragraph became three equal cards.
- **Price and stepper.** Price on the left, quantity on the right, one tap each.
- **Both ways to buy.** Two buttons that no longer look alike.

Picture: The buy decision moves onto the first screen. The word in the bubble is a leftover caption from the source video.

**The job.** Decide whether this bottle is right, and buy it without surprises.

**What already works.** The search bar is always there. The rating and "6K+ bought in past month" are honest, useful proof. The photo is large.

**What gets in the way**

> **Designer's note:** "A long title that reads like a list of keywords, and the photos hide behind small dots. Scroll down, and the price, the delivery, and the buttons are buried in long text."

| Element | Original | Redesign | Why it matters |
|---|---|---|---|
| Layout | Ad, title, photo; price and buttons further down | Photo, name, delivery, price, buttons on one screen | Everything needed to decide is together (stated) |
| Typography | Four lines of small grey text | Short name in large type, with a grey second line for the variant | You can tell what it is in one look (stated) |
| Color | Blue header, red ad label, two similar yellow and orange buttons | Page tinted with the product's pink; one yellow button and one black | The buttons now differ clearly from each other (inferred) |
| Navigation | Heavier tab icons with a bar above the active one | Same five tabs, thinner and paler | The tab bar stops competing: "simpler and lighter" (stated) |
| Components | Photo dots, text links, dropdown for quantity | Photo thumbnails, three delivery cards, a − 1 + stepper | Each control shows its contents (stated) for thumbnails and cards, (inferred) for the rest |
| Spacing | Dense text with uneven gaps | Three equal cards, one buying card | Groups are visible without reading (inferred) |
| User flow | Scroll, read, find price, scroll, buy | Read, buy | "Buy in one tap" (stated) |

**Thinking it through.** The chain is worth copying. *Observation:* no price on the first screen. *Consequence:* everyone who wants the most basic fact must scroll. *Principle:* put the information needed for a decision next to the control for that decision. *Change:* move the facts up. *But the space is full,* so something must shrink: the title goes from four lines to two, and the delivery paragraph becomes three cards. **Every promotion needs a demotion.** Beginners forget the second half.

> **On screen:** Replacing dots with thumbnails turns a guess into a choice. A dot says "there are five." A thumbnail says "there's one of the lid."

**What the original does better**

- The long title contains decision facts, such as "Fits in Cup Holder" and "Leak Resistant." In the redesign's first screen they are gone. I would bring them back as two or three short chips.
- "Order within 3 hrs 33 mins" disappears. It creates pressure, but it's also a fact some buyers need.
- The sponsored ad is gone. A real team would have to replace that income or relocate the ad.
- "Join Prime to buy this item at $31.99" becomes a small "Prime price $31.99." It is calmer, but it's a weaker pitch for a membership that matters to Amazon.

**Another way.** Keep the original order and add a slim bar pinned to the bottom with the price and Add to Cart. It is far cheaper to build, less disruptive, and easy to test. If it achieves most of the gain, the full redesign may not be worth its cost.

**Reuse this.** On any "decide and act" screen, list the facts a person needs before they can say yes. Put all of them within sight of the button. Then find what must shrink to pay for it.

Close-up: Price, delivery, stock and quantity. The same facts as a list of sentences and as a set of objects.

**The principle: Every promotion needs a demotion.** Screen space is fixed. If something gets bigger, something else has to get smaller, and you should be able to name it. Here the title gave up two lines so that the price could move up.

**The same thinking in another product.** A gym’s class timetable: The start time and free places move to the top of each class. The long description pays for it, shrinking to one line with “More” beside it.

#### Google Maps: the place page

**Screen:** Place page. Someone is choosing where to go. They want to know if this place is good, if it is open, and how to get there.

**Marked on the original**

- **Rating in small text.** The same size as the category and the hours.
- **Opening hours.** A fact that can end the visit, set as a detail.
- **A sideways row.** The visible pills are Save, Share and Website.
- **Several views at once.** The grid shows the place from different angles.

**Marked on the redesign**

- **The place comes first.** One wide photo opens the page.
- **One starting point.** The name is now the largest thing on the screen.
- **Two fact cards.** Good? Open? Both answered in one look.
- **Bigger tabs.** A filled pill marks where you are.
- **Directions stays put.** The most likely next step is always in reach.

Picture: The page changes from a list about a park to an answer: is it good, is it open, take me there.

**The job.** Work out if this place is worth going to right now, then go.

**What already works.** All the facts are at the top, in a compact block. Photos are generous. The tabs organize a huge amount of content.

**What gets in the way.** The rating, category and hours are three lines of similar small text, so the two facts that decide the visit look no more important than "Park."

| Element | Original | Redesign | Why it matters |
|---|---|---|---|
| Layout | Facts, action row, photo grid, tabs | Full-width photo, name, facts, actions, tabs | "You see the place before you read about it" (stated) |
| Typography | Name slightly larger than the facts | Very large, light-weight name | One clear starting point (inferred) |
| Color | Several blue pills | Dark greys, one blue button, green "Open" | Blue now means one thing: go (inferred) |
| Navigation | Small underlined tabs | Pill-shaped tabs with a filled active state | "Bigger pills that are easy to tap" (stated) |
| Components | Text facts | Two fact cards: 4.7 and Open | Good? Open? One look (stated) |
| Spacing | Tight lines | Equal cards in a clear grid | Facts can be found by position (inferred) |
| User flow | Find Directions among the scrolling pills | Directions pinned at the bottom | The commonest next step is always present (stated) |

**Thinking it through.** Why are *rating* and *open now* the two cards, and not "Park" or "Accessible"? Because each can end the visit. A place that is closed is a no. Facts that can produce a no deserve the most prominence. I call these **veto facts**, and finding them is one of the quickest ways to improve a page.

> **My reading:** "Accessible" is a veto fact too, for some people. Here it sits as a small chip next to "Park". For a wheelchair user it may matter more than the rating. When you choose which facts to enlarge, ask whose decision you're picturing.

**What the original does better.** Its photo grid shows several views at once and starts higher than you'd expect. The new hero photo is one image, and if it's a poor one, the page opens badly. The redesign also uses a different, more flattering photo than the original. Real places have user-submitted photos of parking lots. Always test a photo-led layout with a bad photo.

A caution about the evidence: in the "before" frame the row of pills is scrolled sideways, so there may be a Directions pill just off to the left. What's certain is that it isn't visible at that moment.

**Another way.** Combine the veto facts into one sentence under the name: "4.7, open until 10 pm, 12 min walk." It's smaller, faster to read aloud with a screen reader, and leaves room for more photos.

**Reuse this.** Ask, "Which facts could make this person say no?" Make those the biggest facts on the page.

Close-up: Rating and hours. On the left, details in a list. On the right, two answers.

**The principle: Find the veto facts.** Some facts can end a visit on their own: closed, too expensive, not my size. Put those first and make them large. People forgive bad news that arrives early.

**The same thinking in another product.** A pet-friendly rental site: “Are dogs allowed?” can rule out a home at once. It moves from the house rules at the bottom to a card beside the price.

#### Gmail: the inbox

**Screen:** Inbox. People open an inbox many times a day with one question: does anything here need me?

**Marked on the original**

- **A file name.** “sora-sagano-8s…” tells you nothing about the picture.
- **Promotions in the middle.** Marketing sits between personal emails.
- **A date in a sentence.** You have to read it to find the day.
- **A full-width bar.** Three icons take a whole strip of the screen.

**Marked on the redesign**

- **One promotions card.** Grouped at the top and easy to skip.
- **Time as a landmark.** “This evening” and “Afternoon” match how people remember.
- **A tiny calendar.** The delivery day is visible without reading.
- **Type badges.** A small icon says photo, order or security.
- **A floating pill.** Less space, but content now slides beneath it.

Picture: Same emails, now sorted into groups the reader already thinks in.

**The job.** Find out if anything needs me, and deal with it.

**What already works.** Bold for unread is a convention everybody knows. The list is dense and quick to scan. Compose is labeled with a word.

> **Designer's note:** "Promotions sit between your real emails, every row looks the same, and the tab bar takes a whole strip at the bottom."

| Element | Original | Redesign | Why it matters |
|---|---|---|---|
| Layout | One continuous list | Promotions card, then "This evening" and "Afternoon" | "Catch up in a second without any filter" (stated) |
| Typography | Bold sender and subject on unread | Lighter overall, with unread marked by a red dot | Calmer, but the unread signal is now smaller (inferred) |
| Color | White, with a red accent | Soft grey ground with white groups | Groups become visible shapes (inferred) |
| Navigation | Full-width tab bar | Small floating glass pill | "Takes less space, so you see more emails" (stated) |
| Components | File name chip for a photo; text for a delivery date | Photo thumbnail; mini calendar with "Tue 14" | You see the content, not its description (stated) |
| Spacing | Even rows | Rows grouped with gaps between groups | Time becomes a landmark (inferred) |
| User flow | Read each row to tell its type | Small icon on each sender: photo, order, security | "You know what it's about at a glance" (stated) |

**Thinking it through.** The strongest idea here is **show the thing, not its label**. "sora-sagano-8s…" is a file name. It makes you open the email to learn anything. A thumbnail answers the question in the list. The same goes for a tiny calendar page instead of "Expected by Tue, Jan 14."

The second idea is grouping by time. People remember email by when it came ("it arrived after lunch"), so the group headings match their memory.

**Check the claim.** The stated reason is that a smaller bar means you see more emails. I counted full email rows in the two frames.

> **On screen:** Original: six full email rows plus the Promotions row. Redesign: six full rows, with a seventh peeking out under the floating pill.

So the bar did free some space, but the group headings and the taller Promotions card spent it again. That isn't a failure, because the space bought better organization. But the lesson is important: **a design's benefit is what you can count at the end, not what you intended at the start.**

**What the original does better.** Bold unread text is easier to spot than a small dot, especially with weaker eyesight. The stars, one tap away on every row, are gone in the redesign. And content sliding under a see-through bar is harder to read.

**Another way.** Keep the original list exactly, and add only the content previews (photo, date). That's perhaps a fifth of the work for much of the value.

**Reuse this.** In any list, look for text that describes something visual. Can you show the thing itself?

Close-up: One delivery email. The date moves out of the sentence and becomes a small calendar page.

**The principle: Show the thing, not its label.** Recognizing a picture takes less effort than reading a description of one. When text describes something visual, try showing the thing itself.

**The same thinking in another product.** A plumber’s job list: “IMG_2041.jpg attached” becomes a thumbnail of the leaking pipe, so the right tools go in the van.

#### Zara: sale list and product page

**Screen:** Sale list and product page. A sale should feel like browsing, and still tell you quickly whether something comes in your size.

**Marked on the original**

- **Quiet controls.** Two small words hold all the filtering.
- **Photography first.** Almost no interface. Confident, and very Zara.
- **A heavy price tag.** The discount is the darkest thing on the page.

**Marked on the redesign**

- **A headline.** You know where you are before you scroll.
- **Categories in the open.** Narrow the list without opening a menu.
- **One large first piece.** It sets a rhythm before the smaller photos.
- **Same navigation idea.** The word MENU stays at the center of the bar.

Picture: The sale list. The original opens straight into a photo. The redesign says where you are first.

Picture: The product page. Color, size and stock come out from behind the Add button.

**The job.** Browse a sale for something I'd love, in my size.

**What already works.** The original is confident. Huge photos, almost no interface. That restraint is part of Zara's identity.

| Element | Original | Redesign | Why it matters |
|---|---|---|---|
| Layout | Large photo, then a uniform grid | "40% OFF" headline and filters, one large first piece, then a varied grid | "One clear headline sets the scene" (stated) |
| Typography | Tiny capitals throughout | Very large headline; name and price in larger type | "That's what people check first" (stated) |
| Color | Heavy black price tags | Small black discount badges | "The product leads, not the discount" (stated) |
| Navigation | "View 1" and "Filters" at the top corner | Category names under the headline | You can narrow before scrolling (stated) |
| Components | Size hidden behind Add | Color and size on the page, with stock under each size | "No dead ends" (stated) |
| Spacing | One rhythm all the way | Rhythm changes between large and small photos | "Scrolling feels like a lookbook" (stated) |
| User flow | Tap Add, then learn your size is gone | See stock first; get notified for missing sizes | Bad news comes early and cheaply (inferred) |

**Thinking it through.** This is the most completely argued redesign in the book. For nearly every change, the problem is named first:

> **Designer's note:** "Size was hidden behind the add button, one extra tap before you even know it fits."

That sentence describes a **late dead end**: the interface lets you get excited, then says no. The rule is to deliver bad news as early as you can. If a size is gone, a date is full or a card isn't accepted, say so before the person invests effort.

Note how the discount tags are treated. A shop wants to shout about discounts. But if every item shouts, the discount is the only thing you see, and the clothes start to look cheap. The redesign keeps the information and lowers its volume.

**What the original does better.** It hides the interface so the photography does the selling. For regular customers who browse as entertainment, the quiet may be the point. The redesign is a better *shop*. The original may be the better *magazine*. Also, the original's color swatches show the garment itself, while plain color squares lose the detail of a print or texture.

**Another way.** Ask for size once, at the start of the sale, and only show pieces in stock. This removes the dead end from the whole list instead of one page.

**Reuse this.** Walk your flow asking, "Where does it say no?" Move each no as early as it can go.

Close-up: On the left, sizes appear only after a tap on Add. On the right, stock is written under each one.

**The principle: Say no early.** A late dead end lets someone get excited and then refuses them. If a size is gone or a date is full, say so before they invest any effort.

**The same thinking in another product.** A restaurant booking form: Full evenings are greyed out in the calendar, so nobody types their name, number and allergies before learning there is no table.

#### Reddit: the post page on the web

**Screen:** Post page on the web. People come to read a question and find the best answers. A few of them want to reply.

**Marked on the original**

- **Icons lead every row.** Around twenty small pictures to decode.
- **Bare numbers.** 983 of what?
- **A tinted first comment.** It marks where the discussion starts. Useful.
- **A second busy column.** Everything on the blue panel has a similar weight.

**Marked on the redesign**

- **Words first.** Icons move to the right, in light grey.
- **983 upvotes.** The number now has a unit and a color.
- **One orange button.** Join is the only one in its panel.
- **A reply box that follows.** Always there, for readers as well as writers.

Picture: A dense desktop page, before and after. Same features, clearer groups.

**The job.** Read a question, find the best answers, maybe reply.

**What already works.** It's a page for reading, and the text is readable. The three-column layout is familiar to millions of people.

> **Designer's note:** "keeping every feature and only changing how it reads."

Changing only how a page reads is a smart constraint to set yourself, and it makes this a useful model for real jobs, where you usually can't remove features.

Marked on the picture (The redesigned page, with the main decisions marked.):

- **Labels first.** Icons move to the right in light grey "so your eye reads words first."
- **A number with a meaning.** "983" becomes "983 upvotes" in Reddit orange.
- **The ad keeps its content** but its button is outlined "so it never competes with the post."
- **One orange button** in the community panel.
- **The reply box floats,** with a summary and a Top answers button.

| Element | Original | Redesign | Why it matters |
|---|---|---|---|
| Layout | Three columns, tinted side panel | Three columns, content grouped into outlined cards | Sections separate without heavy color (inferred) |
| Typography | Post title runs the full width | Larger title with a shorter line | "It reads in one glance" (stated) |
| Color | Blue-grey panels, dark blue Join, yellow comment highlight | White, with orange reserved for votes and Join | Color marks the main actions (stated) |
| Navigation | Icons lead each menu row | Labels lead, icons follow | Words are read first (stated) |
| Components | Grey filled chips; rules as plain text | Outlined chips; numbered rules; stat tiles | "You can scan them in seconds" (stated) |
| Spacing | Uneven groups | Every row on the same spacing | "20 links scan as clear groups" (stated) |
| User flow | Scroll up to reply, scroll to find good answers | Reply and Top answers follow you | Available from anywhere in the thread (stated) |

**Thinking it through.** Why move icons to the right of labels? Because in a list of twenty items, the start of each line is where the eye goes. An icon for "Developer Platform" is a small puzzle. The word isn't. Nielsen Norman Group's research supports this: icons need text labels because few are universally understood. Putting the clearer signal first is a small move with a sound reason.

"983" becoming "983 upvotes" is the same thought: **a number without a unit is homework.**

**What the original does better.** Highlighting the first comment helped mark where the discussion starts. The original shows more of the first reply on one screen, because the redesign's floating reply box covers part of the page all the time. For the many people who only read, that is space spent on a feature they don't use.

**Another way.** Show the floating box only when the reader scrolls up, or after they've spent some time in the thread, when a reply is more likely.

**Reuse this.** Try one redesign under the rule "no feature may be removed." It teaches grouping, naming and emphasis better than any other exercise.

**The principle: Keep every feature. Change how it reads.** Most real projects do not let you delete things. Grouping, naming and emphasis can still change how heavy a page feels, without removing a single feature.

**The same thinking in another product.** A hospital staff portal: All 40 links stay. They are grouped under six plain headings, and each one starts with the word people scan for.

#### Expedia: results and hotel page

**Screen:** Search results and hotel page. A traveler has a city, some dates and a budget. They need to compare hotels and trust the price.

**Marked on the original**

- **Dates always visible.** You never forget what you asked for.
- **Five equal filters.** No clear place to begin.
- **A tall sale banner.** It pushes the first hotel past the middle of the screen.
- **Two similar prices.** Nightly and total compete for attention.

**Marked on the redesign**

- **One dark chip.** The filter button leads and the common ones follow.
- **The sale in one line.** The message stays and gives back its space.
- **The total leads.** The number people compare is the largest.
- **A third hotel.** It fits now, because everything above got shorter.

Picture: Search results. More hotels fit because the banner, filters and cards all lost height.

Picture: The hotel page. The price joins the button at the bottom.

**The job.** Find a decent hotel for these dates at a total I can accept.

**What already works.** Dates and place stay visible. The map is one tap away. The total price is already shown, which many travel sites avoid.

| Element | Original | Redesign | Why it matters |
|---|---|---|---|
| Layout | Large sale banner before the first hotel | One-line member note | "The first hotel moves up the screen" (stated) |
| Typography | Nightly price and total in similar sizes | Total is the biggest number | "That's what people compare" (stated) |
| Color | Many blues and yellows | One dark Filters chip; one blue booking button | Clear lead in each area (stated) for the filter chip, (inferred) for the rest |
| Navigation | The name scrolls away on the hotel page | Name sticks to the top, total to the bottom | You always know where you are and what it costs (stated) |
| Components | Icon paragraphs | 2×2 highlights, amenity chips, walking times | "People scan a hotel page, they don't read it" (stated) |
| Spacing | Cards with ragged content | One card pattern reused everywhere | "Comparing takes a glance" (stated) |
| User flow | Scroll up to recall the price | Select a room always present with its total | "Booking is always one tap away" (stated) |

> **On screen:** Two hotel cards fit on the first results screen before, and three after.

**Thinking it through.** The key word is *compare*. When people compare, they look at the same spot on each card, over and over. If the price moves around, each comparison costs a search. That is why the redesign reuses one card design with "the photo, rating and total … always in the same place." **Consistency isn't about neatness. It lets the eye stop searching.**

Choosing the *total* over the nightly rate is also an ethical choice. A nightly price looks cheaper, and the total is the truth. Baymard's research finds that extra costs shown late are the most common reason people abandon a cart (about 4 in 10 of those who weren't just browsing).

**What the original does better.** Each highlight has a sentence of explanation. "Loved by couples" plus one line of detail is more convincing than a tile. The original also shows two extra photos per result, which helps people judge a room without opening it.

**Another way.** Let people pick two or three hotels and see them side by side. If comparison is the real job, support it directly.

**Reuse this.** Find the one number people compare. Make it the largest thing on every card, in the same position, and make it the honest one.

Close-up: One hotel. The redesigned card is shorter, and nothing a traveler compares has moved off it.

**The principle: Same place, same thing.** When people compare, their eyes return to the same spot on every card. If a fact moves around, each comparison begins with a search.

**The same thinking in another product.** A page of electricity tariffs: Yearly cost, contract length and exit fee sit in the same three positions on every offer, even when a company would rather hide one.

#### Outlook: inbox and compose

**Screen:** Inbox and compose. Someone is at work with nine minutes before a meeting. The inbox should know that matters.

**Marked on the original**

- **Title and switch together.** A big word and a small control share one strip.
- **The meeting is a row.** It looks much like the emails beneath it.
- **Newest first.** Strict order. Predictable, but blind to urgency.
- **Compose floats.** It covers part of the last email.

**Marked on the redesign**

- **The meeting takes the lead.** It appears only when it is close.
- **Needs you.** Emails waiting for a reply come first.
- **Quick replies.** Short answers without opening the email.
- **Search moves down.** Nearer to where the hand is.

Picture: The inbox. A meeting that starts in nine minutes gets treated as urgent.

Picture: Compose. Names become chips, and the wrong address is outlined in red.

**The job.** At work, with little time: what needs me now?

| Element | Original | Redesign | Why it matters |
|---|---|---|---|
| Layout | Newest first | Meeting card, then "Needs you 3", then the rest | "Emails that need a reply come first" (stated) |
| Typography | Large title beside a small switch | Clear title, wide Focused/Other switch below | Each has its own job (stated) |
| Color | Blue header, colorful avatars | Same blue; primary color for Join, Compose and Send | Blue marks the main action (stated) for compose, (inferred) for the rest |
| Navigation | Search at the top; tab bar | Search near the bottom; tabs "shrink into a dock" | "Within thumb reach" (stated) |
| Components | Recipients as text | Chips with initials; invalid address in red outline | You catch mistakes before sending (stated) |
| Spacing | Tight | Attachment becomes a card with room to tap | "Check and remove at a glance" (stated) |
| User flow | Open an email to answer it | Quick replies under those that need one | Fewer steps for short answers (stated) |

**Thinking it through.** Urgency changes with time, so the layout should as well.

> **Designer's note:** "The meeting card only shows up when a meeting is close. The rest of the day, the list starts right at the top."

This is called **contextual design**: the screen responds to the moment. It also avoids the usual trap, where every "important" card gets permanent space.

Notice too that the redesign uses Microsoft's own design system, Fluent 2. A **design system** is a company's shared set of components and rules. Using it means the concept could plausibly be built, and it respects brand rules. When you redesign for a real company, start there.

> **My reading:** "Needs you 3" depends on software correctly judging which emails need a reply. If it's wrong even occasionally, a missed email from your boss costs more than all the time saved. Interfaces that rank for you need an obvious way to see everything, and to correct the ranking.

**What the original does better.** Strict time order is predictable. You can trust that nothing was moved. And the original already flagged "john" as a bad address in red, so that idea is refined here, not invented.

**Another way.** Keep time order and let people pull "Needs you" up as a tab next to Focused and Other. Trust first, automation second.

**Reuse this.** Ask of each element, "When does this matter?" If the answer is "only sometimes," show it only then.

Close-up: A meeting in nine minutes: as one more row, and as something to act on.

**The principle: Ask when it matters.** Not everything important is important all day. Give an element its space at the right moment and return the space afterwards.

**The same thinking in another product.** A parking app: In the last ten minutes the remaining time fills the top of the screen with an “Add 30 minutes” button. Before that, it is one quiet line.

#### IKEA: the BILLY page

**Screen:** Product page and accessories. A buyer needs the right bookcase, in the right size, with parts that really fit it.

**Marked on the original**

- **3D behind a small pill.** A strong feature with a quiet entrance.
- **Name and price below.** Size is only available as a line of text.
- **$89 on the button.** The page says $79. A mismatch like this costs trust.
- **Two bars collide.** The cart button and the tabs fight for the same edge.

**Marked on the redesign**

- **Name and price first.** The buyer’s opening questions are answered.
- **A model you can turn.** The product itself is now the control.
- **Every finish in a row.** Quick to see, although the dots have no names.
- **Size as a choice.** Width becomes something you pick.
- **One bar, one total.** The same price in both places.

Picture: A buyer's first questions, name and price, now come first, and the 3D model becomes the main picture.

Picture: The accessories list becomes a kit builder with a running total.

**The job.** Get the right bookcase, in the right size and finish, with parts that fit.

| Element | Original | Redesign | Why it matters |
|---|---|---|---|
| Layout | Photo, then name and price | Name and price on top | They were "buried under the photo" (stated) |
| Typography | Size inside a line of text | Large name and price | Easier to confirm the product (inferred) |
| Color | Swatches as tiny product photos | Color dots; IKEA blue and yellow for actions | All finishes visible in one row (stated) |
| Navigation | Cart button floating over the tab bar | One buying bar with a total | Two bars no longer collide (stated) |
| Components | "View in 3D" as a small pill | Turnable 3D model as the hero; width and height controls | "Size only lived in a line of text" (stated) |
| Spacing | Overlapping bars at the bottom | Clear bottom bar | Nothing is covered (stated) |
| User flow | Add accessories one by one, hope they fit | "Fits your BILLY", filters, counters, total | The set is bought as a set (stated) |

**Thinking it through.** The accessories screen is the smartest part. The original asks, "Do you want this shelf?" The buyer's real question is, "Will it fit mine?" A single card at the top, "Fits your BILLY 31½ × 11 × 79½ in", answers that for the entire list. **Find the worry that sits behind every item, and answer it once, at the top.**

Look also at the words in the diagnosis: *buried, tiny, cut off, only lived in a line of text, split across three headings, had no names*. Each is a visible fact. This is what a strong problem list sounds like.

**What the original does better.** A photo of the shelf loads faster than a 3D model and works on old phones. Small product photos show each finish more honestly than a colored dot, because wood grain isn't a flat color. A plain dot also gives no name for the finish, a problem for color-blind buyers.

> **On screen:** In the "before" frame, the price reads $79 while the button says $89. The redesign shows $79 in both places. Mismatched numbers destroy trust quickly, so check them in every audit.

**Another way.** Ask for the wall's width and height, then recommend a combination. Many buyers don't know which size they need.

**Reuse this.** For products with parts, design the *set*, not the item.

Close-up: Name and price: below the photo, and at the very top of the page.

**The principle: Answer the shared worry once.** Behind a list of parts there is often a single doubt: will it fit? Answer it at the top and the whole list becomes easier to trust.

**The same thinking in another product.** Printer ink: “These fit your HP DeskJet 2700” appears once above the results, so nobody has to check twelve product titles.

#### Netflix: the show page

**Screen:** Show page. It is evening. Someone has tapped a title and wants to know if this is the one for tonight.

**Marked on the original**

- **A small trailer.** The best persuader gets about a quarter of the screen.
- **Two equal bars.** Download is as wide as Play.
- **Text to read.** Facts, synopsis, cast and creator, all stacked.
- **Episodes on the first screen.** Exactly what returning viewers need.

**Marked on the redesign**

- **The trailer is the page.** Mood first, details later.
- **Title on the picture.** They are read as one thing.
- **Play is the winner.** Wide and bright, with the episode named.
- **Two small helpers.** Download and My List step back.
- **Swipe for more.** A gesture people already know from short video.

Picture: Page one of the redesign: the trailer takes the full screen, and the actions sit at the bottom.

Picture: After swiping up, the trailer shrinks to a small player and the details slide over it.

**The job.** Is this for me tonight? If so, play.

| Element | Original | Redesign | Why it matters |
|---|---|---|---|
| Layout | Small trailer, then a long list | Full-screen trailer, with details one swipe up | The best persuader gets the most space (stated) in part, (inferred) in part |
| Typography | Small bold title | Large, light title over the picture | Title and picture read together (inferred) |
| Color | Black, red, white | Same, with warm tones from the picture | Feels like the show, not the app (inferred) |
| Navigation | Tabs under the actions | Tabs kept, after the swipe | "The tabs stay simple" (stated) |
| Components | Two full-width buttons, three icon buttons | One wide Play with two small round buttons | Play clearly outranks Download (inferred) |
| Spacing | Stacked and dense | One idea per view | Less to take in at a time (inferred) |
| User flow | Read, then decide | Watch, then decide, then read | Matches a mood-based choice (inferred) |

**Thinking it through.** The method here is borrowing: the redesign takes the full-screen vertical video people know from social apps and applies it to a trailer. That is a good use of convention, because nobody needs to be taught the gesture.

It also makes a clean split between **deciding** (view one) and **details** (view two). This is progressive disclosure at the scale of a whole screen.

**What the original does better.** Returning viewers are on this page to pick episode four, not to watch a trailer. In the original the episode list starts on the first screen. In the redesign it's a swipe away, and turning the vertical list into a sideways row makes a 10-episode season slower to look through. Autoplaying video uses data and can bother people in quiet places. I also couldn't find the Rate button in the frames of the redesign.

**Another way.** Use both layouts. New to the show: trailer first. Already watching: "Continue S7 E3" first, no trailer. The same page can have two states because its users have two jobs.

**Reuse this.** Ask, "Is this visitor new or returning?" for every page. If the jobs differ, the first screen should too.

Close-up: Two buttons of equal width become one wide button and two small ones.

**The principle: One screen, one winner.** Squint and there should be one thing you would press. If two buttons look equal, you have asked the user to make a decision that was yours.

**The same thinking in another product.** A blood donation reminder: “Book Tuesday at 5:30” is the one large button. “See other times” is a plain link below it.

#### Google Calendar: month view and new event

**Screen:** Month view and new event. One page, two jobs: what is next, and when am I free?

**Marked on the original**

- **A hidden menu.** Tap the month to find the other months.
- **Names cut in half.** “Reserved”, “Kyoto: Rin”, “Jane and”.
- **An open grid.** Free days are easy to see. This part works.
- **One floating action.** Add is always in reach.

**Marked on the redesign**

- **Coming up.** The next events, without scanning the grid.
- **Months in a row.** A single tap to switch.
- **One word, one color.** Easy to scan, though some detail is lost.
- **Day, Week, Month.** The switch moves down beside Add.

Picture: The month view. The grid gets quieter, and the next meetings move above it.

Picture: The new event form. The left picture shows the original's lower half and the right one the redesigned top, so compare the styles rather than the fields.

**The job.** Two jobs share this page: *what's next?* and *when am I free?*

| Element | Original | Redesign | Why it matters |
|---|---|---|---|
| Layout | The grid only | Swipeable "Coming up" cards above the grid | "See what's next without scanning the grid" (stated) |
| Typography | Truncated event names | One-word badges; very large event title on the form | "No more cut off blue labels" (stated) |
| Color | Everything one blue | Each event type in its own soft color | Patterns appear, such as a week full of holds (inferred) |
| Navigation | Tap the month name, then a month | Year and months in one row of chips | "Switching months is one tap" (stated) |
| Components | Times as small text; three toggles | Two big time tiles; one summary row for guests | "The slot reads in one look" (stated) |
| Spacing | One long ungrouped form | Grouped cards | "Two calm cards" for the rest (stated) |
| User flow | Change view from a menu | Day, Week, Month next to Add | "Where your thumb already is" (stated) |

**Thinking it through.** Forms teach a principle that applies everywhere: **size should follow how often a field is used and how bad a mistake would be.** Title, date and time are used on every event and are costly to get wrong, so they're huge. Visibility and attachments are rare, so they're quiet rows at the end.

The guests row is a lovely piece of writing as design. Three switches (modify event, invite others, see guest list) become one sentence: "Guests can invite others. And see the guest list, but not edit." A default stated in words, with the switches one tap away.

**What the original does better.** Truncated labels are ugly, but they contain real information: "Weekly R…" beats a generic badge if you have three weekly events. Shortening every event to one word means the software must invent that word. And the cards on top take space from the grid, so the last weeks of the month get squeezed. For someone checking free days, the grid *is* the job.

**Another way.** Let the grid show only dots for how busy each day is, and list the selected day's events below it. This is the approach many phone calendars use.

**Reuse this.** If one screen has two jobs, give each its own area, and decide which one wins when space runs out.

Close-up: One week of the grid. Cut-off names become single words.

**The principle: Size follows use and risk.** Fields people use every time, or that are costly to get wrong, deserve the most space. Rare settings can be quiet rows at the end.

**The same thinking in another product.** A money transfer form: The amount and the recipient fill half of the screen. The optional note is one small line.

#### Pinterest: the home feed as a canvas

**Screen:** Home feed. Nobody opens Pinterest to finish something. They come to wander until an idea appears.

**Marked on the original**

- **Topics as tabs.** A familiar and quiet way to narrow things down.
- **Two columns, one direction.** Easy with one thumb. You always know where you are.
- **Three dots.** Every action hides behind the same small mark.

**Marked on the redesign**

- **A way back.** A switch returns you to the regular grid.
- **Pins run off the edge.** A cut-off picture hints at more in every direction.
- **Drag anywhere.** The feed becomes a surface instead of a list.
- **The same tab bar.** One bold change, with everything else held still.

Picture: The boldest idea in the collection. The feed becomes a surface you can drag in any direction.

Picture: Pinch out and pins sort themselves into saved topics.

**The job.** Wander until something inspires me, then keep it.

| Element | Original | Redesign | Why it matters |
|---|---|---|---|
| Layout | Two columns, scrolling down | A canvas in all directions | "Just a lot more room to wander" (stated) |
| Typography | Text tabs | Search field; almost no other text | Pictures carry the page (inferred) |
| Color | White and red | Same | "Same red, same rounded pins" (stated) |
| Navigation | Vertical scroll and tabs | Drag, press and hold, pinch | New gestures for browsing and sorting (stated) |
| Components | Three dots under each pin | Details open in place, with Save beneath | Save "is one tap away" (stated) |
| Spacing | Two wide columns | Three narrower columns that run off the edges | Cut-off pins suggest more in every direction (inferred) |
| User flow | Open pin, go back, find your place | The pin opens over the drifting canvas | You keep your place (stated) |

**Thinking it through.** This is a *rethink*. It questions something so normal that nobody sees it: why does browsing go down? The reasoning fits the product, because Pinterest is about wandering, and a canvas is a wandering shape. Compare that with email, where a canvas would be a disaster. **The shape of the interface should match the shape of the activity.**

Notice how the risk is limited. The brand color, rounded pins, tab bar and a switch back to the regular view all stay. If you change one big thing, hold everything else still.

**What the original does better.** A one-way scroll needs one thumb and no thought. You always know what you have seen. On a canvas you can get lost, miss things or go in circles. Pinching needs two hands, and press-and-hold is invisible to people who don't know about it. Gestures also need alternatives for people who can't perform them. For a feed used half-asleep in bed, less control may be the feature.

**Another way.** Keep the scroll and add sideways movement only inside a topic: down for more topics, sideways for more like this.

**Reuse this.** Pick the most taken-for-granted behavior in your product. Ask what the activity would look like if you had never seen a phone. Then keep everything else familiar.

**The principle: Match the shape to the activity.** Wandering, comparing, checking and creating need different layouts. If a layout would suit any activity at all, it probably is not helping this one.

**The same thinking in another product.** A museum app: Curious visitors get a map to drift around. School groups get a numbered route. The collection is the same, the activity is not.

#### Strava: a cautionary comparison

**Screen:** Run screen. Look closely at this pair before you read on. The two screens are doing different jobs.

**Marked on the original**

- **A finished route.** The run is over. The map is a record.
- **Replay.** A control for looking back.
- **Six equal numbers.** Right for a review, when there is time to read.
- **Gear and weather.** Context for comparing one run with another.

**Marked on the redesign**

- **Live.** This run is happening now.
- **You, on the map.** Position matters most in the middle of a run.
- **Three large numbers.** Readable with a bouncing arm.
- **Lock, pause, stop.** Big targets for moving hands.

Picture: Look closely before reading on. What kind of screen is each of these?

**The job.** Here is the interesting part: the two screens have *different* jobs.

> **On screen:** The original shows a finished run. It has a date, 20.47 km, a total time, calories, a replay button. The redesign shows a run in progress. It says "Live", and has lock, pause and stop buttons, and other runners' positions.

> **Designer's note:** "The map now fills most of the screen and shows you live on the route."

| Element | Original | Redesign | Why it matters |
|---|---|---|---|
| Layout | Map on the top third, details below | Map on about two thirds | Position matters most mid-run (stated) |
| Typography | Six equal numbers | Three large numbers | "Big enough to read mid-run" (stated) |
| Color | White with an orange route | Same | Brand preserved (inferred) |
| Navigation | Back, save, more | Back and a small live pill | Fewer distractions while moving (inferred) |
| Components | Text list of gear and weather | Two gear cards with live heart rate | Status of connected devices (stated) |
| Spacing | Dense list | Large targets | Sweaty, moving hands need bigger buttons (inferred) |
| User flow | Review a past run | Control a current run | The purpose changed (inferred) |

**Thinking it through.** As a *live tracking* screen, the redesign is well reasoned. Three numbers, not six, because you're running. Large buttons at the bottom, because you're moving. A lock, because rain and sleeves press buttons. The screen is designed for the *body* of the user as well as the mind.

As a replacement for the *activity summary* it would be a loss. Someone reviewing a run wants elevation, calories, heart rate and splits, and those are what disappeared.

> **My reading:** I don't think this is a mistake so much as a creative swap that isn't mentioned. But if you did this at work, your manager's first question would be, "Where did the summary go?" **Before comparing two designs, check that they are answering the same question.**

**Another way.** Keep the summary's job and apply the same principles to it: a large map on top, three headline numbers, then the details grouped as Effort, Conditions and Gear.

**Reuse this.** Write the job sentence for your "before" and your "after." If they differ, either you've drifted, or you have a new feature to propose. Say which.

Close-up: Six numbers for afterwards. Three numbers for right now.

**The principle: Compare answers to the same question.** A redesign can look better simply because it has an easier job. Write the job sentence for both screens. If the sentences differ, you have a new feature and not an improvement.

**The same thinking in another product.** A delivery company’s tracking page: A lovely live map cannot replace the receipt page. Both are needed, and only one of them was in the brief.

### 7. Fifteen shorter case files

These use the same table, with shorter notes.

#### IMDb: the movie page

**Screen:** Movie page. 

**Marked on the original**

- **A button with words.** Large, yellow and impossible to miss.
- **Scores at the bottom.** The deciding fact is barely on the screen.

**Marked on the redesign**

- **Scores first.** Two trusted numbers above the trailer.
- **One card.** Trailer, story and genres are together.

Picture: The decision facts (score, story, trailer) move into one card.

**The job.** Should I watch this? **Already good:** the trailer is prominent, and the ratings chart is honest.

> **Designer's note:** "Scores were far down the page. Now they come first, because they help you decide fast."

| Element | Original | Redesign | Why it matters |
|---|---|---|---|
| Layout | Title, trailer, poster, genres, buttons, then scores | Title, scores, then one card with trailer, story and genres | Deciding facts sit together (stated) |
| Typography | Thin title | Medium weight title | "The first thing you read" (stated) |
| Color | White with yellow buttons | Dark top, "like a cinema", light below | Sets a mood, then supports reading (stated) |
| Navigation | Three icons in a floating bar | Four icons, adding a bookmark | Saved films get a home (inferred) |
| Components | Two full-width buttons; cast names over three lines; ten review tags | One watchlist card; round photos with short names; score with chart | Each section gets one main idea (stated) |
| Spacing | Sections run together | One card per topic | Clear boundaries (stated) |
| User flow | Scroll to find the score | Score first, trailer second | A faster yes or no (stated) |

**The original does better:** its yellow "Add to Watchlist" button is impossible to miss and uses a word. The redesigned card relies on a plus and an eye icon, and gives away IMDb's most recognizable color. If saving films brings people back, that's a cost. **Reuse this:** the redesign replaced an unrelated news story with "Billion dollar club", which mentions this film. Before deleting a promotion, try to make it relevant.

**The principle: Put the deciding fact first.**

**The same thinking in another product.** A recipe page: cooking time and “needs an oven” go above the family story.

#### DoorDash: a restaurant's page

**Screen:** Restaurant page. 

**Marked on the original**

- **Text on a photo.** Legible only when the photo allows it.
- **Temporarily closed.** Bad news, with a quiet way out.

**Marked on the redesign**

- **Text on white.** Readable whatever the picture is.
- **Schedule for Saturday.** The closed sign became a next step.

Picture: The information that was laid over the photo moves to a calm white sheet.

**The job.** Can I order here, and what's good? **Already good:** strong food photo, all facts near the top.

| Element | Original | Redesign | Why it matters |
|---|---|---|---|
| Layout | Name and badges over the photo | Photo above, white sheet below | "The name sits calmly" (stated) |
| Typography | Small white text on an image | Large dark name with a grey descriptor | Readable whatever the photo (inferred) |
| Color | Yellow notice, red deal, purple membership | Mostly neutral, with red for deal and schedule | Fewer colors competing (inferred) |
| Navigation | Small Delivery/Pickup switch | Full-width switch, with time and fee under it | The choice and its result sit together (stated) |
| Components | "Closed" banner at the top | "Schedule for Saturday" bar at the bottom | Bad news becomes a next step (stated) in part, (inferred) in part |
| Spacing | Membership message repeated three times | One card for deal and group order | Repetition removed (stated) |
| User flow | Browse two-column lists | "Most ordered" as a ranked list | "The favorites are clear" (stated) |

Turning "Temporarily closed" into "Schedule for Saturday" is the best move here. **A dead end became a door.**

**The original does better, and it matters:** the redesign replaces allergy text in the list with short descriptions. "Two scrambled eggs, bacon, sausage and ham on potato bread" does sell better than "Contains egg, dairy, wheat…". But for someone with an allergy, that text isn't clutter. It's safety information. I'd keep the appetizing description *and* add small allergen icons with a filter. **Reuse this:** before cutting something dull, ask, "Who could be harmed if they don't see it?"

**The principle: Turn dead ends into doors.**

**The same thinking in another product.** A sold-out concert: “Tell me if tickets return” and the same artist’s next city, instead of a grey button.

#### Etsy: search and listing

**Screen:** Search and listing. 

**Marked on the original**

- **Words only.** You have to imagine what “Retro” looks like.
- **Clipped titles.** Keywords, cut off halfway through.

**Marked on the redesign**

- **Chips with pictures.** See the category before you tap it.
- **One large pick.** The eye has a place to start.

Picture: Search results. Picture chips and one large pick replace a wall of similar tiles.

Picture: The listing page. These frames show different products, so compare structure, not beauty.

**The job.** Find something with character, from a person I trust. **Already good:** ratings, sale prices and Star Seller marks build trust.

| Element | Original | Redesign | Why it matters |
|---|---|---|---|
| Layout | Even grid | One featured pick, then a grid | Gives the eye a place to start (inferred) |
| Typography | Keyword titles | Short title beside the price | "The deal is clear at a glance" (stated) |
| Color | Peach labels, green prices, red badges | Calmer, green kept for price | Price is easy to find (inferred) |
| Navigation | Text filter chips | Category chips with photos; one round filter button | "See what a category looks like before you tap" (stated) |
| Components | Three loose facts | One box: delivery, rating, format | Facts found by position (stated) |
| Spacing | Dense | Bigger photos | The art is the product (inferred) |
| User flow | Seller at the bottom | Seller near the top | "Buyers on Etsy are buying from a person" (stated) |

That last reason is the deepest in the set, because it comes from understanding the *business*, not the screen. On Amazon, the seller hardly matters. On Etsy, the seller is why people come. **Reuse this:** ask, "What is different about why people choose *this* product?" Put that near the top.

**The original does better:** more items per screen for people hunting widely, and "with ads" stated openly next to the result count.

**The principle: Know why people choose you.**

**The same thinking in another product.** A farm shop: the farmer’s name and the picking date sit beside the price, because that is what the supermarket cannot say.

#### Monzo: the home screen

**Screen:** Home screen. 

**Marked on the original**

- **Your balance.** £149.51, the number most people came for.
- **The joint account.** Also visible, tucked just behind.

**Marked on the redesign**

- **A different number.** £286.40 is what was spent, not what is left.
- **Actions in one row.** Learn it once, use it every time.

Picture: Two stacked cards become one large number. Which number, though?

**The job.** How much do I have, and did anything odd happen? **Already good:** both balances visible at once, and the hot coral identity.

| Element | Original | Redesign | Why it matters |
|---|---|---|---|
| Layout | Two overlapping cards | One main area, with the joint account under it | Clear order of accounts (stated) |
| Typography | Balance at the right edge | One very large, centered figure | Instant focus (inferred) |
| Color | Orange gradient all over | Deep red top, white below | Money area separated from lists (inferred) |
| Navigation | Labeled tabs | Icons only, "clear active tab" | Smaller bar (stated) |
| Components | Buttons "spread all over the screen" | Four actions in one labeled row | "Find at a glance" (stated) |
| Spacing | Cards within cards | Lighter lists | Calmer (stated) |
| User flow | Several places to act | One row to act from | Learn it once (inferred) |

> **Designer's note:** "We turned them into one clean, modern layout so your main balance gets the space."

> **On screen:** The large number is labeled "Spent this month: £286.40". The original's personal balance, £149.51, does not appear in the final frame. The joint account's balance does.

This is a very easy mistake to make. The *layout* succeeded and the *content* slipped. For a bank app, "how much do I have?" is probably the most common question of all. **Reuse this:** when the layout is done, read the screen aloud, word by word, as if you'd never seen it. Also worth copying: the eye icon that hides balances, because people check their bank on trains.

**The principle: Read the screen aloud.**

**The same thinking in another product.** A thermostat: does the giant number show the temperature now, or the one you set? Say it aloud and the doubt appears.

#### WhatsApp: the chats list

**Screen:** Chats list. 

**Marked on the original**

- **Chats start high.** Six full conversations are visible.
- **A floating button.** It covers the last chats.

**Marked on the redesign**

- **A photo header.** Dramatic, and paid for with two chats.
- **The unread chat.** Lifted onto its own card.

Picture: A dramatic look, with a real price in space.

**The job.** Who wrote to me? **Already good:** very fast, very familiar, very dense.

| Element | Original | Redesign | Why it matters |
|---|---|---|---|
| Layout | List starts high | Large photo header, then list | Personality, at a cost (inferred) |
| Typography | Bold black title | Large, light title plus "1 unread from…" and a name | "Under it, you see who's waiting" (stated) |
| Color | White | Black, green for the active filter | "The active view is clear at a glance" (stated) |
| Navigation | Five labeled tabs | Floating icons, with only the active one labeled | "One floating menu" (stated) |
| Components | AI button floating over chats | AI moves into the search bar | "Nothing floats over your chats" (stated) |
| Spacing | Slightly uneven | "On a standard grid" | Tidy rhythm (stated) |
| User flow | Scan for the green dot | Unread chat sits in its own raised card | "Stands out without adding noise" (stated) |

> **On screen:** The original shows six full chats and part of a seventh. The redesign shows four, with a fifth fading out.

> **My reading:** For an app people open dozens of times a day, losing a third of the visible list to a photo of *yourself* is hard to justify. The unread card and the merged AI search are the ideas I'd ship. The header photo makes more sense for a business profile. **Reuse this:** the more often a screen is opened, the less decoration it can afford.

**The principle: The more often it is opened, the less decoration it can afford.**

**The same thinking in another product.** A train departures board: no hero photo, ever. Platform and time from edge to edge.

#### Facebook: the profile

**Screen:** Profile. 

**Marked on the original**

- **A list of details.** Birthday, city and status, one per row.
- **An empty heading.** Friends, with nobody in it.

**Marked on the redesign**

- **One identity group.** Photo, name and numbers together.
- **Friends with faces.** The heading keeps its promise.

Picture: Scattered identity details gather around one photo.

**The job.** Show who I am (owner), or work out who this is (visitor). **Already good:** clear Edit and Add to story buttons.

> **Designer's note:** "Your name, photo, posts, and city are scattered around the page, so I pulled them all together."

| Element | Original | Redesign | Why it matters |
|---|---|---|---|
| Layout | Left-aligned pieces | Centered group under a big photo | One object to look at (stated) |
| Typography | Name level with small stats | Large name, with stats in one line | Name leads (inferred) |
| Color | Dark grey and bright blue | Near-black, with glowing blue highlights | More atmosphere (inferred) |
| Navigation | Tabs scroll away | Tabs "stay pinned while you scroll" | Switch from anywhere (stated) |
| Components | A block of personal details | Three small badges and an About me | Facts take less room (stated) |
| Spacing | Header elements crowded | "More room to breathe" in posts | Easier reading (stated) |
| User flow | "Friends was just a title" | Recent friends' faces on the page | "Reach them faster" (stated) |

This is **grouping by meaning**: things that answer the same question ("who is this?") belong together. **The original does better:** the text details say more. In the frames, the relationship status isn't among the three badges, and that omission might be a kindness or a complaint, depending on the user. "Same features, just easier to find" is a promise you should verify with an inventory. **Reuse this:** an empty heading ("Friends") is a wasted promise. Show content or remove the heading.

**The principle: Group by the question it answers.**

**The same thinking in another product.** A school contact page: “Who teaches my child?” and “How do I reach them?” become two groups, replacing nine departments.

#### YouTube: a channel page

**Screen:** Channel page. 

**Marked on the original**

- **A thin banner.** The brand gets a strip.
- **The latest video.** Right there, with its title.

**Marked on the redesign**

- **A full photo.** The channel sets the mood.
- **Three clear numbers.** Each with its own label.

Picture: The channel becomes a place, not a list of uploads.

**The job.** What does this channel have for me? **Already good:** instantly familiar, and the latest video is right there.

| Element | Original | Redesign | Why it matters |
|---|---|---|---|
| Layout | Thin banner, then lists | Full photo hero, then varied sections | "The channel leads the page" (stated) |
| Typography | Bold name, small stats | Name, with three separate stats | Easier to scan (inferred) |
| Color | White | Black, taking color from the pictures | Artwork glows (inferred) |
| Navigation | Underlined tabs | Lighter tabs with a dot | Quieter (stated) |
| Components | Podcast treated as another video | Podcast card with a listen button | "Audio shouldn't look like just another video" (stated) |
| Spacing | Differs by section | "One system everywhere" | Calmer (stated) |
| User flow | Playlists behind a tab | Playlist row on the home page | Discovery without extra taps (stated) |

> **Designer's note:** "Featured series get big cards, because this is what the channel is pushing right now, so it earns the most space."

"Earns the most space" is a phrase to keep. **Space is a salary: pay by contribution.** And different content deserves different containers: audio, video and channels each get a card that suits them. **The original does better:** a viewer who came for the newest video finds it at once, with its title. A slowly moving collage makes it hunt, and movement can distract or even make some people unwell. **Reuse this:** when every section uses the same list, ask if the contents really are the same kind of thing.

**The principle: Space is a salary. Pay by contribution.**

**The same thinking in another product.** A library home page: this week’s events are used most, so they earn the top. The director’s welcome does not.

#### Airbnb: a listing

**Screen:** Listing. 

**Marked on the original**

- **1 / 18.** A count, but no idea of what is inside.
- **The pink button.** Airbnb’s signature, and the clearest thing here.

**Marked on the redesign**

- **Rooms as pictures.** Jump straight to the kitchen.
- **White on brown.** Elegant, and less recognizable.

Picture: One of the hardest screens in the book to improve, because the original is strong.

**The job.** Can I picture myself here, and do I trust it? **Already good:** nearly everything. The designer's note says so: "Airbnb already has such a strong user experience, so redesigning it was a real challenge!"

| Element | Original | Redesign | Why it matters |
|---|---|---|---|
| Layout | Photo, then a white sheet | Photo behind the whole screen | "You feel the place right away" (stated) |
| Typography | Three-line bold title | Two lines, the second one dimmer | "The title is shorter" (stated) |
| Color | White with the pink button | Dark brown from the photo; white button | Immersive, but less Airbnb (inferred) |
| Navigation | "1/18" counter | Room thumbnails and +15 | "Any room in one tap" (stated) |
| Components | Bed and bath in a line of text | Chips | "Read in one look" (stated) |
| Spacing | Dividers | Separate dark cards | Trust facts grouped (stated) |
| User flow | Check availability pinned | Still pinned, with a calendar shortcut | "Always under your thumb" (stated) |

**The original does better:** the pink button is Airbnb's signature and the clearest thing on the page. In the redesign, white on brown is elegant but anonymous. Dark text areas over photos also make reading depend on the photo. And there's more below in the original's white sheet that a full-screen photo has to fight. **Reuse this:** when the original is already good, look for one or two sharp improvements (the room thumbnails!) and leave the rest. Proposing less is a sign of confidence.

**The principle: When it is already good, change less.**

**The same thinking in another product.** A much-loved ticket machine: add contactless payment and leave the four big buttons exactly where people expect them.

#### Spotify: the home screen

**Screen:** Home screen. 

**Marked on the original**

- **Five shortcuts.** Dense, named and instant.
- **A small play icon.** It sits in the corner of the card.

**Marked on the redesign**

- **A greeting.** Warm, and not very informative.
- **Play is a word.** Green now means only this.

Picture: Shortcuts grow into covers. Fewer are visible, and each is easier to recognize.

**The job.** Play something I'll like with no effort. **Already good:** five shortcuts in a tiny space.

| Element | Original | Redesign | Why it matters |
|---|---|---|---|
| Layout | Shortcut grid, episode, song list | Greeting, large covers, episode, song list | "Obvious at a glance" (stated) |
| Typography | Bold headings | Light greeting; second line dimmer | Softer tone (inferred) |
| Color | Green filter | White filter; green reserved for Play | Green now means play (inferred) |
| Navigation | Four labeled tabs | Floating bar with Create separated | "It never gets lost" (stated) |
| Components | Play icon in the corner of the card | Labeled Play button by the title | "One tap and it starts" (stated) |
| Spacing | Tight | Songs grouped "in one calm card" | Quieter (stated) |
| User flow | Pick from many small options | Swipe through few large ones | Recognition over reading (inferred) |

**The original does better:** density. Five familiar shortcuts with names, no swiping. People who play the same few things every day will be slower with three big covers. And "Good evening" uses expensive space to tell you something you already know. The caption line "Pick up where you left off" does more work. **Reuse this:** keep one color for one meaning. If green is Play, nothing else is green.

**The principle: One color, one meaning.**

**The same thinking in another product.** A pharmacy label system: orange means “take with food” and nothing else, on every box.

#### Duolingo: the learning path

**Screen:** Learning path. 

**Marked on the original**

- **A winding path.** Playful, and a little mysterious.
- **A clear start.** The next lesson is never in doubt.

**Marked on the redesign**

- **One row.** All five steps, each with a name.
- **A close goal.** 45 of 60 XP feels nearly done.

Picture: The winding path becomes one row, and a daily goal appears.

**The job.** Do today's bit and feel good about it. **Already good:** the path is playful and easily understood.

| Element | Original | Redesign | Why it matters |
|---|---|---|---|
| Layout | A winding path down the page | Five lessons in one row | "Progress is clear without scrolling" (stated) |
| Typography | Small capitals | Larger unit title | "You always know what you are learning" (stated) |
| Color | Green everywhere | Green for active things; quieter background | The start button stands out (inferred) |
| Navigation | Six tabs | Floating bar | Less weight (inferred) |
| Components | Unlabeled lesson icons | Icons with names: Video, Listening, Game | You know what's coming (inferred) |
| Spacing | Loose and playful | Compact cards | Everything on one screen (inferred) |
| User flow | Follow the path | See the goal (45 of 60 XP) and press Start | A close goal pulls people on (stated) in part, (inferred) in part |

**The original does better:** the path is a story. It creates curiosity about what's around the corner and makes a long course feel like a journey. The redesign is clearer and more like a dashboard. For a product that lives on motivation, *clear* and *motivating* aren't the same. **Reuse this:** before flattening something odd, ask if the oddness is doing emotional work.

**The principle: Ask what the oddness is doing.**

**The same thinking in another product.** A children’s dentist: the silly fish mural looks like clutter until you ask the children.

#### Starbucks: rewards

**Screen:** Rewards. 

**Marked on the original**

- **0 stars.** Everything below is locked.
- **25★ away.** Distance, repeated on every row.

**Marked on the redesign**

- **142.** The balance is the headline.
- **58 to go.** A line makes the distance visible.

Picture: A list of locked rewards becomes a celebration of progress. The example data changed too.

**The job.** What can I get, and how close am I? **Already good:** the full reward ladder on one screen, from 25 to 300 stars.

| Element | Original | Redesign | Why it matters |
|---|---|---|---|
| Layout | Title and a list of five | Balance as the headline, then cards | "Your star balance is the headline now" (stated) |
| Typography | Balance in small body text | A giant "142" | Seen the moment you open it (stated) |
| Color | Cream and white | Coffee photo and deep green | "You know you're in rewards straight away" (stated) |
| Navigation | Five labeled tabs | Rewards becomes a separate round button | "One tap away" (stated) |
| Components | "25★ away" lock labels | A progress line: "58 Stars to your next reward" | Distance to a goal, made visible (stated) |
| Spacing | Dense rows | Large cards | Rewards look desirable (inferred) |
| User flow | Read the list | See balance, redeem | A clear next step (inferred) |

> **On screen:** The original shows an account with 0 stars, where everything is locked. The redesign shows 142 stars, where rewards can be redeemed. The original shows five reward levels, and the redesign shows two and a bit.

These two screens show different *situations*. "0" as a giant headline would feel discouraging. So the design still needs an answer for new members, probably "Your first reward is 25 stars, about one drink away." **Reuse this:** always compare designs using the *same data*, and always design the zero state.

**The principle: Compare with the same data.**

**The same thinking in another product.** A fitness app: test the design with a first-day beginner’s empty chart, not only with an athlete’s full year.

#### Uber Eats: the home screen

**Screen:** Home screen. 

**Marked on the original**

- **Icons in full color.** You can find pizza without reading.
- **Loud promotions.** Appetite, noise, and two rows of choice.

**Marked on the redesign**

- **The address leads.** Confirmed before you order.
- **Thin line icons.** Neater, and harder to tell apart.

Picture: Calmer and airier. Are the new icons easier to recognize?

**The job.** Get food I'll enjoy, soon. **Already good:** color icons you can recognize without reading.

| Element | Original | Redesign | Why it matters |
|---|---|---|---|
| Layout | Two rows of restaurants visible | Address and search on top, one row visible | "Start an order right away" (stated) |
| Typography | Medium bold | Large, light address; lighter headings | Address confirmed early (inferred) |
| Color | Red offers, colorful icons | Mostly neutral with green | Calm, but less appetite (inferred) |
| Navigation | Search inside the bottom bar | Search on top *and* a green button below | "A big search button for your thumb" (stated) |
| Components | Promo images on cards | Clean food photos with rating, reviews, minutes | "Choose without opening each one" (stated) |
| Spacing | Dense | Generous | Easier on the eye (inferred) |
| User flow | Scroll through many | Compare a few with clear facts | Better-informed choice (stated) |

**The original does better:** its illustrated pizza, dessert and takeout box are quick to tell apart. The redesign's thin line icons look alike and need their labels, which are pale. I measured roughly 3.3:1 contrast from the video frame, and accessibility rules ask for 4.5:1 at that size. Fewer restaurants are visible, too. **Reuse this:** "consistent icon style" is a benefit to designers. "I can find pizza" is a benefit to users. When they conflict, pizza wins.

**The principle: Recognition beats neatness.**

**The same thinking in another product.** Airport signs: the suitcase and the taxi must look different at 40 meters, even if the icon set matches less well.

#### LinkedIn: notifications

**Screen:** Notifications. 

**Marked on the original**

- **Straight into the list.** Six updates are visible.
- **Two lines to say thanks.** Feedback takes the space of a notification.

**Marked on the redesign**

- **7 new this morning.** The title answers the question.
- **A promotion, enlarged.** The space goes to a Premium feature.

Picture: The header now answers the question that made you open the tab.

**The job.** Did anything happen that matters to me? **Already good:** a plain list that's easy to scan, with unread rows tinted.

| Element | Original | Redesign | Why it matters |
|---|---|---|---|
| Layout | Search, filters, list | "7 new this morning", filters, highlight card, grouped list | "You know at a glance if anything needs you" (stated) |
| Typography | Bold words inside sentences | Large light title and big numbers | Summary before detail (inferred) |
| Color | Blue tint on unread rows | Mostly grey | Calmer, but less LinkedIn and less signal (inferred) |
| Navigation | Five labeled tabs | Four icons and a round Post button | "Post always ready" (stated) |
| Components | Two-line feedback message | One line with Undo | Takes less space (stated) |
| Spacing | Full-width rows | Cards and groups | Old and new are separated (stated) |
| User flow | Read them all | Read the summary, then "5 missed" | Skip the rest with confidence (stated) |

"7 new this morning" is a small masterclass: it's **an answer in place of a title**. **The original does better:** more real notifications are visible (six, against about two and a half). And the space goes to a Premium job promotion, which suits LinkedIn's business more than the reader. The redesign gave the promotion *more* prominence, not less. **Reuse this:** rewrite each screen title as the answer to the visitor's question.

**The principle: Answer, don’t label.**

**The same thinking in another product.** A bin collection page: “Bins” becomes “Recycling goes out tomorrow”.

#### eBay: deals

**Screen:** Deals. 

**Marked on the original**

- **Names cut short.** Model numbers push out the meaning.
- **Grey discounts.** The saving is easy to miss.

**Marked on the redesign**

- **A reason to stay.** Up to 82% off, in the subtitle.
- **Name, then detail.** What it is, and then which one.

Picture: Product names lose their clutter, and discounts become easy to find.

**The job.** Is there a real bargain here? **Already good:** straightforward grid with honest prices.

| Element | Original | Redesign | Why it matters |
|---|---|---|---|
| Layout | Title bar and grid | Large title with "Up to 82% off today" | "Tells you why to stay" (stated) |
| Typography | Truncated names | Name on one line, specs in grey under it | Cut-off words disappear (stated) in part, (inferred) in part |
| Color | Black and white | Red discount, flame on "Almost gone" | Savings are easy to spot (stated) |
| Navigation | Labeled floating tabs | Icons, with search separated | "Keeps search one tap away" (stated) |
| Components | Loose text under photos | Contained cards with a heart | Each deal is one object (inferred) |
| Spacing | Uneven text heights | Every card in the same order | "Scanning a whole row takes seconds" (stated) |
| User flow | Read each | Compare discounts in one spot | Faster choice (inferred) |

**The original does better:** labeled tabs. Also, "Up to 82% off" sits above a laptop at 4% off, so some shoppers may feel tricked. The pale headline measured about 3.1:1 contrast in the frame, thin for its size. **Reuse this:** split a messy title into *what it is* (dark) and *which one* (grey).

**The principle: Split what it is from which one.**

**The same thinking in another product.** A paint shop: “Kitchen paint” in black, “Sage, 2.5 litres, washable” in grey.

#### Audible: a redesign with AI

**Screen:** Home, redesigned with AI. 

Picture: The original and the version made with Google Stitch and finished in Figma. The two frames show different scroll positions.

**The job.** Find my next listen. This one is about *process* more than reasons.

> **Designer's note:** "First, I drop in three screenshots of the app as it is today. Then, I paste my prompt with the exact frame sizes, colors, type, and icons… I copy it into Figma to clean up the details."

> **Designer's note:** "Treat the result as a first draft. Spacing and small details still need a pass in Figma."

| Element | Original | Redesign | Why it matters |
|---|---|---|---|
| Layout | Covers in clusters and a 2-column grid | One hero book, then rows | One suggestion leads (inferred) |
| Typography | Bold white | Lighter and smaller | Quieter (inferred) |
| Color | Navy, orange, yellow ribbons | Near-black with orange | Covers stand out (inferred) |
| Navigation | Labeled tabs | Round icons without labels | Cleaner, less clear (inferred) |
| Components | Category tiles; benefits text | Category list; benefits list | Easier to scan (inferred) |
| Spacing | Busy | Generous | Calm (inferred) |
| User flow | Tap an offer | "Slide to claim" the offer | A deliberate gesture, slower than a tap (inferred) |

What can't be delegated is the part a person put *into* the tool: what to keep, which size, which colors, what the icons look like. **AI is quick at producing options and has no idea which problem you're solving.** Use it after you've written the job sentence, never as a substitute for it.

**The principle: AI makes options. You choose the problem.**

**The same thinking in another product.** Any brief: write the job sentence before the prompt. If you cannot, the tool cannot help you yet.

#### Four original concepts worth a look

**Later Me**, a letter to your future self.

Picture: Turning a dial to choose the day the letter opens.

It began with a feeling, not a feature: "We keep thousands of photos, but we forget how we actually felt that day." The dial, the seal and the scratch-to-open are slow on purpose. The first screen also says "No account needed to start", which fits the case for late sign-up made earlier.

**A swipe-to-eat food app.** "I can never decide what to eat, so I designed an app that turns it into a game." The problem is *deciding*, so the screen shows one dish, one photo and three tags. "No long menu." It reduces options to a yes or no, borrowing a gesture people know from dating apps.

**Revolut × LEGO.**

Picture: One brand's product in another brand's language.

A creative exercise: keep the structure, swap the world. Buttons become bricks, and you build your card "stud by stud." It's a good way to learn what actually makes a brand recognizable.

**Six calculators.** Windows 95, liquid glass, postage stamps and more, "on the same layout as the original… so only the look changes." This is a perfect demonstration that *style* and *structure* are separate. When you practice, change one while holding the other still.

### 8. The patterns, and the thinking they suggest

Looking at one redesign tells you about an app. Looking at 27 shows you habits of thought. I tallied visible moves from the frames. Counts are mine and approximate, since some screens are ambiguous.

| Recurring move | Seen in roughly | Examples |
|---|---|---|
| Facts in sentences become tiles or chips | 15 of 27 | Maps hours, Amazon delivery, Calendar times |
| Bottom bar becomes a compact floating pill | 13 of 26 phone redesigns | Gmail, YouTube, Monzo |
| Main action placed in the bottom part of the screen | 11 | Maps, Netflix, Outlook |
| A large picture opens the page | 10 | Airbnb, DoorDash, YouTube |
| Two-tone headline: dark line, then grey line | 9 | Amazon, eBay, LinkedIn |
| A vertical list becomes a sideways row | 9 | Netflix, Spotify, Starbucks |
| Labeled tabs lose their labels | 7 | LinkedIn, eBay, Facebook |

And in the notes, these *kinds of reasons* come up repeatedly:

1. **Something important was hidden.** "Buried", "far down the page", "hidden behind the add button."
2. **Related things were scattered.** "Spread all over the screen", "split across three headings."
3. **Everything had equal weight.** "Nothing stood out."
4. **Something described what it could have shown.** A file name where a photo could be.
5. **The next step was far away.** "All the way down here."

Picture: The most common move of all: a sentence full of facts becomes a set of objects.

Picture: The two-tone headline in three different apps. Dark for what it is, grey for the detail.

That's practically a complete audit list. Start your next audit with those five.

> **Think like a designer:** Is it hidden, scattered, equal, described or far? If a problem fits none of the five, look again before you call it a problem.

#### Answers to the big questions

**Do the redesigns prioritize simplicity?** Yes, but rarely by deleting. They mostly merge, fold, shorten and move. The Reddit and Facebook versions explicitly promise to keep the features.

**How do they decide what deserves attention?** By asking what people check or compare first. "Because that's what people compare" (Expedia). "Because that's what people check first" (Zara).

**How do they use whitespace?** As a grouping tool, on "one spacing system everywhere" (YouTube). Shorter text pays for it.

**How do they handle consistency?** By reusing one card and one order, so that comparison takes a glance.

**How do they balance creativity and usability?** Usually with one bold move per redesign, keeping the brand cues around it. Pinterest's canvas keeps the "same red, same rounded pins."

**Why do the screens feel modern?** Large light type, full-width photos, translucent floating bars, soft cards, few lines. Be careful with this list. These are the fashions of 2025 and 2026, and they'll date. The reasoning won't.

**How do they handle emotion?** Mostly as calm: *calm, clean, clear, lighter* recur throughout. The original concepts go further, into anticipation and nostalgia.

### 9. Twelve mental models

A **mental model** is a reusable way of thinking. These twelve come from the patterns above, connected to established design knowledge. None is my invention, and most are decades old. What the redesigns offer is clear examples of them in use.

#### 1. Subtract first

Before adding anything, ask: does this serve a purpose? Does it serve it *now*? Could something else already here do the job? What happens if it's gone for a week?

*Seen in:* DoorDash showing its membership message once, not three times. *Rooted in:* minimalist design, one of Jakob Nielsen's ten usability heuristics. *Watch out:* removal can hide needs. See the allergy text.

#### 2. Every promotion needs a demotion

Space and attention are fixed. If you make something bigger, name what gets smaller. No name, no promotion.

*Seen in:* Amazon's title shrinking to make room for the price.

#### 3. Answer, don't label

Replace titles and labels with the answer they lead to. "Notifications" becomes "7 new this morning." "Featured Deals" gains "Up to 82% off today." "983" becomes "983 upvotes."

*Ask:* if this text could say only one useful thing, what would it be?

#### 4. Show the thing

If text describes something visual, show it. Thumbnails for dots, faces for guests, a tiny calendar for a date, a photo for a file name.

*Rooted in:* recognition over recall. *Watch out:* pictures need text alternatives for people using screen readers.

#### 5. Find the veto facts

Which facts make people say no? Closed, too expensive, not my size, arrives too late. Show them early and large. Bad news early is a service. Bad news late is a betrayal.

*Seen in:* Zara's stock under every size, and Maps' "Open."

#### 6. One screen, one winner

Squint. There should be one thing you'd press. If two buttons compete, decide which one the person came for and make the other quieter.

*Seen in:* Netflix giving Play the width and Download a small circle.

#### 7. Same place, same thing

When people compare, position does the work. Keep each fact in the same spot on each card.

*Seen in:* Expedia's one reusable card.

#### 8. Put the action where the decision happens

Don't make people carry a decision across a screen. Place the button next to the facts that lead to it, or pin it so it's always there.

*Seen in:* Expedia's total beside "Select a room." *Rooted in:* Fitts's law, and the idea that nearby things belong together.

#### 9. Answer the worry once

Find the doubt behind every item in a list, and settle it at the top.

*Seen in:* "Fits your BILLY." *Elsewhere:* "All restaurants below deliver by 8 pm."

#### 10. Right moment only

Ask when each element matters. If sometimes, show it sometimes.

*Seen in:* the Outlook meeting card. *Watch out:* things that appear and disappear can confuse. Keep them in one fixed place.

#### 11. Turn dead ends into doors

For each empty, closed, sold out or failed state, give the next best step.

*Seen in:* "Temporarily closed" becoming "Schedule for Saturday." *Also:* "XL, notify me."

#### 12. Match the shape to the activity

Wandering, comparing, checking and creating need different shapes. A canvas suits wandering. A table suits comparing. One big number suits checking. A quiet page suits creating.

*Seen in:* Pinterest's canvas. *Test:* would this shape be silly for a different activity? Then it's probably specific enough.

##### If you only use three

Every promotion needs a demotion. Find the veto facts. Answer, don't label. These three will improve almost any screen you're handed.

### 10. Where to disagree

Admiring someone's work is a start. You learn more by testing it. Looking across all 27, here are the weak spots I'd raise in a friendly design review.

Picture: Five bottom bars, before and after. Cover the left column and name each icon on the right.

**Icons without labels.** In about seven redesigns, tab labels disappear. It looks cleaner. But Nielsen Norman Group's long-standing advice is that icons need visible text labels, since very few are universally understood. Regular users will cope by remembering positions. New users will guess. *My default: keep the labels.*

**Fewer things on screen.** WhatsApp goes from six full chats to four. LinkedIn goes from six notifications to about two and a half. Starbucks goes from five rewards to about two. For browsing or inspiring, that's fine. For checking, it's a loss.

**Sideways rows.** Swiping sideways hides content past the edge, and long sets get tedious. It's good for "a few samples", and weak for "find one of 20 episodes."

**Pale, thin type.** The grey second line looks refined on a designer's screen. From the video frames I measured approximate contrast of 3.1:1 on eBay's subtitle, 3.7:1 on Amazon's and 3.3:1 on the Uber Eats category labels. The accessibility minimum is 4.5:1 for normal text, or 3:1 if it's large. Video compression makes these estimates rough, but the direction is clear.

> **Common mistake:** Checking contrast on your own bright, expensive screen. Check the ratio, then look at the design outdoors on an old phone.

**Bars you can see through.** Text sliding behind glass makes both harder to read.

**Better content, better looking.** In at least eight of the redesigns, the example photo or data changes between before and after: a nicer park photo, different food, 142 stars where there were 0. Some of the improvement you feel is the new content. *Always compare with the same content.* An earlier rule was to stop "designing without real content", and this is the next step: the same real content on both sides.

**The business side is often silent.** An ad vanishes from Amazon. A membership pitch shrinks. These may be right, but someone has to say what they cost.

**No evidence of results.** These are concepts. They haven't been tested with users as far as I know, so nobody can say if they perform better. Popularity isn't proof either: a redesign that many people like online has only shown that it makes a good picture.

#### So why learn from them?

Because the method is sound and visible. Pick a screen, name what's hidden, scattered or competing, change one area at a time and give a reason a non-designer can follow. Many working designers don't do that consistently. Take the method, keep your skepticism, and add the two things a concept has no room for: **evidence before, and testing after.** The rest of this book covers those.

**Exercise.** Choose one of the redesigns that you love. Write three arguments for keeping the original. Then choose one you dislike and write three arguments for shipping it.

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

Taken from chapter 8:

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

Searching for "nice dashboards" fills your head with other people's answers. Search for a *problem*: "How do apps show that something is running late?" The same idea works in a reference library such as Mobbin: "search by flow, not by app, when you want to compare how different products solve the same step."

For each reference, write one line: *what it solves, and how.* If you can't, delete it. You were only admiring it.

> **Designer's note:** A 15-minute teardown: "screenshot the first open, one empty state and one error, and write one line on why each works. Save them in a swipe file."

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

A bigger banner might not fix that. Showing "You have £4 to spend" at checkout might. One designer tells a story with the same shape: the day before a launch, a client wanted the entire flow changed. The designer asked what was actually bothering them, and "the real issue was just one step in the checkout process."

#### Turn problems into questions

Use "How might we…?" A good one is neither a solution nor the whole universe:

- Too narrow: How might we make the points banner bigger?
- Too wide: How might we make people loyal?
- Useful: **How might we let people notice their points when they can use them?**

#### Prioritize

Put each problem on two scales: how much solving it would help, and how hard it is.

Picture: Impact and effort. Start top left. Be suspicious of anything exciting that lands bottom right.

> **Designer's note:** "Put requests on an impact and effort grid. Ship high impact, low effort first; park the rest."

Then pick **three** problems at most for this round. Write down what you *won't* do. That list saves projects.

#### Generate more than one idea

> **Designer's note:** "Your first idea is rarely the best one."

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

Picture: Information architecture, drawn from the Gmail case. The same seven emails, first as one flat list, then in groups the reader already thinks in.

#### Navigation

- Three to five main destinations suit a bottom bar on phones.
- Name them by content (*Orders*), not by cleverness (*Hub*).
- Show where you are.
- Hidden menus save space but are used less. Nielsen Norman Group found that hiding navigation cuts how often people discover it, and hurts more on desktop. Keep the important things visible.

#### User flows

A **user flow** is a map of steps to a goal. Draw the present one, then the new one. Count steps, decisions and typing.

Picture: An improved user flow. The saving comes from removing forced decisions, not from faster screens.

Include the unhappy paths: wrong password, sold out, no signal, changed mind. A good list for testing a prototype: "wrong password, empty list, slow loading, a very long name."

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

**Tools:** Figma with styles, variables, auto layout and components. Set these up early. "Build with variants, auto layout and properties, and name components by job, like Button primary."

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
- **Read-aloud test.** Read the screen aloud. This catches wrong content (remember Monzo).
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

> **Designer's note:** "Make it pop: usually more contrast or one clear focal point." "Bigger logo: often a wish for more brand presence."

Feedback names a feeling, and often comes with a bad solution. Thank them for the feeling and investigate it. Ask, "What would that help with?"

> **Think like a designer:** Which feeling is this person describing, and what on the screen causes it?

Also prepare "one good question for the client because a design review should be a conversation," and end "by agreeing on next steps and who owns them."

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
**Example.** The Outlook redesign uses Instrument Sans within Microsoft's Fluent 2, which gives it freshness without breaking the system.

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
- **Line length:** 45 to 75 characters. Reddit's redesigned title uses a shorter line "so it reads in one glance."
- **Letter spacing:** tighten large headings slightly, leave body text alone, and open up small capitals a little.
- **Alignment:** left for reading. Center only for short lines. Numbers in columns align right.

#### Text hierarchy

You have five tools: size, weight, color, position and space. **Change one or two at a time.** Bigger *and* bolder *and* colored *and* capitals is shouting.

The two-tone trick, seen in about nine of the redesigns: the main phrase dark, the detail in grey beneath. It works. Keep the grey dark enough to read.

Picture: Text hierarchy on a real title. The same bottle, before and after. Two tones let you stop reading early.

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

If blue means "tap here", blue text that can't be tapped is a lie. In the Spotify redesign, green belongs to Play. In the Maps page, blue belongs to Directions. Audit by listing everything in your primary color and asking whether each is an action.

Picture: What the colors actually do. Each bar shows the main colors of one screen, sized by the area they cover. Photos count too.

#### Contrast

**What it is.** The difference in lightness between text and background, written like 4.5:1. **Minimums (WCAG AA):** 4.5:1 for normal text, 3:1 for large text, 3:1 for icons and control borders.

Picture: Three greys on white. The first looks refined and fails many readers. Text in the picture: Delivered on Friday / 2.1:1 / Fails / Delivered on Friday / 3.5:1 / Large text only / Delivered on Friday / 5.6:1 / Passes

**Text on photos:** add a dark gradient or a solid panel, and test with the brightest photo you can find. DoorDash's move to a white sheet solves it completely.

Picture: Contrast measured on three redesigned screens. Normal text needs 4.5:1. Large text and icons need 3:1. Video compression makes these figures approximate.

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

Picture: Spacing you can read. Distance says which facts belong together.

#### Margin and padding

**Padding** is space inside a box. **Margin** is space outside it. Phone screens usually have 16 to 24 px at the sides. Cards have 12 to 20 px inside. Keep an element's padding equal to or bigger than the gaps within it.

#### Grids and alignment

A **grid** is a set of invisible columns that things line up to. Phones often use 4 columns, desktops 12. **Why:** aligned edges give the eye fewer lines to follow. **Fix:** draw a vertical line down every left edge you have. If you count seven, get it to two or three.

Picture: Alignment across cards. Lime marks the price information that is visible on each card.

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
**Real example:** Expedia's "Select a room", pinned beside its total.
**Fix a weak one:** raise contrast, rewrite the label, quiet its neighbors.

Picture: Three places for the main action, all from the redesigns.

Picture: Two bars that put a fact beside the action.

#### Cards

**What:** a container for one object. **Use** when items are separate, mixed in content and tappable. **Don't** when a simple list does the job, or for text to read in sequence.
**Mistakes:** cards inside cards; everything a card; border *and* shadow *and* tinted background.
**Best practice:** one main tap target, with the same facts in the same place on each card.
**Fix:** remove the borders and let space do the grouping. Bring back only the containers you miss.

Picture: The same deals as loose text and as cards.

#### Input fields

Picture: Labels stay visible, help comes before the mistake, and errors say how to recover. Text in the picture: Hard to use / Password / •••• / Invalid input / Helpful / Password / At least 10 characters / garden7 / ✕ 3 more characters needed

**Use** for information you can't get any other way. **Don't** ask for something you know or don't need.
**Mistakes:** the label only inside the box (it vanishes when you type); errors shown while someone's still typing; one giant error at the top.
**Best practice:** label above, right keyboard for the content, format accepted loosely ("0207 123" or "0207123"), error beneath the field when they leave it.
**Real example:** Outlook flags an undeliverable address "the moment you type it, not after the email bounces."

Picture: One recipient field, two ways to show who will get the email.

#### Navigation bars

**What:** the main destinations, always visible. **Use** for 3 to 5 equal places. **Don't** use for actions, or for things people visit once a year.
**Mistakes:** icons without labels; six or more items; a weak active state.
**Best practice:** icon + word, clear active state, never moves.
**On floating bars:** the pill shape is popular, and in about half of the phone redesigns. It gives back a little space, but content shows around and behind it. Make it solid enough to read, and add bottom padding so the last item isn't covered.

#### Tabs

**What:** switch between views of the same thing. **Use** for 2 to 5 parallel sections. **Don't** use for steps in order, or when people must compare two tabs.
**Mistake:** hiding vital content in tab three. **Best practice:** short names, pinned when the content is long, remember the last one chosen.
**Fix:** if everyone opens the same second tab, its content belongs on the first.

Picture: Tabs on Google Maps. A filled pill replaces a thin underline.

#### Modals

**What:** a window on top that blocks everything else. **Use** for a decision that must be made now, such as confirming a deletion. **Don't** use for newsletters, long forms or good news.
**Mistakes:** no visible way out; "Are you sure?" with *Yes* and *No*.
**Best practice:** the title is the question, the buttons are the answers: "Delete 3 photos?" *Delete* / *Keep*. Better still, delete at once and offer Undo.

#### Dropdowns

**What:** a list hidden until tapped. **Use** for 6 to 15 familiar options, like countries by letter with search. **Don't** use for 2 to 5 options. Show them.
**Real example:** Amazon's "Quantity: 1" dropdown became a − 1 + stepper. One tap in place of three.
**Fix:** few options? Use chips or radio buttons. Many? Add search.

Picture: Choosing a quantity. For a small number, plus and minus beat a list.

#### Bottom sheets

**What:** a panel that slides up on a phone. **Use** for options and details related to what's behind it. **Don't** stack several, or put long, important forms in one.
**Best practice:** a handle and a close button; swipe down to close; warn before losing typed text.

#### Search bars

**Use** when there's more content than people can browse. **Mistakes:** a tiny icon when search is the main task; an empty results page.
**Best practice:** recent and popular searches before typing, suggestions while typing, tolerance for spelling mistakes, the query kept after searching. Say what can be searched: "Search recipes and ingredients."

Picture: Search on Etsy, before and after.

#### Filters

**What:** ways to narrow a list. **Best practice:** the 3 to 5 most used visible as chips, the rest behind one button. Show the number of results and what's active, with one tap to clear.
**Mistake:** filters that lead to zero results. Show counts, or disable with a reason.
**Real example:** Expedia: one dark Filters chip, "then the ones people use most."

Picture: Filters on Expedia, before and after.

#### Tables

**What:** rows and columns for comparing exact values. **Use** when people compare across rows. **Don't** squeeze eight columns onto a phone.
**Best practice:** text left, numbers right with equal-width digits; light horizontal lines only; a fixed header; the most important column first; sorting.
**On phones:** turn each row into a small card, or show two columns and open the rest.
**Fix:** remove the vertical lines and zebra stripes, align the numbers, and it will look twice as good.

#### Empty, loading and error states

Picture: The three states people forget. Each one says what's going on and what to do next. Text in the picture: Empty / Saved recipes / Nothing saved yet / Tap the bookmark on any recipe to keep it here. / Find something for tonight / Loading / Saved recipes / Error / Saved recipes / You're offline / Your recipes are safe. We'll load them when you reconnect. / Try again

**Empty.** Explain what will appear and offer one first step. "Good ones explain the screen and give one clear first action."
**Loading.** Under about a second, a subtle hint is enough. Longer, use a **skeleton** (grey shapes of the coming content). Much longer, show progress and let people leave.
**Error.** What happened, why, what now. A good rule for writing one: "it says what happened, why, and what to do next, in under 12 words."
**Never** blame ("Invalid input"), and never lose what someone typed.

### UX patterns

A **pattern** is a proven way to handle a common situation.

#### Onboarding

**Goal:** the first moment of real value, quickly. **Do:** let people try before signing up. In Duolingo, you finish part of a lesson first, and the app asks for an account once you have something to save. "List every step before the first moment of value. Anything that isn't needed for that moment, including the account, can move after it."
**Exception:** "ask for sign up early when the value really needs an account, like syncing or payments."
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

Picture: Progress as feedback: how far, and how much is left.

#### Notifications

Each must be **timely, personal and useful**. Let people choose types, not just on or off. Group them. The best notification can be acted on without opening the app.

#### Profiles

Two visitors use the same page: the owner (edit, check) and others (who is this?). Decide what each sees. Put identity first, then activity, then settings elsewhere.

Picture: Who is this? The answer is easier to find when photo, name and numbers share one place.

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

Pinterest's canvas makes a fair case on 1, 2 and 4. Number 3 is where it needs testing, and the redesign sensibly keeps a switch in the corner.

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

- [ ] The balance is unmistakable, and is the balance (remember Monzo)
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

**Why.** The button itself names the audience, "Post to 1,240 neighbors", so the check happens where the finger is. This is the same thinking as Outlook showing the sending account under the title. Post types bring useful prompts. The phone number warning is friction in the right place.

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

**Then a constraint series.** Redesign the same screen three times: without removing any feature (as in the Reddit study), changing only words, and changing only order.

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
| MVP | Minimum viable product. "The smallest thing that solves the main problem well" |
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
