export interface JurisdictionEntry {
  id: string;
  index: string;
  name: string;
  location: string;
  tier: "Primary Practice" | "National & Collaborative Reach" | "Original & Appellate Tribunals";
  summary: string;
  details: string[];
  mattersHandled: string[];
  disclaimerNote?: string;
}

export const JURISDICTIONS: JurisdictionEntry[] = [
  {
    id: "punjab-haryana-hc",
    index: "01",
    name: "High Court of Punjab and Haryana",
    location: "Sector 1, Chandigarh",
    tier: "Primary Practice",
    summary:
      "Located in Chandigarh, the Punjab and Haryana High Court is the primary High Court forum of Nayayam's practice, encompassing matters arising across Punjab, Haryana and the Union Territory of Chandigarh.",
    details: [
      "Active courtroom practice before Single and Division Benches in writ, civil, commercial, service and criminal jurisdictions.",
      "Handles matters involving state instrumentalities, development authorities (HSVP, HSIIDC), municipal corporations, service disputes and appellate civil litigation.",
    ],
    mattersHandled: [
      "Writ Petitions under Article 226 of the Constitution",
      "Letters Patent Appeals (LPAs) & Regular Second Appeals (RSAs)",
      "Civil Revisions, Commercial Appeals & Arbitration Applications",
      "Bail, Anticipatory Bail & Quashing Petitions",
    ],
  },
  {
    id: "supreme-court",
    index: "02",
    name: "Supreme Court of India",
    location: "Tilak Marg, New Delhi",
    tier: "Primary Practice",
    summary:
      "Nayayam undertakes appellate, constitutional and advisory practice before the Supreme Court of India, subject to applicable Supreme Court Rules and Advocate-on-Record arrangements where required.",
    details: [
      "Preparation and drafting of Special Leave Petitions (SLPs), counter-affidavits, transfer petitions and constitutional writ briefs.",
      "Research-intensive appellate strategy grounded in authoritative constitutional and statutory jurisprudence.",
    ],
    mattersHandled: [
      "Special Leave Petitions (Civil & Criminal) under Article 136",
      "Constitutional Writ Petitions under Article 32 (where applicable)",
      "Transfer Petitions & Statutory Appeals",
      "Detailed Appellate Legal Research & Brief Preparation",
    ],
  },
  {
    id: "other-high-courts",
    index: "03",
    name: "Delhi High Court & Other High Courts Across India",
    location: "New Delhi & Regional High Court Jurisdictions",
    tier: "National & Collaborative Reach",
    summary:
      "Building on previous professional practice at the Delhi High Court, Nayayam handles or coordinates matters before the Delhi High Court and other High Courts across India through appropriate professional arrangements, subject to applicable jurisdiction and engagement requirements.",
    details: [
      "Prior exposure before the Delhi High Court includes original-side litigation, public procurement challenges and disputes involving the Delhi Development Authority (DDA) and Municipal Corporation of Delhi (MCD).",
      "For matters outside Chandigarh and New Delhi, representation is structured strictly through local counsel collaborations and lawful engagement arrangements—without misrepresenting physical branch offices.",
    ],
    mattersHandled: [
      "Original-Side Civil & Commercial Suits",
      "Public Authority & Development Authority Writ Litigation",
      "Government Tender & Procurement Challenges",
      "Inter-Jurisdictional Legal Research & Pleading Drafting",
    ],
    disclaimerNote:
      "Nayayam maintains its sole physical office in Chandigarh. Appearances before other High Courts are conducted through lawful professional arrangements and do not indicate branch offices in other states.",
  },
  {
    id: "subordinate-tribunals",
    index: "04",
    name: "Subordinate Courts, Tribunals & Statutory Forums",
    location: "Chandigarh, Punjab, Haryana & Statutory Benches",
    tier: "Original & Appellate Tribunals",
    summary:
      "Original trial, commercial, administrative and regulatory litigation before District Courts, Commercial Courts, Tribunals and statutory adjudicatory authorities.",
    details: [
      "Representation in civil trials, execution courts, commercial disputes and statutory tribunal proceedings where original factual records are established.",
    ],
    mattersHandled: [
      "District & Sessions Courts (Civil Suits, Commercial Courts, Criminal Trials)",
      "Central Administrative Tribunal (CAT) — Service Matters",
      "Revenue Courts & Land Acquisition Reference Courts",
      "Statutory & Regulatory Adjudicatory Authorities",
    ],
  },
];

export interface MapNode {
  id: string;
  label: string;
  sublabel: string;
  x: number;
  y: number;
  kind: "hq" | "primary" | "collaborative";
}

export const INDIA_SCOPE_NODES: MapNode[] = [
  {
    id: "chandigarh",
    label: "Chandigarh (HQ)",
    sublabel: "Sole Office • Punjab & Haryana High Court",
    x: 206,
    y: 136,
    kind: "hq",
  },
  {
    id: "delhi",
    label: "New Delhi",
    sublabel: "Supreme Court of India • Delhi High Court (Prior Practice)",
    x: 215,
    y: 174,
    kind: "primary",
  },
  {
    id: "other-hc-west",
    label: "Western High Courts",
    sublabel: "Via Professional Arrangements",
    x: 138,
    y: 318,
    kind: "collaborative",
  },
  {
    id: "other-hc-east",
    label: "Eastern High Courts",
    sublabel: "Via Professional Arrangements",
    x: 344,
    y: 268,
    kind: "collaborative",
  },
  {
    id: "other-hc-south",
    label: "Southern High Courts",
    sublabel: "Via Professional Arrangements",
    x: 214,
    y: 418,
    kind: "collaborative",
  },
];
