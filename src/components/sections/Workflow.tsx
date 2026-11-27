import Reveal from "../ui/Reveal";

interface Step {
  num: number;
  icon: string;
  tag: string;
  title: string;
  description: string;
}

const steps: Step[] = [
  {
    num: 1,
    icon: "hearing",
    tag: "DISCOVERY",
    title: "Listen & Audit",
    description:
      "We inspect your daily manual workflows, review existing software tools, and identify the exact bottlenecks worth automating.",
  },
  {
    num: 2,
    icon: "schema",
    tag: "ARCHITECTURE",
    title: "System Design",
    description:
      "We design the technical architecture—choosing between local inference or APIs, selecting automation triggers, and scoping data privacy.",
  },
  {
    num: 3,
    icon: "code",
    tag: "ENGINEERING",
    title: "Build & Test",
    description:
      "We implement modular agents, Playwright scrapers, WhatsApp handlers, and API integrations with rigorous edge-case testing.",
  },
  {
    num: 4,
    icon: "deployed_code",
    tag: "DEPLOYMENT",
    title: "Deploy & Handover",
    description:
      "We deploy to your server or cloud, establish failure alerting, document system maintenance, and hand over complete ownership.",
  },
];

export default function Workflow() {
  return (
    <section className="py-14 md:py-20 relative overflow-hidden bg-[#050608]">
      <div className="max-w-container-max mx-auto px-5 md:px-margin-desktop relative z-10">
        <Reveal>
          <div className="text-center mb-10 md:mb-14">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-primary/10 border border-primary/20 text-primary font-label-sm text-label-sm mb-3">
              OUR PROCESS
            </div>
            <h2 className="font-headline-md text-2xl md:text-4xl font-bold text-white mb-3">
              How We Work
            </h2>
            <div className="h-0.5 w-16 bg-primary/40 mx-auto rounded-full mb-3" />
            <p className="text-on-surface-variant text-sm md:text-base max-w-xl mx-auto leading-relaxed">
              A transparent, 4-step engineering process taking you from problem audit to reliable production systems.
            </p>
          </div>
        </Reveal>

        {/* Steps grid with equalized heights */}
        <div className="relative grid grid-cols-1 md:grid-cols-4 gap-6 items-stretch">
          {/* Connecting dashed line — desktop only */}
          <div className="hidden md:flex absolute top-9 left-0 w-full items-center pointer-events-none z-0 px-[calc(12.5%+22px)]">
            <div className="flex-1 border-t-2 border-dashed border-primary/20" />
          </div>

          {steps.map((step, idx) => (
            <Reveal key={step.num} delay={idx * 100} direction="up" className="h-full">
              <div className="relative z-10 flex flex-col items-start md:items-center gap-4 group h-full">
                {/* Number circle */}
                <div className="relative flex-shrink-0">
                  <div className="w-[44px] h-[44px] rounded-full bg-primary/10 border border-primary/30 flex items-center justify-center group-hover:bg-primary/20 group-hover:border-primary/60 transition-all duration-300">
                    <span className="material-symbols-outlined text-xl text-primary">{step.icon}</span>
                  </div>
                  {/* Step number badge */}
                  <div className="absolute -top-1.5 -right-1.5 w-5 h-5 rounded-full bg-primary flex items-center justify-center text-[10px] font-black text-on-primary">
                    {step.num}
                  </div>
                </div>

                {/* Content card — equalized height */}
                <div className="w-full glass-card rounded-2xl p-5 md:p-6 flex flex-col justify-between flex-1 group-hover:border-primary/25 transition-colors duration-300">
                  <div className="flex flex-col gap-2">
                    <span className="text-[9px] font-bold tracking-[0.2em] text-primary/70 uppercase font-mono">{step.tag}</span>
                    <h3 className="font-bold text-base md:text-lg text-white leading-tight">{step.title}</h3>
                    <p className="text-xs md:text-sm text-on-surface-variant leading-relaxed">{step.description}</p>
                  </div>
                </div>

                {/* Mobile connector */}
                {idx < steps.length - 1 && (
                  <div className="md:hidden w-px h-6 border-l-2 border-dashed border-primary/20 ml-5" />
                )}
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
