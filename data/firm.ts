export interface NavItem {
  label: string;
  href: string;
}

export const FIRM = {
  name: "NAYAYAM",
  brandCase: "Nayayam",
  tagline: "LAW • JUSTICE • SOLUTIONS",
  website: "https://nayayam.in",
  headquarters: "Chandigarh, India",
  officeAddress: {
    line1: "545, Sukhna Enclave,",
    line2: "Chandigarh – 160103,",
    country: "India.",
    full: "545, Sukhna Enclave, Chandigarh – 160103, India",
  },
  contact: {
    email: "advocatesakshamkaushik@gmail.com",
    phoneDisplay: "+91 8396990225",
    phoneHref: "tel:+918396990225",
    emailHref: "mailto:advocatesakshamkaushik@gmail.com",
  },
  enrolmentNumber: "PH-4506/2022",
  founderName: "Saksham Kaushik",
  founderDesignation: "Advocate | Founder, Nayayam",
  heroSupportingText:
    "A Chandigarh-based legal practice engaged in litigation, legal research and advisory work across diverse areas of Indian law.",
  heroAdditionalLine:
    "Professional practice before the Supreme Court of India and the Punjab and Haryana High Court.",
  introHeading: "An Approach Rooted in Law and Reason",
  introBody:
    "Nayayam approaches legal practice through a combination of rigorous research, detailed factual examination and reasoned advocacy. The practice focuses on understanding the legal and factual dimensions of disputes and developing structured approaches to litigation and advisory work.",
  navigation: [
    { label: "About", href: "/about" },
    { label: "Practice Areas", href: "/practice-areas" },
    { label: "Jurisdictions", href: "/jurisdictions" },
    { label: "Our Founder", href: "/founder" },
    { label: "Insights", href: "/insights" },
    { label: "Contact", href: "/contact" },
  ] satisfies NavItem[],
  legalLinks: [
    { label: "Legal Disclaimer", href: "/disclaimer" },
    { label: "Privacy Policy", href: "/privacy-policy" },
  ] satisfies NavItem[],
  bciComplianceNotice:
    "Under the rules of the Bar Council of India, advocates are prohibited from soliciting work or advertising. This website is maintained solely for informational purposes to provide factual details regarding Nayayam and its legal practice.",
} as const;

export const ABOUT_CONTENT = {
  lead: [
    "Nayayam is an independent legal practice headquartered in Chandigarh, India. The practice is engaged in litigation, legal research and advisory work across diverse areas of Indian law.",
    "Its approach is founded upon professional integrity, rigorous legal analysis, careful examination of facts and a structured understanding of applicable statutory and judicial principles.",
    "With its professional practice before the Supreme Court of India and the Punjab and Haryana High Court, Nayayam undertakes legal matters requiring considered research, preparation and responsible advocacy.",
  ],
  sections: [
    {
      index: "01",
      id: "identity",
      title: "Our Identity",
      subtitle: "An Independent Legal Practice Headquartered in Chandigarh",
      paragraphs: [
        "Nayayam operates as an independent legal practice anchored in Chandigarh, structured around litigation, legal research and reasoned advisory work. The practice brings together courtroom advocacy and analytical preparation across constitutional, civil, commercial, administrative and public authority disputes.",
        "Guided by its motto — Law • Justice • Solutions — Nayayam maintains an institutional outlook grounded in clarity of thought, disciplined drafting and respect for the judicial process.",
      ],
    },
    {
      index: "02",
      id: "approach",
      title: "Our Approach",
      subtitle: "Detailed Factual Examination and Structured Preparation",
      paragraphs: [
        "Every legal dispute rests upon the precision with which the factual record is examined and matched against applicable statutory provisions and judicial precedent. Nayayam approaches matters through methodical record review, statutory interpretation and structured pleadings.",
        "Before formulating a litigation or advisory position, attention is devoted to procedural posture, jurisdictional requirements, limitation, evidentiary foundations and constitutional or statutory remedies.",
      ],
    },
    {
      index: "03",
      id: "values",
      title: "Our Values",
      subtitle: "Integrity, Discretion and Analytical Rigour",
      paragraphs: [
        "The practice is shaped by core professional commitments: legal integrity, intellectual depth, analytical legal research, confidentiality and discretion, and unwavering professional responsibility.",
        "Matters entrusted to the practice are handled with strict confidentiality and measured judgement, avoiding unnecessary contention while pursuing lawful remedies with clarity and diligence.",
      ],
    },
    {
      index: "04",
      id: "philosophy",
      title: "Our Legal Philosophy",
      subtitle: "Reasoned Advocacy and Jurisprudential Clarity",
      paragraphs: [
        "Sound advocacy begins with understanding why a legal rule exists, how courts have interpreted its boundaries, and how statutory language interacts with constitutional safeguards and administrative accountability.",
        "Nayayam places sustained emphasis on legal research and written advocacy—recognising that clear pleadings, well-grounded legal opinions and careful precedent analysis are essential to effective representation.",
      ],
    },
    {
      index: "05",
      id: "ethics",
      title: "Our Commitment to Professional Ethics",
      subtitle: "Adherence to the Advocates Act, 1961 and Bar Council Standards",
      paragraphs: [
        "Nayayam conducts its practice in strict compliance with the Advocates Act, 1961 and the standards of professional conduct and etiquette prescribed by the Bar Council of India.",
        "Communications on this platform remain purely factual and informational. The practice upholds duties owed to the Court, to clients, to opposing counsel and to the administration of justice.",
      ],
    },
    {
      index: "06",
      id: "reach",
      title: "Our Geographical Reach",
      subtitle: "Chandigarh Roots with National Judicial Perspective",
      paragraphs: [
        "From its sole office in Chandigarh, the practice actively conducts matters before the Punjab and Haryana High Court and the Supreme Court of India.",
        "Where matters require representation before other High Courts across India—including the Delhi High Court and other regional constitutional forums—representation is undertaken subject to applicable professional arrangements, jurisdiction and engagement requirements.",
      ],
    },
  ],
} as const;
