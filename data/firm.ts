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
    email: "info@nayayam.in",
    phoneDisplay: "+91 8396990225",
    phoneHref: "tel:+918396990225",
    emailHref: "mailto:info@nayayam.in",
  },
  founderName: "Saksham Kaushik",
  founderDesignation: "Advocate | Founder, Nayayam",
  heroSupportingText:
    "A Chandigarh-based legal practice engaged in litigation, corporate advisory, legal research and dispute resolution across diverse areas of Indian law.",
  heroAdditionalLine:
    "Dedicated to reasoned advocacy, statutory precision, corporate compliance and structured legal solutions.",
  introHeading: "An Approach Rooted in Law and Reason",
  introBody:
    "Nayayam approaches legal practice through a combination of rigorous research, detailed factual examination and reasoned advocacy. The practice focuses on understanding the legal and factual dimensions of disputes and commercial mandates, developing structured approaches to litigation and advisory work.",
  navigation: [
    { label: "About Us", href: "/about" },
    { label: "Practice Areas", href: "/practice-areas" },
    { label: "Our Founder", href: "/founder" },
    { label: "Insights", href: "/insights" },
    { label: "Contact", href: "/contact" },
  ] satisfies NavItem[],
  legalLinks: [
    { label: "Legal Disclaimer", href: "/disclaimer" },
    { label: "Privacy Policy", href: "/privacy-policy" },
  ] satisfies NavItem[],
  disclaimerParagraphs: [
    "The Bar Council of India does not permit advertisement or solicitation by advocates in any form or manner. By accessing this website, you acknowledge and confirm that you are seeking information relating to Nayayam of your own accord and that there has been no form of solicitation, advertisement or inducement by Nayayam or its members.",
    "The content of this website is for informational purposes only and should not be interpreted as soliciting or advertisement. The User agrees that he/she is visiting the site on his own volition to seek more information about the firm and its Advocates.",
    "The contents of this website are the intellectual property of Nayayam.",
  ],
  bciComplianceNotice:
    "The Bar Council of India does not permit advertisement or solicitation by advocates in any form or manner. The content of this website is for informational purposes only and is the intellectual property of Nayayam.",
} as const;

export const ABOUT_CONTENT = {
  lead: [
    "Nayayam is an independent legal practice headquartered in Chandigarh, India. The practice is engaged in litigation, corporate advisory, legal research and representation across diverse areas of Indian law.",
    "Its approach is founded upon professional integrity, rigorous legal analysis, careful examination of facts and a structured understanding of applicable statutory and judicial principles.",
    "Across litigation, constitutional remedies, corporate governance and regulatory compliance, Nayayam undertakes legal matters requiring considered research, preparation and responsible advocacy.",
  ],
  sections: [
    {
      index: "01",
      id: "identity",
      title: "Our Identity",
      subtitle: "An Independent Legal Practice Headquartered in Chandigarh",
      paragraphs: [
        "Nayayam operates as an independent legal practice anchored in Chandigarh, structured around litigation, corporate advisory, statutory compliance and analytical legal preparation.",
        "Guided by its motto — Law • Justice • Solutions — Nayayam maintains an institutional outlook grounded in clarity of thought, disciplined drafting and respect for the legal process.",
      ],
    },
    {
      index: "02",
      id: "approach",
      title: "Our Approach",
      subtitle: "Detailed Factual Examination and Structured Preparation",
      paragraphs: [
        "Every legal dispute or corporate mandate rests upon the precision with which facts and documents are examined against applicable statutory provisions and judicial precedent. Nayayam approaches matters through methodical review, statutory interpretation and structured pleadings or advisory memoranda.",
        "Before formulating a litigation or advisory position, attention is devoted to procedural posture, limitation, statutory compliance, evidentiary foundations and contractual or constitutional remedies.",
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
      subtitle: "Reasoned Advocacy and Statutory Clarity",
      paragraphs: [
        "Sound advocacy begins with understanding why a legal rule exists, how statutory language operates in practice, and how constitutional safeguards and commercial laws interact.",
        "Nayayam places sustained emphasis on legal research and written clarity—recognising that well-grounded legal opinions, clear pleadings and careful precedent analysis are essential to effective representation.",
      ],
    },
    {
      index: "05",
      id: "ethics",
      title: "Our Commitment to Professional Ethics",
      subtitle: "Adherence to the Advocates Act, 1961 and Bar Council Standards",
      paragraphs: [
        "Nayayam conducts its practice in strict compliance with the Advocates Act, 1961 and the standards of professional conduct and etiquette prescribed by the Bar Council of India.",
        "Communications on this platform remain purely factual and informational. The practice upholds duties owed to the legal system, to clients, to opposing counsel and to the administration of justice.",
      ],
    },
    {
      index: "06",
      id: "practice-focus",
      title: "Our Practice Focus",
      subtitle: "Litigation, Corporate Advisory & Statutory Representation",
      paragraphs: [
        "From its office in Chandigarh, Nayayam undertakes a broad spectrum of work spanning civil and constitutional litigation, service and labor matters, consumer disputes, real estate law, company law, corporate compliance, general corporate advisory and intellectual property rights (IPR).",
        "Each engagement is approached with attention to statutory detail, documentary accuracy and responsible professional standards.",
      ],
    },
  ],
} as const;
