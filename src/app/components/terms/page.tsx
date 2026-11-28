// app/terms-and-conditions/page.tsx
// Single-file version — drop this straight into app/terms-and-conditions/page.tsx
// Same structure as the privacy-policy page (data + section renderer + sticky TOC + page),
// just the content swapped for Terms & Conditions. Fully responsive (sm/md/lg).

import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Terms & Conditions | Indiana Drives & Engineering Pvt. Ltd.",
  description:
    "The terms and conditions governing use of the Indiana Drives & Engineering website, products and services.",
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
        text: 'These Terms & Conditions ("Terms") govern your access to and use of the website https://www.indianadrives.com (the "Site"), and any quotation, order, AMC contract or service engaged with Indiana Drives & Engineering Pvt. Ltd. ("Indiana Drives", "we", "us", "our"). By using the Site or engaging us for products or services, you agree to be bound by these Terms.',
      },
      {
        type: "paragraph",
        text: "If you are using the Site or entering into an order on behalf of a company, you represent that you have the authority to bind that company to these Terms.",
      },
    ],
  },
  {
    id: "eligibility",
    number: 2,
    title: "Eligibility",
    blocks: [
      {
        type: "paragraph",
        text: "Our products and services are intended for business and industrial use. You must be at least 18 years old and authorised to transact on behalf of your organisation to place an order, request a quotation, or sign an AMC contract with us.",
      },
    ],
  },
  {
    id: "products-and-services",
    number: 3,
    title: "Products & Services",
    blocks: [
      {
        type: "paragraph",
        text: "Indiana Drives supplies and services industrial automation and electrical equipment, including sensors and transmitters, variable frequency drives, electric motors, programmable logic controllers, switchgear, solenoid valves, HMI panels, soft starters, harmonic filters and control panels, along with AMC, repair and facility management services.",
      },
      {
        type: "list",
        items: [
          "Product descriptions, specifications and images on the Site are for general reference; actual specifications may vary by manufacturer revision.",
          "Availability of any product or service is subject to confirmation at the time of order.",
          "Customised or repaired equipment is supplied based on the specifications and information provided by you; we are not responsible for issues arising from incorrect or incomplete information.",
        ],
      },
    ],
  },
  {
    id: "quotations-and-orders",
    number: 4,
    title: "Quotations & Orders",
    blocks: [
      {
        type: "paragraph",
        text: "Quotations issued by us are valid for the period stated on the quotation and are subject to change without notice thereafter. An order is confirmed only upon our written acknowledgement of your purchase order or advance payment, as applicable.",
      },
      {
        type: "list",
        items: [
          "Prices are exclusive of applicable taxes (GST), freight, insurance and installation charges unless stated otherwise.",
          "We reserve the right to revise prices to reflect changes in raw material, currency or manufacturer pricing prior to order confirmation.",
          "Lead times communicated are estimates and not guaranteed delivery dates unless contractually agreed in writing.",
        ],
      },
    ],
  },
  {
    id: "amc-and-service-visits",
    number: 5,
    title: "AMC Contracts & Service Visits",
    blocks: [
      {
        type: "paragraph",
        text: "Annual Maintenance Contracts (AMC), repair work and on-site service visits are governed by the specific scope, frequency and terms agreed in the relevant AMC contract or service agreement, in addition to these Terms.",
      },
      {
        type: "list",
        items: [
          "You agree to provide safe and timely access to the site, equipment and relevant personnel for scheduled visits.",
          "Any equipment downtime, production loss, or third-party damage arising from circumstances outside our reasonable control (including pre-existing faults, misuse, or unauthorised modification) is not our responsibility.",
          "Spare parts and consumables used during repairs are billed separately unless covered under the specific AMC scope.",
        ],
      },
    ],
  },
  {
    id: "payment-terms",
    number: 6,
    title: "Payment Terms",
    blocks: [
      {
        type: "paragraph",
        text: "Payment terms (advance, partial, or credit period) are as agreed on the quotation, purchase order acknowledgement or AMC contract. Delayed payments may attract interest and may result in suspension of pending deliveries or service visits until dues are cleared.",
      },
    ],
  },
  {
    id: "warranties",
    number: 7,
    title: "Warranties & Disclaimers",
    blocks: [
      {
        type: "paragraph",
        text: "Where applicable, products carry the original manufacturer's warranty, subject to the manufacturer's terms. Repair and service work carried out by us carries a limited workmanship warranty as specified on the relevant invoice or service report.",
      },
      {
        type: "list",
        items: [
          "Warranties do not cover damage from misuse, unauthorised repair, electrical surges, improper installation, or normal wear and tear.",
          "The Site and its content are provided on an 'as is' and 'as available' basis without warranties of any kind, express or implied, to the fullest extent permitted by law.",
        ],
      },
    ],
  },
  {
    id: "limitation-of-liability",
    number: 8,
    title: "Limitation of Liability",
    blocks: [
      {
        type: "paragraph",
        text: "To the fullest extent permitted by law, Indiana Drives shall not be liable for any indirect, incidental, consequential or special damages, including loss of production, revenue or business opportunity, arising from the use of our products, services or the Site.",
      },
      {
        type: "paragraph",
        text: "Our aggregate liability for any claim arising out of a specific order, AMC contract or service shall not exceed the amount paid by you for that specific order, contract or service.",
      },
    ],
  },
  {
    id: "intellectual-property",
    number: 9,
    title: "Intellectual Property",
    blocks: [
      {
        type: "paragraph",
        text: "All content on the Site — including text, graphics, logos, product images and layout — is owned by or licensed to Indiana Drives & Engineering Pvt. Ltd. and is protected by applicable intellectual property laws. You may not reproduce, distribute or create derivative works from this content without our prior written consent.",
      },
    ],
  },
  {
    id: "site-use",
    number: 10,
    title: "Acceptable Use of the Site",
    blocks: [
      {
        type: "paragraph",
        text: "When using the Site, you agree not to:",
      },
      {
        type: "list",
        items: [
          "Use the Site for any unlawful purpose or in violation of any applicable law or regulation.",
          "Attempt to gain unauthorised access to the Site, its servers, or any connected systems.",
          "Submit false, misleading or fraudulent enquiry, order or business information.",
          "Interfere with or disrupt the Site's functionality, security or availability.",
        ],
      },
    ],
  },
  {
    id: "third-party-links",
    number: 11,
    title: "Third-Party Links",
    blocks: [
      {
        type: "paragraph",
        text: "The Site may contain links to third-party websites (such as payment gateways or manufacturer resources) for your convenience. We do not control and are not responsible for the content, accuracy or practices of any third-party site.",
      },
    ],
  },
  {
    id: "indemnification",
    number: 12,
    title: "Indemnification",
    blocks: [
      {
        type: "paragraph",
        text: "You agree to indemnify and hold Indiana Drives & Engineering Pvt. Ltd., its officers, employees and partners harmless from any claims, damages, losses or expenses (including legal fees) arising from your breach of these Terms, misuse of the Site, or violation of any applicable law.",
      },
    ],
  },
  {
    id: "termination",
    number: 13,
    title: "Suspension & Termination",
    blocks: [
      {
        type: "paragraph",
        text: "We reserve the right to suspend or terminate your access to the Site, or decline/cancel an order or AMC contract, where there is a breach of these Terms, non-payment, fraudulent activity, or where required by law — with or without prior notice, as circumstances require.",
      },
    ],
  },
  {
    id: "governing-law",
    number: 14,
    title: "Governing Law & Jurisdiction",
    blocks: [
      {
        type: "paragraph",
        text: "These Terms are governed by the laws of India. Any dispute arising out of or in connection with these Terms shall be subject to the exclusive jurisdiction of the courts at Navi Mumbai, Maharashtra, without prejudice to any other remedy available to us by law.",
      },
    ],
  },
  {
    id: "changes-to-terms",
    number: 15,
    title: "Changes to These Terms",
    blocks: [
      {
        type: "paragraph",
        text: 'We may revise these Terms from time to time. Changes will be posted on this page with an updated "Last updated" date. Continued use of the Site or engagement of our services after changes are posted constitutes acceptance of the revised Terms.',
      },
    ],
  },
  {
    id: "contact-us",
    number: 16,
    title: "Contact Us",
    blocks: [
      {
        type: "paragraph",
        text: "For questions about these Terms, contact:",
      },
      { type: "subheading", text: "Indiana Drives & Engineering Pvt. Ltd." },
      { type: "paragraph", text: "Email: urmila@indianadrives.com" },
      { type: "paragraph", text: "Phone: +91 91674 96350" },
      {
        type: "note",
        text: "These Terms should be read together with our Privacy Policy and any specific quotation, purchase order acknowledgement or AMC contract you have with us.",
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
      <h2 className="flex items-baseline gap-2.5 text-lg font-semibold tracking-tight text-gray-900 sm:gap-3 sm:text-xl lg:text-2xl">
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
                  className="pt-2 text-sm font-semibold text-gray-900 sm:text-base"
                >
                  {block.text}
                </h3>
              );

            case "paragraph":
              return (
                <p
                  key={i}
                  className="text-sm leading-relaxed text-gray-600 sm:text-[15px]"
                >
                  {block.text}
                </p>
              );

            case "list":
              return (
                <ul
                  key={i}
                  className="space-y-2 text-sm leading-relaxed text-gray-600 sm:text-[15px]"
                >
                  {block.items.map((item, j) => (
                    <li key={j} className="flex gap-2.5">
                      <span
                        className="mt-2 h-1 w-1 flex-shrink-0 rounded-full sm:mt-2.5"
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
                  className="border-l-2 bg-red-50/60 py-2 pl-4 text-sm font-medium text-gray-800 sm:text-[15px]"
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

// ---------- Sticky desktop TOC (lg and up) ----------

function PolicyTableOfContents() {
  return (
    <nav
      aria-label="Terms and conditions sections"
      className="sticky top-24 hidden max-h-[calc(100vh-7rem)] overflow-y-auto lg:block"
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

export default function TermsAndConditionsPage() {
  return (
    <main className="bg-white">
      {/* Header */}
      <div className="border-b border-gray-100">
        <div className="mx-auto max-w-6xl px-4 py-10 sm:px-6 sm:py-14 lg:py-16">
          <h1 className="text-2xl font-bold tracking-tight text-gray-900 sm:text-3xl lg:text-4xl">
            Terms & Conditions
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

      {/* Mobile / tablet TOC (below lg) */}
      <div className="border-b border-gray-100 px-4 py-4 sm:px-6 lg:hidden">
        <details className="group">
          <summary className="cursor-pointer text-sm font-semibold text-gray-900">
            On this page
          </summary>
          <ul className="mt-3 grid grid-cols-1 gap-2 sm:grid-cols-2">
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
      <div className="mx-auto max-w-6xl px-4 py-10 sm:px-6 sm:py-12 lg:py-14">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-[220px_1fr] lg:gap-12">
          <PolicyTableOfContents />

          <div className="max-w-2xl space-y-8 sm:space-y-10">
            {sections.map((section) => (
              <PolicySection key={section.id} section={section} />
            ))}
          </div>
        </div>
      </div>
    </main>
  );
}
