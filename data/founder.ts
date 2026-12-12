export interface Qualification {
  degree: string;
  institution: string;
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
  enrolmentNumber: "PH-4506/2022",
  location: "Chandigarh, India",
  shortBio: [
    "Saksham Kaushik is the Founder of Nayayam and a practising advocate before the Punjab and Haryana High Court and the Supreme Court of India.",
    "His professional practice encompasses litigation, legal research and advisory work, with exposure to matters involving public authorities, government tenders, civil disputes and constitutional remedies.",
    "With academic qualifications in law from SRM University and Amity University, his approach to legal practice emphasises detailed factual examination, statutory interpretation, judicial precedents and structured litigation strategy.",
    "Through Nayayam, he seeks to build a professional legal practice founded on integrity, preparation, research and responsible advocacy.",
  ],
  qualifications: [
    {
      degree: "Master of Laws (LL.M.)",
      institution: "Amity University",
      detail: "Postgraduate legal studies focused on advanced legal analysis, jurisprudence and research methodology.",
    },
    {
      degree: "Bachelor of Laws (LL.B.)",
      institution: "SRM University",
      detail: "Undergraduate professional degree in law forming the foundation for litigation and statutory practice.",
    },
  ] satisfies Qualification[],
  courtPractice: [
    "Punjab and Haryana High Court, Chandigarh",
    "Supreme Court of India, New Delhi",
    "Other High Courts across India through appropriate professional arrangements, subject to applicable jurisdiction and engagement requirements",
  ],
  backgroundHighlights: [
    "Practice before the Punjab and Haryana High Court",
    "Previous professional practice at the Delhi High Court",
    "Litigation involving public authorities",
    "Matters concerning the Delhi Development Authority (DDA)",
    "Matters concerning the Municipal Corporation of Delhi (MCD)",
    "Government tender and procurement disputes",
    "Original-side litigation",
    "Civil and constitutional litigation",
    "Legal drafting and preparation of pleadings",
    "Case-law research and statutory interpretation",
    "Preparation of legal opinions and litigation strategy",
  ],
  researchInterests: [
    "Constitutional Law & Writ Remedies",
    "Administrative Law & Judicial Review",
    "Public Authorities & Statutory Bodies",
    "Government Contracts & Public Procurement",
    "Land, Title & Property Disputes",
    "Development of Indian Jurisprudence",
  ],
  journeyTimeline: [
    {
      phase: "Academic Foundation",
      title: "Legal Education — LL.B. & LL.M.",
      context: "SRM University & Amity University",
      description:
        "Completed the Bachelor of Laws (LL.B.) at SRM University followed by the Master of Laws (LL.M.) at Amity University, establishing a strong orientation toward statutory interpretation, jurisprudence and structured legal research.",
    },
    {
      phase: "Bar Enrolment",
      title: "Enrolment as Advocate",
      context: "Enrolment No. PH-4506/2022",
      description:
        "Enrolled as an Advocate (Enrolment No. PH-4506/2022), entering active courtroom practice guided by the ethical standards of the Advocates Act, 1961 and Bar Council of India Rules.",
    },
    {
      phase: "Delhi High Court Exposure",
      title: "Previous Practice at the Delhi High Court",
      context: "Original-Side, Public Authority & Tender Litigation",
      description:
        "Gained litigation and drafting experience in matters before the Delhi High Court, including original-side civil disputes, government tender and procurement challenges, and matters involving public authorities such as the Delhi Development Authority (DDA) and the Municipal Corporation of Delhi (MCD).",
    },
    {
      phase: "Current Practice & Founding of Nayayam",
      title: "Founder, Nayayam — Chandigarh & New Delhi",
      context: "Punjab and Haryana High Court & Supreme Court of India",
      description:
        "Established Nayayam in Chandigarh as an independent, research-driven legal practice handling constitutional, civil, commercial, administrative and public authority disputes before the Punjab and Haryana High Court, the Supreme Court of India and other High Courts through appropriate professional arrangements.",
    },
  ] satisfies JourneyStage[],
} as const;
