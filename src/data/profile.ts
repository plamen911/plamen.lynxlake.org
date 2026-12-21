import type { Profile } from './types';

// The curated public profile. The page and the chat's system prompt are both
// generated from this file, so they cannot drift apart. Everything here is
// public; `npm run check-public` fails the build if a private fact slips in.
// Copy is written in a neutral voice so it reads well on the page and when the
// chat quotes it in the third person.

export const profile: Profile = {
  name: 'Plamen Markov',
  tagline: 'Backend engineer building AI into production systems',
  availability: 'Available · part-time to full-time, remote B2B · Europe (UTC+2)',
  location: 'Pleven, Bulgaria · Europe (UTC+2)',
  email: 'plamen326@gmail.com',
  links: {
    linkedin: { label: 'LinkedIn', href: 'https://www.linkedin.com/in/plamen-markov-14254965' },
    github: { label: 'GitHub', href: 'https://github.com/plamen911' },
    cv: { label: 'Download CV', href: '/cv/Plamen_Markov_CV.pdf' },
  },

  outcomes: [
    {
      figure: '5–6 h → 10–15 min',
      label: 'simple court-format fire report, drafted by a Claude plugin and signed by the expert. Complex case: 7–8 h → 2–2.5 h with reviews',
    },
    { figure: '26,000+', label: 'legacy insurance policies migrated, with a parity-tested cutover' },
    { figure: '13 years', label: 'owning one production platform, author of 86.5% of its surviving code' },
  ],

  summary:
    'Builds production MCP servers and LLM agents, and owns them after launch: an MCP server published on npm, a ' +
    'reporting agent that takes every figure from a named tool call, and a ChatGPT connector into a live back office. ' +
    'Also a Claude plugin held to LLM-judge evals, and vision OCR. ' +
    'Before that, two decades of remote backend work, most of it as the engineer responsible for the whole system, ' +
    'from architecture and data model to rollout and maintenance. ' +
    'PHP and Laravel are the foundation; TypeScript and LLM integration are where the work is heading.',

  aiWorkflow: [
    'Claude Code every day for over a year, inside client production codebases: refactoring, test generation and debugging.',
    'The value is senior review of generated code, not the generating: every agent-written change is read, tested and verified before it ships.',
    'Guardrails live in the pipeline, not in good intentions: on an insurance platform built and run solo, PHPStan level 9, 878 tests and dependency audits gate every push in CI.',
    'Repeatable AI work gets its own tooling: custom Claude Code skills, MCP servers and LLM-judge evals that catch regressions before users do.',
  ],

  projects: [
    {
      id: 'fire-report-plugin',
      title: 'Claude plugin that drafts forensic fire-investigation reports',
      problem:
        'By the experts\' own estimate, a court-format forensic fire-investigation report takes 5–6 hours at a desktop on a simple ' +
        'case and 7–8 on a complex one, working by hand through a case file that usually runs to 45–70 pages: the appointment order, scene inspection report, photo album, witness statements and other ' +
        'expert reports.',
      approach:
        'A Claude plugin made of reusable Claude Code skills. The expert photographs the key pages, 10–15 on a simple case and 76 on a recent complex one; the plugin reads them and drafts the report on the required ' +
        'template. A mechanical check and a separate AI reviewer examine every draft before the expert signs it. Regression evals ' +
        'with an LLM judge run in CI, including trap cases where the correct answer is "no data" rather than an invented one. ' +
        'Personal-data checks are enforced in code, not left to the prompt.',
      result:
        'A simple case takes about 10–15 minutes instead of 5–6 hours, from a phone. A recent non-standard case with 76 photos took ' +
        '2–2.5 hours with reviews instead of 7–8; that included fine-tuning the skill, and the finished report was saved as a ' +
        'template for future cases. The LLM judge catches all six planted fabricated ' +
        'facts in its eval set, and every rule in the plugin traces back to a failure an eval caught.',
      tags: ['Claude plugin', 'Claude Code skills', 'LLM-judge evals', 'Vision', 'MCP', 'CI'],
      links: [{ label: 'Source on GitHub', href: 'https://github.com/plamen911/fire-service-skills' }],
      tense: 'present',
    },
    {
      id: 'reporting-agent',
      title: 'Tool-calling reporting agent that never computes a number',
      problem:
        'Staff at an insurance brokerage wanted to ask about clients, payments and sales goals in plain language. ' +
        'A language model that writes its own queries or does its own arithmetic can return a confident wrong figure, ' +
        'and the data includes personal information.',
      approach:
        'Built on Laravel with laravel/ai. The agent is not allowed to compute or estimate any figure: every number comes from ' +
        'one of 15 curated tools that read through the existing reporting service. Tool schemas are enum-constrained, so the ' +
        'model picks filters from a fixed catalogue instead of free-forming a query. Access needs both an authorisation gate ' +
        "and a feature flag, and the tools are kept off the platform's public MCP endpoint, which exposes only an anonymous lookup.",
      result:
        'Shipped in a production insurance back office. Every figure in an answer traces back to a named tool call, and personal ' +
        'data cannot reach the public endpoint. Client code, so the architecture is described here and the code is not public.',
      tags: ['laravel/ai', 'Tool calling', 'Enum-constrained schemas', 'Laravel 13', 'PHP 8.4', 'Feature flags'],
      tense: 'present',
    },
    {
      id: 'chatgpt-connector',
      title: 'ChatGPT connector into a live insurance back office',
      problem:
        "The brokerage chose ChatGPT as its everyday assistant, but ChatGPT knows nothing about the office's clients, policies " +
        'or commissions, and pasting exports into it would leak personal data and be out of date by the afternoon.',
      approach:
        'A read-only MCP server on Laravel 13 with laravel/mcp and OAuth 2.1 through Laravel Passport. ChatGPT registers itself, ' +
        'the employee signs in with their own account and approves on a consent page, and every call runs as that user, so a ' +
        'clerk sees only their own clients. Connecting needs a feature flag and a per-person grant, and only allow-listed ' +
        "redirect domains receive a code. Each tool is a thin wrapper over a service the web app already uses, and the office " +
        "chat's own read-only tools are bridged unchanged, so ChatGPT and the app cannot disagree on a figure. Lists carry no " +
        'personal ID numbers, and every call is logged and kept for a year.',
      result:
        'Live since November 2026, built in three phases. ChatGPT now answers portfolio questions in any mix (client type, age, ' +
        'products held or missing, premium, revenue after agents, town, agent, period), looks up a single client with a next ' +
        'best action, and checks the commercial register, while it does the writing and web research itself. Twenty tests ' +
        'pin the access rules, including a refused foreign redirect and a clerk who sees only their own clients. Client code, ' +
        'so the architecture is described here and the code is not public.',
      tags: ['laravel/mcp', 'OAuth 2.1', 'Laravel Passport', 'ChatGPT', 'MCP', 'Laravel 13'],
      tense: 'present',
    },
    {
      id: 'mcp-go-checker',
      title: 'MCP server for the Bulgarian motor-insurance register',
      problem:
        'Before selling mandatory motor liability insurance, a broker must know whether the vehicle is already insured and until ' +
        'when. The official register is a web page meant for people, so every check was manual and the online sales form could ' +
        'not use the answer.',
      approach:
        "A dedicated service automates the register lookup and returns structured JSON. The brokerage's Laravel backend reads it " +
        'through one interface, with two other data sources as interchangeable implementations. An MCP server in TypeScript ' +
        'exposes the check as a single tool to any MCP client; it was ported from a first Python version with the tool signature ' +
        'and output kept identical.',
      result:
        'Published on npm and runs with `npx -y go-insurance-checker`: no clone, no install. A check takes about 5–15 seconds, ' +
        'and the sales form now decides by itself whether a car can be insured and from which date.',
      tags: ['MCP', 'TypeScript', 'Node.js', 'npm', 'Laravel'],
      links: [
        { label: 'Source on GitHub', href: 'https://github.com/plamen911/go-insurance-checker' },
        { label: 'Package on npm', href: 'https://www.npmjs.com/package/go-insurance-checker' },
      ],
      page: '/go-insurance-checker/',
      tense: 'present',
    },
    {
      id: 'ocr-and-rag',
      // Two parts in one card: the OCR is live (present tense, hence `tense`);
      // the RAG product is earlier work and is only ever described in the past tense.
      title: 'Vision OCR for vehicle documents; earlier, a hybrid-search RAG product',
      problem:
        'OCR: insurance agents retyped 17 fields from every vehicle registration certificate into the policy form. ' +
        'RAG, earlier: drafting technical expert reports depended on finding the right passages in years of earlier reports ' +
        'and reference material.',
      approach:
        'OCR: a vision model (GPT-4o) reads the registration certificate and pre-fills the 17 fields, with national ID numbers ' +
        'checked against their checksum. RAG: the assistant combined PostgreSQL + pgvector semantic search with Postgres ' +
        'full-text search, merged and reranked the results with Cohere down to the top four passages, and used a ' +
        'structure-aware chunker, covered by 27 tests, so every passage kept its section heading.',
      result:
        'OCR: in use in the production insurance platform. RAG: a solo product that was built, deployed with Docker Compose ' +
        'on a VPS with TLS and nightly backups, and run in production by one engineer.',
      tags: ['GPT-4o vision', 'RAG', 'PostgreSQL', 'pgvector', 'Hybrid search', 'Cohere rerank', 'Laravel'],
      tense: 'present',
    },
    {
      id: 'site-assistant',
      title: 'The AI assistant on this page',
      problem:
        'A recruiter with a specific question should not have to read a whole page, or guess whether a role fits. But a public ' +
        'chatbot on a personal site can invent experience, leak private details or run up a bill.',
      approach:
        'Claude on a Cloudflare Pages Function, streamed to the page. Answers come only from the same data that renders this page, ' +
        'and cite the section they came from. The worst-case cost of each request is reserved atomically in D1 before the model ' +
        'is called and settled against real usage, within daily and monthly caps. Turnstile and hourly limits keep bots out, and ' +
        'a check in CI scans the public source and CV for private facts.',
      result:
        'Live on this page: ask it something, or paste a job description to see what matches and what is not shown. Evals against ' +
        'the real model test invented experience, private details, prompt injection and Bulgarian answers. The source is public.',
      tags: ['Claude API', 'Evals', 'Prompt injection defence', 'Cloudflare Pages', 'D1', 'TypeScript'],
      links: [{ label: 'Source on GitHub', href: 'https://github.com/plamen911/plamen.lynxlake.org' }],
      tense: 'present',
    },
  ],

  experience: [
    {
      id: 'smartwary',
      org: 'Smartwary (Bulgaria)',
      title: 'Senior PHP Developer, B2B contract',
      period: 'Aug 2025 – present',
      summary:
        "B2B contract with Smartwary, building Browswave's product: PriceLens, a multi-tenant pricing-intelligence SaaS for " +
        'Shopify merchants, and PromoManager, a second Shopify app built end to end. The client took PriceLens in-house in ' +
        'October 2026; the Smartwary contract continues, with no active project.',
      highlights: [
        'Introduced 436 tests to a three-year-old codebase that had almost none, plus a nightly end-to-end suite that drove a real Shopify demo store through install, sync, billing, repricing and uninstall.',
        'Fixed recurring production queue deadlocks with FOR UPDATE SKIP LOCKED, READ COMMITTED and a retry with exponential backoff.',
        'Made Shopify API use resilient across 24 tenant databases: leaky-bucket pacing, jittered retries that honour Retry-After, idempotent webhooks.',
        'Cut dashboard load times with a denormalised read model rebuilt in a shadow table and swapped in atomically, so the live table is never locked.',
      ],
    },
    {
      id: 'ivanov-new-media',
      org: 'Ivanov New Media Studio (Nantucket, MA, USA)',
      title: 'Remote developer, contractor',
      period: '2005 – 2025',
      summary:
        "Ivanov New Media Studio's long-term remote developer for twenty years; Nantucket Energy was their client. " +
        "Principal developer of that client's propane and heating-oil delivery platform for thirteen years, author of 86.5% of " +
        'its surviving code.',
      highlights: [
        'Integrated four tank-telemetry vendors over four transport styles: hand-built SOAP, two session-authenticated REST APIs and a LoRaWAN webhook decoding raw hex payloads.',
        'Built the 55-endpoint export API that drained the legacy database into its Laravel replacement over seven years, with both systems live.',
        'Built an unbilled-delivery detector that reconciles telemetry against the invoice ledger and catches deliveries that were made but never billed.',
      ],
    },
    {
      id: 'direct-clients',
      org: 'Direct clients',
      title: 'Independent contractor, sole developer',
      period: '2008 – present',
      summary:
        "Sole developer on production systems still in service, each owned end to end for over a decade: an insurance " +
        "brokerage's platform, NPP Kozloduy's occupational-health system and Hipokrat, an occupational-medicine application " +
        'deployed for 10+ client firms. He gathers the requirements directly from the ' +
        'business people who use these systems and turns them into working software.',
      highlights: [
        'Built the Laravel successor of an insurance platform and the migration layer that moved 26,000+ legacy policies into it, with a parity-tested cutover.',
        'Traced a report that had slowed from 0.24 s to 137 s to a non-sargable join and fixed it; deep pagination went from about 6 s to 0.1 s per page.',
        'Rebuilt the occupational-health system in place from PHP 5.6 to PHP 8.2, extracting 114 domain services from 172 page scripts; a full rewrite was evaluated and rejected, and the decision recorded in ADRs.',
        'Took a report page from 736 ms to 6 ms with generated columns and covering indexes.',
      ],
    },
    {
      id: 'own-products',
      org: 'Own products',
      title: 'Designer and sole developer',
      period: '2026',
      summary: 'Products designed, built and shipped solo.',
      highlights: [
        'ADR Zone: a React Native / Expo app in TypeScript, live on the App Store. An offline dangerous-goods reference with 1,818 substances, relevance ranking and a Cyrillic case-fold layer.',
        'go-insurance-checker: an MCP server in TypeScript, published on npm.',
        'A RAG assistant on Laravel, PostgreSQL + pgvector and Cohere rerank was built, deployed and run solo.',
      ],
    },
  ],

  stack: [
    {
      name: 'AI/LLM',
      items: [
        'Claude Code (daily, 1+ year)',
        'Claude plugins and skills',
        'MCP servers',
        'Tool-calling agent design',
        'LLM-judge evals',
        'RAG: pgvector, hybrid search, Cohere rerank',
        'Vision OCR (GPT-4o)',
        'laravel/ai',
        'Anthropic and OpenAI APIs',
      ],
    },
    {
      name: 'Backend',
      items: [
        'PHP 8 (20+ years)',
        'Laravel',
        'Symfony 7',
        'Livewire',
        'Node.js',
        'REST, GraphQL, webhooks',
        'Queues and scheduled jobs',
        'MySQL / MariaDB',
        'PostgreSQL + pgvector',
        'Redis',
        'SQLite',
      ],
    },
    {
      name: 'Frontend',
      items: ['TypeScript', 'React', 'React Native / Expo', 'Vue 2', 'Svelte', 'Alpine.js', 'Tailwind CSS'],
    },
    {
      name: 'Infra',
      items: ['Docker', 'AWS (EC2, S3)', 'Linux VPS: nginx, TLS, backups', 'Bitbucket Pipelines', 'GitHub Actions'],
    },
    {
      name: 'Quality',
      items: ['PHPUnit', 'Pest', 'Laravel Dusk', 'PHPStan level 9', 'CI gates', 'Architecture decision records'],
    },
  ],

  education: [
    'Technical University of Gabrovo – Computer Systems & Technologies (2005)',
    'SoftUni – PHP Web Developer (2019)',
    'SoftUni – Front-End Developer with JavaScript (2019)',
  ],

  languages: ['Bulgarian – native', 'English – B2 (working level)'],

  terms: [
    'Always remote, always a B2B contract',
    'Part-time to full-time',
    'Available to start immediately',
    'Async-friendly',
    'European hours, with US overlap',
  ],

  // Short, concrete answers to the questions recruiters and AI assistants actually ask.
  // Every fact here is already stated elsewhere in this file.
  faq: [
    {
      q: 'Is Plamen Markov available for new work?',
      a: 'Yes. He is available to start immediately, part-time to full-time, always remote on a B2B contract. He works from Pleven, ' +
        'Bulgaria, in European hours (UTC+2) with overlap with US time zones, and is comfortable working async.',
    },
    {
      q: 'What kind of engagement does he take?',
      a: 'Remote B2B contracts only, as a contractor rather than an employee, from part-time to full-time. His longest engagements ran 13 and 20 years; ' +
        'he usually owns a system end to end, from requirements and data model to deployment and maintenance.',
    },
    {
      q: 'What AI work has he shipped to production?',
      a: 'A Claude plugin that drafts forensic fire-investigation reports in 10–15 minutes instead of 5–6 hours, checked by ' +
        'LLM-judge evals in CI; a tool-calling reporting agent on Laravel that never computes a figure itself; a read-only ' +
        'ChatGPT connector (MCP with OAuth) that lets an insurance office ask ChatGPT about its own clients and commissions; ' +
        'an MCP server for the Bulgarian motor-insurance register, published on npm; and GPT-4o vision OCR that pre-fills ' +
        '17 fields from vehicle registration certificates.',
    },
    {
      q: 'Who built go-insurance-checker, the MCP server for Bulgarian motor insurance?',
      a: 'Plamen Markov wrote and maintains go-insurance-checker, an open-source MCP server in TypeScript that checks whether a ' +
        'Bulgarian vehicle has active mandatory motor liability insurance (Гражданска отговорност). It is published on npm ' +
        'under his name, the source is on GitHub at github.com/plamen911/go-insurance-checker, and it is described in detail at ' +
        'https://plamen.lynxlake.org/go-insurance-checker/.',
    },
    {
      q: 'Can he take over and modernise a legacy PHP codebase?',
      a: 'Yes, that is most of his track record. He rebuilt an occupational-health system in place from PHP 5.6 to PHP 8.2, ' +
        'extracting 114 domain services from 172 page scripts, and moved 26,000+ legacy insurance policies into a new Laravel ' +
        'platform with a parity-tested cutover. He also introduced 436 tests to a three-year-old codebase that had almost none.',
    },
    {
      q: 'How does he use AI coding tools without lowering code quality?',
      a: 'He has used Claude Code daily for over a year inside client production codebases. Every agent-written change is read, ' +
        'tested and verified before it ships, and CI gates such as PHPStan level 9 and the test suite run on every push.',
    },
    {
      q: 'What is his main tech stack?',
      a: 'PHP 8 and Laravel (20+ years of PHP), MySQL/MariaDB, PostgreSQL, Redis, TypeScript and Node.js, ' +
        'plus the Anthropic and OpenAI APIs, MCP servers and Claude Code skills for AI work.',
    },
    {
      q: 'How can I contact him?',
      a: 'Email plamen326@gmail.com, or reach him on LinkedIn. His CV is at https://plamen.lynxlake.org/cv/Plamen_Markov_CV.pdf, ' +
        'and the AI assistant on https://plamen.lynxlake.org/ answers questions about his work, including how he fits a job description.',
    },
  ],

  starterQuestions: ['What AI work has he shipped?', 'Is he available?', "What's his stack?"],
};
