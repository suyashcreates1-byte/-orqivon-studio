/* ==========================================================================
   SYNORA — Conceptual Customer Intelligence SaaS Data
   All metrics and feedback entries are illustrative demonstration data only.
   ========================================================================== */

export const DASHBOARD_TIMEFRAMES = {
  '7d': {
    label: 'Last 7 days',
    totalFeedback: '482',
    delta: '+14%',
    positivePct: 64,
    neutralPct: 22,
    negativePct: 14,
    activeThemes: '11',
    topPriorityScore: '92',
    trendBars: [48, 62, 55, 74, 68, 86, 94],
    trendLabels: ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'],
  },
  '30d': {
    label: 'Last 30 days',
    totalFeedback: '1,840',
    delta: '+21%',
    positivePct: 61,
    neutralPct: 24,
    negativePct: 15,
    activeThemes: '18',
    topPriorityScore: '94',
    trendBars: [52, 58, 64, 61, 76, 82, 91],
    trendLabels: ['W1', 'W2', 'W3', 'W4', 'W5', 'W6', 'Now'],
  },
  '90d': {
    label: 'Last 90 days',
    totalFeedback: '5,290',
    delta: '+34%',
    positivePct: 58,
    neutralPct: 26,
    negativePct: 16,
    activeThemes: '24',
    topPriorityScore: '96',
    trendBars: [40, 49, 54, 63, 71, 80, 88],
    trendLabels: ['Sep', 'Oct', 'Nov', 'Dec', 'Jan', 'Feb', 'Now'],
  },
}

export const RECURRING_THEMES = [
  {
    id: 't1',
    name: 'Reporting',
    label: 'Bulk Export & CSV Reporting',
    mentions: 184,
    sentiment: 'positive',
    change: '+28%',
    status: 'High Demand',
  },
  {
    id: 't2',
    name: 'Onboarding',
    label: 'Onboarding Checklist Clarity',
    mentions: 142,
    sentiment: 'neutral',
    change: '+12%',
    status: 'Emerging Concern',
  },
  {
    id: 't3',
    name: 'Notifications',
    label: 'Mobile Notification Latency',
    mentions: 96,
    sentiment: 'negative',
    change: '+19%',
    status: 'Emerging Concern',
  },
  {
    id: 't4',
    name: 'Workspace UX',
    label: 'Keyboard Command Palette',
    mentions: 74,
    sentiment: 'positive',
    change: '+9%',
    status: 'Requested',
  },
]

export const PRIORITY_RECOMMENDATIONS = [
  {
    id: 'p1',
    title: 'Add scheduled PDF & CSV digest exports',
    theme: 'Reporting',
    impact: 'High',
    urgency: 'High',
    effort: 'Low',
    score: 94,
    rationale:
      '184 mentions (+28% growth) request weekly executive summaries for sprint and leadership reviews with minimal engineering complexity.',
  },
  {
    id: 'p2',
    title: 'Simplify first-workspace setup to 3 steps',
    theme: 'Onboarding',
    impact: 'High',
    urgency: 'Medium',
    effort: 'Medium',
    score: 89,
    rationale:
      'New founders report hesitation around channel mapping; a guided 3-step checklist reduces setup friction without removing advanced options.',
  },
  {
    id: 'p3',
    title: 'Batch mobile push alerts during peak syncs',
    theme: 'Notifications',
    impact: 'Medium',
    urgency: 'High',
    effort: 'Low',
    score: 82,
    rationale:
      'Emerging negative sentiment (+19%) highlights alert fatigue during Monday morning ticket imports; batching resolves noise quickly.',
  },
]

export const RECENT_FEEDBACK = [
  {
    id: 'f1',
    source: 'Support Ticket',
    sentiment: 'negative',
    excerpt: 'Weekly digest emails arrive late on Monday mornings when our product sync runs.',
    theme: 'Notifications',
    time: '14m ago',
  },
  {
    id: 'f2',
    source: 'In-App Widget',
    sentiment: 'positive',
    excerpt: 'Grouping duplicate feature requests saved our PM team at least two hours this sprint.',
    theme: 'Workspace UX',
    time: '42m ago',
  },
  {
    id: 'f3',
    source: 'Community Forum',
    sentiment: 'neutral',
    excerpt: 'Would love a cleaner way to export filtered themes straight into our sprint review deck.',
    theme: 'Reporting',
    time: '2h ago',
  },
  {
    id: 'f4',
    source: 'Support Ticket',
    sentiment: 'negative',
    excerpt: 'Too many mobile push alerts fire back-to-back whenever a CSV batch finishes importing.',
    theme: 'Notifications',
    time: '3h ago',
  },
  {
    id: 'f5',
    source: 'In-App Widget',
    sentiment: 'neutral',
    excerpt: 'The workspace setup checklist is helpful, though step four feels optional for small teams.',
    theme: 'Onboarding',
    time: '5h ago',
  },
  {
    id: 'f6',
    source: 'App Review',
    sentiment: 'positive',
    excerpt: 'Keyboard shortcuts and fast theme switching make reviewing weekly customer notes effortless.',
    theme: 'Workspace UX',
    time: '1d ago',
  },
  {
    id: 'f7',
    source: 'Support Ticket',
    sentiment: 'positive',
    excerpt: 'CSV export columns now match our Linear import template—much easier to share with engineers.',
    theme: 'Reporting',
    time: '1d ago',
  },
  {
    id: 'f8',
    source: 'Community Forum',
    sentiment: 'neutral',
    excerpt: 'Could first-time team members get a shorter onboarding tour focused only on triage?',
    theme: 'Onboarding',
    time: '2d ago',
  },
]

export const FEATURES = [
  {
    id: 'unified',
    num: '01',
    title: 'Unified Feedback',
    desc: 'Bring scattered support tickets, in-app notes, community threads, and review comments into one structured inbox.',
    detail: 'Eliminates manual spreadsheet copying across product and CX teams.',
  },
  {
    id: 'sentiment',
    num: '02',
    title: 'Sentiment Overview',
    desc: 'Visualize positive, neutral, and negative shifts across releases without reading hundreds of raw threads.',
    detail: 'Spot friction immediately after shipping a new onboarding or pricing change.',
  },
  {
    id: 'themes',
    num: '03',
    title: 'Theme Detection',
    desc: 'Group recurring customer requests and pain points into clear, trackable topic clusters.',
    detail: 'See how many users actually mention a workflow gap before committing engineering time.',
  },
  {
    id: 'priority',
    num: '04',
    title: 'Priority Insights',
    desc: 'Surface high-impact product opportunities ranked by mention frequency, urgency, and sentiment weight.',
    detail: 'Turn subjective roadmap debates into grounded, evidence-backed decisions.',
  },
  {
    id: 'trends',
    num: '05',
    title: 'Trend Monitoring',
    desc: 'Observe how customer themes evolve week over week across cohorts, channels, and product areas.',
    detail: 'Verify whether shipped fixes actually reduced negative mentions over time.',
  },
  {
    id: 'workspace',
    num: '06',
    title: 'Team Workspace',
    desc: 'Organize shared insight boards so founders, designers, engineers, and CX stay aligned.',
    detail: 'Keep every roadmap decision linked to the customer voices behind it.',
  },
]

export const WORKFLOW_STEPS = [
  {
    id: 'collect',
    step: '01',
    title: 'Collect feedback',
    summary: 'Gather scattered customer signals from support, in-app prompts, and community channels into one calm stream.',
    previewTitle: 'Conceptual Ingestion Stream',
    previewItems: [
      'Support tickets tagged by product area',
      'In-app micro-survey responses normalized',
      'App store & community notes deduplicated',
    ],
  },
  {
    id: 'discover',
    step: '02',
    title: 'Discover patterns',
    summary: 'Cluster similar requests, surface emerging friction, and track sentiment shifts across time windows.',
    previewTitle: 'Pattern & Sentiment Clustering',
    previewItems: [
      '184 mentions grouped under "Bulk Export"',
      'Sentiment dip flagged on mobile notifications',
      'Week-over-week theme velocity calculated',
    ],
  },
  {
    id: 'prioritize',
    step: '03',
    title: 'Prioritize decisions',
    summary: 'Translate validated patterns into ranked roadmap recommendations your team can act on with clarity.',
    previewTitle: 'Actionable Roadmap Brief',
    previewItems: [
      'Impact vs. effort score surfaced automatically',
      'Linked verbatim quotes attached to each brief',
      'Shared with product & engineering stakeholders',
    ],
  },
]

export const CONCEPT_INTEGRATIONS = [
  { name: 'Intercom', category: 'Support' },
  { name: 'Zendesk', category: 'Support' },
  { name: 'Slack', category: 'Team Alerts' },
  { name: 'Linear', category: 'Issue Tracking' },
  { name: 'GitHub', category: 'Engineering' },
  { name: 'Typeform', category: 'Surveys' },
  { name: 'App Store', category: 'Reviews' },
  { name: 'CSV / Webhook', category: 'Custom Data' },
]

export const PRICING_TIERS = [
  {
    name: 'Starter',
    monthly: 29,
    annual: 23,
    tagline: 'For early-stage founders organizing their first feedback loops.',
    features: [
      'Up to 1,000 feedback items / month (illustrative)',
      'Core sentiment & theme overview',
      '2 workspace seats',
      'CSV import & weekly summary',
    ],
    featured: false,
  },
  {
    name: 'Growth',
    monthly: 79,
    annual: 63,
    tagline: 'For product teams turning recurring patterns into roadmap clarity.',
    features: [
      'Up to 10,000 feedback items / month (illustrative)',
      'Priority scoring & trend monitoring',
      'Up to 10 workspace seats',
      'Conceptual issue-tracker & Slack workflows',
    ],
    featured: true,
  },
  {
    name: 'Scale',
    monthly: 199,
    annual: 159,
    tagline: 'For growing SaaS organizations aligning product and CX at scale.',
    features: [
      'High-volume feedback workspace (illustrative)',
      'Custom taxonomy & executive insight digests',
      'Unlimited team viewers',
      'Dedicated workspace controls',
    ],
    featured: false,
  },
]

export const USE_CASES = [
  {
    role: 'Startup Founders',
    scenario: 'Validating what to build next without drowning in scattered inbox threads.',
    outcome: 'Replace guesswork with a single weekly view of top user friction and requests.',
  },
  {
    role: 'Product Managers',
    scenario: 'Preparing sprint planning and roadmap reviews with real qualitative evidence.',
    outcome: 'Connect every prioritized feature directly to recurring customer themes.',
  },
  {
    role: 'Customer Experience Teams',
    scenario: 'Closing the loop between frontline support tickets and product engineering.',
    outcome: 'Ensure recurring user pain points are surfaced early instead of buried in closed tickets.',
  },
  {
    role: 'Growing Digital Businesses',
    scenario: 'Tracking how sentiment responds after major UI, pricing, or onboarding launches.',
    outcome: 'Spot emerging concerns before they turn into silent churn.',
  },
]

export const FAQS = [
  {
    q: 'What does SYNORA do?',
    a: 'SYNORA is a conceptual AI-powered customer intelligence platform designed to bring scattered customer feedback together, highlight sentiment and recurring themes, and help product teams prioritize what to build next.',
  },
  {
    q: 'Who is SYNORA designed for?',
    a: 'It is designed for startup founders, SaaS product managers, customer experience teams, and growing digital businesses that collect feedback across multiple channels.',
  },
  {
    q: 'How is feedback organized in the concept?',
    a: 'In the SYNORA workspace concept, incoming notes from support, in-app widgets, and community forums are normalized into a unified stream, grouped into recurring themes, and scored for product priority.',
  },
  {
    q: 'Are the integrations and AI features live today?',
    a: 'No. SYNORA is a self-initiated ORQIVON portfolio concept. All dashboard metrics, integrations, and AI-style pattern groupings shown on this page use illustrative demonstration data.',
  },
  {
    q: 'How does pricing work?',
    a: 'The Starter, Growth, and Scale tiers shown here are hypothetical USD pricing concepts created to demonstrate SaaS positioning and packaging. No payment processing is connected.',
  },
  {
    q: 'Is SYNORA currently available to sign up for?',
    a: 'Not as a commercial product. SYNORA is a studio experiment by ORQIVON showcasing SaaS product design, data visualization, and frontend engineering.',
  },
]
