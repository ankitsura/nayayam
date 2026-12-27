export interface Qualification {
  degree: string;
  detail: string;
}

export interface JourneyStage {
  phase: string;
  title: string;
  context: string;
  description: string;
}

export const FOUNDER = {
  name: "Saksham Kaushik",
  designation: "Advocate",
  roleTitle: "Advocate | Founder, Nayayam",
  location: "Chandigarh, India",
  shortBio: [
    "Saksham Kaushik is the Founder of Nayayam and a practising advocate based in Chandigarh.",
    "His professional practice encompasses litigation, legal research and corporate advisory work across constitutional law, general corporate and company law, corporate compliance, intellectual property rights (IPR), service law, labor law, real estate law and consumer disputes.",
    "Holding academic qualifications in law (LL.B. and LL.M.), his approach to legal practice emphasises detailed factual examination, statutory interpretation, judicial precedents and structured legal strategy.",
    "Through Nayayam, he seeks to build a professional legal practice founded on integrity, preparation, research and responsible advocacy.",
  ],
  qualifications: [
    {
      degree: "Master of Laws (LL.M.)",
      detail:
        "Postgraduate legal studies focused on advanced legal analysis, jurisprudence and research methodology.",
    },
    {
      degree: "Bachelor of Laws (LL.B.)",
      detail:
        "Undergraduate professional degree in law forming the foundation for litigation and statutory practice.",
    },
  ] satisfies Qualification[],
  journeyTimeline: [
    {
      phase: "Academic Foundation",
      title: "Legal Education — LL.B. & LL.M.",
      context: "Undergraduate & Postgraduate Studies in Law",
      description:
        "Completed the Bachelor of Laws (LL.B.) followed by the Master of Laws (LL.M.), establishing a strong orientation toward statutory interpretation, corporate law, constitutional jurisprudence and structured legal research.",
    },
    {
      phase: "Current Practice & Founding of Nayayam",
      title: "Founder, Nayayam — Chandigarh",
      context: "Litigation, General Corporate, IPR & Advisory Practice",
      description:
        "Established Nayayam in Chandigarh as an independent, research-driven legal practice handling Litigation, Constitutional Law, General Corporate, Corporate Compliance, Company Law, Corporate Advising, Intellectual Property Rights (IPR), Service Law, Labor Law, Real Estate Law and Consumer Disputes.",
    },
  ] satisfies JourneyStage[],
} as const;
