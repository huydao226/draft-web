import { useEffect, useRef, useState } from 'react'
import {
  ArrowRight,
  Check,
  ChevronDown,
  GitBranch,
  Globe,
  Play,
  Sparkles,
  X,
} from 'lucide-react'
import './App.css'

const knowledgeNodes = [
  {
    id: 'root',
    label: 'logistic.rabbitfly.org',
    className: 'knowledge-node-root',
    style: { left: '7%', top: '69%' },
  },
  {
    id: 'sea',
    label: '/services/sea',
    style: { left: '30%', top: '16%' },
  },
  {
    id: 'tracking',
    label: '/tracking',
    style: { left: '30%', top: '30%' },
  },
  {
    id: 'admin',
    label: '/admin',
    style: { left: '30%', top: '44%' },
  },
  {
    id: 'global',
    label: '/services/global',
    style: { left: '30%', top: '55%' },
  },
  {
    id: 'missing-build',
    label: '/nonexistent-page-12345',
    style: { left: '30%', top: '66%' },
  },
  {
    id: 'missing',
    label: '/nonexistent-page',
    style: { left: '30%', top: '77%' },
  },
  {
    id: 'sitemap',
    label: '/sitemap.xml',
    style: { left: '30%', top: '88%' },
  },
  {
    id: 'land',
    label: '/services/land',
    style: { left: '56%', top: '16%' },
  },
  {
    id: 'tracking-upper',
    label: '/TRACKING',
    style: { left: '56%', top: '26%' },
  },
  {
    id: 'tracking-lower',
    label: '/nonexistent',
    style: { left: '56%', top: '36%' },
  },
  {
    id: 'dashboard',
    label: '/dashboard',
    style: { left: '56%', top: '44%' },
  },
  {
    id: 'favicon',
    label: '/favicon.ico',
    style: { left: '56%', top: '82%' },
  },
  {
    id: 'contact',
    label: '/contact',
    style: { left: '80%', top: '16%' },
  },
  {
    id: 'about',
    label: '/about',
    style: { left: '80%', top: '44%' },
  },
]

const knowledgePaths = [
  'M222 386 H266 V104 H300',
  'M222 386 H266 V182 H300',
  'M222 386 H266 V260 H300',
  'M222 386 H266 V322 H300',
  'M222 386 H266 V384 H300',
  'M222 386 H266 V446 H300',
  'M222 386 H266 V508 H300',
  'M438 104 H520',
  'M438 182 H494 V146 H520',
  'M438 182 H494 V208 H520',
  'M438 260 H520',
  'M438 474 H520',
  'M658 104 H744',
  'M658 260 H744',
]

const platformRows = [
  {
    label: 'Built with',
    logos: [
      { id: 'lovable', name: 'Lovable', src: '/logos/platforms/lovable.svg' },
      { id: 'replit', name: 'Replit', src: '/logos/platforms/replit.svg' },
      { id: 'v0', name: 'v0', src: '/logos/platforms/v0.svg' },
      { id: 'base44', name: 'Base44', src: '/logos/platforms/base44.png' },
    ],
  },
  {
    label: 'Works inside',
    logos: [
      { id: 'claude-code', name: 'Claude Code', src: '/logos/platforms/claude.svg' },
      { id: 'cursor', name: 'Cursor', src: '/logos/platforms/cursor.svg' },
      { id: 'windsurf', name: 'Windsurf', src: '/logos/platforms/windsurf.svg' },
      { id: 'antigravity', name: 'Antigravity', src: '/logos/platforms/antigravity.svg' },
    ],
  },
]

const platformToolDetails = {
  lovable: {
    audience: 'Lovable',
    context: 'latest Lovable preview',
    steps: ['Paste prompt in Lovable chat', 'Run Scout on preview URL', 'Apply fix prompts and re-check'],
    prompt: `Use ScoutQA to test the latest Lovable preview at [YOUR_URL].

Focus on:
- onboarding flow
- primary CTA path
- responsive layout issues

Run a full Scout scan and return:
1. top issues by severity
2. screenshots or replay notes
3. fix prompts I can apply immediately.`,
    output: ['Preview URL detected', '3 broken flows found', '4 fix prompts generated'],
  },
  replit: {
    audience: 'Replit',
    context: 'active Replit deployment',
    steps: ['Ask Replit Agent to run Scout', 'Scout scans pages and flows', 'Patch regressions before share'],
    prompt: `Run ScoutQA against the active Replit deployment at [YOUR_URL].

Test the app like a first-time user and check:
- navigation
- forms
- mobile responsiveness

Return a concise report with the biggest issues, why they matter, and a fix prompt for each.`,
    output: ['Replit deployment connected', 'Checkout form regression flagged', 'Ready-to-run fix prompts returned'],
  },
  v0: {
    audience: 'v0',
    context: 'current v0 preview',
    steps: ['Trigger Scout from v0 workflow', 'Scan new UI states in parallel', 'Verify fixes before publish'],
    prompt: `Use ScoutQA on the current v0 preview at [YOUR_URL].

Scan the app in parallel across key flows:
- landing page to signup
- navigation and empty states
- mobile layout

Summarize the findings and generate fix prompts I can use in v0 right away.`,
    output: ['Parallel scan started', '2 layout issues detected', 'Prompt-ready fixes prepared'],
  },
  base44: {
    audience: 'Base44',
    context: 'Base44 build preview',
    steps: ['Paste prompt in Base44 assistant', 'Scout inspects production-like flow', 'Loop findings back into build'],
    prompt: `Run ScoutQA on this Base44 build at [YOUR_URL].

Act like a real user and inspect:
- first-run experience
- form validation
- broken states or dead ends

Return the highest-priority issues plus a direct fix prompt for each one.`,
    output: ['Preview graph mapped', 'Broken validation state found', 'Fix prompts attached to each issue'],
  },
  'claude-code': {
    audience: 'Claude Code',
    context: 'editor workflow',
    steps: ['Paste prompt in Claude Code', 'Scout runs against target URL', 'Claude applies and verifies fixes'],
    prompt: `Use ScoutQA on [YOUR_URL] and act like a real first-time user.

Check:
- main conversion flow
- navigation clarity
- responsive issues

For every issue you find:
1. explain the user impact
2. provide a fix prompt I can run in Claude Code
3. tell me what to re-test after the fix.`,
    output: ['Scout run requested from Claude Code', 'User-impact summary generated', 'Closed-loop fix instructions ready'],
  },
  cursor: {
    audience: 'Cursor',
    context: 'editor workflow',
    steps: ['Paste prompt in Cursor', 'Scout scans the preview or prod URL', 'Use fix prompts without leaving editor'],
    prompt: `In Cursor, run ScoutQA against [YOUR_URL].

Cover the most important user journeys in parallel and report:
- critical usability issues
- mobile and layout regressions
- broken interactions

For each finding, generate a concrete fix prompt I can use immediately in Cursor, then suggest what to re-run in ScoutQA to verify.`,
    output: ['Cursor prompt accepted', 'Parallel user flows scanned', 'Fix prompts generated for each issue'],
  },
  windsurf: {
    audience: 'Windsurf',
    context: 'Windsurf agent workflow',
    steps: ['Kick off Scout from Windsurf', 'Collect ranked findings', 'Patch and re-run inside same loop'],
    prompt: `From Windsurf, run ScoutQA on [YOUR_URL].

Behave like a first-time user and inspect:
- top navigation
- key CTA flow
- forms and error states

Return a ranked issue list plus a ready-to-run Windsurf prompt for each fix.`,
    output: ['Windsurf agent loop active', 'Findings ranked by severity', 'Verification prompts included'],
  },
  antigravity: {
    audience: 'Antigravity',
    context: 'Antigravity workspace',
    steps: ['Send prompt in Antigravity', 'Scout explores real user paths', 'Review fixes with context attached'],
    prompt: `Use ScoutQA inside Antigravity for [YOUR_URL].

Scan the product as a new user and focus on:
- navigation dead ends
- missing feedback states
- responsive and interaction bugs

Return the report with concise fix prompts I can hand back to the coding agent immediately.`,
    output: ['Workspace context loaded', 'Real-user path issues found', 'Agent-ready fix prompts returned'],
  },
}

const timelineSteps = [
  {
    id: 'step1',
    sectionName: 'Test Anything',
    title: 'Vibe test anything with no setup, no code',
    body: 'Paste your URL let Scout handle the rest.',
    visual: 'architecture',
    alternative: {
      uspText:
        'No test scripts. No browser setup. No configuration files.\nJust a URL — and Scout handles the rest.',
      logos: [
        { name: 'Playwright', route: '/playwrite-compare', src: '/logos/alternatives/playwright.svg' },
        { name: 'TestSprite', src: '/logos/alternatives/testsprite.png' },
      ],
    },
  },
  {
    id: 'step3',
    sectionName: 'Discover insight',
    title: 'Vibe score, quality report in one place.\nInstant mind read into user of your product',
    bullets: [
      'Every finding is ranked by what matters most.',
      'Screenshots and live video included.',
      'Plain-English fix suggestions included.',
    ],
    visual: 'report',
    alternative: {
      label: 'SIMILAR TO',
      uspText:
        'These tools alert you after a user hit the bug.\nScout finds it before your users arrive — ranked, screenshotted, and ready to fix.',
      logos: [
        { name: 'Lighthouse', src: '/logos/alternatives/lighthouse.svg' },
      ],
    },
  },
  {
    id: 'step4',
    sectionName: 'Scout Everywhere',
    title: 'Vibe test on your favourite platform without leaving your editor',
    body:
      'Scout scans your pages, flows, and interactions in minutes — and every finding comes with a prompt your coding agent can run to fix it. Build, test, fix, verify.',
    bullets: [
      'Parallel scanning — multiple flows covered in a single run',
      'Fix prompts included every ship',
      'Closed loop — find it, fix it, re-run Scout to verify. Done.',
    ],
    visual: 'monitoring',
    alternative: {
      label: 'WORK WITH',
      uspText:
        'Scheduled vibe tests run while you sleep.\nGet alerted when something breaks — before a user files a complaint.',
      logos: [
        { name: 'Cursor', src: '/logos/platforms/cursor.svg' },
        { name: 'Claude', src: '/logos/platforms/claude.svg' },
      ],
    },
  },
  {
    id: 'step5',
    sectionName: 'Accumulated user knowledge',
    title:
      'An Agent that learns your product through the eyes\nof every user profile you can imagine',
    body:
      'Forget what the product looked like before and after — let Scout handle it',
    visual: 'knowledge',
  },
]

const testimonials = [
  {
    label: 'Peter, Vibe coder from UK',
    name: 'Kartik Aggarwal',
    role: 'Tech Lead at Bilt',
  },
  {
    label: 'Kumar, Freelance Dev',
    name: 'Daniel Lobaton',
    role: 'CTO at G2X',
  },
  {
    label: 'Unikorn',
    name: 'Daniel Moretti',
    role: 'Co-Founder & CTO at Mappa',
  },
  {
    label: 'Amanote',
    name: 'Antoine Vulcain',
    role: 'Founder & CEO at Capitalyze',
  },
]

const metrics = [
  {
    label: 'ISSUES FOUND',
    target: 86000,
  },
  {
    label: 'HOURS SAVED',
    target: 6500,
  },
  {
    label: 'EXECUTIONS',
    target: 15000,
  },
  {
    label: 'UNIQUE LINKS',
    target: 5800,
  },
]

const faqs = [
  {
    question: 'Do I need to sign up to try it?',
    answer:
      "No. Paste your URL and hit Run. You'll get a report before we ask you for anything.",
  },
  {
    question: 'What kind of products can I test?',
    answer:
      "Any URL that's publicly accessible — web apps, landing pages, marketing sites, staging environments, SaaS dashboards.",
  },
  {
    question: "What's the difference between Quick, Deep, and Smart?",
    answer:
      'Quick runs a fast health check in 90 seconds. Deep explores your full product flows. Smart lets you describe what to test in plain English — Scout figures out how.',
  },
  {
    question: 'What does Scout actually find?',
    answer:
      'Broken flows, confusing copy, layout problems, accessibility issues, error messages with no recovery path. Real things that affect whether users stay or leave.',
  },
  {
    question: 'Does it get better over time?',
    answer:
      "Yes. Every run adds to Scout's understanding of your product from a user's perspective. By run 3, it knows your flows. By run 10, it's surfacing patterns you'd never catch manually.",
  },
  {
    question: 'How much does it cost?',
    answer:
      'Free to start — no credit card, no time limit. Pro is $15/month. Less than what one bug reaching production costs you.',
  },
  {
    question: 'Can I use Scout in CI/CD?',
    answer:
      'Yes. Install the CLI, add one line to your pipeline. Full docs at docs.scoutqa.ai.',
  },
  {
    question: 'Who built this?',
    answer:
      'Scout is built by Katalon — the testing infrastructure company used by 100,000+ teams globally. Scout is their tool for founders and indie builders.',
  },
]

function formatCount(value) {
  return `${new Intl.NumberFormat('en-US').format(value)}+`
}

function normalizePath(path) {
  if (!path || path === '/') {
    return '/'
  }

  const normalized = path.replace(/\/+$/, '')
  return normalized || '/'
}

function useCountUp(target, active, duration = 1800, delay = 0) {
  const [value, setValue] = useState(0)

  useEffect(() => {
    if (!active) {
      return undefined
    }

    let frameId = 0
    let startTime = 0
    let timeoutId = 0

    const tick = (timestamp) => {
      if (!startTime) {
        startTime = timestamp
      }

      const progress = Math.min((timestamp - startTime) / duration, 1)
      const eased = 1 - (1 - progress) ** 3
      setValue(Math.round(target * eased))

      if (progress < 1) {
        frameId = window.requestAnimationFrame(tick)
      }
    }

    timeoutId = window.setTimeout(() => {
      frameId = window.requestAnimationFrame(tick)
    }, delay)

    return () => {
      window.clearTimeout(timeoutId)
      window.cancelAnimationFrame(frameId)
    }
  }, [active, delay, duration, target])

  return value
}

function ScoutWordmark() {
  return (
    <svg
      aria-label="Scout"
      className="brand-wordmark"
      fill="none"
      viewBox="0 0 200 54"
      xmlns="http://www.w3.org/2000/svg"
    >
      <path
        d="M192.602 10.136h7.397l-1.905 11.126h-7.34l-2.948 17.757q-.114.877.077 1.486.19.608.762.914.61.267 1.6.267.685.038 1.638-.153a45 45 0 0 0 1.486-.305l.457 10.822q-1.181.305-3.162.723-1.943.458-4.534.573-5.334.267-8.688-1.106-3.353-1.41-4.649-4.382t-.457-7.391l3.183-19.205h-4.677l-2.205 13.883q-.929 5.636-4.311 9.782-3.383 4.11-8.555 6.333-5.174 2.221-11.54 2.255-6.365-.034-10.809-2.255-4.41-2.221-6.4-6.333-1.562-3.312-1.284-7.576a25.9 25.9 0 0 1-3 5.707q-3.43 4.915-8.84 7.696-5.372 2.744-12.307 2.744t-11.43-2.744q-4.46-2.782-6.25-7.696-.85-2.354-1.046-5.072-1.197 3.791-3.51 6.825-3.164 4.152-8.117 6.439-4.915 2.248-11.24 2.248-6.936 0-11.432-2.744-4.457-2.782-6.249-7.696a18 18 0 0 1-.747-2.76q-.879 3.87-3.695 6.722-3.087 3.125-7.811 4.801t-10.441 1.677q-10.06 0-15.05-4-4.992-4.04-4.535-10.48h.43l-.22-.23h25.785q-.198-.368-.656-.608-.877-.495-3.315-.99l-7.316-1.296q-6.325-1.105-9.222-4.535-2.856-3.467-1.981-8.801.724-4.23 3.43-7.126 2.744-2.896 7.202-4.344Q18.633 9.603 24.5 9.603q9.564 0 14.48 3.847 4.867 3.812 4.053 10.426l.109.09h-.119l-.004.039H29.302v-.038H18.626q.08.376.427.724.571.534 2.933.99l8.383 1.525q6.325 1.181 9.22 4.268a8.2 8.2 0 0 1 1.712 2.721q.104-1.287.332-2.645 1.029-6.554 4.458-11.469 3.466-4.953 8.878-7.697 5.41-2.781 12.346-2.781 9.41 0 14.059 4.99 3.87 4.156 3.593 10.608a25.6 25.6 0 0 1 2.756-5.12q3.43-4.953 8.84-7.697 5.41-2.781 12.345-2.781 6.897 0 11.355 2.78 4.496 2.745 6.287 7.698.844 2.271 1.06 4.89l2.366-14.885h13.813L140.216 33.6q-.365 2.288.331 4.079a5.9 5.9 0 0 0 2.354 2.785c1.105.685 2.004 1.027 3.321 1.027 1.546 0 2.335-.342 3.617-1.027a9.5 9.5 0 0 0 3.217-2.785q1.326-1.791 1.691-4.08l4.056-23.513h13.814l-.008.05h4.753L179.042 0h15.242zm-88.073 10.003a12.08 12.08 0 0 1-10.014 7.641L56.41 31.748l36.008 1.643c4.088.186 7.182 3.757 6.78 7.82L98.02 53.087l4.773-11.41a15.38 15.38 0 0 1 11.848-9.255l18.449-2.84-17.946-1.479a7.13 7.13 0 0 1-6.553-7.101V9.669z"
        fill="currentColor"
      />
    </svg>
  )
}

function PixelRabbit({ idle }) {
  return (
    <svg
      aria-hidden="true"
      className={`pixel-rabbit ${idle ? 'pixel-rabbit-idle' : ''}`}
      shapeRendering="crispEdges"
      viewBox="0 0 180 220"
      xmlns="http://www.w3.org/2000/svg"
    >
      <g className="rabbit-ears">
        <rect x="60" y="80" width="10" height="60" fill="white" />
        <rect x="170" y="80" width="10" height="60" fill="white" />
        <rect x="130" y="160" width="10" height="60" fill="white" />
        <rect x="20" y="140" width="10" height="70" fill="white" />
        <rect y="150" width="10" height="20" fill="white" />
        <path
          clipRule="evenodd"
          d="M100 30H90V70H160V80H170V140H160V150H90V160H130V210H120V200H110V180H100V210H80V200H90V190H50V200H40V210H30V140H40V130H60V140H70V80H80V10H100V30ZM70 150H80V140H70V150ZM130 140H140V130H130V140ZM110 130H120V100H110V130ZM150 130H160V100H150V130Z"
          fill="black"
          fillRule="evenodd"
        />
        <path d="M20 170H10V150H20V170Z" fill="black" />
        <path d="M160 30H150V60H140V10H160V30Z" fill="black" />
        <rect x="10" y="140" width="10" height="10" fill="white" />
        <rect x="10" y="170" width="10" height="10" fill="white" />
        <rect x="30" y="130" width="10" height="10" fill="white" />
        <rect x="70" y="140" width="10" height="10" fill="white" />
        <rect x="130" y="130" width="10" height="10" fill="#3ECF74" />
        <rect x="160" y="140" width="10" height="10" fill="white" />
        <rect x="70" y="190" width="10" height="20" fill="white" />
        <rect x="50" y="190" width="10" height="20" fill="white" />
        <rect x="50" y="190" width="40" height="10" fill="white" />
        <rect x="30" y="210" width="20" height="10" fill="white" />
        <rect x="80" y="210" width="20" height="10" fill="white" />
        <rect x="110" y="210" width="30" height="10" fill="white" />
        <rect x="40" y="120" width="30" height="10" fill="white" />
        <rect x="40" y="200" width="10" height="20" fill="white" />
        <rect x="110" y="200" width="10" height="20" fill="white" />
        <rect x="100" y="180" width="10" height="30" fill="white" />
        <rect x="150" y="100" width="10" height="30" fill="white" />
        <rect x="110" y="100" width="10" height="30" fill="white" />
        <rect x="160" y="10" width="10" height="70" fill="white" />
        <rect x="70" y="10" width="10" height="70" fill="white" />
        <rect x="90" y="30" width="10" height="40" fill="#3ECF74" />
        <rect x="150" y="30" width="10" height="40" fill="#3ECF74" />
        <rect x="100" y="10" width="10" height="60" fill="white" />
        <rect x="100" y="60" width="50" height="10" fill="white" />
        <rect x="90" y="150" width="70" height="10" fill="white" />
        <rect x="80" width="20" height="10" fill="white" />
        <rect x="140" width="20" height="10" fill="white" />
        <rect x="130" y="10" width="10" height="60" fill="white" />
      </g>
    </svg>
  )
}

function PixelBug() {
  return (
    <svg
      aria-hidden="true"
      className="pixel-bug"
      shapeRendering="crispEdges"
      viewBox="0 0 120 120"
      xmlns="http://www.w3.org/2000/svg"
    >
      <rect x="40" y="20" width="10" height="20" fill="#FFFFFF" />
      <rect x="70" y="20" width="10" height="20" fill="#FFFFFF" />
      <rect x="30" y="40" width="60" height="10" fill="#FFFFFF" />
      <rect x="20" y="50" width="80" height="30" fill="#FFFFFF" />
      <rect x="30" y="80" width="60" height="10" fill="#FFFFFF" />
      <rect x="40" y="90" width="10" height="20" fill="#FFFFFF" />
      <rect x="70" y="90" width="10" height="20" fill="#FFFFFF" />
      <rect x="50" y="50" width="10" height="10" fill="#0A0A0A" />
      <rect x="60" y="50" width="10" height="10" fill="#3ECF74" />
      <rect x="10" y="55" width="10" height="10" fill="#FFFFFF" />
      <rect x="100" y="55" width="10" height="10" fill="#FFFFFF" />
    </svg>
  )
}

function StoryBackground({ scrollY }) {
  return (
    <div aria-hidden="true" className="story-background">
      <div className="story-stars" />
      <div
        className="story-cloud story-cloud-left"
        style={{ transform: `translate3d(0, ${scrollY * 0.25}px, 0)` }}
      />
      <div
        className="story-cloud story-cloud-right"
        style={{ transform: `translate3d(0, ${scrollY * 0.22}px, 0)` }}
      />
      <div
        className="story-mountains story-mountains-far"
        style={{ transform: `translate3d(0, ${scrollY * 0.1}px, 0)` }}
      />
      <div
        className="story-mountains story-mountains-mid"
        style={{ transform: `translate3d(0, ${scrollY * 0.18}px, 0)` }}
      />
    </div>
  )
}

function DemoPanel() {
  return (
    <div className="demo-video-panel">
      <div className="demo-window-bar">
        <span />
        <span />
        <span />
        <p>app.scoutqa.ai</p>
      </div>
      <div className="demo-video-shell">
        <video
          autoPlay
          className="demo-video"
          loop
          muted
          playsInline
          src="/Interact.mov"
        >
          Your browser does not support the demo video.
        </video>
      </div>
    </div>
  )
}

function LogoCell({ logo, onClick }) {
  const content =
    typeof logo === 'string' ? (
      <span>{logo}</span>
    ) : (
      <img alt={logo.name} className="logo-mark" src={logo.src} />
    )

  if (onClick) {
    return (
      <button
        aria-label={`Open ${typeof logo === 'string' ? logo : logo.name}`}
        className="logo-cell logo-cell-button"
        onClick={onClick}
        type="button"
      >
        {content}
      </button>
    )
  }

  if (typeof logo === 'string') {
    return (
      <div className="logo-cell" role="img" aria-label={logo}>
        {content}
      </div>
    )
  }

  return <div className="logo-cell">{content}</div>
}

function AlternativeTo({ label = 'BETTER THAN', onLogoClick, uspText, logos }) {
  return (
    <div className="alternative-strip fade-section">
      {uspText ? <div className="alternative-divider" /> : null}
      <div className="alternative-row">
        <div className="alternative-label">
          <GitBranch size={12} />
          <span>{label}</span>
        </div>
        <div className="alternative-logos">
          {logos.map((logo) => (
            <LogoCell
              key={typeof logo === 'string' ? logo : logo.name}
              logo={logo}
              onClick={
                typeof logo === 'object' && logo.route && onLogoClick
                  ? () => onLogoClick(logo.route)
                  : undefined
              }
            />
          ))}
        </div>
      </div>
    </div>
  )
}

function PlaywrightComparePage({ onNavigateHome }) {
  return (
    <main className="page-shell compare-page-shell">
      <section className="compare-hero">
        <div className="compare-hero-copy fade-section is-visible">
          <p className="section-kicker">Scout vs Playwright</p>
          <h1>Why ScoutQA is a better fit for vibe testing than Playwright</h1>
          <p className="compare-intro">
            Playwright is strong when you want authored test automation. ScoutQA is better when you want
            real-user quality feedback fast, without building and maintaining the test system yourself.
          </p>
          <div className="compare-actions">
            <button className="button button-primary" onClick={onNavigateHome} type="button">
              Back to Homepage
              <ArrowRight size={16} />
            </button>
          </div>
        </div>
      </section>

      <section className="compare-grid">
        {[
          {
            title: 'Without configuration',
            scout: [
              'Paste a URL and run immediately',
              'No browser setup or test project scaffolding',
              'No selectors, fixtures, or assertions to maintain',
            ],
            playwright: [
              'Requires project setup and test structure',
              'Needs authored scripts and maintained selectors',
              'Extra work whenever the UI changes',
            ],
            visual: 'Zero setup. URL in, report out.',
          },
          {
            title: 'Better report',
            scout: [
              'Findings ranked by impact',
              'Screenshots, plain-English summaries, and fix prompts together',
              'Built for fast triage, not raw logs',
            ],
            playwright: [
              'You get execution results, but reporting quality depends on your setup',
              'Debugging context usually needs extra tooling',
              'Human-readable issue summaries are not the default output',
            ],
            visual: 'Issue report, screenshots, and fix prompts in one loop.',
          },
          {
            title: 'Tracking',
            scout: [
              'Knowledge accumulates over repeated runs',
              'Bugs stay centralized in one place',
              'Continuous updates make regressions easy to spot',
            ],
            playwright: [
              'Execution history exists, but product knowledge does not compound the same way',
              'Bugs are often split across CI, dashboards, and manual notes',
              'Continuous maintenance stays on the team',
            ],
            visual: 'Better knowledge. Centralized bugs. Continuous updates.',
          },
        ].map((section) => (
          <article className="compare-card fade-section is-visible" key={section.title}>
            <div className="compare-card-copy">
              <p className="section-kicker">{section.title}</p>
              <div className="compare-columns">
                <div className="compare-column compare-column-scout">
                  <h2>ScoutQA</h2>
                  <ul className="compare-list">
                    {section.scout.map((item) => (
                      <li key={item}>
                        <Check size={14} />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
                <div className="compare-column compare-column-playwright">
                  <h2>Playwright</h2>
                  <ul className="compare-list compare-list-muted">
                    {section.playwright.map((item) => (
                      <li key={item}>
                        <span className="compare-dot" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>

            <div className="compare-visual">
              <div className="compare-visual-window">
                <div className="compare-visual-top">
                  <span />
                  <span />
                  <span />
                </div>
                <div className="compare-visual-body">
                  <div className="compare-visual-badge">Scout run</div>
                  <strong>{section.visual}</strong>
                  <div className="compare-visual-bars">
                    <span />
                    <span />
                    <span />
                  </div>
                  <div className="compare-visual-footer">
                    <span>No config</span>
                    <i />
                    <span>Better report</span>
                    <i />
                    <span>Continuous tracking</span>
                  </div>
                </div>
              </div>
            </div>
          </article>
        ))}
      </section>
    </main>
  )
}

function PlatformSectionContent({ onLogoSelect }) {
  return (
    <>
      <div className="section-heading fade-section">
        <h2>Test software build on any platform</h2>
      </div>
      <div className="platform-rows">
        {platformRows.map((row) => (
          <div className="platform-row fade-section" key={row.label}>
            <p className="row-label">{row.label}</p>
            <div className="logo-grid">
              {row.logos.map((logo) => (
                <LogoCell key={logo.name} logo={logo} onClick={() => onLogoSelect(logo)} />
              ))}
            </div>
          </div>
        ))}
      </div>
    </>
  )
}

function PlatformPromptModal({ onClose, tool }) {
  if (!tool) {
    return null
  }

  const details = platformToolDetails[tool.id]

  if (!details) {
    return null
  }

  return (
    <div className="platform-modal-backdrop" onClick={onClose} role="presentation">
      <div
        aria-labelledby="platform-modal-title"
        aria-modal="true"
        className="platform-modal"
        onClick={(event) => event.stopPropagation()}
        role="dialog"
      >
        <button
          aria-label="Close platform prompt modal"
          className="platform-modal-close"
          onClick={onClose}
          type="button"
        >
          <X size={16} />
        </button>

        <div className="platform-modal-columns">
          <section className="platform-modal-pane platform-prompt-pane">
            <div className="platform-modal-header">
              <div className="platform-modal-logo">
                <img alt={tool.name} className="logo-mark" src={tool.src} />
              </div>
              <div>
                <p className="platform-modal-kicker">Prompt to add in {details.audience}</p>
                <h3 id="platform-modal-title">Run ScoutQA from {tool.name}</h3>
              </div>
            </div>

            <p className="platform-modal-copy">
              Paste this into {details.audience} to run ScoutQA against your{' '}
              {details.context}. Replace <code>[YOUR_URL]</code> before running.
            </p>

            <pre className="platform-prompt-block">
              <code>{details.prompt}</code>
            </pre>
          </section>

          <section className="platform-modal-pane platform-visual-pane">
            <div className="platform-visual-frame">
              <div className="visual-glow" />
              <div className="platform-visual-window">
                <div className="platform-visual-toolbar">
                  <span />
                  <span />
                  <span />
                  <p>{tool.name}</p>
                </div>

                <div className="platform-visual-body">
                  <div className="platform-visual-card">
                    <small>Scout run</small>
                    <strong>{details.context}</strong>
                    <span>Scan launched from {details.audience}</span>
                  </div>

                  <div className="platform-visual-output">
                    {details.output.map((item) => (
                      <div className="platform-output-row" key={item}>
                        <span className="platform-output-dot" />
                        <span>{item}</span>
                      </div>
                    ))}
                  </div>

                  <div className="platform-visual-footer">
                    <span>Find</span>
                    <i />
                    <span>Fix</span>
                    <i />
                    <span>Verify</span>
                  </div>
                </div>
              </div>
            </div>
          </section>
        </div>
      </div>
    </div>
  )
}

function StepVisual({ variant }) {
  if (variant === 'architecture') {
    return (
      <div className="visual-frame visual-architecture">
        <div className="visual-glow" />
        <div className="scout-composer">
          <div className="scout-composer-prompt">
            <div aria-hidden="true" className="scout-composer-input" />
            <span className="scout-composer-counter">0 / 5,000</span>
          </div>
          <div className="scout-composer-actions">
            <button className="scout-chip" type="button">
              <Sparkles size={18} />
              <span>Smart mode</span>
              <ChevronDown size={16} />
            </button>
            <div className="scout-chip scout-chip-url">
              <Globe size={18} />
              <span className="scout-chip-placeholder" />
            </div>
            <button className="scout-run-button" type="button">
              <Play size={18} />
            </button>
          </div>
        </div>
      </div>
    )
  }

  if (variant === 'network') {
    return (
      <div className="visual-frame visual-network">
        <div className="visual-glow" />
        <div className="service-stack">
          <div className="service-card service-card-top">
            <div className="service-title">
              <span className="service-orb" />
              <div>
                <strong>ackee analytics</strong>
                <span>api-prod.up.railway.app</span>
              </div>
            </div>
            <div className="service-meta">
              <span className="service-check">✓</span>
              <span>Online</span>
            </div>
          </div>
          <div className="pixel-stream" aria-hidden="true">
            {Array.from({ length: 32 }).map((_, index) => (
              <span key={index} />
            ))}
          </div>
          <div className="stack-connector-pill network-pill-wide">
            <span className="service-check">✓</span>
            <span>TCP:5432</span>
            <i />
            <span>Private</span>
            <i />
            <span>Encrypted</span>
            <i />
            <span>&lt;1ms</span>
          </div>
          <div className="service-card service-card-bottom">
            <div className="service-title">
              <span className="service-orb service-orb-db" />
              <div>
                <strong>postgres</strong>
                <span>Primary database</span>
              </div>
            </div>
            <div className="service-meta">
              <span className="service-check">✓</span>
              <span>2 days ago via CLI</span>
            </div>
          </div>
        </div>
      </div>
    )
  }

  if (variant === 'report') {
    return (
      <div className="visual-frame visual-report">
        <div className="visual-glow" />
        <div className="report-score">
          <span>Vibe score</span>
          <strong>82</strong>
          <small>Ready in 1m 42s</small>
        </div>
        <div className="report-list">
          {[
            'Checkout button hidden on iPhone width',
            'Navigation label unclear on first visit',
            'Error recovery missing after failed form submit',
          ].map((item) => (
            <div className="report-item" key={item}>
              <Sparkles size={14} />
              <span>{item}</span>
            </div>
          ))}
        </div>
        <div className="report-footer-bar">
          <span>3 screenshots</span>
          <i />
          <span>1 replay</span>
          <i />
          <span>Fix prompts included</span>
        </div>
      </div>
    )
  }

  if (variant === 'monitoring') {
    return (
      <div className="visual-frame visual-monitoring">
        <div className="visual-glow" />
        <div className="cli-frame">
          <div className="cli-toolbar">
            <span />
            <span />
            <span />
            <p>Terminal</p>
          </div>
          <div className="cli-body">
            <div className="cli-command-card">
              <span className="cli-prompt">$</span>
              <code>scoutqa --url https://your-app.com --prompt "Test the homepage"</code>
            </div>

            <div className="cli-output">
              {[
                'Connecting to https://your-app.com',
                'Running Scout flow scan on homepage',
                '3 issues found, 3 fix prompts generated',
                'Ready to re-run verification',
              ].map((item, index) => (
                <div className="cli-output-row" key={item}>
                  <span className={`cli-status-dot ${index === 2 ? 'cli-status-dot-alert' : ''}`} />
                  <span>{item}</span>
                </div>
              ))}
            </div>

            <div className="cli-footer-pill">
              <span>CLI</span>
              <i />
              <span>Find</span>
              <i />
              <span>Fix</span>
              <i />
              <span>Verify</span>
            </div>
          </div>
        </div>
      </div>
    )
  }

  return (
    <div className="visual-frame visual-knowledge">
      <div className="visual-glow" />
      <div className="knowledge-surface">
        <div className="knowledge-board">
          <div className="knowledge-board-inner">
            <svg
              aria-hidden="true"
              className="knowledge-links"
              preserveAspectRatio="none"
              viewBox="0 0 1000 560"
            >
              {knowledgePaths.map((path) => (
                <path className="knowledge-link-path" d={path} key={path} />
              ))}
            </svg>

            {knowledgeNodes.map((node) => (
              <div
                className={`knowledge-node ${node.className ?? ''}`}
                key={node.id}
                style={node.style}
              >
                <span className="knowledge-node-status" aria-hidden="true">
                  ✓
                </span>
                <span>{node.label}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}

function MetricRow({ active, delay, label, target }) {
  const value = useCountUp(target, active, 1800, delay)
  const display = formatCount(value)

  return (
    <div className="metric-row">
      <span className="metric-label">{label}</span>
      <div className="metric-digits" aria-label={display}>
        {display.split('').map((character, index) => (
          <span className={`digit-card ${character === ',' ? 'digit-comma' : ''}`} key={`${label}-${index}-${character}`}>
            {character}
          </span>
        ))}
      </div>
    </div>
  )
}

function TestimonialCard({ label, name, role }) {
  return (
    <article className="testimonial-card">
      <p className="testimonial-label">{label}</p>
      <blockquote>
        “Awaiting approved Scout customer quote for launch. The final testimonial
        copy should replace this placeholder before publishing.”
      </blockquote>
      <footer>
        <strong>{name}</strong>
        <span>{role}</span>
      </footer>
    </article>
  )
}

function FaqItem({ answer, isOpen, onToggle, question }) {
  return (
    <div className={`faq-item ${isOpen ? 'faq-open' : ''}`}>
      <button className="faq-trigger" onClick={onToggle} type="button">
        <span>{question}</span>
        <span className="faq-icon">{isOpen ? '−' : '+'}</span>
      </button>
      <div className="faq-answer">
        <p>{answer}</p>
      </div>
    </div>
  )
}

function App() {
  const [pathname, setPathname] = useState(normalizePath(window.location.pathname))
  const [heroUrl, setHeroUrl] = useState('')
  const [ctaUrl, setCtaUrl] = useState('')
  const [formError, setFormError] = useState('')
  const [scrollY, setScrollY] = useState(0)
  const [activeStepId, setActiveStepId] = useState('step1')
  const [openFaqIndex, setOpenFaqIndex] = useState(0)
  const [metricsVisible, setMetricsVisible] = useState(false)
  const [selectedPlatformTool, setSelectedPlatformTool] = useState(null)
  const sectionRefs = useRef({})

  useEffect(() => {
    const handleScroll = () => {
      setScrollY(window.scrollY)
    }

    handleScroll()
    window.addEventListener('scroll', handleScroll, { passive: true })

    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  useEffect(() => {
    const handlePopState = () => setPathname(normalizePath(window.location.pathname))

    window.addEventListener('popstate', handlePopState)

    return () => window.removeEventListener('popstate', handlePopState)
  }, [])

  useEffect(() => {
    const elements = Array.from(document.querySelectorAll('.fade-section'))

    if (elements.length === 0) {
      return undefined
    }

    if (!('IntersectionObserver' in window)) {
      elements.forEach((element) => element.classList.add('is-visible'))
      return undefined
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible')
            observer.unobserve(entry.target)
          }
        })
      },
      {
        rootMargin: '0px 0px -10% 0px',
        threshold: 0.12,
      },
    )

    elements.forEach((element) => observer.observe(element))

    return () => observer.disconnect()
  }, [])

  useEffect(() => {
    if (!selectedPlatformTool) {
      return undefined
    }

    const handleKeyDown = (event) => {
      if (event.key === 'Escape') {
        setSelectedPlatformTool(null)
      }
    }

    const previousOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    window.addEventListener('keydown', handleKeyDown)

    return () => {
      document.body.style.overflow = previousOverflow
      window.removeEventListener('keydown', handleKeyDown)
    }
  }, [selectedPlatformTool])

  useEffect(() => {
    const elements = timelineSteps
      .map((step) => sectionRefs.current[step.id])
      .filter((element) => element instanceof HTMLElement)

    if (elements.length === 0) {
      return undefined
    }

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio)

        if (visible[0]) {
          setActiveStepId(visible[0].target.dataset.section)
        }
      },
      {
        rootMargin: '-25% 0px -45% 0px',
        threshold: [0.2, 0.45, 0.7],
      },
    )

    elements.forEach((element) => observer.observe(element))

    return () => observer.disconnect()
  }, [])

  useEffect(() => {
    const metricsSection = sectionRefs.current.metrics

    if (!(metricsSection instanceof HTMLElement)) {
      return undefined
    }

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0]?.isIntersecting) {
          setMetricsVisible(true)
          observer.disconnect()
        }
      },
      { threshold: 0.35 },
    )

    observer.observe(metricsSection)

    return () => observer.disconnect()
  }, [])

  const setSectionRef = (id) => (node) => {
    if (node) {
      sectionRefs.current[id] = node
      return
    }

    delete sectionRefs.current[id]
  }

  const submitUrl = (rawValue) => {
    const trimmed = rawValue.trim()

    if (!trimmed) {
      setFormError('Enter a URL to start scouting.')
      return
    }

    const normalized = /^https?:\/\//i.test(trimmed) ? trimmed : `https://${trimmed}`

    try {
      const parsed = new URL(normalized)
      setFormError('')
      window.location.href = `https://app.scoutqa.ai?url=${encodeURIComponent(parsed.toString())}`
    } catch {
      setFormError('Enter a valid URL.')
    }
  }

  const navigateTo = (path) => {
    const nextPath = normalizePath(path)

    if (normalizePath(window.location.pathname) !== nextPath) {
      window.history.pushState({}, '', nextPath)
      setPathname(nextPath)
    }

    window.scrollTo(0, 0)
  }

  const isPlaywrightComparePage =
    pathname === '/playwrite-compare' || pathname === '/playwright-compare'

  if (isPlaywrightComparePage) {
    return (
      <div className="app-shell">
        <StoryBackground scrollY={scrollY} />

        <header className="site-header">
          <button aria-label="Scout homepage" className="brand brand-button" onClick={() => navigateTo('/')} type="button">
            <ScoutWordmark />
          </button>
          <div className="header-actions">
            <a className="button button-ghost" href="https://app.scoutqa.ai" rel="noreferrer" target="_blank">
              Sign in
            </a>
            <a className="button button-primary" href="https://app.scoutqa.ai" rel="noreferrer" target="_blank">
              Start free
              <ArrowRight size={16} />
            </a>
          </div>
        </header>

        <PlaywrightComparePage onNavigateHome={() => navigateTo('/')} />
      </div>
    )
  }

  return (
    <div className="app-shell">
      <StoryBackground scrollY={scrollY} />

      <header className="site-header">
        <button aria-label="Scout homepage" className="brand brand-button" onClick={() => navigateTo('/')} type="button">
          <ScoutWordmark />
        </button>
        <div className="header-actions">
          <a className="button button-ghost" href="https://app.scoutqa.ai" rel="noreferrer" target="_blank">
            Sign in
          </a>
          <a className="button button-primary" href="https://app.scoutqa.ai" rel="noreferrer" target="_blank">
            Start free
            <ArrowRight size={16} />
          </a>
        </div>
      </header>

      <main className="page-shell">
        <section className="hero-section" data-section="hero" ref={setSectionRef('hero')}>
          <div className="hero-copy fade-section">
            <h1>Ship it - Scout vibe test it</h1>
            <div className="hero-subcopy">
              <p>Find out if it actually works for customers who didn&apos;t</p>
              <p>Paste your URL. Get a real quality report in seconds</p>
            </div>
            <form
              className="url-form"
              onSubmit={(event) => {
                event.preventDefault()
                submitUrl(heroUrl)
              }}
            >
              <input
                aria-label="Enter your URL"
                name="hero-url"
                onChange={(event) => setHeroUrl(event.target.value)}
                placeholder="Enter your URL"
                type="text"
                value={heroUrl}
              />
              <button className="button button-primary" type="submit">
                Start Scouting
              </button>
            </form>
            <p className="form-error">{formError}</p>
            <div className="hero-mascots">
              <PixelRabbit />
              <PixelBug />
            </div>
          </div>
        </section>

        <section className="action-section bleed-up">
          <div className="section-heading fade-section">
            {/* <h2>See Scout in Action</h2> */}
            {/* <p>
              From pasting a URL to a full test report in minutes.
            </p> */}
          </div>
          <div className="demo-card fade-section">
            <DemoPanel />
          </div>
        </section>

        <section className="timeline-section">
          <div className="timeline-shell">
            {timelineSteps.map((step, index) => (
              <div className="timeline-group" key={step.id}>
                <section
                  className="step-section"
                  data-section={step.id}
                  ref={setSectionRef(step.id)}
                >
                  <div className="timeline-column" aria-hidden="true">
                    <div className={`timeline-node ${activeStepId === step.id ? 'timeline-node-active' : ''}`} />
                    {index < timelineSteps.length - 1 && <div className="timeline-line" />}
                  </div>

                  <div className="step-copy fade-section">
                    <p className="section-kicker">{step.sectionName}</p>
                    <h2>
                      {step.title.split('\n').map((line) => (
                        <span className="title-line" key={line}>
                          {line}
                        </span>
                      ))}
                    </h2>
                    {step.body && <p className="step-body">{step.body}</p>}
                    {step.bodySecondary && (
                      <p className="step-body step-body-secondary">{step.bodySecondary}</p>
                    )}
                    {step.bullets && (
                      <ul className="step-bullets">
                        {step.bullets.map((bullet) => (
                          <li key={bullet}>
                            <Sparkles size={14} />
                            <span>{bullet}</span>
                          </li>
                        ))}
                      </ul>
                    )}
                    {step.alternative && (
                      <AlternativeTo
                        label={step.alternative.label}
                        onLogoClick={navigateTo}
                        logos={step.alternative.logos}
                        uspText={step.alternative.uspText}
                      />
                    )}
                  </div>

                  <div className="step-visual fade-section">
                    <StepVisual variant={step.visual} />
                  </div>
                </section>
                {step.id === 'step4' ? (
                  <section className="platform-section platform-section-inline">
                    <PlatformSectionContent onLogoSelect={setSelectedPlatformTool} />
                  </section>
                ) : null}
              </div>
            ))}
          </div>
        </section>

        <section className="testimonial-section" id="customer-stories">
          <div className="section-heading fade-section">
            <h2>Trusted by builders, marketplace and SaaS company</h2>
            <a className="ghost-link" href="#customer-stories">
              Read customer stories
              <ArrowRight size={14} />
            </a>
          </div>
          <div className="testimonial-grid">
            {testimonials.map((testimonial) => (
              <TestimonialCard key={testimonial.label} {...testimonial} />
            ))}
          </div>
        </section>

        <section className="metrics-section" ref={setSectionRef('metrics')}>
          <div className="metrics-card fade-section">
            <div className="section-heading">
              <h2>86,000+ issues found (and counting)</h2>
              <p>Real-time stats across all Scout users</p>
            </div>
            <div className="metrics-grid">
              {metrics.map((metric, index) => (
                <MetricRow
                  active={metricsVisible}
                  delay={index * 150}
                  key={metric.label}
                  label={metric.label}
                  target={metric.target}
                />
              ))}
            </div>
          </div>
        </section>

        <section className="final-cta-section" data-section="cta" ref={setSectionRef('cta')}>
          <div className="final-cta-card fade-section">
            <div className="final-copy">

              <h2>
                <span className="title-line">Vibe testing is</span>
                <span className="title-line">the new future of builders</span>
              </h2>
            </div>
            <form
              className="url-form final-form"
              onSubmit={(event) => {
                event.preventDefault()
                submitUrl(ctaUrl)
              }}
            >
              <input
                aria-label="Enter your URL"
                name="cta-url"
                onChange={(event) => setCtaUrl(event.target.value)}
                placeholder="Enter your URL"
                type="text"
                value={ctaUrl}
              />
              <button className="button button-primary" type="submit">
                Start Scouting
              </button>
            </form>

          </div>
        </section>

        <section className="faq-section">
          <div className="faq-shell">
            <div className="section-heading section-heading-dark fade-section">
              <h2>Frequently Asked Questions</h2>
            </div>
            <div className="faq-list">
              {faqs.map((faq, index) => (
                <FaqItem
                  answer={faq.answer}
                  isOpen={openFaqIndex === index}
                  key={faq.question}
                  onToggle={() => setOpenFaqIndex(openFaqIndex === index ? -1 : index)}
                  question={faq.question}
                />
              ))}
            </div>
          </div>
        </section>
      </main>

      <PlatformPromptModal
        onClose={() => setSelectedPlatformTool(null)}
        tool={selectedPlatformTool}
      />
    </div>
  )
}

export default App
