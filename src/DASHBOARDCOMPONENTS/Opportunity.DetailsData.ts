import type { OpportunityDetail } from "./Dashboard_Types.ts/Opportunity.Details";

export const OPPORTUNITY_DETAILS: Record<string, OpportunityDetail> = {
  "5": {
    id: "5",
    title: "UN Volunteers Youth Programme",
    organization: "United Nations (UN)",
    organizationShort: "United Nations",
    badges: [
      { label: "Featured", variant: "featured" },
      { label: "Fully Funded", variant: "funded" },
    ],
    location: "Global",
    rating: "4.8",
    reviewsCount: "2.5k reviews",
    deadline: "Dec 31, 2026",
    shortDescription:
      "Join the UN Volunteers Youth Programme and contribute to global peace, sustainable development and humanitarian action around the world.",
    heroImage:
      "https://images.unsplash.com/photo-1529107386315-e1a2ed48a620?auto=format&fit=crop&w=1200&q=80",
    emblemText: "UN",
    opportunityType: "Volunteer",
    duration: "3 – 12 Months",
    ageRange: "18–30 Years",
    fundingType: "Fully Funded",
    officialUrl: "https://www.unv.org",
    applyUrl: "https://app.unv.org",
    overview: {
      paragraphs: [
        "The UN Volunteers Youth Programme offers young people the chance to gain valuable professional experience, develop new skills, and make a real difference in communities worldwide. This programme supports the United Nations’ mission to build a more peaceful, inclusive and sustainable world.",
      ],
      highlights: [
        "Work with UN agencies and partners worldwide",
        "Build professional skills and expand your network",
        "Contribute to peace, development and humanitarian efforts",
      ],
    },
    eligibility: [
      "Applicants must be between 18 and 30 years of age at the time of application.",
      "Demonstrated commitment to peace, sustainable development, or community volunteering.",
      "Proficiency in English, French, or Spanish (depending on the host country assignment).",
      "Strong interpersonal skills and adaptability to multicultural environments.",
    ],
    benefits: [
      "Monthly Volunteer Living Allowance (VLA) covering basic living and housing costs.",
      "Round-trip travel expenses to and from the duty station.",
      "Comprehensive health, life, and permanent disability insurance.",
      "Settlement and resettlement allowances plus structured UN learning modules.",
    ],
    applicationSteps: [
      {
        step: "Create a Unified Volunteering Profile",
        description:
          "Register on the UNV Unified Volunteering Platform and complete your personal, academic, and skill details.",
      },
      {
        step: "Browse & Apply to Youth Assignments",
        description:
          "Filter active Youth University or Youth UN Volunteer calls and submit your motivation statement.",
      },
      {
        step: "Assessment & Competency Interview",
        description:
          "Shortlisted candidates undergo a competency-based interview with the host UN agency.",
      },
      {
        step: "Onboarding & Deployment",
        description:
          "Receive your formal offer, complete medical/security clearance, and begin your assignment.",
      },
    ],
    faqs: [
      {
        question: "Do I need prior work experience to apply?",
        answer:
          "No extensive work experience is required. Prior community volunteering, internships, or student leadership experience is valued.",
      },
      {
        question: "Are travel and accommodation expenses covered?",
        answer:
          "Yes, UN Youth Volunteer assignments provide a monthly living allowance, round-trip airfare, and insurance coverage.",
      },
      {
        question: "Can I apply for multiple assignments simultaneously?",
        answer:
          "Yes, you can apply for up to three active assignments at the same time through your UNV profile.",
      },
    ],
    relatedOpportunities: [
      {
        id: "9",
        title: "UN DPI Internship Programme",
        type: "Internship",
        location: "Global",
        deadline: "Jan 15, 2027",
        badgeColor: "bg-(--accent-soft) text-(--accent-color)",
        logoText: "UN",
        logoBg: "#0284c7",
      },
      {
        id: "2",
        title: "Erasmus Mundus Joint Master Degrees",
        type: "Scholarship",
        location: "Europe",
        deadline: "Jan 31, 2027",
        badgeColor: "bg-(--accent-soft) text-(--accent-color)",
        logoText: "EU",
        logoBg: "#003399",
      },
    ],
  },
};
