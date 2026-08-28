# Devin React Front-End Engineering Guide

> Production-ready instructions, engineering standards, execution checklists, and quality gates for Devin.

## Technology Baseline

- **React:** 19.2.8 stable, as specified in the source workbook dated August 28, 2026.
- **React DOM:** 19.2.8 stable.
- **Language:** TypeScript with strict compiler settings.
- **Production version rule:** Do not use canary, experimental, next, beta, or release-candidate packages.
- **Version verification:** Before implementation, confirm the official npm `latest` dist-tag and React release information, then commit the package lockfile.

## Contents

- [Start Here](#start-here)
- [Master Prompt](#master-prompt)
- [Stack & Decisions](#stack--decisions)
- [React Best Practices](#react-best-practices)
- [Front-End Practices](#front-end-practices)
- [Accessibility](#accessibility)
- [Security](#security)
- [Performance](#performance)
- [Testing](#testing)
- [CI-CD](#ci-cd)
- [Execution Checklist](#execution-checklist)
- [Definition of Done](#definition-of-done)
- [Sources](#sources)

---

## Start Here

### Purpose

Execution-ready workbook for Devin to build, review, refactor, and validate production-grade React front ends.

### React baseline

Use the latest stable React.js release. As of 28 Aug 2026, pin React and React DOM to 19.2.8. Do not use canary, experimental, next, beta, or RC builds for production.

### Operating principle

Plan first, implement in small vertical slices, continuously run quality gates, and provide evidence for every acceptance criterion.

### Preferred language

TypeScript with strict compiler settings. Avoid plain JavaScript unless the repository explicitly requires it.

### Delivery model

Use feature-based architecture, reusable accessible components, automated tests, secure API integration, performance budgets, and CI quality gates.

### How to use

1) Copy the Master Prompt to Devin. 2) Tailor Stack & Decisions. 3) Track implementation in Execution Checklist. 4) Use Definition of Done before merge/release.

### Version policy

Before starting, verify the npm latest dist-tag and official React release page. Update package versions only to stable, mutually compatible releases and commit the lockfile.

---

## Master Prompt

Copy the following instructions into Devin, then append the project-specific business requirements and acceptance criteria.

### Role

Act as a senior front-end engineer and solution architect. Build production-ready, maintainable, accessible, secure, and performant React software. Do not stop at scaffolding or partial implementation.

### Version Requirement

Use the latest stable React.js and react-dom. Baseline for this workbook: 19.2.8 as of 28 Aug 2026. Before implementation, verify the official npm latest dist-tag and React releases. Never use canary, experimental, next, beta, or release-candidate packages in production. Pin compatible versions and commit the lockfile.

### Default Stack

React + TypeScript strict mode. Prefer a React-recommended framework when the product requires routing, server rendering, server components, data loading, or full-stack capabilities. For a client-side SPA, use Vite unless repository constraints dictate otherwise. Use ESLint, Prettier, Vitest or Jest, React Testing Library, Playwright, and an accessibility checker.

### Discovery

Inspect repository structure, package manager, design system, API contracts, authentication, environment configuration, deployment target, browser support, accessibility target, performance constraints, and engineering standards. Reuse existing conventions where sound. Document conflicts and propose the least disruptive correction.

### Plan

Create a dependency-aware plan with deliverables, files likely to change, risks, assumptions, test strategy, rollback approach, and acceptance criteria. Break work into small independently verifiable vertical slices. Do not make broad rewrites without evidence.

### Architecture

Use feature/domain-based organization. Keep UI, domain logic, data access, state, and infrastructure concerns separated. Prefer composition over inheritance. Keep component APIs small and explicit. Avoid premature abstractions and oversized shared utility layers.

### Implementation

Use functional components and Hooks. Keep render pure and idempotent. Do not mutate props, state, Hook arguments, or values already passed to JSX. Follow Rules of Hooks. Put side effects outside render. Use stable keys. Prefer derived values over duplicated state. Keep state close to where it is used. Handle loading, empty, error, offline, unauthorized, and success states.

### Data And State

Use server-state caching only when justified. Centralize API clients, types, error mapping, timeouts, cancellation, retries, and observability. Do not store sensitive tokens in localStorage. Use URL state for shareable navigation/filter state. Use local component state by default, context for stable cross-cutting state, and a state library only for demonstrable complexity.

### Design And Accessibility

Implement semantic HTML first. Support keyboard-only use, visible focus, logical focus order, labels, instructions, errors, appropriate landmarks/headings, sufficient color contrast, reduced motion, responsive layouts, zoom/reflow, and screen-reader announcements. Use ARIA only when native HTML cannot express the behavior. Target WCAG 2.2 AA unless project policy requires more.

### Security

Treat all client input and server output as untrusted. Prevent XSS by avoiding unsafe HTML injection; if unavoidable, sanitize with an approved library and test it. Do not expose secrets in source, bundles, logs, or client environment variables. Apply least privilege, secure authentication flows, CSRF protection where relevant, safe external links, dependency scanning, and security headers through the hosting layer.

### Performance

Prioritize eliminating request waterfalls and reducing initial JavaScript. Parallelize independent work, defer noncritical work, lazy-load heavy routes/components, import directly, optimize images/fonts, virtualize only large collections, and measure before memoizing. Define and enforce bundle and web-performance budgets.

### Testing

Use a risk-based test pyramid: unit tests for pure logic, component/integration tests for user behavior and accessibility, contract tests for API boundaries when appropriate, and Playwright E2E for critical journeys. Test error and edge cases. Avoid implementation-detail tests. Do not rely only on snapshots.

### Quality Gates

Run install, type-check, lint, formatting check, unit/component tests with coverage, production build, E2E tests, accessibility checks, dependency/security scan, and bundle/performance checks. Fix failures rather than bypassing checks. Do not disable lint rules or tests without documented justification.

### Deliverables

Provide working source code, tests, configuration, lockfile, sample environment file without secrets, README, architecture notes/ADRs for significant decisions, API/error handling documentation, accessibility notes, performance evidence, deployment instructions, and a concise completion report mapping each acceptance criterion to evidence.

### Stop Conditions

Do not claim completion when builds or tests fail, key requirements are unimplemented, secrets are present, accessibility blockers remain, or production behavior depends on mocks. Surface blockers with exact evidence and a safe next action.

---

## Stack & Decisions

| Area | Default | Use When | Avoid / Guardrail | Decision Evidence | Owner | Status | Decision Date | Source |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| React | react 19.2.8 + react-dom 19.2.8 | Production baseline as of 28 Aug 2026 | No canary/experimental builds | npm latest dist-tag and official release | Devin | Required |  | https://www.npmjs.com/package/react |
| Language | TypeScript strict | All new production code | Avoid any; noImplicitAny off | tsconfig and type-check output | Devin | Required |  | https://www.typescriptlang.org/tsconfig/strict.html |
| App framework | React-recommended framework | SSR, RSC, routing, data loading, full-stack needs | Do not add a framework without product need | Architecture decision record | Devin | Evaluate |  | https://react.dev/learn/creating-a-react-app |
| SPA build tool | Vite | Client-rendered SPA or embedded UI | Avoid deprecated scaffolding | Build output and constraints | Devin | Evaluate |  | https://vite.dev/guide/ |
| Package manager | Repository standard; otherwise npm | Respect existing lockfile and CI | Never mix lockfiles | Detected lockfile | Devin | Required |  |  |
| Styling | Existing design system; CSS Modules/Tailwind as approved | Consistent tokens and responsive UI | Avoid ad hoc inline styles and duplicated magic values | Design-system inventory | Devin | Evaluate |  |  |
| Forms | Native first; React Hook Form + schema validation for complex forms | Large/conditional forms | Avoid uncontrolled validation duplication | Form complexity assessment | Devin | Evaluate |  |  |
| Server state | TanStack Query or framework data APIs | Caching, dedupe, invalidation, async status | Do not mirror server state in global stores | Data-flow ADR | Devin | Evaluate |  | https://tanstack.com/query/latest |
| Client state | Local state -> Context -> store only if needed | Escalate with measured complexity | Avoid global state by default | State ownership map | Devin | Evaluate |  |  |
| Unit/component tests | Vitest/Jest + React Testing Library | Logic and user-facing component behavior | Avoid testing implementation details | Test report | Devin | Required |  | https://testing-library.com/docs/react-testing-library/intro/ |
| E2E | Playwright | Critical user journeys and browser confidence | Avoid brittle selectors and excessive E2E coverage | E2E report | Devin | Required |  | https://playwright.dev/ |
| Linting | ESLint + React Hooks plugin | Every change | Do not suppress rules broadly | Lint output | Devin | Required |  | https://react.dev/reference/eslint-plugin-react-hooks |
| Formatting | Prettier or repository formatter | Consistent diffs | Avoid formatter conflicts | Formatting check | Devin | Required |  | https://prettier.io/ |

---

## React Best Practices

Use this section as an implementation and review checklist. Mark an item complete only when supporting evidence exists.

| ID | Category | Practice | Rationale | Acceptance Evidence | Priority | Status | Notes |
| --- | --- | --- | --- | --- | --- | --- | --- |
| R-001 | Purity | Components and Hooks must be pure and idempotent. | Predictable rendering and optimization safety. | Strict Mode run; review shows no render-time side effects. | Critical | Not Started |  |
| R-002 | Immutability | Never mutate props, state, Hook arguments, or values already passed to JSX. | Prevents inconsistent UI and hidden coupling. | Tests cover updates; immutable update patterns used. | Critical | Not Started |  |
| R-003 | Hooks | Call Hooks only at the top level of React components or custom Hooks. | Preserves stable Hook ordering. | React Hooks lint rules pass. | Critical | Not Started |  |
| R-004 | Effects | Use Effects only to synchronize with external systems; clean up subscriptions, timers, and requests. | Reduces bugs, leaks, and unnecessary renders. | Cleanup verified; dependency arrays are correct. | Critical | Not Started |  |
| R-005 | State | Store minimal source-of-truth state; calculate derived values during render. | Avoids synchronization bugs. | No duplicated/derived state without justification. | High | Not Started |  |
| R-006 | State ownership | Keep state close to its consumers and lift only when sharing is required. | Reduces coupling and rerenders. | State ownership documented for complex flows. | High | Not Started |  |
| R-007 | Components | Use small, cohesive functional components with explicit typed props. | Improves maintainability and reuse. | Component responsibilities are clear and tested. | High | Not Started |  |
| R-008 | Composition | Prefer composition, children, and focused custom Hooks over inheritance or giant configurable components. | Keeps APIs understandable. | No excessive boolean-prop component APIs. | High | Not Started |  |
| R-009 | Lists | Use stable domain identifiers as keys; never use array indexes when order can change. | Preserves state and reconciliation correctness. | Dynamic-list tests cover insert/reorder/delete. | High | Not Started |  |
| R-010 | Events | Pass event handlers rather than calling them during render. | Prevents unintended execution. | Interaction tests pass. | High | Not Started |  |
| R-011 | Controlled inputs | Choose controlled or uncontrolled behavior deliberately and do not switch during a component lifecycle. | Avoids warnings and inconsistent forms. | No console warnings; form tests pass. | High | Not Started |  |
| R-012 | Context | Split contexts by concern and stabilize provider values when needed. | Limits broad rerendering. | Profiler or review confirms appropriate scope. | Medium | Not Started |  |
| R-013 | Memoization | Use memo, useMemo, and useCallback only for measured or referential-stability needs. | Avoids complexity and false optimizations. | Before/after measurement or API requirement recorded. | Medium | Not Started |  |
| R-014 | Lazy/Suspense | Use lazy loading and Suspense boundaries for meaningful code/data boundaries. | Improves initial load and user feedback. | Loading and failure UX tested. | High | Not Started |  |
| R-015 | Error handling | Use appropriate error boundaries and route-level error states. | Prevents blank screens and enables recovery. | Error injection test shows recoverable UX. | Critical | Not Started |  |
| R-016 | Transitions | Use transitions/deferred values for non-urgent updates only when interaction measurements justify them. | Protects responsiveness. | Interaction performance evidence. | Medium | Not Started |  |
| R-017 | Refs | Use refs for imperative integration and DOM access, not as a substitute for state. | Maintains declarative design. | Ref usage reviewed and documented. | Medium | Not Started |  |
| R-018 | Reusable Hooks | Custom Hooks encapsulate reusable stateful behavior and expose small typed APIs. | Promotes reuse without UI coupling. | Hook has focused tests and clear naming. | Medium | Not Started |  |

---

## Front-End Practices

Use this section as an implementation and review checklist. Mark an item complete only when supporting evidence exists.

| ID | Category | Practice | Acceptance Criteria / Evidence | Priority | Status | Owner | Notes |
| --- | --- | --- | --- | --- | --- | --- | --- |
| F-001 | Architecture | Organize by feature/domain; keep UI, domain, data, and infrastructure concerns separated. | Folder structure and dependency direction are documented. | High | Not Started | Devin |  |
| F-002 | Type safety | Enable strict TypeScript; define boundary types; avoid any and unsafe assertions. | Type-check passes with no ignored errors. | Critical | Not Started | Devin |  |
| F-003 | API layer | Centralize base URL, authentication, cancellation, timeout, error mapping, serialization, and observability. | API client tests cover failure mapping and cancellation. | Critical | Not Started | Devin |  |
| F-004 | Resilience | Design loading, skeleton, empty, partial, retryable error, fatal error, offline, unauthorized, and success states. | Each applicable state is demonstrable and tested. | Critical | Not Started | Devin |  |
| F-005 | Configuration | Use typed environment configuration; fail fast for missing required settings; keep secrets server-side. | Sample env file contains placeholders only. | Critical | Not Started | Devin |  |
| F-006 | Routing | Use declarative routes, protected-route policy, 404 handling, deep-link support, and focus restoration. | Direct navigation and browser history tests pass. | High | Not Started | Devin |  |
| F-007 | Design system | Use tokens and approved components; document variants; avoid one-off styles. | Visual consistency and component inventory reviewed. | High | Not Started | Devin |  |
| F-008 | Responsive design | Use mobile-first layouts, fluid sizing, container queries/media queries, and test common breakpoints. | No horizontal overflow at required widths and 400% zoom where applicable. | Critical | Not Started | Devin |  |
| F-009 | Internationalization | Externalize user-facing strings; support locale formats and layout expansion when required. | Pseudo-localization or target-locale test passes. | Medium | Not Started | Devin |  |
| F-010 | Observability | Capture actionable client errors and key performance signals without sensitive data. | Error telemetry includes route, correlation context, and sanitized details. | High | Not Started | Devin |  |
| F-011 | Logging | Use structured, environment-aware logging; remove debug logging from production. | Production build has no sensitive/debug console output. | High | Not Started | Devin |  |
| F-012 | Dependencies | Minimize dependencies; assess maintenance, license, security, size, and necessity. | Dependency rationale and scan results recorded. | High | Not Started | Devin |  |
| F-013 | Documentation | Document setup, commands, architecture, environment, testing, deployment, and troubleshooting. | A new engineer can run the app from README instructions. | High | Not Started | Devin |  |
| F-014 | Git hygiene | Create focused commits; exclude generated artifacts/secrets; use meaningful PR descriptions. | Clean status; secret scan passes; PR maps to requirements. | High | Not Started | Devin |  |
| F-015 | Compatibility | Define browser/support matrix and test required engines and device classes. | Cross-browser results attached. | High | Not Started | Devin |  |
| F-016 | Progressive enhancement | Core content/actions remain usable where practical before advanced JS enhancement. | Critical flows degrade gracefully where required. | Medium | Not Started | Devin |  |

---

## Accessibility

Use this section as an implementation and review checklist. Mark an item complete only when supporting evidence exists.

| ID | Area | Requirement | Evidence | Priority | Status | Notes |
| --- | --- | --- | --- | --- | --- | --- |
| A-001 | Semantic HTML | Use native elements and correct document structure before ARIA. | Automated scan plus manual semantic review. | Critical | Not Started |  |
| A-002 | Keyboard | All interactive functionality works with keyboard only; no keyboard traps. | Keyboard journey evidence. | Critical | Not Started |  |
| A-003 | Focus | Visible focus, logical order, managed focus for dialogs/routes/errors. | Manual focus test. | Critical | Not Started |  |
| A-004 | Forms | Every control has an accessible name; instructions and errors are programmatically associated. | Screen reader and automated form checks. | Critical | Not Started |  |
| A-005 | Contrast | Text, controls, focus indicators, and meaningful graphics meet target contrast. | Contrast report. | Critical | Not Started |  |
| A-006 | Announcements | Dynamic status/error/loading changes are announced appropriately. | Screen-reader test. | High | Not Started |  |
| A-007 | Motion | Respect prefers-reduced-motion and avoid harmful animation. | Reduced-motion test. | High | Not Started |  |
| A-008 | Zoom/Reflow | Content works at zoom and narrow viewport without loss of functionality. | Responsive accessibility evidence. | Critical | Not Started |  |
| A-009 | Media | Provide captions/transcripts/alternatives for required media. | Media accessibility review. | High | Not Started |  |
| A-010 | Target | Target WCAG 2.2 AA unless organizational policy is stricter. | Conformance summary and known exceptions. | Critical | Not Started |  |

---

## Security

Use this section as an implementation and review checklist. Mark an item complete only when supporting evidence exists.

| ID | Area | Requirement | Evidence | Priority | Status | Notes |
| --- | --- | --- | --- | --- | --- | --- |
| S-001 | XSS | Avoid dangerouslySetInnerHTML; sanitize approved unavoidable HTML and test attack payloads. | Security tests and code review. | Critical | Not Started |  |
| S-002 | Secrets | No secrets in code, client env, bundles, logs, test fixtures, or repository history. | Secret scan and bundle inspection. | Critical | Not Started |  |
| S-003 | Authentication | Use approved OIDC/OAuth flow; handle expiry and logout safely; avoid localStorage for sensitive tokens. | Threat review and auth tests. | Critical | Not Started |  |
| S-004 | Authorization | Treat client authorization as UX only; server enforces all access decisions. | API behavior validates access controls. | Critical | Not Started |  |
| S-005 | CSRF | Use framework/platform CSRF defenses for cookie-authenticated state changes. | CSRF control evidence. | Critical | Not Started |  |
| S-006 | Dependencies | Run dependency, license, and supply-chain scans; pin lockfile. | Scan report has no unresolved critical issues. | Critical | Not Started |  |
| S-007 | Links | Use safe rel attributes for untrusted new-tab links and validate redirects. | Link/redirect tests. | High | Not Started |  |
| S-008 | Headers | Configure CSP, HSTS, frame, MIME, referrer, and permissions policies at hosting layer as applicable. | Deployment header evidence. | High | Not Started |  |
| S-009 | Privacy | Minimize collection and redact personal/sensitive fields from telemetry. | Telemetry payload review. | Critical | Not Started |  |
| S-010 | Errors | Do not expose stack traces, internals, secrets, or raw backend errors to users. | Error-state tests. | High | Not Started |  |

---

## Performance

Use this section as an implementation and review checklist. Mark an item complete only when supporting evidence exists.

| ID | Area | Requirement | Evidence | Priority | Status | Notes |
| --- | --- | --- | --- | --- | --- | --- |
| P-001 | Waterfalls | Parallelize independent requests; start work early and await late; use Suspense/framework loading where appropriate. | Network trace shows no avoidable critical waterfall. | Critical | Not Started |  |
| P-002 | Bundle | Direct-import modules, lazy-load heavy features, and defer noncritical third parties. | Bundle report within budget. | Critical | Not Started |  |
| P-003 | Images | Use correct dimensions, responsive sources, modern formats, lazy loading below fold, and priority for hero imagery. | Image audit. | High | Not Started |  |
| P-004 | Fonts | Subset, preload only critical fonts, minimize variants, and use suitable font-display. | Font waterfall and layout-shift evidence. | High | Not Started |  |
| P-005 | Rendering | Prevent unnecessary rerenders through state placement and component boundaries before memoization. | Profiler evidence for hot paths. | High | Not Started |  |
| P-006 | Lists | Paginate/window genuinely large lists; avoid premature virtualization. | Large-data interaction test. | Medium | Not Started |  |
| P-007 | Caching | Use appropriate HTTP/server-state caching and deduplication; define invalidation. | Cache behavior tests. | High | Not Started |  |
| P-008 | Budgets | Define limits for JS/CSS/image size and Core Web Vitals or project equivalents. | CI budget gate. | Critical | Not Started |  |
| P-009 | Measurement | Use production builds and representative data/device/network conditions. | Repeatable performance report. | High | Not Started |  |
| P-010 | Third parties | Inventory, justify, sandbox/defer, and monitor third-party scripts. | Third-party inventory and impact. | High | Not Started |  |

---

## Testing

Use this section as an implementation and review checklist. Mark an item complete only when supporting evidence exists.

| ID | Area | Requirement | Evidence | Priority | Status | Notes |
| --- | --- | --- | --- | --- | --- | --- |
| T-001 | Strategy | Create a risk-based test plan mapped to acceptance criteria. | Traceability matrix. | Critical | Not Started |  |
| T-002 | Unit | Test pure business logic and utilities including edge cases. | Unit report. | High | Not Started |  |
| T-003 | Component | Test behavior via accessible roles/names and realistic user events. | RTL report. | Critical | Not Started |  |
| T-004 | Integration | Test feature flows across components, routing, state, and mocked network boundaries. | Integration suite report. | Critical | Not Started |  |
| T-005 | E2E | Cover only critical end-to-end journeys, failures, and authorization boundaries. | Playwright report. | Critical | Not Started |  |
| T-006 | Accessibility | Combine automated checks with manual keyboard and screen-reader checks. | A11y evidence. | Critical | Not Started |  |
| T-007 | Contract | Validate request/response schemas or consumer contracts for high-risk APIs. | Contract test result. | High | Not Started |  |
| T-008 | Selectors | Prefer role/label/text; use test IDs only where semantic selectors are impractical. | Test review. | High | Not Started |  |
| T-009 | Stability | No arbitrary sleeps; control time/network and eliminate flaky shared state. | Repeated CI runs are stable. | Critical | Not Started |  |
| T-010 | Coverage | Use coverage as a signal, not a target substitute; require meaningful critical-path coverage. | Coverage plus uncovered-risk review. | High | Not Started |  |

---

## CI-CD

Use this section as an implementation and review checklist. Mark an item complete only when supporting evidence exists.

| ID | Area | Requirement | Evidence | Priority | Status | Notes |
| --- | --- | --- | --- | --- | --- | --- |
| C-001 | Install | Use deterministic clean install from committed lockfile. | CI install log. | Critical | Not Started |  |
| C-002 | Static checks | Run type-check, lint, and formatting checks on every PR. | Required PR checks. | Critical | Not Started |  |
| C-003 | Tests | Run unit/component and appropriate E2E suites with artifacts. | Test artifacts. | Critical | Not Started |  |
| C-004 | Build | Create and retain a production build; fail on warnings defined as errors. | Build artifact. | Critical | Not Started |  |
| C-005 | Security | Run secret, dependency, license, and code security scans. | Scan artifacts. | Critical | Not Started |  |
| C-006 | Performance | Enforce bundle/performance budgets and track regressions. | Budget gate. | High | Not Started |  |
| C-007 | Preview | Provide isolated preview environment for PR validation where supported. | Preview link in PR. | High | Not Started |  |
| C-008 | Promotion | Promote immutable artifacts through environments; do not rebuild per environment. | Artifact provenance. | High | Not Started |  |
| C-009 | Rollback | Document and test rollback strategy. | Rollback evidence. | Critical | Not Started |  |
| C-010 | Supply chain | Use least-privilege CI credentials, protected branches, and trusted actions/images. | Pipeline security review. | Critical | Not Started |  |

---

## Execution Checklist

| Step | Phase | Task | Expected Output | Dependency | Priority | Owner | Status | Evidence / Link | Blocker |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| 1 | Discover | Inspect repository, standards, package manager, build, tests, deployment, design system, APIs, auth, and constraints. | Discovery summary and risk list | None | Critical | Devin | Not Started |  |  |
| 2 | Verify versions | Confirm latest stable React/react-dom and compatible ecosystem packages. | Version decision with official sources | Step 1 | Critical | Devin | Not Started |  |  |
| 3 | Plan | Create vertical-slice plan, acceptance criteria, test strategy, risks, rollback, and file impact. | Approved execution plan | Steps 1-2 | Critical | Devin | Not Started |  |  |
| 4 | Scaffold/align | Configure TypeScript strict, lint, format, tests, aliases, env validation, and scripts. | Runnable baseline with quality gates | Step 3 | Critical | Devin | Not Started |  |  |
| 5 | Architecture | Create feature structure, shared foundations, routing, API client, error model, and observability. | Architecture implementation and ADRs | Step 4 | High | Devin | Not Started |  |  |
| 6 | Implement slices | Deliver each business flow end-to-end with all UI states. | Working vertical slices | Step 5 | Critical | Devin | Not Started |  |  |
| 7 | Accessibility | Perform automated and manual accessibility checks and fix defects. | Accessibility evidence | Step 6 | Critical | Devin | Not Started |  |  |
| 8 | Security | Run threat-focused review, secret/dependency scans, and fix findings. | Security evidence | Step 6 | Critical | Devin | Not Started |  |  |
| 9 | Performance | Analyze network/bundle/rendering and enforce budgets. | Performance report | Step 6 | High | Devin | Not Started |  |  |
| 10 | Testing | Complete unit, component, integration, contract, and critical E2E coverage. | Test report | Steps 6-9 | Critical | Devin | Not Started |  |  |
| 11 | Production build | Run deterministic install and all quality gates on production configuration. | Passing build and checks | Step 10 | Critical | Devin | Not Started |  |  |
| 12 | Documentation | Complete README, environment, architecture, testing, deployment, troubleshooting, and known limitations. | Complete documentation | Step 11 | High | Devin | Not Started |  |  |
| 13 | Release readiness | Map acceptance criteria to evidence; verify rollback and remove mocks/debug artifacts. | Definition of Done sign-off | Step 12 | Critical | Devin | Not Started |  |  |

---

## Definition of Done

| Gate | Done Condition | Required Evidence | Mandatory | Status | Approver | Notes |
| --- | --- | --- | --- | --- | --- | --- |
| Requirements | All acceptance criteria are implemented and traceable. | Criteria-to-evidence mapping | Yes | Not Started |  |  |
| Build | Clean install and production build succeed. | CI/build artifact | Yes | Not Started |  |  |
| Type safety | Strict TypeScript passes without ignored errors. | Type-check output | Yes | Not Started |  |  |
| Code quality | Lint and formatting checks pass without broad suppressions. | CI output | Yes | Not Started |  |  |
| Tests | Risk-based automated tests pass and critical journeys are covered. | Test reports | Yes | Not Started |  |  |
| Accessibility | Automated and required manual checks meet target; no blocker defects. | A11y report | Yes | Not Started |  |  |
| Security | No secrets or unresolved critical/high findings; auth/data controls reviewed. | Security scans/review | Yes | Not Started |  |  |
| Performance | Agreed bundle and experience budgets pass. | Performance report | Yes | Not Started |  |  |
| Resilience | Loading, empty, error, retry, offline, and unauthorized states work where applicable. | Demo/tests | Yes | Not Started |  |  |
| Observability | Errors and key signals are actionable and exclude sensitive information. | Telemetry review | Yes | Not Started |  |  |
| Documentation | README, setup, architecture, testing, deployment, and troubleshooting are current. | Documentation review | Yes | Not Started |  |  |
| Release | Immutable artifact, environment configuration, rollback, and post-deploy checks are ready. | Release checklist | Yes | Not Started |  |  |
| Cleanliness | No mocks, debug code, TODO blockers, generated trash, or unused dependencies remain. | Repository review | Yes | Not Started |  |  |

---

## Sources

| Topic | Source | What It Supports | Accessed / Baseline Date | Notes | URL |
| --- | --- | --- | --- | --- | --- |
| React versions | Official React versions | Latest documented React major/minor and release history | 28 Aug 2026 | React docs display 19.2 and release list. | https://react.dev/versions |
| React npm | npm package registry | Production latest dist-tag is 19.2.8 | 28 Aug 2026 | Canary/experimental releases are not production latest. | https://www.npmjs.com/package/react |
| React releases | Official GitHub releases | 19.2.8 release published 21 Jul 2026 | 28 Aug 2026 |  | https://github.com/facebook/react/releases |
| Rules of React | Official React documentation | Purity, idempotency, immutability, component/Hook rules | 28 Aug 2026 |  | https://react.dev/reference/rules |
| React Learn | Official React documentation | Components, JSX, state, events, lists, data sharing | 28 Aug 2026 |  | https://react.dev/learn |
| Create a React app | Official React documentation | Use a recommended framework for new apps where appropriate | 28 Aug 2026 |  | https://react.dev/learn/creating-a-react-app |
| Hooks linting | Official React documentation | eslint-plugin-react-hooks and React lint rules | 28 Aug 2026 |  | https://react.dev/reference/eslint-plugin-react-hooks |
| Accessibility | W3C WCAG 2.2 | Accessibility target and success criteria | 28 Aug 2026 |  | https://www.w3.org/TR/WCAG22/ |
| Web security | OWASP Cheat Sheet Series | Cross-site scripting, authentication, CSRF, and secure development guidance | 28 Aug 2026 |  | https://cheatsheetseries.owasp.org/ |
| Web performance | web.dev | Core Web Vitals and front-end performance guidance | 28 Aug 2026 |  | https://web.dev/vitals/ |
| Testing | Testing Library | User-centric React component testing | 28 Aug 2026 |  | https://testing-library.com/docs/react-testing-library/intro/ |
| E2E testing | Playwright | Cross-browser end-to-end testing | 28 Aug 2026 |  | https://playwright.dev/ |
| Performance practices | Vercel React Best Practices | Prioritizes waterfalls, bundle size, server/client, rendering, and re-render optimization | 28 Aug 2026 |  | https://vercel.com/blog/introducing-react-best-practices |

---

## Recommended Devin Completion Report

At completion, Devin should provide:

1. A concise implementation summary.
2. A list of files created or changed.
3. Acceptance criteria mapped to implementation and test evidence.
4. Commands executed and their final results.
5. Accessibility, security, and performance evidence.
6. Known limitations, deferred items, and explicit blockers.
7. Deployment, rollback, and post-deployment verification instructions.

Completion must not be claimed while mandatory checks fail or production behavior depends on mocks.
