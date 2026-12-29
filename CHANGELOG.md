# NOAVA changelog

Version format follows Semantic Versioning: MAJOR.MINOR.PATCH.

## Unreleased

## [2.14.0] - 2026-12-29

Upgrade: **2.13.0 -> 2.14.0**.

- Expand keyboard commands and Persian search, index project tasks and members, add portfolio filters and next actions, 28-day routine maps and finance due filters.

- Add interactive activity trends, daily CSV, review summaries, period-specific drafts, searchable history and confirmed-only review saves.

- Simplify Persian navigation and shared typography, add touch navigation, a month/day agenda, compact calendar tools, collapsible task details and adaptive project, routine and summary layouts.
- Add preview-only event capture from Persian text and supported Google Calendar links. Optional Avesta image/text/public web extraction is restricted to the loopback demo and requires server-side configuration. Keep confirmation in the calendar editor.

- Avoid loading the full cross-module graph for calendar/routine calls; use calendar-only metadata reads and routine metadata-only requests for create/edit forms.
- Add owner-scoped preview/apply cleanup for orphaned calendar metadata and attachments only, plus targeted cleanup after successful physical deletion. Retain completed/archived records, active metadata, histories and unknown metadata namespaces.
- Replace per-record legacy/canonical synchronization with bounded set-based SQL for areas, metadata, projects, goals, routines/logs, resources and meetings. Skip unchanged writes, preserve ownership and existing metadata, and remove quadratic project/task scans.
- Submit overdue Done/Not Done/Delete as one atomic, owner-scoped batch request with set-based PostgreSQL writes and transaction rollback instead of per-item HTTP requests. Keep all selections on failure.
- Preload Vazirmatn and B Titr before revealing the interface, with Vazirmatn as the primary font.

## [2.13.0] - 2026-11-25

Upgrade: **2.12.0 -> 2.13.0**. Compatible routine period/category views, a shared Tehran clock and selected-only overdue batch review. Existing database records and reading history are preserved.

- Add select-all/clear-all and selected-only Done, Not Done and Delete actions to overdue review, with indeterminate selection, counts, ordered per-occurrence writes, single delete confirmation, progress and per-item failure retention.
- Show a compact, responsive top-left Tehran clock with Persian date, weekday and live 24-hour time, separate from the selected planning date.
- Move book reading under Routine navigation, add category-filtered Reading and Exercise routine views with all five period modes, and expose both types in routine forms with category-specific creation defaults and draft scopes. Preserve reading books, sessions, timers and reminders.
- Use real routine categories (General, Spiritual and discovered custom types) in routine create/edit forms, persist category changes across canonical views, and hide the unrelated task-status field only in routine forms.
- Visually group routine columns by day, week and Persian season, with continuous period borders, month dividers, labeled group headings and preserved green current-day highlighting.
- Add daily, Saturday-based weekly, Persian monthly, seasonal and yearly routine views with period navigation, real log totals, current-day highlighting, month drill-down, ISO-day check-in and remembered view preference.
- Highlight today's routine chart/matrix column with green edges and a distinct day heading, using the actual Tehran date and updating on midnight rollover; leave other months unmarked.
- Fix routine matrix editing when the legacy dashboard cache is absent or stale: resolve the canonical routine, preserve its description and save through the habits API instead of the generic modules API.

## [2.12.0] - 2026-11-16

Upgrade: **2.11.1 -> 2.12.0**. Compatible task outcome tracking, direct item editing and task performance reports.

- Apply locally hosted B Titr across all pages, dialogs, controls and chart labels, retaining Vazirmatn as a fallback.

- Add task outcome trends by deadline, on-time delivery percentage, creation-to-completion duration trends, and searchable/filterable per-task results with missed-attempt history. Calculate from stored dates only and respect selected records.
- Add explicit Not Done results for overdue scheduled executions, persisted per recurring occurrence and included in selectable calendar statistics by planned date. Retain records, suppress resolved review/reminder entries and allow correction.
- Open only the selected item's edit form from calendar edit buttons, timeline entries and academic calendar items, with owner-scoped direct lookup and explicit series-edit messaging for recurring programs.

## [2.11.1] - 2026-11-15

Upgrade: **2.11.0 -> 2.11.1**. Site-wide Lateef typography and removal of retired health/area tools and their navigation. Stored records and calendar events are preserved.

- Apply locally hosted Lateef regular/bold consistently across all pages, dialogs, forms, navigation and chart labels, with licensed fallback fonts retained.
- Remove the area/responsibility management panel and its Workspace shortcut and Dashboard overview. Remove Health dashboard modules/search navigation and retired lazy-loader aliases together with the health/checkup panel; preserve database records and existing calendar entries.
- Remove the entire Health Monitoring and Checkup panel from Routines, including its nested checkup forms and lazy loader entry; retain existing records and calendar events.

## [2.11.0] - 2026-11-14

Upgrade: **2.10.0 -> 2.11.0**. Clear person dossiers, unified financial commitments and simpler navigation. Existing stored records are preserved; local/test data is excluded.

- Include open outgoing commitments as well as debts in the outstanding payable amount; exclude receivables and settled/cancelled rows. Match the displayed sum to the currently visible obligation list and explain principal versus installment amounts.

- Put open financial obligations first by due date (undated last), then cancelled entries, then green settled rows ordered by settlement time so newly paid items move to the bottom.
- Align financial obligation counters with the combined commitment/debt list and selected-date basis, exclude settled/cancelled obligations, label monthly/global/day scopes explicitly and refresh Finance after financial mutations. Preserve all stored financial records.

- Update without a version change: place each person's identity, contact information, projects/tasks and commitments side by side in a single row. Show desktop previews and open each full section through a scoped dialog; use compact section buttons on narrow screens and preserve all actions and record ownership.
- Let the Item Bank search/filter toolbar scroll normally with the page on desktop and mobile instead of sticking to the viewport.
- Use blue person headers/frames, teal information headings, purple project headings and amber commitment headings; keep each heading's fill and border identical with readable light/dark text.
- Show every person in a separate stacked dossier with a strong neutral outer frame, a clear name header and explicit information/contact, projects/tasks and commitments sections. Keep all related records inside their person card, with existing actions, search, filtering and responsive light/dark display.
- Combine existing commitments and debts in one full-width Financial Commitments list, preserving typed editing/settlement, installment details and commitment task/calendar links. Use one add form with payment/receipt or debt/installment type and a combined upcoming-due count; do not migrate or delete records.
- Remove the Accounts/Liquidity card from Finance and let the monthly budget occupy its row; preserve stored accounts and their transaction associations.
- Remove the Planning and Direction sidebar group, including Weekly Cycle/Plan and Goals entries, while preserving stored records and existing integrations.

## [2.10.0] - 2026-11-12

Upgrade: **2.9.0 -> 2.10.0**. Project pages, shared contacts, coastal theme and stable calendars. Existing production records are preserved; local/test data is excluded.

- Unify calendar/date navigation, numeric picker arrows and panel disclosures with the sidebar's framed chevron style; preserve direction, labels, hit areas and existing actions.
- Replace date/time picker text arrows with crisp SVG chevrons, add raised navigation/action styling and a distinct warm close button, and strengthen sidebar disclosure arrows without changing control geometry.
- Use a fixed six-week date-picker grid and equal-size day/month/year views with stable headers, numeric fields and action rows. Apply stable placement to time/Gregorian budget-month pickers and fixed monthly cells to the main and legacy calendars; preserve full event details on opening a day.
- Anchor the Persian date picker to a stable top position and reserve its scrollbar gutter so month-length changes only extend the lower edge. Keep initial date focus from scrolling the navigation out of view.
- Keep the collapsed sidebar brand and expand control in separate non-shrinking rows, replace the chevron with a clear panel icon, and preserve collapsed navigation state. Return safe, distinct startup codes for missing auth/database settings, database connection failures and schema initialization failures in Vercel.
- Apply a shared navy/turquoise/ice/orange palette inspired by the supplied reference across navigation, primary actions, forms, calendar, projects, relationships, reading, statistics and sign-in. Coordinate light/dark surfaces and browser/PWA branding without changing data or page layout.
- Add stronger indigo/cyan/rose person outlines, teal project sections, amber commitment sections and blue contact accents, with coordinated light and dark palettes.
- Widen Relationships to fill the content area, compact desktop avatars/buttons and spacing, and place person actions and chat links in one right-aligned toolbar while retaining mobile touch targets.
- Reorganize Relationships with a compact add-person disclosure, a quiet summary/filter strip, clear person headers and distinct assignment/commitment sections. Flatten repeated card borders, consolidate contact editing, remove duplicate displayed contact URLs and group secondary personal details.
- Open projects as dedicated pages with shareable URLs, browser back/forward and reload support. Keep task inspectors separate, reduce project typography and visual density, and move secondary details/report composition into disclosures while preserving drafts and connected project data.
- Stack person cards and project task/team/meeting records vertically, reduce panel widths and spacing, and retain readable text and mobile touch targets.
- Group each person's assigned tasks by project, show the same work in project team cards, and add distinct bordered sections for contacts, assignments and commitments. Add editable Eitaa/Bale/Telegram chat links shared by Relationships and project/task cards using existing stored person links. Remove the optional deadline control from new personal commitments without changing existing deadlines.
- Standardize window closing with accessible top-left cross icons across project inspectors, native dialogs, composers, modals and reading reminders; preserve existing close/cancel behavior and remove redundant footer close buttons.
## [2.9.0] - 2026-11-05

Upgrade: **2.8.0 -> 2.9.0**. Project teams and connected project workspaces. Database changes are additive; existing records are preserved and local/test records are excluded.

- Show tasks first beside project team members, with responsibilities, deadlines, notes and inline editing inside each person card; display meetings next with held-status checkboxes. Use compact responsive cards and accessible project action icons.
- Add account-scoped project membership, task assignees, actual progress and two-way allocation from Relationships. Support canonical nested subtasks with project and cycle validation, and show project selection in the shared creation form.
- Link courses, classes, resources, goals and events to project details; filter meetings by project ID and display zoned timestamps in Tehran time.
- Redesign Relationships with a top creation form, person details, assigned-work checklists, separate personal commitments, follow-up dates, Persian birthdays, tags, notes and validated links.
- Preserve tasks and people when unlinking project assignments; expose request errors without substituting demonstration data. Point the Relationships calendar action to Overview.

Validation: production build, QA and isolated browser checks for projects, team assignments, subtasks, relationships, reports and mobile layouts. Deployment and signed-in PostgreSQL data require separate runtime verification.

## [2.8.0] - 2026-11-02

- Add a Tasks shortcut under the comprehensive calendar, sharing the original task list and live count while retaining navigation at the clicked menu group. Published as a follow-up commit with version 2.8.0 unchanged, as requested.

Upgrade: **2.7.0 → 2.8.0**. Unifies task/calendar creation, adds similar-task suggestions and confirmation, improves numeric clock entry, and fixes mobile filters. Existing database records are preserved; local and test data are not included.

Validation: build and all 78 QA checks passed. Isolated browser checks passed for shared creation, numeric clock input, duplicate suggestions/confirmation, planning dates, calendar forms, headers and sign-in. Layout checks covered all 23 page sections at 320/390/768px and opened the saved-filter menu and meeting/goal/resource forms. These local tests do not verify the deployed PostgreSQL connection or signed-in production data.

- Unify task creation and calendar creation on the same calendar composer, defaulting to a task while retaining time, recurrence, links and similar-task checks. Make task and academic filters readable on phones and audit the navigation pages at mobile/tablet widths.

- Suggest existing account-owned tasks while entering a title, normalize Persian/Arabic spelling and digits, show status/deadline/project, and ask before creating a strongly similar task. Let users inspect/edit an existing task or deliberately create a separate one.

- Open Overview (calendar) as the home page. Use calendar task metadata for optional start/end times.
- Insert the clock colon automatically while typing Persian, Arabic or Latin digits, with a faint remaining-minute guide in time fields throughout the site.

## [2.7.0] - 2026-10-31

Upgrade: **2.6.0 → 2.7.0**. Adds reading and statistics, streamlines calendar/routine tools, and improves delivery performance. Database changes are additive; existing records are preserved and no local/test data is imported.

Validation: build and all 75 QA checks passed. Isolated browser checks passed for book pages/time ranges and notification actions, course/exam links, routine hit targets and layout, statistics filters, integrated health tools, bank pagination/editing, headers and authentication. Local memory-mode tests do not verify the online PostgreSQL connection or account data.

- Remove the extra health/religious calendar panels, move checkups into compact routine health tools, add course creation inside calendar forms, improve habit-table column sizing and sticky titles, and extend reading logs with page progress, manual duration/time ranges and book-specific notification actions.

- Optimize built HTML/JS/CSS without changing authored markup, load enhancement scripts in parallel with ordered deferred execution, self-host one licensed variable font, reuse the initial health request, reduce repeated badge/history requests, and coalesce per-account canonical database synchronization with mutation invalidation. Keep performance measurements separate from live database verification.
- Fix HTML being downloaded as a missing favicon, support precompressed static delivery, load critical shell styles before first paint, restore navigation state early and reserve dashboard date-control space to reduce layout shifts. Document measured before/after results in `docs/PERFORMANCE_REVIEW_FA.md`.

- Add Statistics and Trends with date ranges, multiple category/record selection, real creation and completion trends, current overdue counts, routine check-ins and reading charts. Track future task/project completion times and deadlines without fabricating dates for existing completed records.

- Add a user-scoped reading library with book status, daily goals, manual study logs, a persistent timer, daily browser reminders while the site is open, and real study totals. Store reading data separately from existing records; no sample books are seeded.

- Document the audit of all 16 command-center boxes, their data sources, stale/demo-data risks and proposed consolidation in `docs/DASHBOARD_BOX_REVIEW_FA.md`. No application or database changes in this audit.

## [2.6.0] - 2026-10-30

Upgrade: **2.5.0 → 2.6.0**. Includes the reviewed local navigation, header/date and saved-filter changes. No database migration or record deletion.

### Compact saved filters
- Replace the standalone Saved Views strip with a small Saved Filters menu beside the task filters. The empty state has no message or extra strip; the save action remains available inside the menu.
- Preserve existing saved filter records and API contracts. Give each preset a keyboard-accessible apply/delete button, close after applying/saving and keep the popup within the viewport.
- Validation: build and all 66 QA checks passed; isolated browser checks verified save persistence, applying/deleting presets, no empty message/strip, Escape focus, outside-click closing and desktop/mobile popup bounds without runtime exceptions.

### Contextual headers and dates
- Reduce the shared header to the page name and search. Move theme/version to Settings, retain account access in the sidebar and hide the duplicate global daily summary/actions.
- Keep compact date navigation only where it affects the displayed content. Place academic week controls inside the weekly panel; use existing controls for the calendar, timeline and habit matrix.
- Default Tasks, Meetings and Finance to all dates; keep an explicit opt-in day filter and show which scope is active.
- Keep dates in timeless-page forms independent of a previously selected planning day. Spiritual completion and review registration use today's Tehran date; clarify those dates in their views.
- Preserve database records and APIs. Included in this explicitly requested release.
- Validation: all 21 page/detail views passed shared-header and contextual-control checks at 1920, 3200, 1280 and 390px; the Persian date picker, theme toggle, task/day scopes, finance/meeting form proposals, calendar sync and academic week navigation passed browser checks. Build and all 66 QA checks passed. Shared header height is about 62px on desktop and 112px on mobile.

### Sidebar counters limited to Tasks
- Keep sidebar counters only on Tasks descendants: open tasks, waiting tasks, active projects, this week's meetings, active routines and spiritual routines. Other menu entries remain without counters.
- Refresh these counters from their existing APIs after navigation and data changes, without a periodic polling timer.
- Validation: build and all 66 QA checks passed; browser checks confirmed exactly six badges limited to Tasks, values matching API responses, functioning bank filters and desktop/mobile routine navigation without runtime exceptions.
- Move the Routines group under Tasks, keeping All Routines and Spiritual View together and retaining existing destinations and routine data.

### Routine navigation
- Move Spiritual View under the collapsible Routines heading, beside All Routines. Retain both destinations, routine counters, active-item highlighting and saved group state.
- Release prepared after the user explicitly requested the push; the project retains this requirement for future changes.
- Validation: build and all 66 QA checks passed; browser checks verified both routine links, active states, automatic expansion of parent groups and desktop/mobile navigation.

### Remove focus mode
- Remove the Focus sidebar item, standalone timer page and stop/resume dialog.
- Remove focus launch actions from the dashboard, suggested tasks, task table and command palette, along with the unused timer UI code and badge refresh.
- Redirect old Focus navigation to Today. Keep task creation/editing, recommendations and waiting/delegated workflows intact.
- Preserve existing execution history, database records and API compatibility; no database migration or data removal.
- Validation: production build and all 66 QA checks passed. Browser checks verified removed Focus UI/functions, old-route redirection, retained task submenu, dashboard updates, task form and desktop/mobile navigation without runtime exceptions.
- Outstanding: production deployment verification; signed-in production data verification is tracked separately from the push.

## [2.5.0] - 2026-10-30

### Integrated operations
- Production-data requirement: preserve existing database records and relationships; local demo/test data must never be imported or included in deployment. Recorded in AGENTS.md for subsequent releases.
- Remove the standalone Areas, Resources, Health and Religious Calendar pages. Keep their existing operations, records and API contracts in related views.
- Place area management in Projects, with a shortcut from Tasks; learning resources and project/task promotion in Academic; daily health metrics and routines in Habits; health appointments and religious occasions/preparation tasks in Unified Calendar.
- Redirect old links to the matching expandable tools in their new parent page. Load tools on demand, show retry on load failure and refresh visible tools after mutations.
- Move date proposals to their new hosts while preserving manually edited values.
- Failed migrated saves now keep their drafts and report errors instead of displaying unsaved preview records as successful writes.
- Validation: build and all 66 QA checks passed. An isolated browser run verified area creation/editing and task-filter references; resource-to-project/task links; failed-save drafts and load retry; health check-in and custom metrics; appointments and occasions in the shared calendar; preparation tasks; preserved manual dates; desktop/mobile layout without runtime exceptions. Existing academic-navigation and calendar-form browser checks passed.
- Outstanding: production deployment verification; included in the v2.5.0 release.

## [2.4.4] - 2026-10-30

### Sidebar cleanup
- Remove Health / Energy, Religious Calendar, Life Areas and Knowledge / Learning entries from the sidebar.
- Preserve existing records and page functionality used by other views.
- Validation: production build and all 66 QA checks passed.
- Outstanding: production deployment verification; included in the v2.5.0 release.

## [2.4.3] - 2026-10-30

### Task navigation
- Group the task list, waiting/delegated tasks, projects and meetings under a collapsible Tasks heading. Keep existing destinations and counters.
- Reveal all parent groups when navigating directly to a nested item.
- Validation: build and all 66 QA checks passed. Browser checks verified all four child destinations, click/keyboard toggling, active-page marking, expansion of both ancestor groups and desktop/mobile navigation.
- Outstanding: production deployment verification; included in the v2.5.0 release.

## [2.4.2] - 2026-10-30

### Simplified navigation
- Remove the standalone Archive and Control Center pages and sidebar entries. Keep Command Center as the main dashboard; the former Control Center duplicated its summaries and links.
- Remove the quick-capture sidebar entry, dashboard capture panel and shortcut. Related task-module add buttons now open the regular task form.
- Remove the obsolete Control Center assets and refresh hooks. Confirmed task changes update the retained dashboard; old Control Center and Archive navigation calls redirect to Dashboard and Resources.
- Preserve archived records and existing record archive actions. No storage or API changes.
- Validation: build and all 66 QA checks passed. Browser checks passed for removed sections, old-route redirects, live dashboard updates, regular task creation/editing with Enter, and desktop/mobile navigation without runtime exceptions.
- Outstanding: production deployment verification; included in the v2.5.0 release.

## [2.4.1] - 2026-10-30

### Calendar navigation
- Make the primary calendar heading a collapsible sidebar group containing Overview (the existing unified calendar) and Calendar / Timeline. Remove the timeline link from the daily group.
- Reuse existing keyboard controls, active-page highlighting, automatic expansion on navigation and saved group state.
- Validation: browser checks passed for heading-only toggling, both child links and active states, keyboard controls, persisted expansion after reload and mobile navigation. Production build and all 66 QA checks passed.
- Included in v2.5.0; production deployment verification is tracked separately.

## [2.4.0] - 2026-10-25

Upgrade: **2.3.0 → 2.4.0**, based on `3a4ebc6a19b24d3aac4acd285803146be5351d48`. Release commit: annotated tag `v2.4.0`.

### Project inspector sections
- Organize the project inspector into three matching boxes: details, meetings and reports. Keep related links inside the details box.
- Add an in-place Edit / Save / Cancel flow for project details; lifecycle and area use dropdowns, descriptions use text fields and dates keep the shared picker. Show calculated progress separately from editable fields.
- Save the canonical project response back into the details box and title without rebuilding meeting/report forms. Cancel discards only the details draft; failed saves retain the editor and show the error. Preserve existing report edits and meeting actions.
- Add an explicit cancel action to the new-meeting form. Prevent repeated details editors and cancellation during a pending save.

### Validation
- Project browser tests check all three boxes, lifecycle/area dropdowns, persisted detail changes, cancel without persistence, failed-save recovery and preserving the same report form/draft during detail save/cancel. Existing report, meeting/calendar, isolation and mobile tests passed.
- Keyboard regression, build and all 66 QA checks passed. No API/storage changes or migration.

## [2.3.0] - 2026-10-25

Upgrade: **2.2.0 → 2.3.0**, based on `2b1a29d45778f00bf69ea55181ba52d3295ecbaa`. Release commit: annotated tag `v2.3.0`.

### Unified page header
- Combine the breadcrumb/version, search, profile/theme/command actions, today's summary and contextual planning-date controls inside one shared header card, rather than three disconnected strips.
- Keep one planning-control instance per page in the shared header; show only the active page's controls. Preserve date scopes and selected date, previous/next-day actions, Today and the academic previous/next-week behavior.
- Move academic navigation from the weekly panel into the same shared header used by every page; keep its week range, filters and add controls in the schedule panel. This supersedes the navigation placement introduced in 2.2.0.
- Add responsive layout and dark-theme styling without nesting page content inside the header. Retain existing action handlers and daily summary updates.

### Validation
- Browser checks visit every page at 1920, 3200, 1280 and 390px, checking one visible matching date bar, shared tools/summary containment, page hierarchy and horizontal overflow. Inspect desktop/mobile screenshots.
- Academic navigation, planning-date scopes/defaults and NOAVA feature regressions passed; build and all 66 QA checks passed. No storage/API changes or data migration.

## [2.2.0] - 2026-10-25

Upgrade: **2.1.3 → 2.2.0**, based on `cd090ba8b8c735aef9bef70a5dc2f043cce3f752`. Release commit: annotated tag `v2.2.0`.

### Clearer date/time controls and academic planning
- Display all enhanced numeric date/time fields left to right: year/month/day and hour/minute. Picker columns follow the same order; Persian captions and surrounding forms remain RTL.
- Give time-picker buttons a visible “ساعت” label and sufficient width, including the calendar new-program form. Preserve numeric typing, wheel/spinner controls, validation and canonical storage values.
- Move the academic date navigator into the weekly schedule panel, next to its visible date range. Replace one-day arrows with labeled previous/next-week actions; retain direct date selection and Today.
- Group course/type filters and a dedicated new-program type selector with its add button. Collapse course management when courses exist, preserving course editing and drafts. Retain linked projects, calendar entries and upcoming deadlines.
- Reuse the existing date bar during renders and let the academic view own its date-change reload, avoiding duplicate bars and duplicate reload requests.

### Validation
- Browser checks cover weekly navigation, date jump/Today, repeated rendering, filters, new-program defaults, visible time-picker buttons, LTR input/picker geometry and desktop/mobile overflow.
- Date/time coverage, calendar-form, planning-date and NOAVA feature regressions passed. Build and all 66 QA checks passed. Existing Gregorian budget-month semantics are preserved; no data migration is needed.

## [2.1.3] - 2026-10-25

Upgrade: **2.1.2 → 2.1.3**, based on `a7289e3677a6ac9a08a187f6feda4fb9795e3cfc`. Release commit: annotated tag `v2.1.3`.

### Date and time coverage
- Audit the shared date/time controls across the active site, including hidden legacy composers and dynamically opened editors. Date-only, time-only and combined fields retain Persian numeric typing, focused wheel/arrow adjustment and their appropriate pickers.
- Add the missing month-only control for finance budgets: manual Persian/Latin digits, year/month spinner picker and focused wheel/arrow adjustment. Budget periods explicitly remain Gregorian YYYY-MM, preserving existing financial filtering and stored data.
- Enhance fields whose native date/time/month type is assigned after insertion, as well as newly inserted forms.
- Normalize enhanced fields during FormData serialization, keeping ISO dates, 24-hour times and Gregorian budget periods. Preserve repeated field names and disabled-fieldset behavior.

### Validation and limits
- Browser audit covers 51 existing date/time fields plus dynamic date/time/datetime/month controls, late type assignment, manual input, month rollover, read-only/unfocused wheel protection and canonical serialization.
- Calendar-form, finance, project-workspace and planning-date browser regressions passed. Build and all 66 QA checks passed.
- Descriptive timing such as “morning / after prayer / night” and numeric durations remain descriptive text or durations; they are not clock inputs. Historical budget periods remain Gregorian. Production deployment verification is separate from local tests.

## [2.1.2] - 2026-10-25

Upgrade: **2.1.1 → 2.1.2**, based on `6a0aa21948fc57c16929e993ef75f19b720eec1b`. Release commit: annotated tag `v2.1.2`.

### Performance and consistency
- Replace the overdue-review browser loop of one awaited POST per item with one `POST /api/calendar/carry-forward` for the complete selection. Keep all rows together while saving and close the review after confirmed batch success, with a count-based busy label.
- Validate the entire batch before writes. PostgreSQL uses one transaction, scoped/locked selected records, one set-based read/write per source and a single calendar-metadata patch. A task-only adapter test issues the same 8 statements for 1 and 500 tasks, replacing per-item canonical reloads and network round trips.
- Transfer tasks, projects, goals and events; preserve event duration/time, task fields, structured notes and separate-deadline offsets. Recurring series keep their original start/rule and move only selected occurrences.
- Reject missing/foreign/completed/future items without a partial transfer. Use canonical task/project/goal completion state so stale calendar flags do not reject a reopened record. Deduplicate identical entries and treat already-transferred items as unchanged on retry, including a response lost after commit.
- Keep selections and rows on failure; prevent repeated confirmation while pending. Unselected items are unchanged. Patch calendar metadata only, preserving other life-data sections. Local demo planning/commit also runs without partial mutation.
- The older single-item endpoint remains available. This replaces the sequential/partial group-transfer behavior documented for 2.0.0; no migration is needed. Package/UI/cache and changed asset URL synchronized to 2.1.2.

### Validation
- Backend tests cover all four sources, validation atomicity, transaction rollback, request schema, ownership, duplicate entries, idempotent retry, per-occurrence state and bounded query counts. PostgreSQL adapter uses a transactional query double, not a production write test.
- Browser uses 30 isolated local tasks: one request transfers the 25 selected tasks together, leaves five unchanged, retains selection after a whole-batch error, prevents double-click duplication and safely retries a response lost after commit.
- Build and all 66 QA checks passed, together with overdue-dialog, keyboard, calendar-form and page-layout browser regression checks. Production health/asset verification is separate from local functional tests.

## [2.1.1] - 2026-10-24

Upgrade: **2.1.0 → 2.1.1**, based on `a31ca0a484aa8f116099daef84ca524065c281cf`. Release commit: annotated tag `v2.1.1`.

### Fixed
- Replace scattered title-only Enter listeners and reliance on implicit browser submission with one capture-phase keyboard router. Enter/Numpad Enter in an editable single-line field explicitly calls the form's normal `requestSubmit` path.
- Cover general create/edit, finance, calendar, academic, inspector, project report/meeting and quick-capture forms. Existing meeting, goal, resource, schedule, spiritual/religious, people/commitments and health entry controls invoke their existing save button path and share pending guards with mouse saves.
- Consume handled Enter before stale global command-palette or inline quick-capture handlers can swallow or duplicate it. Retain required-field validation and failed-save recovery.
- Leave textareas, search controls, read-only/disabled fields, autocomplete selection, IME composition, modified Enter and date/time picker inputs to their own behavior. Ignore repeated keydown while a save is pending.
- Version new/changed scripts and synchronize package, visible version and service-worker cache to 2.1.1. No server API or data migration changes.

### Validation
- Real local task create/edit and dashboard quick capture save exactly once, including Enter keydown without a separate character event and held-key repeat. Existing textarea-newline, empty-title, failure recovery and composition tests pass.
- Keyboard dispatch probes cover general, finance, calendar, academic, task inspector, project report/meeting and 11 legacy entry points, including Numpad Enter and a stale command-palette shortcut. Probes intercept submit handlers without writing records; persistence checks use isolated local fixtures.
- Build and all 64 QA checks passed, together with keyboard persistence/dispatch, date-control, scheduling and page-layout browser regression checks. The previous Enter implementation did not provide uniform coverage across these entry points.

## [2.1.0] - 2026-10-24

Upgrade: **2.0.3 → 2.1.0**, based on `746c0a6fd5935473894e62f8dd66e576b4c1b372`. Release commit: annotated tag `v2.1.0` (`git rev-parse v2.1.0^{commit}`). Compatible UI features; API routes, ISO date/time payloads and stored data remain compatible.

### Improved scheduling form
- Show one primary program date. Start/end times appear only for timed programs; the last day appears only when a user explicitly selects a multi-day event. Non-event records keep a single date.
- Group recurrence with reminders. Explain the interval using the chosen unit (days/weeks/months/years), and show a plain-language summary beginning at the first occurrence.
- Choose one repetition ending mode: no end, a specific date, or a total count. Hidden controls are disabled and excluded from the recurrence payload. Earlier records with both conditions retain both via an explicit legacy mode, instead of silently losing a condition.
- Move a separate delivery deadline behind an opt-in setting. Distinguish program date, delivery deadline and recurrence ending; reminders clearly identify their reference time. Course/project links, attachments and notification settings are grouped separately.
- Preserve existing multi-day ranges, recurrence interval/end conditions, deadlines, priorities and drafts when editing. Hidden elements remain hidden despite grid/flex styling. Remove an old closed day-dialog node before immediately reopening it to avoid duplicate dialog IDs.

### Unified date/time input
- Persian date and 24-hour time fields accept manual Persian/Arabic/Latin digits, including compact `14050803` and `1330`, and normalize on blur while preserving ISO/HH:mm values for APIs.
- Focused inputs support mouse-wheel and Up/Down changes to the selected numeric segment. Unfocused, disabled/read-only fields and Ctrl/Meta wheel do not change values. Date month/year changes clamp the day to the destination month's length.
- Date and time pickers include editable numeric year/month/day or hour/minute controls with scroll and increase/decrease buttons. Existing calendar-grid selection remains available; invalid dates are rejected and parent forms remain open while choosing.
- Version the changed assets and synchronize package/UI/service-worker caches to `2.1.0`.

### Validation
- Dedicated browser coverage: visible date reduction, timed/multi-day toggles, compact Persian typing, real wheel/arrow interaction, manual and wheel picker controls, month-end clamping, recurring class persistence, opt-in deadline removal and old dual-condition/multi-day records.
- Regression checks passed for image/audio attachment previews, per-occurrence completion/reminders, planning dates, financial editing, project reports/meetings, keyboard submission and page hierarchy. Build and all 63 QA checks passed. Local demo fixtures only; no production account data modified by tests.

## [2.0.3] - 2026-10-24

Upgrade: **2.0.2 → 2.0.3**, based on `464fbc62718019468714388bc822fb3b23506311`. Release commit: annotated tag `v2.0.3` (`git rev-parse v2.0.3^{commit}`).

### Fixed
- The general add/edit dialog is now a native HTML form with a required title and an explicit submit button. Enter in a single-line title/input submits through the same save path as clicking Save; textarea Enter keeps its newline and Cancel does not submit.
- Prevent concurrent/duplicate saves, including repeated Enter during slow create or edit requests. Validation and failed-save recovery retain the entered text and draft.
- Title fields in the meeting, outcome and resource composers support Enter. Custom shortcuts exclude IME composition, auto-repeat and modified Enter; composer saves share a pending guard with button saves.
- Existing native forms (calendar, finance, inspector and project reports) retain their standard keyboard submission behavior.
- The changed JS asset URL and service-worker/package/UI versions are synchronized to 2.0.3. No backend API or stored-data changes.

### Validation
- Browser uses real keyboard events to create and edit a task, verifies one mutation on repeated Enter, rejects an empty title, checks textarea newline and failed-save recovery, and tests composer Enter/IME/modifier handling.
- Build/full QA, general NOAVA browser workflows and shell layout regression run before release.

## [2.0.2] - 2026-10-24

Upgrade: **2.0.1 → 2.0.2**, based on `2b686a7b4dd6e9c6eddc7383cef7a56ab5aca19b`. Release commit: annotated tag `v2.0.2`.

### Fixed
- Root cause of the user's screenshot: a duplicate opening `div.top-actions` left the topbar unclosed, nesting the day strip and every page inside its flex row. Removed the extra opening tag; all pages are direct children of `main` again. At 1920px the dashboard restores its 1600px width instead of being squeezed to roughly 517px beside the header.
- This markup regression was introduced in 2.0.0. The unrelated overdue-dialog fix in 2.0.1 did not address the reported layout failure.
- Synchronized visible/package/cache version to 2.0.2; no account data or APIs changed.

### Validation
- New mandatory shell-structure QA rejects the exact duplicate-container regression in source and built HTML.
- Browser geometry checks all page parents, absence of pages inside the topbar, dashboard width and header separation at 390, 1280, 1920 and 3200px (including the wide viewport associated with browser zoom-out).
- Visually inspected a 1920px screenshot of the corrected layout. Build, full QA, NOAVA workflows and overdue-dialog browser regression run before release.

## [2.0.1] - 2026-10-24

Upgrade: **2.0.0 → 2.0.1**, based on `5a660440b136cdb333ea53deba4d81f2eb8bcc94`. Release commit: annotated tag `v2.0.1` (`git rev-parse v2.0.1^{commit}`).

### Fixed
- Reproduced a blocking overdue-review layout with 100 rows: the only dismissal button was over 13,000px below the viewport. Added an always-visible close header and footer, with scrolling limited to the list, including narrow/short screens.
- Support real backdrop clicks and Escape, preserve inside clicks, and prevent dismissal while a write is pending.
- Capture the dialog instance in close handlers so a delayed close event cannot remove a newly reopened dialog.
- Automatic review does not interrupt a focused input. Session-storage errors cannot prevent dismissal.
- Version the changed JS/CSS asset URLs so an older service-worker cache cannot pair the new document with the old dialog code. Cache namespace synchronized to `noava-v2.0.1`.

### Validation and limits
- Dedicated browser regression checks 100 rows on desktop, mobile and landscape; visible controls, list scrolling, real close/backdrop clicks, inside clicks, rapid reopen, focus protection and zero data writes.
- Full build/QA and NOAVA browser regression run before release. No production account data was changed during diagnosis.
- This fixes a reproduced UI blocker. The user's unspecified production error has not been identified conclusively; authenticated production workflows require the failing screen/action to reproduce.

## [2.0.0] - 2026-10-24

Upgrade: **1.6.0 → 2.0.0**. Previous commit: `0a974cae181857f7431ee5bd7bd827ce5dd4010b`. The release commit is referenced by annotated tag [`v2.0.0`](https://github.com/Ali9832/schdule/releases/tag/v2.0.0); resolve locally with `git rev-parse v2.0.0^{commit}`. Author: `molibdengit`.

### Breaking change: monetary API unit
- All financial amounts now use **TOMAN**, including accounts, budgets, debts, installments, commitments and transactions. Finance API consumers must send toman instead of rial. Existing API paths are retained.
- Legacy snapshots without `finance.currency_unit: "TOMAN"` are divided by 10 on read without modifying the source. The next normal write persists converted amounts with the marker; subsequent reads/writes do not divide again. No startup-wide database rewrite/scan is performed. Signed balances and fractional toman are preserved.
- The major version reflects this API unit change. Package identity becomes `noava`; deployment URL and Git repository stay unchanged.

### Added and fixed
- NOAVA branding and «آوای نو» slogan, title, sidebar, PWA manifest and notification names; old storage keys and structured meeting prefixes remain compatible.
- Academic course registration/editing, course filters, Saturday–Friday timetable, exams, quizzes, homework, study and course projects, sharing existing calendar/tasks/projects and recurrence. Server checks course/project ownership.
- Sidebar and top avatar open the account page with the signed-in user's identity.
- Real backdrop clicks close the day dialog; inside clicks and drags originating inside do not.
- Account-scoped local drafts for calendar, finance, general forms, inspector edits, project reports/meetings, meeting/outcome/resource composers and quick capture. Drafts survive accidental close/reload, expire after 30 days and clear after successful save, explicit discard or logout. Passwords and file contents are excluded.
- Task checkboxes/status changes strike through and dim completed records, move them to the bottom and guard pending writes. Server pagination sorts done tasks last; calendar completion appears immediately and follows the same ordering.
- Daily overdue review supports completion/deletion, selection and explicit carry-forward. Recurring items move one occurrence while preserving the series and future state.
- Service-worker namespace `noava-v2.0.0` clears previous app caches.

### Validation
- Build passed; 61 QA checks passed; all 13 local smoke endpoints returned 200. Financial conversion/formatting and academic/overdue API tests passed.
- Browser coverage: branding/profile, draft reload/discard/account isolation, grouped toman entry, real backdrop clicks, academic recurrence/project links, completion order and mobile layout.
- Regression checks: project reports/meetings, Today actions, financial settlement/balances, routine hit targets and confirmed-write performance. Final results are recorded in `IMPLEMENTATION_REPORT_FA.md`.

### Limits and remaining work
- Drafts belong to the current browser; no cross-device synchronization. Unsaved file/audio selections must be selected again after reload. Closed-site push reminders remain outside this release.
- Automatic overdue review covers the previous 730 days. Older items remain in original views. Group transfers are sequential: successful transfers stay committed if a later request fails; only unprocessed rows remain to retry.
- Production account workflows require authentication. Deployment health checks confirm version/commit/storage, not a production write test.

## [1.6.0] - 2026-10-23

### Added
- Two dedicated boxes in project details: linked meetings and dated project reports, preserving existing project fields and links.
- Create project meetings directly in the inspector; they share the existing calendar/meetings records, support explicit held/scheduled status and link to full meeting editing.
- Persist project reports in a separate user-owned PostgreSQL table with local snapshot support; reports are editable and include optimistic version conflict protection.
- Include project reports in the existing local-to-PostgreSQL import plan; deleting a project cascades its report history in both storage modes.
- Reports are visible both in project history and the Reports page, with edit actions returning to the correct project.
- Idempotent schema migration 018, user/project isolation tests, input validation and immediate confirmed report updates without full-application reloads.
- Past meeting dates are not treated as proof that a meeting was held. Report lists show the latest 100 entries; unsaved report drafts survive inspector reopening within the same browser session only.

## [1.5.0] - 2026-10-23

### Added
- Today-view task cards have completion checkboxes, edit actions and confirmed deletion in the requested fourth card under `#todayPageBody`.
- Completed tasks are struck through, visually muted and stably moved behind open tasks; unchecking reopens a task.
- Responsive accessible controls, immediate pending completion feedback, duplicate-action protection and failure rollback without application-wide reloads.

## [1.4.2] - 2026-10-23

### Fixed
- Render confirmed task creation/edit/delete responses into shared local views immediately instead of waiting for application-wide reloads.
- Remove repeated bootstrap/modules downloads, unchanged-reference invalidation and duplicate task-page loads from the save path.
- Defer and debounce visible-view reconciliation and menu counts; remove startup preloading of hidden legacy analytics.
- Shorten inspector saves by refreshing the selected record rather than the entire canonical bootstrap and dashboard first.
- Keep failed-save drafts, prevent double submission, and reject stale in-flight task/dashboard snapshots after a confirmed mutation.
- Local controlled benchmark with 150 ms added per request: task creation fell from 1,215 ms (1 write + 8 reads before completion) to 165–172 ms (1 write before completion). These are not production latency measurements.
- Includes the previously prepared routine-cell fix below; v1.4.1 was not published separately. See `docs/PERFORMANCE_FA.md` for reproduction and remaining production checks.

## [1.4.1] - 2026-10-23 (prepared; included in 1.4.2)

### Fixed
- Make the entire routine day cell a native checkbox label, including its centre and padding, without duplicate toggle handlers.
- Consistent checkbox sizing, touch targets, keyboard focus and accessible routine/day labels.
- Fix routine-column sizing and remove its horizontal sticky overlay so it cannot cover day controls after RTL scrolling; column headers remain vertically sticky.

## [1.4.0] - 2026-10-23

### Added
- Shared Persian planning-date bar on every page, defaulting to today's Tehran date, with day navigation, a date picker and return-to-today.
- Automatic Tehran midnight rollover when following today; manually selected dates remain unchanged. Reminders still use the real clock.
- Day filters for task lists, daily views, meeting lists and finance transactions/deadlines; retain undated items and provide an all-days switch.
- Date-aware dashboard queries and cache keys, calendar/timeline anchors and habit-matrix month selection.
- Editable date proposals for new tasks, projects, finance records, meetings, religious events and health forms without changing dates of existing records.
- Finance month summaries follow the selected month; selected-day transaction filtering occurs before pagination. Account balances remain current, not historical snapshots.
- Regression coverage for date validation, midnight rollover, day filtering, defaults, existing-record dates and mobile layouts. Permanent lists and non-daily module summaries retain their existing scope.

## [1.3.0] - 2026-10-23

### Added
- Dedicated add/edit forms inside every finance box: accounts, monthly budgets, commitments, debts and transactions.
- Visible paid/received history, pending transaction confirmation and explicit full-debt/commitment settlement.
- Optional linked settlement transactions with account balance updates; status-only settlement for previously recorded payments.
- Idempotent settlements, validated user-scoped writes, safe balance correction when editing transactions and locked settled financial fields.
- Finance API regression tests; settlement records do not initiate bank transfers. Installment-by-installment payment tracking is not included.

## [1.2.0] - 2026-10-23

### Added
- Independent due date/time, reminders, priority and daily/weekly/Persian-monthly/Persian-yearly recurrence for every unified calendar kind.
- Recurrence interval, optional end date/count, per-occurrence completion and deletion, and explicit series-wide editing.
- In-app reminders and opt-in browser notifications while the site is open; no closed-site push delivery is configured.
- Private image/audio attachments stored separately in PostgreSQL (up to 5 per item, 2 MiB each), authenticated preview/download/removal, plus local snapshot support.
- Idempotent calendar attachment schema migration and validation of file types, contents and size.

## [1.1.2] - 2026-10-23

### Fixed
- Applied startup performance changes to the current Molibden application, preserving the reviewed 65 categories, 10 domains, authentication and Persian calendar.
- Load the full bank only when the items page opens. Deduplicate simultaneous initialization requests.
- Render category rows on expansion, 50 at a time; search all items including unrendered rows, with topic and review filters preserved.
- Defer hidden-view API preloads and hidden-view navigation counter requests; share the compact dashboard cache.
- Serve cached public assets immediately and refresh them in the background; keep API responses outside the service worker cache.

## [1.1.1] - 2026-10-23

### Fixed
- Restored the Molibden 1.1 application from b9b7f64 after the accidental replacement with the older NOVA ZIP (restoration commit: 47d7a25).
- Restored Persian calendar, account authentication, responsive UI, Vercel integration, and the reviewed bank of 3,248 items in 65 categories across 10 domains.

### Changed
- Unified application and API version numbers using package.json.
- Displayed the version in the page header and exposed version and deployment commit through /api/health and /api/release.
- Added QA checks for matching package, lockfile, UI, changelog and service worker versions.

### At this release
- Startup performance changes had not yet been reapplied to Molibden; completed in 1.1.2.

## [1.1.0]

- Existing Molibden baseline at b9b7f64: calendar, authentication, reviewed categories and PostgreSQL configuration.
