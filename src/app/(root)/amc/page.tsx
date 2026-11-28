// app/(wherever-your-route-lives)/maintenance-contracts-section.tsx
//
// Drop this straight into your page, below <Header /> and above <Footer />.
// Both modules below (VFD and Control Panel) share the exact same two
// components — <TypeCard /> and <SpecCard /> — driven purely by data arrays,
// so every repeated block on the page is rendered with .map().
//
// Wherever an image is needed I've used next/image with a placeholder path
// under /public/images/ — just drop your real files in and the paths will
// resolve. Nothing else needs to change.

import Image from "next/image";

import {
  Sparkles,
  Gauge,
  Thermometer,
  Activity,
  ShieldCheck,
  TrendingUp,
  PhoneCall,
  DollarSign,
  CalendarClock,
  Siren,
  ClipboardCheck,
  Award,
  CheckCircle2,
  Circle,
  type LucideIcon,
} from "lucide-react";

// const oswald = Oswald({
//   subsets: ["latin"],
//   weight: ["500", "600", "700"],
//   variable: "--font-display",
// });

// const inter = Inter({
//   subsets: ["latin"],
//   variable: "--font-body",
// });

// ---------------------------------------------------------------------------
// Data — every repeating block on the page is just one of these arrays
// ---------------------------------------------------------------------------

type SpecItem = {
  icon: LucideIcon;
  title: string;
  description: string;
};

type CoveragePoint = {
  label: string;
  included: boolean;
};

type ContractType = {
  tag: string;
  title: string;
  description: string;
  coverage: CoveragePoint[];
};

const vfdTypes: ContractType[] = [
  {
    tag: "CMC",
    title: "Comprehensive Maintenance Contract",
    description:
      "Covers both service / labour charges and the cost of most spare parts.",
    coverage: [
      { label: "Service & Labour", included: true },
      { label: "Spare Parts", included: true },
    ],
  },
  {
    tag: "Non-Comprehensive",
    title: "Non-Comprehensive (Ordinary) AMC",
    description:
      "Covers only the service and labour for regular maintenance and breakdown calls — spare parts are billed separately.",
    coverage: [
      { label: "Service & Labour", included: true },
      { label: "Spare Parts", included: false },
    ],
  },
];

const vfdActivities: SpecItem[] = [
  {
    icon: Sparkles,
    title: "Cleaning & Inspection",
    description:
      "Dismantling and cleaning of power boards, control boards, bus bars, and heat sink chambers to remove dust and debris.",
  },
  {
    icon: Gauge,
    title: "Component Testing",
    description:
      "Testing of IGBTs, thyristors, DC link capacitors, and cooling fans to ensure they stay within operational limits.",
  },
  {
    icon: Thermometer,
    title: "Thermal Management",
    description:
      "Checking the status of thermal paste and re-applying it when dry to prevent overheating.",
  },
  {
    icon: Activity,
    title: "Performance Verification",
    description:
      "Measuring voltage levels, verifying proper airflow, and testing the drive under full load conditions.",
  },
];

const vfdBenefits: SpecItem[] = [
  {
    icon: ShieldCheck,
    title: "Minimized Downtime",
    description:
      "Proactive maintenance identifies potential component failures before they cause a system shutdown.",
  },
  {
    icon: TrendingUp,
    title: "Extended Equipment Life",
    description:
      "Regular servicing and cleaning significantly increase the lifespan of sensitive electronic components.",
  },
  {
    icon: PhoneCall,
    title: "Priority Support",
    description:
      "Contract holders receive faster response times and preferential scheduling for emergency breakdown services.",
  },
  {
    icon: DollarSign,
    title: "Predictable Budgeting",
    description:
      "Fixed annual costs help businesses avoid surprise expenses from major emergency repairs.",
  },
];

const panelTypes: ContractType[] = [
  {
    tag: "CAMC",
    title: "Comprehensive AMC",
    description:
      "Covers both labour and the cost of spare parts and components — e.g. PLCs, PCBs, or circuit breakers.",
    coverage: [
      { label: "Labour", included: true },
      { label: "Spare Parts", included: true },
    ],
  },
  {
    tag: "Non-Comprehensive",
    title: "Non-Comprehensive / Labour-Only AMC",
    description:
      "Covers only the service and labour charges. Any replacement parts required are billed separately to the customer.",
    coverage: [
      { label: "Labour", included: true },
      { label: "Spare Parts", included: false },
    ],
  },
];

const panelScope: SpecItem[] = [
  {
    icon: CalendarClock,
    title: "Preventive Maintenance",
    description:
      "Routine visits — often quarterly or monthly — for cleaning, lubrication of moving parts, and tightening of electrical connections.",
  },
  {
    icon: Siren,
    title: "Emergency Support",
    description:
      "On-call assistance for sudden breakdowns, typically with a guaranteed response time, e.g. 24/7 support.",
  },
  {
    icon: ClipboardCheck,
    title: "Testing & Diagnostics",
    description:
      "Load testing, insulation resistance measurement, and software / firmware updates for PLC and SCADA-based panels.",
  },
  {
    icon: ShieldCheck,
    title: "Safety Compliance",
    description:
      "Ensuring the panel meets local safety standards through regular grounding and circuit protection checks.",
  },
];

const panelBenefits: SpecItem[] = [
  {
    icon: DollarSign,
    title: "Cost Predictability",
    description:
      "Helps avoid sudden, large expenses by converting maintenance into a fixed annual cost.",
  },
  {
    icon: Award,
    title: "Expert Care",
    description:
      "Access to specialized technicians familiar with specific brands like ABB, Siemens, or Schneider Electric.",
  },
  {
    icon: TrendingUp,
    title: "Priority Service",
    description:
      "AMC customers receive priority over on-call requests during peak times or emergencies.",
  },
];

// ---------------------------------------------------------------------------
// Shared building blocks
// ---------------------------------------------------------------------------

function ModuleBand({
  eyebrow,
  title,
  subtitle,
  imageSrc,
  imageAlt,
}: {
  eyebrow: string;
  title: string;
  subtitle: string;
  imageSrc: string;
  imageAlt: string;
}) {
  return (
    <div className="relative overflow-hidden rounded-2xl border-b-4 border-[#C8291F] bg-black">
      <Image
        src={imageSrc}
        alt={imageAlt}
        fill
        className="object-cover opacity-20 mix-blend-luminosity"
      />
      <div className="absolute inset-0 bg-gradient-to-r from-black via-black/85 to-[#a6201c]" />
      <div className="relative z-10 px-5 py-10 sm:px-10 sm:py-14 lg:px-14 lg:py-16">
        <p className="font-mono text-xs tracking-[0.25em] text-[#FF6B5E] sm:text-sm">
          {eyebrow.toUpperCase()}
        </p>
        <h2
          className={` mt-2 text-3xl font-semibold uppercase tracking-tight text-white sm:text-4xl lg:text-5xl`}
        >
          {title}
        </h2>
        <p className="mt-1 text-lg font-medium text-[#C8291F] sm:text-xl">
          {subtitle}
        </p>
      </div>
    </div>
  );
}

function SectionHeading({ children }: { children: React.ReactNode }) {
  return (
    <h3
      className={`relative inline-block text-xl font-semibold uppercase tracking-wide text-[#0A0A0A] sm:text-2xl`}
    >
      {children}
      <span className="absolute -bottom-2 left-0 h-[3px] w-10 bg-[#C8291F]" />
    </h3>
  );
}

function CoverageBadge({ label, included }: CoveragePoint) {
  return (
    <div className="flex items-center gap-2 text-sm">
      {included ? (
        <CheckCircle2 className="h-4 w-4 flex-shrink-0 text-[#C8291F]" />
      ) : (
        <Circle className="h-4 w-4 flex-shrink-0 text-gray-300" />
      )}
      <span className={included ? "text-[#0A0A0A]" : "text-gray-400"}>
        {label}
      </span>
    </div>
  );
}

function TypeCard({ tag, title, description, coverage }: ContractType) {
  return (
    <div className="flex flex-col rounded-xl border border-gray-200 bg-white p-6 shadow-sm transition hover:-translate-y-0.5 hover:border-[#C8291F]/40 hover:shadow-md sm:p-7">
      <span className="inline-block w-fit rounded-full bg-[#0A0A0A] px-3 py-1 font-mono text-[11px] uppercase tracking-wider text-white">
        {tag}
      </span>
      <h4
        className={`mt-4 text-lg font-semibold leading-snug text-[#0A0A0A] sm:text-xl`}
      >
        {title}
      </h4>
      <p className="mt-2 text-sm leading-relaxed text-gray-600 sm:text-base">
        {description}
      </p>
      <div className="mt-5 flex flex-wrap gap-x-6 gap-y-2 border-t border-gray-100 pt-4">
        {coverage.map((point) => (
          <CoverageBadge key={point.label} {...point} />
        ))}
      </div>
    </div>
  );
}

function SpecCard({ icon: Icon, title, description }: SpecItem) {
  return (
    <div className="group flex flex-col rounded-xl border border-gray-200 bg-white p-6 shadow-sm transition hover:-translate-y-0.5 hover:border-[#C8291F]/40 hover:shadow-md">
      <div className="flex h-11 w-11 items-center justify-center rounded-lg bg-[#FBEAE8] text-[#C8291F] transition group-hover:bg-[#C8291F] group-hover:text-white">
        <Icon className="h-5 w-5" />
      </div>
      <h4
        className={` mt-4 text-base font-semibold leading-snug text-[#0A0A0A] sm:text-lg`}
      >
        {title}
      </h4>
      <p className="mt-2 text-sm leading-relaxed text-gray-600">
        {description}
      </p>
    </div>
  );
}

// ---------------------------------------------------------------------------
// Page section
// ---------------------------------------------------------------------------

export default function MaintenanceContractsSection() {
  return (
    <main className={` bg-white font-[var(--font-body)]`}>
      <div className="mx-auto max-w-6xl space-y-16 px-4 py-12 sm:space-y-20 sm:px-6 sm:py-16 lg:space-y-24 lg:px-8 lg:py-20">
        {/* ===================== VFD MODULE ===================== */}
        <section>
          <ModuleBand
            eyebrow="Drive Maintenance"
            title="Annual Maintenance Contract"
            subtitle="VFD"
            imageSrc="/images/vfd-drive-cabinet.jpg"
            imageAlt="Technician servicing a VFD drive cabinet"
          />

          <p className="mt-6 max-w-3xl text-sm leading-relaxed text-gray-600 sm:mt-8 sm:text-base">
            Annual Maintenance Contracts (AMC) for AC Drives — also known as
            Variable Frequency Drives or VFDs — are specialized service
            agreements designed to ensure the reliable, efficient, and
            uninterrupted operation of industrial automation equipment. Unlike
            standard air-conditioning AMCs, these focus on the power
            electronics, control boards, and cooling systems of the drive units
            to prevent costly industrial downtime.
          </p>

          {/* Types */}
          <div className="mt-10 sm:mt-12">
            <SectionHeading>Types of Maintenance Contracts</SectionHeading>
            <div className="mt-6 grid grid-cols-1 gap-5 sm:gap-6 md:grid-cols-2">
              {vfdTypes.map((type) => (
                <TypeCard key={type.tag} {...type} />
              ))}
            </div>
          </div>

          {/* Key activities */}
          <div className="mt-10 sm:mt-12">
            <SectionHeading>Key Maintenance Activities</SectionHeading>
            <div className="mt-6 grid grid-cols-1 gap-5 sm:grid-cols-2 sm:gap-6 lg:grid-cols-4">
              {vfdActivities.map((item) => (
                <SpecCard key={item.title} {...item} />
              ))}
            </div>
          </div>

          {/* Benefits */}
          <div className="mt-10 sm:mt-12">
            <SectionHeading>Benefits of an AMC</SectionHeading>
            <div className="mt-6 grid grid-cols-1 gap-5 sm:grid-cols-2 sm:gap-6 lg:grid-cols-4">
              {vfdBenefits.map((item) => (
                <SpecCard key={item.title} {...item} />
              ))}
            </div>
          </div>
        </section>

        {/* Divider */}
        <div className="h-px w-full bg-gradient-to-r from-transparent via-gray-200 to-transparent" />

        {/* =================== CONTROL PANEL MODULE =================== */}
        <section>
          <ModuleBand
            eyebrow="Panel Maintenance"
            title="Annual Maintenance Contract"
            subtitle="Control Panel"
            imageSrc="/images/control-panel-electrical.jpg"
            imageAlt="Electrical control panel with PLC and circuit breakers"
          />

          <p className="mt-6 max-w-3xl text-sm leading-relaxed text-gray-600 sm:mt-8 sm:text-base">
            Annual Maintenance Contracts (AMCs) for control panels are service
            agreements between a business and a service provider — often the
            manufacturer or a specialized engineering firm — to ensure the
            regular inspection, cleaning, and repair of electrical or automation
            panels over a 12-month period. These contracts are critical for
            minimizing costly industrial downtime and extending the lifespan of
            expensive equipment.
          </p>

          {/* Types */}
          <div className="mt-10 sm:mt-12">
            <SectionHeading>Types of Maintenance Contracts</SectionHeading>
            <div className="mt-6 grid grid-cols-1 gap-5 sm:gap-6 md:grid-cols-2">
              {panelTypes.map((type) => (
                <TypeCard key={type.tag} {...type} />
              ))}
            </div>
          </div>

          {/* Scope of work */}
          <div className="mt-10 sm:mt-12">
            <SectionHeading>Standard Scope of Work</SectionHeading>
            <div className="mt-6 grid grid-cols-1 gap-5 sm:grid-cols-2 sm:gap-6 lg:grid-cols-4">
              {panelScope.map((item) => (
                <SpecCard key={item.title} {...item} />
              ))}
            </div>
          </div>

          {/* Benefits */}
          <div className="mt-10 sm:mt-12">
            <SectionHeading>Benefits of Having an AMC</SectionHeading>
            <div className="mt-6 grid grid-cols-1 gap-5 sm:gap-6 md:grid-cols-3">
              {panelBenefits.map((item) => (
                <SpecCard key={item.title} {...item} />
              ))}
            </div>
          </div>
        </section>
      </div>

      {/* Closing flourish — echoes the red/black corner accent from the
          reference artwork */}
      <div className="h-2 w-full bg-gradient-to-r from-[#0A0A0A] via-[#C8291F] to-[#0A0A0A]" />
    </main>
  );
}
