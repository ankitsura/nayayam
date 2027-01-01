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
