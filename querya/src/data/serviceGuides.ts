export interface ServiceGuide {
  slug: string;
  title: string;
  category: string;
  lastVerified: string;
  whatIsIt: string;
  whoCanApply: string[];
  requiredDocuments: string[];
  eligibility: string[];
  applicationSteps: string[];
  importantInstructions: string[];
  faqs: { question: string; answer: string }[];
  officialLinks: { label: string; url: string }[];
}

export const SERVICE_GUIDES: ServiceGuide[] = [
  {
    slug: 'identity-documents',
    title: 'Passport Application & Address Verification',
    category: 'Identity Documents',
    lastVerified: 'Reference Guide — Verify latest rules on the official portal',
    whatIsIt:
      'A passport is an official travel and identity document issued by the national government. This guide explains the general steps to apply for a new passport or update your address.',
    whoCanApply: [
      'Citizens who need a new passport for international travel.',
      'Existing passport holders renewing an expired passport or updating their address.',
    ],
    requiredDocuments: [
      'Valid government-issued photo ID (e.g., National ID).',
      'Proof of current residential address (e.g., utility bill, bank statement, or lease agreement).',
      'Proof of date of birth (e.g., birth certificate or school leaving certificate).',
      'Previous passport (if applying for renewal).',
    ],
    eligibility: [
      'Applicant must be a citizen of the issuing country.',
      'Check the official passport portal for age-specific or category-specific rules.',
    ],
    applicationSteps: [
      'Create an account on the official government passport portal.',
      'Fill out the online application form with accurate personal details.',
      'Pay the applicable fee and schedule an appointment at your nearest Passport Seva / service center.',
      'Visit the center on your appointment date with original documents for verification.',
      'Track your application status online until dispatch.',
    ],
    importantInstructions: [
      'Ensure your name and address match exactly across all submitted documents.',
      'Never share your login credentials or OTPs with unauthorized agents.',
      'Always check the official portal for current fee schedules and appointment availability.',
    ],
    faqs: [
      {
        question: 'Can I use a digital bank statement as address proof?',
        answer:
          'Many centers accept stamped or digitally signed bank statements, but requirements vary. Confirm on the official document checklist before your appointment.',
      },
      {
        question: 'How long does police verification take?',
        answer:
          'Timelines vary by jurisdiction. You can track the exact stage on the official passport portal.',
      },
    ],
    officialLinks: [
      { label: 'Official Passport Portal (India)', url: 'https://www.passportindia.gov.in/' },
      { label: 'U.S. Department of State — Passports', url: 'https://travel.state.gov/content/travel/en/passports.html' },
    ],
  },
  {
    slug: 'education',
    title: 'National & State Scholarship Applications',
    category: 'Education',
    lastVerified: 'Reference Guide — Verify deadlines on the official portal',
    whatIsIt:
      'Government scholarships provide financial support to eligible students to help cover tuition, books, and living expenses.',
    whoCanApply: [
      'Students enrolled in recognized schools, colleges, or universities.',
      'Applicants meeting the academic and income criteria set by the specific scholarship scheme.',
    ],
    requiredDocuments: [
      'Student ID card or bonafide enrollment certificate from your institution.',
      'Previous academic mark sheets / transcripts.',
      'Bank account details linked to the student.',
      'Income certificate or category certificate (if applicable to the scheme).',
    ],
    eligibility: [
      'Eligibility depends on the specific scholarship scheme. Always read the official scheme guidelines before applying.',
    ],
    applicationSteps: [
      'Visit the official National or State Scholarship Portal.',
      'Register as a new student and verify your details.',
      'Select the relevant scholarship scheme and upload required documents.',
      'Submit the form before the official deadline and save your application ID.',
    ],
    importantInstructions: [
      'Do not rely on unofficial websites for deadlines—always check the official scholarship portal.',
      'Ensure your bank account is active to receive direct benefit transfers.',
    ],
    faqs: [
      {
        question: 'Can I apply for multiple scholarships at once?',
        answer:
          'Some schemes do not allow receiving two government scholarships simultaneously. Check the scheme terms on the official portal.',
      },
    ],
    officialLinks: [
      { label: 'National Scholarship Portal (India)', url: 'https://scholarships.gov.in/' },
      { label: 'Federal Student Aid (USA)', url: 'https://studentaid.gov/' },
    ],
  },
];
