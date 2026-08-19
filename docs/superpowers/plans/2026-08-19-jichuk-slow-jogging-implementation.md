# Jichuk Slow Jogging Website Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Build a bright, responsive one-page website that explains slow jogging and sends first-session applicants to the public Naver Form.

**Architecture:** Use a static React + Vite application with content and operational values centralized in one configuration module. Render focused page sections from semantic React components, keep all motion CSS-based with reduced-motion fallbacks, and validate the external application URL before exposing it as an active link.

**Tech Stack:** React 18, Vite 5, Vitest, Testing Library, plain CSS, Pretendard web font

**Spec:** `docs/superpowers/specs/2026-08-19-jichuk-slow-jogging-design.md`

## Global Constraints

- Use a warm ivory background, fluorescent orange primary color, charcoal text, and pale apricot secondary surfaces.
- Use Pretendard for Korean and Latin text.
- Use the public Naver Form URL `https://form.naver.com/response/1FOHds8DVml`; never expose the `/edit/` URL.
- Present the session time as `신청 후 문자 안내`; do not invent a date or time.
- Present the route as an approximately 3 km planned route from Jichuk toward Samsong along Changneungcheon.
- State that 1986 Fitness Jichuk members have priority and non-members may apply.
- Support desktop and 320, 360, 390, and 430 px mobile widths without horizontal scrolling.
- Respect `prefers-reduced-motion` and preserve keyboard-visible focus.
- Do not add a backend, database, authentication, payment, GPS tracking, or automatic SMS delivery.

## File Structure

- `package.json` — dependencies and test/build scripts.
- `vite.config.js` — Vite and Vitest browser-like test environment.
- `index.html` — application document, metadata, and root mount point.
- `src/main.jsx` — React entry point and global stylesheet imports.
- `src/App.jsx` — page-level section composition.
- `src/config/site.js` — all copy, session facts, route facts, and the Naver Form URL.
- `src/config/site.test.js` — configuration and application-link validation tests.
- `src/lib/applicationLink.js` — validate and normalize the external application URL.
- `src/components/Header.jsx` — desktop navigation and application CTA.
- `src/components/Hero.jsx` — signature headline, 3 km route line, and primary CTA.
- `src/components/SlowJogging.jsx` — slow-jogging principles and safety note.
- `src/components/RouteJourney.jsx` — route facts and four-step running process.
- `src/components/FirstSession.jsx` — session facts, eligibility, and Naver Form conversion block.
- `src/components/FloatingApply.jsx` — mobile fixed CTA and unavailable state.
- `src/components/Footer.jsx` — closing message and repeated CTA.
- `src/components/ApplicationLink.jsx` — shared active/disabled application control.
- `src/App.test.jsx` — semantic content, link, unavailable state, and accessibility-oriented rendering tests.
- `src/styles/tokens.css` — colors, typography, spacing, elevation, and motion tokens.
- `src/styles/global.css` — reset, document defaults, focus styles, and reduced-motion behavior.
- `src/styles/site.css` — responsive section layouts, signature line, transitions, and mobile transformation.
- `public/route-runner.svg` — decorative runner silhouette with no external image dependency.
- `README.md` — local commands and Cloudflare Pages deployment settings.

---

### Task 1: Create the Tested Vite Foundation and Site Configuration

**Files:**
- Create: `package.json`
- Create: `vite.config.js`
- Create: `index.html`
- Create: `src/main.jsx`
- Create: `src/config/site.js`
- Create: `src/config/site.test.js`
- Create: `src/lib/applicationLink.js`
- Create: `src/styles/tokens.css`
- Create: `src/styles/global.css`

**Interfaces:**
- Produces: `siteConfig` containing `applicationUrl`, `session`, `route`, `principles`, and `steps`.
- Produces: `getApplicationHref(value: unknown): string | null` for every application CTA.
- Consumes: no project-local interfaces.

- [ ] **Step 1: Add the project scripts and test dependencies**

Create `package.json` with scripts `dev`, `build`, `preview`, and `test`, React runtime dependencies, and Vite/Vitest/Testing Library development dependencies. Configure `vite.config.js` with React and `test.environment = 'jsdom'`.

- [ ] **Step 2: Write the failing configuration tests**

Create `src/config/site.test.js`:

```js
import { describe, expect, it } from 'vitest'
import { siteConfig } from './site'
import { getApplicationHref } from '../lib/applicationLink'

describe('site configuration', () => {
  it('uses the public Naver Form response URL', () => {
    expect(getApplicationHref(siteConfig.applicationUrl)).toBe(
      'https://form.naver.com/response/1FOHds8DVml',
    )
    expect(siteConfig.applicationUrl).not.toContain('/edit/')
  })

  it.each(['', 'not-a-url', 'http://form.naver.com/response/example']) (
    'disables unsafe application value %s',
    (value) => expect(getApplicationHref(value)).toBeNull(),
  )

  it('keeps unconfirmed schedule facts explicit', () => {
    expect(siteConfig.session.schedule).toBe('신청 후 문자 안내')
    expect(siteConfig.route.distance).toContain('약 3km')
  })
})
```

- [ ] **Step 3: Run the test to verify it fails**

Run: `npm install && npm test -- --run src/config/site.test.js`

Expected: FAIL because `siteConfig` and `getApplicationHref` do not exist.

- [ ] **Step 4: Implement the configuration and safe-link boundary**

Create `getApplicationHref` so only HTTPS Naver Form `/response/` URLs return a string; all other values return `null`. Create `siteConfig` with the approved Korean copy, session facts, route facts, three principles, and four process steps. Create the Vite entry document and React mount point, then define the approved color, type, spacing, and focus tokens in CSS.

- [ ] **Step 5: Run the focused test and build**

Run: `npm test -- --run src/config/site.test.js && npm run build`

Expected: all configuration tests PASS and Vite writes the static app to `dist`.

- [ ] **Step 6: Commit the foundation**

```bash
git add package.json package-lock.json vite.config.js index.html src/main.jsx src/config src/lib src/styles/tokens.css src/styles/global.css
git commit -m "build: scaffold slow jogging website"
```

---

### Task 2: Build the Complete Semantic One-Page Experience

**Files:**
- Create: `src/App.jsx`
- Create: `src/App.test.jsx`
- Create: `src/components/ApplicationLink.jsx`
- Create: `src/components/Header.jsx`
- Create: `src/components/Hero.jsx`
- Create: `src/components/SlowJogging.jsx`
- Create: `src/components/RouteJourney.jsx`
- Create: `src/components/FirstSession.jsx`
- Create: `src/components/FloatingApply.jsx`
- Create: `src/components/Footer.jsx`
- Create: `src/styles/site.css`
- Create: `public/route-runner.svg`
- Modify: `src/main.jsx`

**Interfaces:**
- Consumes: `siteConfig` and `getApplicationHref()` from Task 1.
- Produces: default `App` component and reusable `ApplicationLink({ url, className, children })`.

- [ ] **Step 1: Write failing page behavior tests**

Create `src/App.test.jsx`:

```jsx
import { render, screen } from '@testing-library/react'
import { describe, expect, it, vi } from 'vitest'
import App from './App'

vi.mock('./config/site', async () => {
  const actual = await vi.importActual('./config/site')
  return { ...actual }
})

describe('slow jogging landing page', () => {
  it('communicates the promise, route, audience, and contact flow', () => {
    render(<App />)
    expect(screen.getByRole('heading', { level: 1 })).toHaveTextContent(
      '천천히 달려도, 우리는 계속 달립니다.',
    )
    expect(screen.getByText(/지축에서 삼송 방향/)).toBeInTheDocument()
    expect(screen.getByText(/회원 우선/)).toBeInTheDocument()
    expect(screen.getByText(/문자로 개별 안내/)).toBeInTheDocument()
  })

  it('opens the public Naver Form safely from every active CTA', () => {
    render(<App />)
    const links = screen.getAllByRole('link', { name: /슬로우 조깅 신청/ })
    expect(links.length).toBeGreaterThanOrEqual(2)
    for (const link of links) {
      expect(link).toHaveAttribute(
        'href',
        'https://form.naver.com/response/1FOHds8DVml',
      )
      expect(link).toHaveAttribute('target', '_blank')
      expect(link).toHaveAttribute('rel', 'noreferrer')
    }
  })

  it('exposes all four running steps as an ordered list', () => {
    render(<App />)
    const list = screen.getByRole('list', { name: '슬로우 조깅 진행 순서' })
    expect(list.querySelectorAll('li')).toHaveLength(4)
  })
})
```

- [ ] **Step 2: Run the page test to verify it fails**

Run: `npm test -- --run src/App.test.jsx`

Expected: FAIL because `App` and its components do not exist.

- [ ] **Step 3: Implement the page sections and shared application link**

Build `App` from `Header`, `Hero`, `SlowJogging`, `RouteJourney`, `FirstSession`, `FloatingApply`, and `Footer`. Use semantic `header`, `main`, `section`, ordered-list, description-list, and footer elements. `ApplicationLink` must call `getApplicationHref`; when valid, render an external anchor, and when invalid, render a disabled span with `신청서 준비 중`.

- [ ] **Step 4: Implement the distinctive responsive composition**

In `site.css`, create the oversized Pretendard headline, warm ivory/apricot section rhythm, fluorescent orange route line, staggered process markers, and non-card session composition. Add one `route-draw` opening sequence and microinteractions for CTA lift, marker pulse, header link underline, and focus ring. At `max-width: 720px`, stack every split layout, reserve space for the fixed CTA, and keep headline sizing within `clamp()` limits.

- [ ] **Step 5: Add the owned runner graphic**

Create `public/route-runner.svg` as a simple original line silhouette using `currentColor`, mark it decorative with empty alt text where rendered, and do not copy or hotlink imagery from the reference site.

- [ ] **Step 6: Run page tests and build**

Run: `npm test -- --run src/App.test.jsx && npm run build`

Expected: page tests PASS and production build succeeds.

- [ ] **Step 7: Commit the working page**

```bash
git add src/App.jsx src/App.test.jsx src/components src/styles/site.css src/main.jsx public/route-runner.svg
git commit -m "feat: build jichuk slow jogging landing page"
```

---

### Task 3: Verify Disabled State, Accessibility, Responsiveness, and Deployment Handoff

**Files:**
- Modify: `src/App.test.jsx`
- Modify: `src/components/ApplicationLink.jsx`
- Modify: `src/styles/global.css`
- Modify: `src/styles/site.css`
- Create: `README.md`

**Interfaces:**
- Consumes: `App`, `ApplicationLink`, and `getApplicationHref()` from Tasks 1–2.
- Produces: verified production bundle and documented Cloudflare Pages settings.

- [ ] **Step 1: Add the failing unavailable-state test**

Append to `src/App.test.jsx`:

```jsx
import { ApplicationLink } from './components/ApplicationLink'

it('renders a clear unavailable state for a missing form URL', () => {
  render(<ApplicationLink url="">첫 슬로우 조깅 신청하기</ApplicationLink>)
  expect(screen.queryByRole('link')).not.toBeInTheDocument()
  expect(screen.getByText('신청서 준비 중')).toHaveAttribute('aria-disabled', 'true')
})
```

- [ ] **Step 2: Run the focused test to verify it fails**

Run: `npm test -- --run src/App.test.jsx -t "unavailable state"`

Expected: FAIL until the disabled control exposes `aria-disabled="true"` and the exact status copy.

- [ ] **Step 3: Complete the disabled, focus, and reduced-motion states**

Update `ApplicationLink` with the required `aria-disabled` state. Ensure `:focus-visible` is unmistakable against ivory and orange surfaces. Add a `prefers-reduced-motion: reduce` rule that removes route drawing, transitions, smooth scrolling, and marker animation without hiding content.

- [ ] **Step 4: Run automated verification**

Run: `npm test -- --run && npm run build`

Expected: all tests PASS and production build succeeds.

- [ ] **Step 5: Run local responsive and interaction verification**

Start `npm run dev -- --host 127.0.0.1`. In the browser, verify the root route at desktop and widths 320, 360, 390, and 430 px. Confirm no horizontal scroll, readable Korean line breaks, an unobscured fixed CTA, visible keyboard focus, the normal Naver Form href, the route-line entrance sequence, and the no-animation reduced-motion state. Check browser console logs for errors.

- [ ] **Step 6: Document local and Cloudflare Pages usage**

Create `README.md` with `npm install`, `npm run dev`, `npm test -- --run`, and `npm run build`, plus Cloudflare Pages values `Build command: npm run build` and `Build output directory: dist`. Document that session facts and the Naver Form URL live in `src/config/site.js`, and include the pre-publication check to rename the Naver Form title and description.

- [ ] **Step 7: Commit the verified handoff**

```bash
git add src/App.test.jsx src/components/ApplicationLink.jsx src/styles/global.css src/styles/site.css README.md
git commit -m "test: verify responsive application experience"
```
