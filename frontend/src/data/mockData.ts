import type {
  AppNotification,
  AppPersistedState,
  ConnectionStatus,
  JobListing,
  Member,
  Post,
} from "../types";
import { STORAGE_VERSION } from "../utils/storage";

const HOUR = 60 * 60 * 1000;
const DAY = 24 * HOUR;

function hoursAgo(hours: number): string {
  return new Date(Date.now() - hours * HOUR).toISOString();
}

function daysAgo(days: number): string {
  return new Date(Date.now() - days * DAY).toISOString();
}

export const CURRENT_USER_ID = "member-me";

export const INITIAL_MEMBERS: Member[] = [
  {
    id: CURRENT_USER_ID,
    name: "Aarav Mehta",
    headline: "Frontend Engineer · React, TypeScript & Design Systems",
    location: "Bengaluru, India",
    company: "Northstar Labs",
    avatarTone: "spruce",
    coverPattern: "strata",
    about:
      "I build fast, accessible web interfaces with React, TypeScript, and modern CSS. Focused on component architecture, design-system hygiene, and turning messy product workflows into calm, predictable tools. Currently exploring internship and junior frontend engineering roles for Summer 2027.",
    skills: [
      "React",
      "TypeScript",
      "Tailwind CSS",
      "Accessibility (WCAG)",
      "Vite",
      "Design Systems",
      "REST APIs",
      "State Management",
    ],
    experience: [
      {
        id: "exp-me-1",
        role: "Frontend Engineering Intern",
        company: "Northstar Labs",
        location: "Bengaluru · Hybrid",
        period: "May 2026 – Present",
        summary:
          "Built reusable table, filter, and modal primitives in React 19 and TypeScript. Reduced keyboard navigation issues across onboarding flows and trimmed bundle size by 18% through route-level code splitting.",
      },
      {
        id: "exp-me-2",
        role: "Web Developer Lead",
        company: "Campus Open Source Collective",
        location: "Pune, India",
        period: "Aug 2025 – Apr 2026",
        summary:
          "Maintained the student club portal and event registration UI used by 1,200+ students. Introduced strict TypeScript checks, PR review checklists, and automated linting.",
      },
    ],
    education: [
      {
        id: "edu-me-1",
        school: "Pune Institute of Computer Technology",
        degree: "B.E. in Computer Engineering",
        period: "2023 – 2027",
        note: "Coursework: Data Structures, Operating Systems, Human-Computer Interaction, Web Engineering.",
      },
    ],
    mutualConnections: 0,
    profileViews: 248,
    postImpressions: 3420,
    openTo: "Frontend internships & entry-level roles",
    website: "aaravmehta.dev",
    isCurrentUser: true,
  },
  {
    id: "member-priya",
    name: "Priya Nair",
    headline: "Staff Product Designer at Fieldnote · Design Systems",
    location: "San Francisco, CA",
    company: "Fieldnote",
    avatarTone: "terracotta",
    coverPattern: "grid",
    about:
      "Designing quiet software for people who spend eight hours a day in front of a browser. I care deeply about typographic rhythm, clear empty states, and making complex data legible without visual noise.",
    skills: [
      "Design Systems",
      "Figma",
      "Interaction Design",
      "Typography",
      "Prototyping",
      "Usability Testing",
    ],
    experience: [
      {
        id: "exp-priya-1",
        role: "Staff Product Designer",
        company: "Fieldnote",
        location: "San Francisco · Hybrid",
        period: "2023 – Present",
        summary:
          "Leading the core workspace design language and accessibility standards across web and desktop clients.",
      },
      {
        id: "exp-priya-2",
        role: "Senior Product Designer",
        company: "Linearity Works",
        location: "New York, NY",
        period: "2020 – 2023",
        summary:
          "Redesigned the collaborative review workflow, cutting average task completion time by 31%.",
      },
    ],
    education: [
      {
        id: "edu-priya-1",
        school: "Rhode Island School of Design",
        degree: "BFA in Graphic Design",
        period: "2014 – 2018",
      },
    ],
    mutualConnections: 19,
    profileViews: 612,
    postImpressions: 12800,
    website: "priyanair.design",
  },
  {
    id: "member-marcus",
    name: "Marcus Chen",
    headline: "Principal Frontend Engineer at Harbor Cloud",
    location: "Seattle, WA",
    company: "Harbor Cloud",
    avatarTone: "cobalt",
    coverPattern: "lines",
    about:
      "Writing about React rendering performance, TypeScript API design, and pragmatic frontend architecture. Mentor to early-career engineers breaking into product teams.",
    skills: [
      "React",
      "TypeScript",
      "Performance Profiling",
      "Vite",
      "Testing Library",
      "Web Standards",
    ],
    experience: [
      {
        id: "exp-marcus-1",
        role: "Principal Frontend Engineer",
        company: "Harbor Cloud",
        location: "Seattle · Remote",
        period: "2024 – Present",
        summary:
          "Overseeing dashboard architecture, developer tooling, and client telemetry for 40k+ active developer teams.",
      },
    ],
    education: [
      {
        id: "edu-marcus-1",
        school: "University of Washington",
        degree: "M.S. in Computer Science",
        period: "2016 – 2018",
      },
    ],
    mutualConnections: 27,
    profileViews: 840,
    postImpressions: 19400,
  },
  {
    id: "member-elena",
    name: "Elena Rostova",
    headline: "Engineering Manager at Quarry Data · Hiring Full-Stack",
    location: "Berlin, Germany",
    company: "Quarry Data",
    avatarTone: "plum",
    coverPattern: "dots",
    about:
      "I lead two platform teams building SQL notebooks and observability pipelines. I enjoy reading thoughtful engineering portfolios and helping juniors prepare for practical technical interviews.",
    skills: [
      "Engineering Management",
      "Hiring",
      "TypeScript",
      "SQL",
      "Distributed Systems",
      "Mentoring",
    ],
    experience: [
      {
        id: "exp-elena-1",
        role: "Engineering Manager",
        company: "Quarry Data",
        location: "Berlin · Hybrid",
        period: "2022 – Present",
        summary:
          "Grew the web platform group from 4 to 14 engineers while shipping the collaborative query studio.",
      },
    ],
    education: [
      {
        id: "edu-elena-1",
        school: "Technical University of Munich",
        degree: "B.Sc. in Informatics",
        period: "2013 – 2016",
      },
    ],
    mutualConnections: 12,
    profileViews: 505,
    postImpressions: 9100,
    openTo: "Hiring frontend & full-stack engineers",
  },
  {
    id: "member-david",
    name: "David Okafor",
    headline: "Senior Software Engineer · Web Accessibility & Core UI",
    location: "London, UK",
    company: "CivicGrid",
    avatarTone: "moss",
    coverPattern: "horizon",
    about:
      "Accessibility isn't a checklist added before launch. I help engineering teams build semantic, keyboard-first interfaces that hold up under real assistive technology.",
    skills: [
      "WCAG 2.2",
      "ARIA",
      "Screen Readers",
      "React",
      "CSS Architecture",
      "Playwright",
    ],
    experience: [
      {
        id: "exp-david-1",
        role: "Senior Software Engineer",
        company: "CivicGrid",
        location: "London · Hybrid",
        period: "2023 – Present",
        summary:
          "Led the company-wide migration to accessible dialog, combobox, and form primitives across 6 products.",
      },
    ],
    education: [
      {
        id: "edu-david-1",
        school: "Imperial College London",
        degree: "MEng Computing",
        period: "2016 – 2020",
      },
    ],
    mutualConnections: 15,
    profileViews: 392,
    postImpressions: 6700,
  },
  {
    id: "member-hannah",
    name: "Hannah Kim",
    headline: "Product Manager at Trestle · Developer Workflows",
    location: "Toronto, Canada",
    company: "Trestle",
    avatarTone: "ochre",
    coverPattern: "grid",
    about:
      "Bridging engineering craft and customer clarity. Previously a frontend developer; still love shipping copy edits and reading pull requests.",
    skills: [
      "Product Strategy",
      "User Research",
      "Roadmapping",
      "SQL",
      "Design Reviews",
    ],
    experience: [
      {
        id: "exp-hannah-1",
        role: "Senior Product Manager",
        company: "Trestle",
        location: "Toronto · Remote",
        period: "2023 – Present",
        summary:
          "Owning onboarding, activation metrics, and self-serve team workspaces.",
      },
    ],
    education: [
      {
        id: "edu-hannah-1",
        school: "University of Waterloo",
        degree: "BCS in Computer Science",
        period: "2017 – 2021",
      },
    ],
    mutualConnections: 9,
    profileViews: 284,
    postImpressions: 4200,
  },
  {
    id: "member-sam",
    name: "Sam Alvarez",
    headline: "Technical Recruiter · Early-Career Engineering",
    location: "Austin, TX",
    company: "Redwood Talent",
    avatarTone: "slate",
    coverPattern: "lines",
    about:
      "Connecting strong junior and internship candidates with small, high-ownership engineering teams. Sharing honest notes on resumes, project READMEs, and frontend interviews.",
    skills: [
      "Technical Recruiting",
      "Portfolio Reviews",
      "Interview Prep",
      "Early-Career Hiring",
    ],
    experience: [
      {
        id: "exp-sam-1",
        role: "Lead Technical Recruiter",
        company: "Redwood Talent",
        location: "Austin · Hybrid",
        period: "2022 – Present",
        summary:
          "Placed 65+ frontend, product, and full-stack interns and new grads across developer-tool startups.",
      },
    ],
    education: [
      {
        id: "edu-sam-1",
        school: "University of Texas at Austin",
        degree: "B.A. in Psychology",
        period: "2015 – 2019",
      },
    ],
    mutualConnections: 21,
    profileViews: 910,
    postImpressions: 15200,
  },
  {
    id: "member-nadia",
    name: "Nadia Haddad",
    headline: "Design Engineer at Cairn Studio · CSS & Motion",
    location: "Amsterdam, Netherlands",
    company: "Cairn Studio",
    avatarTone: "charcoal",
    coverPattern: "strata",
    about:
      "Living right in the overlap between Figma frames and production pull requests. Obsessed with sub-pixel alignment, subtle micro-interactions, and resilient responsive grids.",
    skills: [
      "CSS",
      "Tailwind CSS",
      "React",
      "Design Tokens",
      "SVG",
      "Interaction Design",
    ],
    experience: [
      {
        id: "exp-nadia-1",
        role: "Design Engineer",
        company: "Cairn Studio",
        location: "Amsterdam · Hybrid",
        period: "2024 – Present",
        summary:
          "Building client-facing editorial web apps and internal token pipelines for product teams.",
      },
    ],
    education: [
      {
        id: "edu-nadia-1",
        school: "Delft University of Technology",
        degree: "M.Sc. in Design for Interaction",
        period: "2020 – 2022",
      },
    ],
    mutualConnections: 14,
    profileViews: 430,
    postImpressions: 7850,
  },
];

export const INITIAL_CONNECTIONS: Record<string, ConnectionStatus> = {
  "member-priya": "connected",
  "member-marcus": "connected",
  "member-david": "connected",
  "member-elena": "pending",
  "member-hannah": "none",
  "member-sam": "none",
  "member-nadia": "none",
};

export const INITIAL_POSTS: Post[] = [
  {
    id: "post-1",
    authorId: "member-marcus",
    tag: "Engineering",
    createdAt: hoursAgo(2),
    content:
      "Three habits that immediately make a React + TypeScript portfolio project stand out during code review:\n\n1. Zero `any` escapes — especially on state hooks and API/storage boundaries.\n2. Real empty, loading, and error states instead of assuming the happy path.\n3. One small, well-scoped folder layout where a stranger can trace a feature in 30 seconds.\n\nNotice none of those require a fancy backend or five extra libraries.",
    likedByIds: [CURRENT_USER_ID, "member-priya", "member-david", "member-elena"],
    reposts: 14,
    bookmarkedByMe: true,
    comments: [
      {
        id: "cmt-1",
        postId: "post-1",
        authorId: "member-priya",
        content:
          "Adding #4: empty states that tell the user what to do next instead of just saying 'No data found'.",
        createdAt: hoursAgo(1.4),
      },
      {
        id: "cmt-2",
        postId: "post-1",
        authorId: "member-elena",
        content:
          "I open `src/types` and `package.json` within the first two minutes of reviewing any candidate repo. Cleanliness there tells me a lot.",
        createdAt: hoursAgo(0.8),
      },
    ],
    attachment: {
      kind: "article",
      label: "Engineering Note",
      title: "What senior engineers notice in the first 3 minutes of a repo review",
      subtitle: "4 min read · Type safety, state boundaries, and pragmatic file structure",
      accent: "cobalt",
    },
  },
  {
    id: "post-2",
    authorId: "member-priya",
    tag: "Design",
    createdAt: hoursAgo(5),
    content:
      "We replaced 14 competing card shadows and three shades of blue in our workspace with a single hairline border (`#e4e1d9`), one warm canvas tone, and one restrained spruce accent.\n\nSupport tickets didn't magically disappear, of course — but three customers unprompted wrote in saying the app feels calmer to work in all day. Restraint is a feature.",
    likedByIds: ["member-marcus", "member-nadia", "member-hannah"],
    reposts: 9,
    bookmarkedByMe: false,
    comments: [
      {
        id: "cmt-3",
        postId: "post-2",
        authorId: "member-nadia",
        content:
          "Warm neutrals + crisp 1px borders age so much better than heavy drop shadows.",
        createdAt: hoursAgo(4),
      },
    ],
    attachment: {
      kind: "metric",
      label: "Design System Audit",
      title: "Token consolidation across 42 workspace views",
      subtitle: "14 shadow tokens → 2 · 3 brand blues → 1 primary accent",
      metricValue: "−62% CSS",
      accent: "terracotta",
    },
  },
  {
    id: "post-3",
    authorId: "member-david",
    tag: "Engineering",
    createdAt: hoursAgo(11),
    content:
      "Quick accessibility win if you're building a feed or navigation bar today: audit every clickable `<div>` and bare icon.\n\nIf it triggers navigation, make it a `<Link>`. If it triggers an action, make it a `<button type=\"button\">` with an `aria-label` when there's no visible text. You get keyboard focus, Enter/Space support, and proper screen-reader announcements for free.",
    likedByIds: [CURRENT_USER_ID, "member-marcus", "member-sam"],
    reposts: 18,
    bookmarkedByMe: false,
    comments: [],
  },
  {
    id: "post-4",
    authorId: "member-sam",
    tag: "Career",
    createdAt: daysAgo(1),
    content:
      "Unpopular opinion for students building clones: a polished frontend-only app with honest scope, working state persistence, responsive layouts, and zero broken buttons beats a 'full-stack' repo whose backend doesn't start.\n\nBe transparent in your README about what is mocked and why. Hiring managers appreciate clarity far more than pretending demo buttons talk to a server.",
    likedByIds: ["member-elena", "member-hannah", "member-priya", "member-marcus", "member-david"],
    reposts: 31,
    bookmarkedByMe: true,
    comments: [
      {
        id: "cmt-4",
        postId: "post-4",
        authorId: CURRENT_USER_ID,
        content:
          "This hit home — I just rebuilt my networking app to focus on solid TypeScript, real client-side state, and accessible UI before layering on a backend later.",
        createdAt: hoursAgo(19),
      },
    ],
  },
  {
    id: "post-5",
    authorId: "member-elena",
    tag: "Leadership",
    createdAt: daysAgo(2),
    content:
      "We're opening two Summer/Fall frontend engineering internships on the Quarry Data web team (Berlin hybrid or EU/India remote overlap). You'll pair closely with designers on our query notebook and build reusable keyboard-first components.\n\nIf you've shipped a React + TypeScript project you're proud to walk through, check the Jobs tab or send a note.",
    likedByIds: ["member-sam", "member-marcus", "member-nadia"],
    reposts: 22,
    bookmarkedByMe: false,
    comments: [],
    attachment: {
      kind: "diagram",
      label: "Team Highlight",
      title: "Frontend Platform Internship · Cohort 2027",
      subtitle: "Mentorship · Code review pairing · Ship to production in week 2",
      accent: "plum",
    },
  },
  {
    id: "post-6",
    authorId: CURRENT_USER_ID,
    tag: "Product",
    createdAt: daysAgo(3),
    content:
      "Wrapped up a small design exercise this week: rethinking how feed filters, search results, and notification states stay synchronized with localStorage without feeling fragile.\n\nBiggest lesson: validate parsed JSON before trusting it on app boot. One malformed key shouldn't be able to crash the entire interface.",
    likedByIds: ["member-marcus", "member-david"],
    reposts: 3,
    bookmarkedByMe: false,
    comments: [
      {
        id: "cmt-5",
        postId: "post-6",
        authorId: "member-marcus",
        content:
          "Versioning the storage key (`v1`, `v2`) is a great habit too. Saves you so many weird bugs after schema changes.",
        createdAt: daysAgo(2),
      },
    ],
  },
];

export const INITIAL_NOTIFICATIONS: AppNotification[] = [
  {
    id: "notif-1",
    type: "comment",
    actorId: "member-marcus",
    message: "commented on your post about resilient localStorage state.",
    targetPath: "/profile/member-me",
    createdAt: hoursAgo(1.2),
    read: false,
  },
  {
    id: "notif-2",
    type: "connection_request",
    actorId: "member-nadia",
    message: "sent you a note from the Design Systems community.",
    targetPath: "/network",
    createdAt: hoursAgo(3),
    read: false,
  },
  {
    id: "notif-3",
    type: "like",
    actorId: "member-david",
    message: "liked your post on state synchronization.",
    targetPath: "/profile/member-me",
    createdAt: hoursAgo(6),
    read: false,
  },
  {
    id: "notif-4",
    type: "job",
    actorId: "member-elena",
    message: "shared a Frontend Engineering Intern role matching your React skills.",
    targetPath: "/jobs",
    createdAt: daysAgo(1),
    read: true,
  },
  {
    id: "notif-5",
    type: "connection_accepted",
    actorId: "member-priya",
    message: "accepted your connection request.",
    targetPath: "/profile/member-priya",
    createdAt: daysAgo(2),
    read: true,
  },
];

export const INITIAL_JOBS: JobListing[] = [
  {
    id: "job-1",
    title: "Frontend Engineering Intern",
    company: "Quarry Data",
    location: "Berlin, Germany",
    workMode: "Hybrid",
    compensation: "$3,800 – $4,500 / mo",
    postedAt: daysAgo(1),
    type: "Internship",
    team: "Query Studio",
    avatarTone: "plum",
    summary:
      "Partner with designers and senior engineers to build accessible, high-density data views and keyboard shortcuts inside our collaborative SQL workspace.",
    requirements: [
      "Strong fundamentals in React 18/19, TypeScript, and semantic HTML.",
      "Care for responsive layout, loading states, and clean component boundaries.",
      "Portfolio project demonstrating interactive client-side state.",
    ],
  },
  {
    id: "job-2",
    title: "Junior UI Engineer — Design Systems",
    company: "Fieldnote",
    location: "San Francisco, CA",
    workMode: "Remote",
    compensation: "$92k – $112k / yr",
    postedAt: daysAgo(2),
    type: "Full-time",
    team: "Core UI",
    avatarTone: "terracotta",
    summary:
      "Maintain and evolve our shared component library used across web and desktop. You'll ship accessible primitives, documentation, and visual polish.",
    requirements: [
      "Experience building reusable components with TypeScript and Tailwind CSS.",
      "Familiarity with WCAG contrast, focus management, and ARIA patterns.",
      "Ability to translate Figma specs into resilient CSS.",
    ],
  },
  {
    id: "job-3",
    title: "Frontend Developer (React & Vite)",
    company: "Harbor Cloud",
    location: "Seattle, WA",
    workMode: "Remote",
    compensation: "$105k – $128k / yr",
    postedAt: daysAgo(3),
    type: "Full-time",
    team: "Developer Console",
    avatarTone: "cobalt",
    summary:
      "Build fast deployment dashboards, log viewers, and team settings interfaces for tens of thousands of engineering teams.",
    requirements: [
      "2+ years or equivalent project depth in React and TypeScript.",
      "Comfort debugging render performance and bundle size with browser DevTools.",
      "Thoughtful approach to testing and incremental refactoring.",
    ],
  },
  {
    id: "job-4",
    title: "Product Design Engineer Intern",
    company: "Cairn Studio",
    location: "Amsterdam, Netherlands",
    workMode: "Hybrid",
    compensation: "€2,600 – €3,200 / mo",
    postedAt: daysAgo(4),
    type: "Internship",
    team: "Editorial Web",
    avatarTone: "charcoal",
    summary:
      "Sit between design and frontend engineering to craft tactile, calm web tools with strong typography and responsive precision.",
    requirements: [
      "Sharp visual eye for spacing, alignment, and hierarchy.",
      "Comfort writing clean CSS/Tailwind and modular React components.",
      "Curiosity about typography and micro-interactions.",
    ],
  },
  {
    id: "job-5",
    title: "Associate Accessibility Engineer",
    company: "CivicGrid",
    location: "London, UK",
    workMode: "On-site",
    compensation: "£48k – £58k / yr",
    postedAt: daysAgo(6),
    type: "Full-time",
    team: "Platform Quality",
    avatarTone: "moss",
    summary:
      "Audit public-sector dashboards, coach feature teams on keyboard flows, and build automated checks for semantic markup.",
    requirements: [
      "Working knowledge of WCAG 2.2 AA standards and keyboard interaction models.",
      "Ability to write clear PR feedback and remediation guides.",
      "Experience with HTML, CSS, and modern JavaScript frameworks.",
    ],
  },
];

export const TRENDING_TOPICS = [
  {
    id: "topic-1",
    title: "Strict TypeScript in portfolio projects",
    meta: "Engineering · 412 discussions",
  },
  {
    id: "topic-2",
    title: "Calm UI vs. dashboard clutter",
    meta: "Design · 286 discussions",
  },
  {
    id: "topic-3",
    title: "Hiring interns who ship finished scopes",
    meta: "Careers · 639 discussions",
  },
  {
    id: "topic-4",
    title: "Keyboard-first dialogs and menus",
    meta: "Accessibility · 194 discussions",
  },
];

export function createInitialState(): AppPersistedState {
  return {
    version: STORAGE_VERSION,
    members: INITIAL_MEMBERS,
    posts: INITIAL_POSTS,
    connections: INITIAL_CONNECTIONS,
    notifications: INITIAL_NOTIFICATIONS,
    savedJobIds: ["job-1"],
    appliedJobIds: [],
    session: {
      signedIn: true,
      name: INITIAL_MEMBERS[0].name,
      email: "aarav.mehta@meridian.demo",
      signedInAt: daysAgo(3),
    },
  };
}
