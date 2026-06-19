import React from "react";

/**
 * Annual Maintenance Contracts — VFD & Control Panel
 * Indiana Drives & Engineering
 *
 * Drop this in as: app/amc/page.tsx
 * Brand system: soft off-white background, near-black text, #C8291F as the
 * sole accent, white elevated cards, restrained Inter/system-ui type.
 * Responsive across mobile (base), sm, md, and lg breakpoints.
 */

type ContractType = {
  name: string;
  tag: string;
  description: string;
};

type Item = {
  title: string;
  description: string;
};

function Eyebrow({ children }: { children: React.ReactNode }) {
  return (
    <p className="text-[10px] sm:text-[11px] font-semibold uppercase tracking-[0.18em] text-[#C8291F]">
      {children}
    </p>
  );
}

function SectionHeading({
  eyebrow,
  title,
}: {
  eyebrow: string;
  title: string;
}) {
  return (
    <div className="mb-6 sm:mb-8 lg:mb-10">
      <Eyebrow>{eyebrow}</Eyebrow>
      <h2 className="mt-2 text-xl sm:text-2xl md:text-3xl lg:text-[34px] font-semibold text-neutral-900 tracking-tight">
        {title}
      </h2>
      <div className="mt-3 sm:mt-4 h-px w-10 sm:w-12 bg-[#C8291F]" />
    </div>
  );
}

function SubHeading({ children }: { children: React.ReactNode }) {
  return (
    <h3 className="text-xs sm:text-sm font-semibold uppercase tracking-wide text-neutral-900 mb-3 sm:mb-4">
      {children}
    </h3>
  );
}

function ContractTypeCard({ name, tag, description }: ContractType) {
  return (
    <div
      className="group relative overflow-hidden rounded-md border border-[#eee] bg-white p-4 sm:p-5
                 transition-all duration-300 ease-out
                 hover:-translate-y-1 hover:border-[#C8291F]/30 hover:bg-[#FFFAF9]
                 hover:shadow-[0_12px_30px_-12px_rgba(200,41,31,0.25)]"
    >
      <div
        className="absolute top-0 left-0 h-[2px] w-10 bg-[#C8291F]
                   transition-all duration-300 ease-out group-hover:w-full"
      />
      <div className="flex items-baseline justify-between gap-3 mb-2 flex-wrap">
        <h4 className="font-semibold text-neutral-900 text-sm sm:text-[15px]">
          {name}
        </h4>
        <span className="text-[10px] sm:text-[11px] font-medium text-[#C8291F] shrink-0">
          {tag}
        </span>
      </div>
      <p className="text-[13px] sm:text-sm text-neutral-500 leading-relaxed transition-colors duration-300 group-hover:text-neutral-600">
        {description}
      </p>
    </div>
  );
}

function ListItem({ title, description, index }: Item & { index: number }) {
  return (
    <div
      className="group relative flex gap-3 sm:gap-4 py-4 sm:py-5 px-3 -mx-3 rounded-md border-b border-[#eee] last:border-b-0
                 transition-colors duration-300 hover:bg-[#FFFAF9]"
    >
      <span
        aria-hidden
        className="pointer-events-none select-none hidden sm:block absolute right-2 top-1/2 -translate-y-1/2
                   text-4xl md:text-5xl font-bold text-neutral-100 transition-colors duration-300
                   group-hover:text-[#C8291F]/10"
      >
        {String(index + 1).padStart(2, "0")}
      </span>
      <span className="relative mt-[6px] sm:mt-[7px] h-[6px] w-[6px] shrink-0 bg-[#C8291F] transition-transform duration-300 group-hover:scale-150" />
      <div className="relative pr-0 sm:pr-14 md:pr-16">
        <p className="text-sm sm:text-[15px] font-medium text-neutral-900">
          {title}
        </p>
        <p className="mt-1 text-[13px] sm:text-sm text-neutral-500 leading-relaxed max-w-md">
          {description}
        </p>
      </div>
    </div>
  );
}

function BenefitItem({ title, description }: Item) {
  return (
    <div
      className="group relative rounded-md border border-[#eee] bg-white p-4 sm:p-5
                 transition-all duration-300 ease-out
                 hover:-translate-y-1 hover:border-[#C8291F]/30
                 hover:shadow-[0_12px_30px_-12px_rgba(200,41,31,0.25)]"
    >
      <span
        className="inline-block h-[6px] w-[6px] sm:h-[7px] sm:w-[7px] rounded-full bg-neutral-300 mb-2.5 sm:mb-3
                   transition-all duration-300 group-hover:bg-[#C8291F] group-hover:scale-125"
      />
      <p className="text-sm sm:text-[15px] font-semibold text-neutral-900">
        {title}
      </p>
      <p className="mt-1.5 text-[13px] sm:text-sm text-neutral-500 leading-relaxed transition-colors duration-300 group-hover:text-neutral-600">
        {description}
      </p>
    </div>
  );
}

const vfdContractTypes: ContractType[] = [
  {
    name: "Comprehensive Maintenance Contract",
    tag: "CMC",
    description:
      "Covers both service / labour charges and the cost of most spare parts.",
  },
  {
    name: "Non-Comprehensive (Ordinary) AMC",
    tag: "Labour only",
    description:
      "Typically covers only the service and labour for regular maintenance and breakdown calls; spare parts are billed separately.",
  },
];

const vfdActivities: Item[] = [
  {
    title: "Cleaning & Inspection",
    description:
      "Dismantling and cleaning of power boards, control boards, bus bars, and heat sink chambers to remove dust and debris.",
  },
  {
    title: "Component Testing",
    description:
      "Testing of IGBTs, thyristors, DC link capacitors, and cooling fans to ensure they are within operational limits.",
  },
  {
    title: "Thermal Management",
    description:
      "Checking the status of thermal paste and re-applying it if dry to prevent overheating.",
  },
  {
    title: "Performance Verification",
    description:
      "Measuring voltage levels, verifying proper airflow, and testing the drive under full load conditions.",
  },
];

const vfdBenefits: Item[] = [
  {
    title: "Minimized Downtime",
    description:
      "Proactive maintenance identifies potential component failures before they cause a system shutdown.",
  },
  {
    title: "Extended Equipment Life",
    description:
      "Regular servicing and cleaning significantly increase the lifespan of sensitive electronic components.",
  },
  {
    title: "Priority Support",
    description:
      "Contract holders often receive faster response times and preferential scheduling for emergency breakdown services.",
  },
  {
    title: "Predictable Budgeting",
    description:
      "Fixed annual costs help businesses avoid surprise expenses from major repairs.",
  },
];

const panelContractTypes: ContractType[] = [
  {
    name: "Comprehensive AMC",
    tag: "CAMC",
    description:
      "Covers both labor and the cost of spare parts and components, e.g. PLCs, PCBs, or circuit breakers.",
  },
  {
    name: "Non-Comprehensive / Labour-Only AMC",
    tag: "Labour only",
    description:
      "Covers only the service and labor charges. Any replacement parts required are billed separately to the customer.",
  },
];

const panelScope: Item[] = [
  {
    title: "Preventive Maintenance",
    description:
      "Routine visits, often quarterly or monthly, for cleaning, lubrication of moving parts, and tightening of electrical connections.",
  },
  {
    title: "Emergency Support",
    description:
      "On-call assistance for sudden breakdowns, typically with a guaranteed response time, e.g. 24/7 support.",
  },
  {
    title: "Testing & Diagnostics",
    description:
      "Load testing, insulation resistance measurement, and software / firmware updates for PLC and SCADA-based panels.",
  },
  {
    title: "Safety Compliance",
    description:
      "Ensuring the panel meets local safety standards through regular grounding and circuit protection checks.",
  },
];

const panelBenefits: Item[] = [
  {
    title: "Cost Predictability",
    description:
      "Helps avoid sudden, large expenses by converting maintenance into a fixed annual cost.",
  },
  {
    title: "Expert Care",
    description:
      "Access to specialized technicians who are familiar with specific brands like ABB, Siemens, or Schneider Electric.",
  },
  {
    title: "Priority Service",
    description:
      "AMC customers often receive priority over on-call requests during peak times or emergencies.",
  },
];

export default function AMCPage() {
  return (
    <main className="relative min-h-screen bg-[#FAF8F7] overflow-hidden">
      {/* soft decorative glow — signature touch, very low opacity */}
      <div
        aria-hidden
        className="pointer-events-none absolute -top-32 -right-32 sm:-top-40 sm:-right-40 h-72 w-72 sm:h-[420px] sm:w-[420px] lg:h-[480px] lg:w-[480px] rounded-full
                   bg-[#C8291F]/[0.06] blur-3xl"
      />
      <div
        aria-hidden
        className="pointer-events-none absolute top-[40%] -left-32 sm:-left-40 h-60 w-60 sm:h-[300px] sm:w-[300px] lg:h-[360px] lg:w-[360px] rounded-full
                   bg-[#C8291F]/[0.04] blur-3xl"
      />

      <div className="relative max-w-2xl md:max-w-3xl lg:max-w-4xl mx-auto px-5 sm:px-6 md:px-8 py-10 sm:py-16 lg:py-20">
        {/* Header */}
        <header className="mb-10 sm:mb-12 lg:mb-14">
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2 sm:gap-0 mb-8 sm:mb-10 font">
            <span className="text-sm font-semibold text-neutral-900">
              Indiana <span className=" text-[#C8291F]">Drives</span>
            </span>
            <span className="text-[10px] sm:text-[11px] uppercase tracking-wide text-neutral-400">
              Service Agreements
            </span>
          </div>
          <p className="text-[10px] sm:text-[11px] font-semibold uppercase tracking-[0.18em] text-[#C8291F] mb-2">
            Annual Maintenance Contracts
          </p>
          <h1 className="text-2xl sm:text-3xl md:text-4xl lg:text-[40px] font-semibold text-neutral-900 tracking-tight">
            VFD &amp; Control Panel
          </h1>
          <p className="mt-3 sm:mt-4 text-sm sm:text-[15px] text-neutral-500 max-w-xl lg:max-w-2xl leading-relaxed">
            Specialized service agreements designed to ensure the reliable,
            efficient, and uninterrupted operation of industrial automation
            equipment.
          </p>
        </header>

        {/* VFD AMC */}
        <section className="mb-12 sm:mb-14 lg:mb-16">
          <SectionHeading
            eyebrow="Part 01"
            title="Annual Maintenance Contract (VFD)"
          />
          <p className="text-sm sm:text-[15px] text-neutral-600 leading-relaxed mb-8 sm:mb-10">
            AMCs for AC Drives, also known as Variable Frequency Drives, ensure
            reliable and uninterrupted operation. Unlike standard air
            conditioning AMCs, these focus on the power electronics, control
            boards, and cooling systems of the drive units to prevent costly
            industrial downtime.
          </p>

          <SubHeading>Types of Maintenance Contracts</SubHeading>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 sm:gap-4 mb-8 sm:mb-10">
            {vfdContractTypes.map((c) => (
              <ContractTypeCard key={c.tag} {...c} />
            ))}
          </div>

          <SubHeading>Key Maintenance Activities</SubHeading>
          <div className="mb-8 sm:mb-10">
            {vfdActivities.map((a, i) => (
              <ListItem key={a.title} index={i} {...a} />
            ))}
          </div>

          <SubHeading>Benefits of an AMC</SubHeading>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 sm:gap-4">
            {vfdBenefits.map((b) => (
              <BenefitItem key={b.title} {...b} />
            ))}
          </div>
        </section>

        {/* Control Panel AMC */}
        <section>
          <SectionHeading eyebrow="Part 02" title="Control Panel AMC" />
          <p className="text-sm sm:text-[15px] text-neutral-600 leading-relaxed mb-8 sm:mb-10">
            AMCs for control panels are service agreements between a business
            and a service provider — often the manufacturer or a specialized
            engineering firm — to ensure the regular inspection, cleaning, and
            repair of electrical or automation panels over a 12-month period.
            These contracts are critical for minimizing costly industrial
            downtime and extending the lifespan of expensive equipment.
          </p>

          <SubHeading>Types of Maintenance Contracts</SubHeading>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 sm:gap-4 mb-8 sm:mb-10">
            {panelContractTypes.map((c) => (
              <ContractTypeCard key={c.tag} {...c} />
            ))}
          </div>

          <SubHeading>Standard Scope of Work</SubHeading>
          <div className="mb-8 sm:mb-10">
            {panelScope.map((s, i) => (
              <ListItem key={s.title} index={i} {...s} />
            ))}
          </div>

          <SubHeading>Benefits of Having an AMC</SubHeading>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3 sm:gap-4">
            {panelBenefits.map((b) => (
              <BenefitItem key={b.title} {...b} />
            ))}
          </div>
        </section>

        {/* Footer */}
        <footer className="mt-14 sm:mt-16 lg:mt-20 pt-6 sm:pt-8 border-t border-[#eee] flex flex-col sm:flex-row items-center justify-between gap-1 sm:gap-0 text-center sm:text-left">
          <p className="text-[10px] sm:text-[11px] text-neutral-400">
            Indiana Drives &amp; Engineering Pvt. Ltd.
          </p>
          <p className="text-[10px] sm:text-[11px] text-neutral-400">
            Annual Maintenance Contracts
          </p>
        </footer>
      </div>
    </main>
  );
}
