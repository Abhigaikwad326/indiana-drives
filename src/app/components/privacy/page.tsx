// app/privacy-policy/page.tsx
// Single-file version — drop this straight into app/privacy-policy/page.tsx
// (No other files needed: data, section renderer, and TOC all live here.)

import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Privacy Policy | Indiana Drives & Engineering Pvt. Ltd.",
  description:
    "How Indiana Drives & Engineering Pvt. Ltd. collects, uses and protects your personal data.",
};

const ACCENT = "#C8291F";
const lastUpdated = "2026-06-20";

// ---------- Content model ----------

type PolicyBlock =
  | { type: "paragraph"; text: string }
  | { type: "subheading"; text: string }
  | { type: "list"; items: string[] }
  | { type: "note"; text: string };

interface PolicySectionData {
  id: string;
  number: number;
  title: string;
  blocks: PolicyBlock[];
}

// ---------- Content ----------

const sections: PolicySectionData[] = [
  {
    id: "introduction",
    number: 1,
    title: "Introduction",
    blocks: [
      {
        type: "paragraph",
        text: 'Welcome to Indiana Drives & Engineering Pvt. Ltd. ("we", "us", "our"). We manufacture, supply and service industrial automation and electrical equipment, including sensors and transmitters, variable frequency drives, electric motors, programmable logic controllers, switchgear, solenoid valves, HMI panels, soft starters, harmonic filters and control panels, along with AMC, repair and facility management services. This Privacy Policy explains how we collect, use, disclose and protect personal data, and describes your rights in relation to that data.',
      },
      {
        type: "paragraph",
        text: 'By accessing or using our website at https://www.indianadrives.com (the "Site") or engaging us for products or services, you agree to the terms of this Privacy Policy. If you do not agree, please do not use the Site.',
      },
    ],
  },
  {
    id: "scope",
    number: 2,
    title: "Scope",
    blocks: [
      {
        type: "paragraph",
        text: 'This policy applies to all visitors, prospective clients, existing clients and vendors who interact with us (collectively "users"). It covers data collected through the Site, email, phone, WhatsApp and during the course of providing products and services.',
      },
    ],
  },
  {
    id: "information-we-collect",
    number: 3,
    title: "Information We Collect",
    blocks: [
      { type: "subheading", text: "3.1 Information you provide" },
      {
        type: "paragraph",
        text: "We collect information you give us directly, such as when you raise an enquiry, request a quotation, schedule a site visit, sign an AMC contract or contact support:",
      },
      {
        type: "list",
        items: [
          "Contact: name, email address, phone number, designation.",
          "Business: company name, billing/site address, GSTIN and PAN (where applicable), purchase order documents.",
          "Enquiry & service data: product or service requirements, equipment make and model, AMC and repair history, site visit details.",
          "Transaction data: quotations, invoices, payment confirmations (via gateways or bank transfer).",
          "Communications: emails, calls, WhatsApp messages and support tickets exchanged with our team.",
        ],
      },
      { type: "subheading", text: "3.2 Information collected automatically" },
      {
        type: "paragraph",
        text: "We automatically collect data when you use the Site, including:",
      },
      {
        type: "list",
        items: [
          "Device and browser information (type, OS, browser version).",
          "IP address and approximate geolocation derived from IP.",
          "Usage and log data: pages visited, clicks, search queries, timestamps.",
          "Cookies, pixels and similar tracking technologies.",
        ],
      },
      { type: "subheading", text: "3.3 Third-party sources" },
      {
        type: "paragraph",
        text: "We may obtain information from third parties for verification or fulfilment — for example, payment processors, logistics and courier partners, or public business registries.",
      },
    ],
  },
  {
    id: "how-we-use-information",
    number: 4,
    title: "How We Use Your Information",
    blocks: [
      {
        type: "paragraph",
        text: "We use personal data for the following purposes:",
      },
      {
        type: "list",
        items: [
          "Service delivery: to prepare quotations, schedule site visits, execute AMC contracts and repairs, and fulfil orders.",
          "Communication: to respond to enquiries, send order/service confirmations, and provide customer support.",
          "Verification & trust: to verify business details and prevent fraud or misuse.",
          "Personalization: to tailor product recommendations and marketing content to your industry.",
          "Analytics & improvement: to analyse use of the Site and improve performance and reliability.",
          "Legal & safety: to comply with legal obligations, prevent fraud and enforce our policies.",
        ],
      },
    ],
  },
  {
    id: "information-sharing",
    number: 5,
    title: "Information Sharing",
    blocks: [
      { type: "subheading", text: "5.1 With service partners" },
      {
        type: "paragraph",
        text: "Where on-site repairs, AMC visits or logistics require it, we share necessary contact and site details with authorised technicians, sub-contractors or courier partners assisting with delivery.",
      },
      { type: "subheading", text: "5.2 Service providers" },
      {
        type: "paragraph",
        text: "We use third-party providers to operate the Site (hosting, payment gateways, analytics, messaging). These providers are contractually required to protect information and may process it only on our instructions.",
      },
      { type: "subheading", text: "5.3 Legal requirements" },
      {
        type: "paragraph",
        text: "We may disclose information if required by law, to respond to legal process, to protect rights, or to prevent fraud or imminent harm.",
      },
      { type: "subheading", text: "5.4 Business transfers" },
      {
        type: "paragraph",
        text: "If the business (or parts of it) is sold, acquired or merged, user information may be transferred as part of that transaction subject to applicable data protection obligations.",
      },
      { type: "subheading", text: "5.5 Marketing partners" },
      {
        type: "paragraph",
        text: "With your consent (where required), we may share information with marketing partners to deliver relevant updates. You can opt out of marketing communications at any time.",
      },
      {
        type: "note",
        text: "We do not sell personal information to third parties.",
      },
    ],
  },
  {
    id: "cookies",
    number: 6,
    title: "Cookies & Tracking Technologies",
    blocks: [
      {
        type: "paragraph",
        text: "We use cookies and similar technologies for site functionality, analytics and personalization. Types of cookies used include:",
      },
      {
        type: "list",
        items: [
          "Essential: required for basic site functions and security.",
          "Performance & analytics: to analyse usage and improve the Site (e.g. Google Analytics).",
          "Advertising & retargeting: to show relevant ads and measure campaign effectiveness.",
        ],
      },
      {
        type: "paragraph",
        text: "You can control cookies through your browser settings or any cookie consent controls provided on the Site. Disabling certain cookies may affect functionality.",
      },
    ],
  },
  {
    id: "data-security",
    number: 7,
    title: "Data Security",
    blocks: [
      {
        type: "paragraph",
        text: "We implement industry-standard physical, technical and administrative security controls including encryption in transit (HTTPS/SSL), encrypted backups, access controls, logging and monitoring, and regular security assessments.",
      },
      {
        type: "paragraph",
        text: "While we strive to protect user data, no system can guarantee absolute security. If a breach occurs, we will notify affected users and authorities as required by law.",
      },
    ],
  },
  {
    id: "data-retention",
    number: 8,
    title: "Data Retention",
    blocks: [
      {
        type: "paragraph",
        text: "We retain personal data as necessary to provide services, comply with legal obligations (tax, regulatory), resolve disputes and enforce agreements. When data is no longer needed, we securely delete or anonymize it.",
      },
      {
        type: "list",
        items: [
          "Account & transactional data — retained while the client relationship is active plus the statutory retention period (e.g. 7 years for accounting records).",
          "Analytics data — aggregated and stored for analysis; raw logs retained for a shorter period.",
        ],
      },
    ],
  },
  {
    id: "your-privacy-rights",
    number: 9,
    title: "Your Privacy Rights",
    blocks: [
      {
        type: "paragraph",
        text: "Subject to applicable law, you may have rights including access to personal data we hold about you, correction of inaccuracies, deletion (subject to legal retention requirements), portability, and objection to certain processing. To exercise these rights, contact us using the details below.",
      },
      {
        type: "paragraph",
        text: "We may require identity verification before actioning certain requests to ensure security.",
      },
    ],
  },
  {
    id: "childrens-privacy",
    number: 10,
    title: "Children's Privacy",
    blocks: [
      {
        type: "paragraph",
        text: "Our services are intended for business users (18+). We do not knowingly collect personal data from children. If you believe a child under 18 has provided personal data, contact us and we will take steps to delete it.",
      },
    ],
  },
  {
    id: "third-party-links",
    number: 11,
    title: "Third-Party Links & Services",
    blocks: [
      {
        type: "paragraph",
        text: "Our Site integrates with third-party services (payment gateways, analytics, maps, logistics). These services have their own privacy policies — we encourage you to review them. We are not responsible for their practices.",
      },
    ],
  },
  {
    id: "international-transfers",
    number: 12,
    title: "International Transfers",
    blocks: [
      {
        type: "paragraph",
        text: "Data may be transferred or processed outside your country of residence (including via cloud providers), for example when supporting export orders. Where transfers occur, we take contractual and technical safeguards to protect data consistent with applicable law.",
      },
    ],
  },
  {
    id: "policy-updates",
    number: 13,
    title: "Policy Updates",
    blocks: [
      {
        type: "paragraph",
        text: 'We may update this policy periodically. Changes will be posted with a new "Last updated" date. For material changes, we may provide additional notice by email or on the Site.',
      },
    ],
  },
  {
    id: "contact-us",
    number: 14,
    title: "Contact Us",
    blocks: [
      {
        type: "paragraph",
        text: "For requests, privacy inquiries, or complaints, contact:",
      },
      { type: "subheading", text: "Indiana Drives & Engineering Pvt. Ltd." },
      { type: "paragraph", text: "Email: urmila@indianadrives.com" },
      { type: "paragraph", text: "Phone: +91 91674 96350" },
      {
        type: "paragraph",
        text: "We aim to respond to requests within 30 days. For certain requests we may need to verify your identity.",
      },
      {
        type: "paragraph",
        text: "This Privacy Policy is part of our Terms & Conditions and must be read in conjunction with any other agreements you have with Indiana Drives & Engineering Pvt. Ltd.",
      },
    ],
  },
];

// ---------- Section renderer ----------

function PolicySection({ section }: { section: PolicySectionData }) {
  return (
    <section
      id={section.id}
      className="scroll-mt-28 border-b border-gray-100 pb-10 last:border-b-0"
    >
      <h2 className="flex items-baseline gap-3 text-xl font-semibold tracking-tight text-gray-900 sm:text-2xl">
        <span style={{ color: ACCENT }}>{section.number}.</span>
        {section.title}
      </h2>

      <div className="mt-4 space-y-4">
        {section.blocks.map((block, i) => {
          switch (block.type) {
            case "subheading":
              return (
                <h3
                  key={i}
                  className="pt-2 text-base font-semibold text-gray-900"
                >
                  {block.text}
                </h3>
              );

            case "paragraph":
              return (
                <p
                  key={i}
                  className="text-[15px] leading-relaxed text-gray-600"
                >
                  {block.text}
                </p>
              );

            case "list":
              return (
                <ul
                  key={i}
                  className="space-y-2 text-[15px] leading-relaxed text-gray-600"
                >
                  {block.items.map((item, j) => (
                    <li key={j} className="flex gap-2.5">
                      <span
                        className="mt-2.5 h-1 w-1 flex-shrink-0 rounded-full"
                        style={{ backgroundColor: ACCENT }}
                      />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              );

            case "note":
              return (
                <p
                  key={i}
                  className="border-l-2 bg-red-50/60 py-2 pl-4 text-[15px] font-medium text-gray-800"
                  style={{ borderColor: ACCENT }}
                >
                  {block.text}
                </p>
              );

            default:
              return null;
          }
        })}
      </div>
    </section>
  );
}

// ---------- Sticky desktop TOC ----------

function PolicyTableOfContents() {
  return (
    <nav
      aria-label="Privacy policy sections"
      className="sticky top-28 hidden max-h-[calc(100vh-8rem)] overflow-y-auto lg:block"
    >
      <p className="mb-3 text-xs font-semibold uppercase tracking-wider text-gray-400">
        On this page
      </p>
      <ul className="space-y-1 border-l border-gray-200">
        {sections.map((section) => (
          <li key={section.id}>
            <Link
              href={`#${section.id}`}
              className="block border-l-2 border-transparent py-1.5 pl-4 text-sm text-gray-500 transition-colors hover:border-[#C8291F] hover:text-[#C8291F]"
            >
              {section.title}
            </Link>
          </li>
        ))}
      </ul>
    </nav>
  );
}

// ---------- Page ----------

export default function PrivacyPolicyPage() {
  return (
    <main className="bg-white">
      {/* Header */}
      <div className="border-b border-gray-100">
        <div className="mx-auto max-w-6xl px-6 py-12 sm:py-16">
          <h1 className="text-3xl font-bold tracking-tight text-gray-900 sm:text-4xl">
            Privacy Policy
          </h1>
          <p className="mt-3 text-sm text-gray-500">
            Last updated: {lastUpdated}
          </p>
          <Link
            href="/"
            className="mt-5 inline-flex items-center gap-1.5 text-sm font-medium"
            style={{ color: ACCENT }}
          >
            <span aria-hidden="true">&larr;</span>
            Back to Home
          </Link>
        </div>
      </div>

      {/* Mobile TOC */}
      <div className="border-b border-gray-100 px-6 py-4 lg:hidden">
        <details className="group">
          <summary className="cursor-pointer text-sm font-semibold text-gray-900">
            On this page
          </summary>
          <ul className="mt-3 space-y-2">
            {sections.map((section) => (
              <li key={section.id}>
                <a href={`#${section.id}`} className="text-sm text-gray-500">
                  {section.number}. {section.title}
                </a>
              </li>
            ))}
          </ul>
        </details>
      </div>

      {/* Content */}
      <div className="mx-auto max-w-6xl px-6 py-12">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-[220px_1fr]">
          <PolicyTableOfContents />

          <div className="max-w-2xl space-y-10">
            {sections.map((section) => (
              <PolicySection key={section.id} section={section} />
            ))}
          </div>
        </div>
      </div>
    </main>
  );
}
