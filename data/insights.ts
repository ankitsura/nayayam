export const INSIGHT_CATEGORIES = [
  "Constitutional Law",
  "Litigation",
  "Company & Corporate Law",
  "Corporate Compliance",
  "General Corporate & Advisory",
  "Intellectual Property (IPR)",
  "Service Law",
  "Labor Law",
  "Real Estate Law",
  "Consumer Disputes",
  "Legislative Developments",
  "Legal Commentary",
] as const;

export type InsightCategory = (typeof INSIGHT_CATEGORIES)[number];

export interface InsightArticle {
  slug: string;
  isSampleTemplate: boolean;
  sampleLabel: string;
  title: string;
  subtitle: string;
  author: string;
  authorDesignation: string;
  publicationDate: string;
  readingTime: string;
  category: InsightCategory;
  practiceAreaSlug: string;
  relevantStatute: string;
  caseName: string;
  citation: string;
  court: string;
  facts: string[];
  issues: string[];
  arguments?: string[];
  judicialReasoning: string[];
  decision: string;
  legalSignificance: string[];
  relatedJudgments: string[];
  referencesAndSources: string[];
  relatedSlugs: string[];
}

export const INSIGHTS: InsightArticle[] = [
  {
    slug: "sample-corporate-governance-compliance",
    isSampleTemplate: true,
    sampleLabel: "SAMPLE DEMONSTRATION TEMPLATE — NOT GENUINE LEGAL RESEARCH",
    title:
      "Fiduciary Duties of Directors and Statutory Compliance Under the Companies Act, 2013",
    subtitle:
      "Demonstration template illustrating Nayayam's structured analytical framework for company law and corporate compliance notes.",
    author: "Saksham Kaushik",
    authorDesignation: "Advocate | Founder, Nayayam",
    publicationDate: "2026-01-15",
    readingTime: "5 min read (Template)",
    category: "Company & Corporate Law",
    practiceAreaSlug: "company-law",
    relevantStatute:
      "Companies Act, 2013 (Section 166) — [Placeholder Statutory Framework]",
    caseName: "[Sample Case Name Placeholder — Pending Verified Upload]",
    citation: "[Sample Citation Placeholder — No Fabricated Citation]",
    court: "[Template Entry]",
    facts: [
      "[Demonstration Placeholder] This sample entry demonstrates how Nayayam Legal Insights structures factual chronologies once a verified legal analysis is published.",
      "[Demonstration Placeholder] In a genuine corporate-law note, this section summarises board decisions, statutory filings, shareholder resolutions and the dispute or regulatory question under examination.",
    ],
    issues: [
      "[Demonstration Issue 1] Scope of fiduciary obligations owed by directors under Section 166 of the Companies Act, 2013.",
      "[Demonstration Issue 2] Evidentiary standards for assessing compliance with board governance procedures.",
    ],
    arguments: [
      "[Demonstration Submission 1] Illustrates where submissions on statutory compliance, corporate records and good-faith business judgement are recorded.",
      "[Demonstration Submission 2] Illustrates where competing statutory interpretations are examined.",
    ],
    judicialReasoning: [
      "[Demonstration Reasoning] When populated with genuine research, this section sets out step-by-step legal reasoning grounded in primary statutory text and verified precedent.",
      "[Demonstration Reasoning] All propositions will be linked strictly to verified authorities without unverified extrapolation.",
    ],
    decision:
      "[Demonstration Placeholder] This block records the operative conclusion or legal proposition strictly as established by the primary authority under review.",
    legalSignificance: [
      "Demonstrates the standardised structure used by Nayayam Legal Insights for company law and compliance research.",
      "Ensures readers can inspect statutory context, issues, reasoning and primary sources side by side.",
    ],
    relatedJudgments: [
      "[Verified related judgments will be listed here upon publication]",
    ],
    referencesAndSources: [
      "[Companies Act, 2013 / Verified Primary Source Placeholder]",
    ],
    relatedSlugs: [
      "sample-natural-justice-administrative-actions",
      "sample-real-estate-title-injunction-standards",
    ],
  },
  {
    slug: "sample-natural-justice-administrative-actions",
    isSampleTemplate: true,
    sampleLabel: "SAMPLE DEMONSTRATION TEMPLATE — NOT GENUINE LEGAL RESEARCH",
    title:
      "Reasoned Orders and Procedural Fairness in Constitutional & Service Matters",
    subtitle:
      "Demonstration template illustrating analytical notes on constitutional protections, service law and natural justice.",
    author: "Saksham Kaushik",
    authorDesignation: "Advocate | Founder, Nayayam",
    publicationDate: "2026-01-10",
    readingTime: "4 min read (Template)",
    category: "Service Law",
    practiceAreaSlug: "service-law",
    relevantStatute:
      "Constitution of India (Article 14 & Article 311); Applicable Service Rules [Placeholder]",
    caseName: "[Sample Case Name Placeholder — Pending Verified Upload]",
    citation: "[Sample Citation Placeholder — No Fabricated Citation]",
    court: "[Template Entry]",
    facts: [
      "[Demonstration Placeholder] This sample outlines how Nayayam documents service and administrative disputes involving show-cause notices, departmental inquiries and reasoned orders.",
      "[Demonstration Placeholder] Genuine case summaries will specify verified dates of notices, replies submitted and impugned orders.",
    ],
    issues: [
      "[Demonstration Issue 1] Whether a departmental order lacking recorded reasons satisfies the requirements of natural justice.",
      "[Demonstration Issue 2] Procedural safeguards governing disciplinary inquiries and service conditions.",
    ],
    arguments: [
      "[Demonstration Submissions] Placeholder slot for recording competing statutory interpretations and service-rule references.",
    ],
    judicialReasoning: [
      "[Demonstration Reasoning] Placeholder slot explaining how courts evaluate the sufficiency of reasons recorded in administrative and disciplinary orders.",
    ],
    decision:
      "[Demonstration Placeholder] Operative outcome will appear here when replaced with an authentic case note.",
    legalSignificance: [
      "Establishes a consistent editorial format for tracking service law, labor law and constitutional developments.",
    ],
    relatedJudgments: [
      "[Verified related judgments will be listed here upon publication]",
    ],
    referencesAndSources: ["[Official Judgment / Statutory Text Placeholder]"],
    relatedSlugs: [
      "sample-corporate-governance-compliance",
      "sample-ipr-brand-protection-framework",
    ],
  },
  {
    slug: "sample-real-estate-title-injunction-standards",
    isSampleTemplate: true,
    sampleLabel: "SAMPLE DEMONSTRATION TEMPLATE — NOT GENUINE LEGAL RESEARCH",
    title:
      "Evidentiary Thresholds for Interim Injunctions in Real Estate and Title Disputes",
    subtitle:
      "Demonstration template illustrating real estate law and civil litigation commentary within Nayayam Legal Insights.",
    author: "Saksham Kaushik",
    authorDesignation: "Advocate | Founder, Nayayam",
    publicationDate: "2026-01-04",
    readingTime: "5 min read (Template)",
    category: "Real Estate Law",
    practiceAreaSlug: "real-estate-law",
    relevantStatute:
      "Code of Civil Procedure, 1908 (Order XXXIX Rules 1 & 2); Specific Relief Act, 1963 [Placeholder]",
    caseName: "[Sample Case Name Placeholder — Pending Verified Upload]",
    citation: "[Sample Citation Placeholder — No Fabricated Citation]",
    court: "[Template Entry]",
    facts: [
      "[Demonstration Placeholder] Illustrates the factual matrix of a real estate title and possession proceeding where interim preservation of status quo is sought.",
    ],
    issues: [
      "[Demonstration Issue 1] Interplay of prima facie title, balance of convenience and irreparable injury in immovable property suits.",
      "[Demonstration Issue 2] Evidentiary weight of registered title instruments at the interlocutory stage.",
    ],
    judicialReasoning: [
      "[Demonstration Reasoning] Genuine research notes will examine how civil courts assess discretionary interim orders based on documentary title records.",
    ],
    decision:
      "[Demonstration Placeholder] Placeholder for the verified disposition of the proceeding.",
    legalSignificance: [
      "Provides a structured research template for tracking real estate, RERA and civil litigation jurisprudence.",
    ],
    relatedJudgments: [
      "[Verified related judgments will be listed here upon publication]",
    ],
    referencesAndSources: [
      "[Verified Case Record & Statutory Text Placeholder]",
    ],
    relatedSlugs: [
      "sample-natural-justice-administrative-actions",
      "sample-ipr-brand-protection-framework",
    ],
  },
  {
    slug: "sample-ipr-brand-protection-framework",
    isSampleTemplate: true,
    sampleLabel: "SAMPLE DEMONSTRATION TEMPLATE — NOT GENUINE LEGAL RESEARCH",
    title:
      "Trademark Distinctiveness, Passing Off & Commercial Brand Protection",
    subtitle:
      "Demonstration template illustrating intellectual property (IPR) and commercial advisory analysis.",
    author: "Saksham Kaushik",
    authorDesignation: "Advocate | Founder, Nayayam",
    publicationDate: "2025-12-28",
    readingTime: "4 min read (Template)",
    category: "Intellectual Property (IPR)",
    practiceAreaSlug: "intellectual-property",
    relevantStatute:
      "Trade Marks Act, 1999; Copyright Act, 1957 [Placeholder]",
    caseName: "[Sample Case Name Placeholder — Pending Verified Upload]",
    citation: "[Sample Citation Placeholder — No Fabricated Citation]",
    court: "[Template Entry]",
    facts: [
      "[Demonstration Placeholder] Demonstrates the factual context where an enterprise seeks statutory or common-law remedies to protect brand identity and proprietary works.",
    ],
    issues: [
      "[Demonstration Issue] Thresholds for assessing deceptive similarity, prior user rights and goodwill in trademark disputes.",
    ],
    judicialReasoning: [
      "[Demonstration Reasoning] Genuine analysis will examine statutory protection alongside contractual IP assignment and licensing safeguards.",
    ],
    decision:
      "[Demonstration Placeholder] Placeholder for verified legal disposition.",
    legalSignificance: [
      "Illustrates how Nayayam Legal Insights connects intellectual property doctrine with general corporate practice.",
    ],
    relatedJudgments: [
      "[Verified related judgments will be listed here upon publication]",
    ],
    referencesAndSources: [
      "[Trade Marks Act, 1999 / Official Registry Placeholder]",
    ],
    relatedSlugs: [
      "sample-corporate-governance-compliance",
      "sample-real-estate-title-injunction-standards",
    ],
  },
];

export function getInsightBySlug(slug: string): InsightArticle | undefined {
  return INSIGHTS.find((article) => article.slug === slug);
}
