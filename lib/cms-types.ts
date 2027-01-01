import type { NavItem } from "@/data/firm";
import type { Qualification, JourneyStage } from "@/data/founder";
import type { PracticeArea } from "@/data/practice-areas";
import type { InsightArticle } from "@/data/insights";
import type { TeamMember } from "@/data/team";

export interface MediaSlots {
  logoOriginalUrl: string;
  logoTransparentUrl: string;
  monogramUrl: string;
  founderPortraitUrl: string;
  heroImageUrl: string;
  aboutImageUrl: string;
  insightsImageUrl: string;
}

export interface AboutSection {
  index: string;
  id: string;
  title: string;
  subtitle: string;
  paragraphs: string[];
}

export interface LegalPageSection {
  title: string;
  paragraphs: string[];
}

export interface SiteContentDocument {
  firm: {
    name: string;
    brandCase: string;
    tagline: string;
    website: string;
    headquarters: string;
    officeAddress: {
      line1: string;
      line2: string;
      country: string;
      full: string;
    };
    contact: {
      email: string;
      phoneDisplay: string;
      phoneHref: string;
      emailHref: string;
    };
    founderName: string;
    founderDesignation: string;
    heroSupportingText: string;
    heroAdditionalLine: string;
    introHeading: string;
    introBody: string;
    navigation: NavItem[];
    legalLinks: NavItem[];
    disclaimerParagraphs: string[];
    bciComplianceNotice: string;
  };
  about: {
    lead: string[];
    sections: AboutSection[];
  };
  founder: {
    name: string;
    designation: string;
    roleTitle: string;
    location: string;
    shortBio: string[];
    qualifications: Qualification[];
    journeyTimeline: JourneyStage[];
  };
  media: MediaSlots;
  legalPages: {
    disclaimerSections: LegalPageSection[];
    privacySections: LegalPageSection[];
  };
  updatedAt: string;
}

export type CmsPracticeArea = PracticeArea & {
  updatedAt?: string;
};

export type CmsInsightArticle = InsightArticle & {
  updatedAt?: string;
};

export type CmsTeamMember = TeamMember & {
  updatedAt?: string;
};

export interface CmsMediaRecord {
  id: string;
  url: string;
  rawUrl?: string;
  access?: "public" | "private";
  pathname: string;
  contentType: string;
  size: number;
  label?: string;
  alt?: string;
  uploadedAt: string;
}

export type EnquiryStatus = "new" | "reviewed" | "archived";

export interface CmsEnquiry {
  id: string;
  referenceCode: string;
  name: string;
  email: string;
  phone: string;
  subject: string;
  message: string;
  acknowledged: boolean;
  status: EnquiryStatus;
  adminEmailSent: boolean;
  confirmationEmailSent: boolean;
  emailError?: string;
  createdAt: string;
  updatedAt: string;
}
