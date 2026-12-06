// types/opportunity.ts (add these interfaces)
export interface OpportunityFAQ {
  question: string;
  answer: string;
}

export interface RelatedOpportunityItem {
  id: string;
  title: string;
  type: string;
  location: string;
  deadline: string;
  badgeColor: string;
  logoText: string;
  logoBg: string;
}

export interface OpportunityDetail {
  id: string;
  title: string;
  organization: string;
  organizationShort: string;
  badges: { label: string; variant: "featured" | "funded" }[];
  location: string;
  rating: string;
  reviewsCount: string;
  deadline: string;
  shortDescription: string;
  heroImage: string;
  emblemText: string;
  opportunityType: string;
  duration: string;
  ageRange: string;
  fundingType: string;
  officialUrl: string;
  applyUrl: string;
  overview: {
    paragraphs: string[];
    highlights: string[];
  };
  eligibility: string[];
  benefits: string[];
  applicationSteps: { step: string; description: string }[];
  faqs: OpportunityFAQ[];
  relatedOpportunities: RelatedOpportunityItem[];
}