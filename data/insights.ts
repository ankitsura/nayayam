export const INSIGHT_CATEGORIES = [
  "Supreme Court Judgments",
  "Punjab and Haryana High Court Judgments",
  "Delhi High Court Judgments",
  "Constitutional Law",
  "Administrative Law",
  "Land and Property Law",
  "Government Tenders and Procurement",
  "Civil and Commercial Litigation",
  "Criminal Law",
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
    slug: "sample-judicial-review-public-tenders",
    isSampleTemplate: true,
    sampleLabel: "SAMPLE DEMONSTRATION TEMPLATE — NOT GENUINE LEGAL RESEARCH",
    title:
      "Scope of Judicial Review in Public Tender Evaluation and Eligibility Interpretation",
    subtitle:
      "Demonstration template illustrating Nayayam's structured case-analysis framework for public procurement disputes.",
    author: "Saksham Kaushik",
    authorDesignation: "Advocate | Founder, Nayayam",
    publicationDate: "2026-01-15",
    readingTime: "5 min read (Template)",
    category: "Government Tenders and Procurement",
    practiceAreaSlug: "tenders-procurement",
    relevantStatute:
      "Constitution of India (Article 14 & Article 226) — [Placeholder Statutory Framework]",
    caseName: "[Sample Case Name Placeholder — Pending Verified Upload]",
    citation: "[Sample Citation Placeholder — No Fabricated Citation]",
    court: "High Court / Supreme Court of India [Template Entry]",
    facts: [
      "[Demonstration Placeholder] This sample entry demonstrates how Nayayam Legal Insights structures factual chronologies once a verified judgment analysis is published.",
      "[Demonstration Placeholder] In a genuine tender-review note, this section summarises the Notice Inviting Tender (NIT), eligibility clauses, technical bid submission and the administrative evaluation order under challenge.",
    ],
    issues: [
      "[Demonstration Issue 1] Whether judicial review under Article 226 extends to examining the tendering authority's interpretation of an essential eligibility condition.",
      "[Demonstration Issue 2] What threshold of arbitrariness, mala fides or procedural perversity must be established to warrant writ interference in public procurement.",
    ],
    arguments: [
      "[Demonstration Petitioner Argument] Illustrates where the petitioner's submissions on strict adherence to published tender norms and Article 14 fairness are summarised.",
      "[Demonstration Authority Argument] Illustrates where the public authority's submissions on judicial restraint and deference to the author of the tender document are recorded.",
    ],
    judicialReasoning: [
      "[Demonstration Reasoning] When populated with genuine judicial research, this section sets out the court's step-by-step reasoning, distinguishing essential eligibility stipulations from ancillary technical conditions.",
      "[Demonstration Reasoning] All propositions will be linked strictly to verified paragraphs of the judgment under review without unverified extrapolation.",
    ],
    decision:
      "[Demonstration Placeholder] This block records the operative order of the Court (e.g., petition allowed, dismissed, or remanded for fresh bid evaluation) strictly as pronounced.",
    legalSignificance: [
      "Demonstrates the standardised structure used by Nayayam Legal Insights for procurement and administrative law research.",
      "Ensures readers can inspect statutory context, issues, judicial reasoning and primary sources side by side.",
    ],
    relatedJudgments: [
      "[Verified related judgments will be listed here upon publication]",
    ],
    referencesAndSources: [
      "[Primary Court Order / Official Gazette / Verified Reporter Citation Placeholder]",
    ],
    relatedSlugs: [
      "sample-natural-justice-administrative-allotments",
      "sample-civil-injunction-pleading-standards",
    ],
  },
  {
    slug: "sample-natural-justice-administrative-allotments",
    isSampleTemplate: true,
    sampleLabel: "SAMPLE DEMONSTRATION TEMPLATE — NOT GENUINE LEGAL RESEARCH",
    title:
      "Reasoned Orders and Procedural Fairness in Public Authority Allotment Actions",
    subtitle:
      "Demonstration template illustrating analytical notes on administrative law and statutory development authorities.",
    author: "Saksham Kaushik",
    authorDesignation: "Advocate | Founder, Nayayam",
    publicationDate: "2026-01-10",
    readingTime: "4 min read (Template)",
    category: "Administrative Law",
    practiceAreaSlug: "government-authorities",
    relevantStatute:
      "Constitution of India (Article 14 & Article 226); State Development Authority Enactments [Placeholder]",
    caseName: "[Sample Case Name Placeholder — Pending Verified Upload]",
    citation: "[Sample Citation Placeholder — No Fabricated Citation]",
    court: "Punjab and Haryana High Court / Delhi High Court [Template Entry]",
    facts: [
      "[Demonstration Placeholder] This sample outlines how Nayayam documents administrative disputes involving statutory bodies, show-cause notices and reasoned speaking orders.",
      "[Demonstration Placeholder] Genuine case summaries will specify verified dates of allotment, show-cause notices, replies submitted and impugned administrative orders.",
    ],
    issues: [
      "[Demonstration Issue 1] Whether an administrative cancellation order lacking recorded reasons satisfies the requirements of natural justice.",
      "[Demonstration Issue 2] Whether availability of a departmental appeal bars writ scrutiny where breach of audi alteram partem is alleged.",
    ],
    arguments: [
      "[Demonstration Submissions] Placeholder slot for recording competing statutory interpretations and administrative record references.",
    ],
    judicialReasoning: [
      "[Demonstration Reasoning] Placeholder slot explaining how courts evaluate the sufficiency of reasons recorded in quasi-judicial and administrative orders.",
    ],
    decision:
      "[Demonstration Placeholder] Operative directions of the High Court will appear here when replaced with an authentic case note.",
    legalSignificance: [
      "Establishes a consistent editorial format for tracking administrative law developments affecting public bodies and allottees.",
    ],
    relatedJudgments: [
      "[Verified related judgments will be listed here upon publication]",
    ],
    referencesAndSources: [
      "[Official High Court Judgment Portal Placeholder]",
    ],
    relatedSlugs: [
      "sample-judicial-review-public-tenders",
      "sample-constitutional-writ-maintainability",
    ],
  },
  {
    slug: "sample-civil-injunction-pleading-standards",
    isSampleTemplate: true,
    sampleLabel: "SAMPLE DEMONSTRATION TEMPLATE — NOT GENUINE LEGAL RESEARCH",
    title:
      "Evidentiary Thresholds for Interim Injunctions in Title and Possession Disputes",
    subtitle:
      "Demonstration template illustrating civil and property litigation commentary within Nayayam Legal Insights.",
    author: "Saksham Kaushik",
    authorDesignation: "Advocate | Founder, Nayayam",
    publicationDate: "2026-01-04",
    readingTime: "5 min read (Template)",
    category: "Land and Property Law",
    practiceAreaSlug: "land-property",
    relevantStatute:
      "Code of Civil Procedure, 1908 (Order XXXIX Rules 1 & 2); Specific Relief Act, 1963 [Placeholder]",
    caseName: "[Sample Case Name Placeholder — Pending Verified Upload]",
    citation: "[Sample Citation Placeholder — No Fabricated Citation]",
    court: "High Court / Appellate Civil Forum [Template Entry]",
    facts: [
      "[Demonstration Placeholder] Illustrates the factual matrix of a civil title and possession proceeding where interim preservation of status quo is sought.",
    ],
    issues: [
      "[Demonstration Issue 1] Interplay of prima facie title, balance of convenience and irreparable injury in immovable property suits.",
      "[Demonstration Issue 2] Evidentiary weight of revenue entries versus registered title instruments at the interlocutory stage.",
    ],
    judicialReasoning: [
      "[Demonstration Reasoning] Genuine research notes will examine how appellate courts assess discretionary interim orders without conducting a mini-trial.",
    ],
    decision:
      "[Demonstration Placeholder] Placeholder for the verified disposition of the appeal or revision.",
    legalSignificance: [
      "Provides a structured research template for tracking property, revenue and civil procedure jurisprudence.",
    ],
    relatedJudgments: [
      "[Verified related judgments will be listed here upon publication]",
    ],
    referencesAndSources: [
      "[Verified Case Record & Statutory Text Placeholder]",
    ],
    relatedSlugs: [
      "sample-natural-justice-administrative-allotments",
      "sample-judicial-review-public-tenders",
    ],
  },
  {
    slug: "sample-constitutional-writ-maintainability",
    isSampleTemplate: true,
    sampleLabel: "SAMPLE DEMONSTRATION TEMPLATE — NOT GENUINE LEGAL RESEARCH",
    title:
      "Constitutional Remedies and Exhaustion of Alternative Statutory Mechanisms",
    subtitle:
      "Demonstration template illustrating constitutional law and High Court writ jurisdiction analysis.",
    author: "Saksham Kaushik",
    authorDesignation: "Advocate | Founder, Nayayam",
    publicationDate: "2025-12-28",
    readingTime: "4 min read (Template)",
    category: "Constitutional Law",
    practiceAreaSlug: "constitutional-law",
    relevantStatute:
      "Constitution of India (Articles 226 & 136) [Placeholder]",
    caseName: "[Sample Case Name Placeholder — Pending Verified Upload]",
    citation: "[Sample Citation Placeholder — No Fabricated Citation]",
    court: "Supreme Court of India [Template Entry]",
    facts: [
      "[Demonstration Placeholder] Demonstrates the factual context where a writ petitioner invokes Article 226 directly notwithstanding an appellate provision in a parent statute.",
    ],
    issues: [
      "[Demonstration Issue] Clarification of recognised exceptions to the self-imposed rule of alternative remedy under Article 226.",
    ],
    judicialReasoning: [
      "[Demonstration Reasoning] Genuine analysis will trace the distinction between lack of jurisdiction and discretionary self-restraint in writ adjudication.",
    ],
    decision:
      "[Demonstration Placeholder] Placeholder for verified Supreme Court disposition.",
    legalSignificance: [
      "Illustrates how Nayayam Legal Insights bridges constitutional doctrine with practical pleading thresholds.",
    ],
    relatedJudgments: [
      "[Verified related judgments will be listed here upon publication]",
    ],
    referencesAndSources: [
      "[Supreme Court Reports / Official Website Placeholder]",
    ],
    relatedSlugs: [
      "sample-judicial-review-public-tenders",
      "sample-natural-justice-administrative-allotments",
    ],
  },
];

export function getInsightBySlug(slug: string): InsightArticle | undefined {
  return INSIGHTS.find((article) => article.slug === slug);
}
