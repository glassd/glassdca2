import { Link } from "react-router";
import type { Route } from "./+types/services";
import { seoMeta } from "~/lib/seo";
import { CAREER_START_YEAR } from "~/lib/site";

export function meta(_args: Route.MetaArgs) {
  return seoMeta({
    title: "Services - David Glass",
    description:
      "Small AI tools and automations for businesses without a developer: one repetitive job, automated, at a fixed price. Also fixed-price rescue for stalled React and Node apps.",
    url: "/services",
  });
}

const META =
  "font-sd-mono text-[11px] uppercase tracking-[0.1em] text-sd-faint";
const META_ACID =
  "font-sd-mono text-[11px] uppercase tracking-[0.1em] text-sd-acid";

// Prices are kept here rather than in Sanity, like the About timeline:
// they change rarely, and one place to edit means the page can't quote
// two different numbers.
const SCOPING_PRICE = "$750";
const BUILD_PRICE_FROM = "$3,500";

const BUILDS: Array<[string, string]> = [
  [
    "Automations",
    "Inbound email and documents turned into clean records and first-draft replies.",
  ],
  [
    "Internal assistants",
    "Answers from your own documents, not the internet's.",
  ],
  ["Integrations", "AI wired into the software you already pay for."],
  ["Private setups", "Models on your own hardware. Your data stays put."],
];

const STEPS: Array<[string, string]> = [
  [
    "Call",
    "30 minutes, free. We find the task worth automating, or I tell you there isn't one.",
  ],
  ["Plan", "Written scope. Fixed price."],
  ["Build", "Two to three weeks."],
  ["Handover", "Training, docs, and 30 days of fixes."],
];

const PRICING: Array<{
  label: string;
  prefix?: string;
  price: string;
  note: string;
}> = [
  {
    label: "SCOPING SESSION",
    price: SCOPING_PRICE,
    note: "Credited to the build.",
  },
  {
    label: "WORKFLOW BUILD",
    prefix: "FROM",
    price: BUILD_PRICE_FROM,
    note: "One job, start to handover.",
  },
];

function NumberedList({ items }: { items: Array<[string, string]> }) {
  return (
    <ol className="m-0 list-none p-0">
      {items.map(([title, text], i) => (
        <li
          key={title}
          className={
            "grid grid-cols-[44px_1fr] items-baseline gap-4 py-4 " +
            (i === 0 ? "" : "border-t border-sd-rule")
          }
        >
          <span className={META_ACID}>{String(i + 1).padStart(2, "0")}</span>
          <div>
            <h3 className="m-0 font-sd-display text-[20px] font-semibold tracking-[-0.01em] text-sd-fg md:text-[22px]">
              {title}
            </h3>
            <p className="m-0 mt-1.5 text-[15px] leading-[1.6] text-sd-dim">
              {text}
            </p>
          </div>
        </li>
      ))}
    </ol>
  );
}

export default function Services() {
  return (
    <div className="relative px-[18px] pb-6 pt-7 md:px-7 md:pt-9 xl:px-8 xl:pt-12">
      <div className="relative z-[2] mx-auto max-w-[1176px]">
        {/* Section label */}
        <div className="mb-7 flex flex-wrap items-baseline gap-x-5 gap-y-2 md:mb-9">
          <span className={META}>CONTRACT WORK</span>
          <div className="hidden h-px flex-1 bg-sd-rule2 md:block" />
          <span className={META}>FIXED PRICE · TORONTO</span>
        </div>

        {/* Hero */}
        <h1 className="mb-8 font-sd-display text-[56px] font-bold leading-[0.92] tracking-[-0.03em] text-sd-fg md:mb-10 md:text-[88px] md:leading-[0.88] xl:text-[132px]">
          SMALL AI<span className="text-sd-acid">.</span>
          <br />
          REAL WORK<span className="text-sd-acid">.</span>
        </h1>

        <p className="mb-10 max-w-[640px] text-[17px] leading-[1.6] text-sd-dim md:mb-14 md:text-[20px]">
          <span className="font-medium text-sd-fg">
            One repetitive job in your business, automated.
          </span>{" "}
          Fixed price. Weeks, not quarters.
        </p>

        {/* Body: offer + aside */}
        <div className="grid grid-cols-1 items-start gap-10 md:grid-cols-[1fr_320px] md:gap-16 xl:gap-[64px]">
          <div>
            <h2 className={`${META_ACID} m-0 mb-2 font-normal`}>
              // WHAT I BUILD
            </h2>
            <NumberedList items={BUILDS} />

            <h2 className={`${META_ACID} m-0 mb-2 mt-10 font-normal`}>
              // HOW IT GOES
            </h2>
            <NumberedList items={STEPS} />

            <h2 className={`${META_ACID} m-0 mb-4 mt-10 font-normal`}>
              // WHY ME
            </h2>
            <p className="m-0 max-w-[560px] text-[15px] leading-[1.7] text-sd-dim md:text-[17px]">
              <span className="font-medium text-sd-fg">
                In technology since {CAREER_START_YEAR}.
              </span>{" "}
              IT operations first, product development since. I build things
              that keep running after the demo.{" "}
              <Link
                to="/projects"
                className="text-sd-fg underline decoration-sd-rule2 underline-offset-4 transition-colors hover:text-sd-acid"
              >
                See what I&apos;ve shipped →
              </Link>
            </p>
          </div>

          {/* Aside: pricing + app rescue + contact */}
          <aside className="md:border-l md:border-sd-rule2 md:pl-7 xl:pl-7">
            <h2 className={`${META_ACID} m-0 mb-2 font-normal`}>// PRICING</h2>
            <dl className="m-0">
              {PRICING.map((p, i) => (
                <div
                  key={p.label}
                  className={
                    "py-3.5 " + (i === 0 ? "" : "border-t border-sd-rule")
                  }
                >
                  <dt className={META}>{p.label}</dt>
                  <dd className="m-0 mt-1.5 flex items-baseline gap-2 font-sd-display text-[30px] font-bold leading-none text-sd-fg">
                    {p.prefix && (
                      <span className="font-sd-mono text-[11px] font-normal uppercase tracking-[0.1em] text-sd-faint">
                        {p.prefix}
                      </span>
                    )}
                    {p.price}
                  </dd>
                  <dd className="m-0 mt-2 text-[13px] text-sd-dim">{p.note}</dd>
                </div>
              ))}
            </dl>
            <p className={`${META} m-0 mt-2`}>CAD · NO HOURLY SURPRISES</p>

            <h2 className={`${META_ACID} m-0 mb-3 mt-8 font-normal`}>
              // ALSO: APP RESCUE
            </h2>
            <p className="m-0 text-[14px] leading-[1.65] text-sd-dim">
              Stalled React or Node app? I review the code, quote a fixed price,
              and finish it.
            </p>

            <h2 className={`${META_ACID} m-0 mb-3.5 mt-8 font-normal`}>
              // START HERE
            </h2>
            <div className="flex flex-col gap-2.5">
              <Link
                to="/contact"
                className="inline-flex items-center justify-center bg-sd-acid px-[22px] py-[14px] font-sd-mono text-[12px] font-semibold uppercase tracking-[0.08em] text-sd-bg no-underline transition-colors duration-150 hover:bg-sd-fg"
              >
                LET&apos;S TALK ↗
              </Link>
              <a
                href="mailto:hello@glassd.ca"
                className="block border border-sd-rule2 px-2.5 py-2 text-center font-sd-mono text-[11px] uppercase tracking-[0.1em] text-sd-fg no-underline transition-colors hover:border-sd-acid hover:text-sd-acid"
              >
                EMAIL — HELLO@GLASSD.CA ↗
              </a>
            </div>
          </aside>
        </div>
      </div>
    </div>
  );
}
