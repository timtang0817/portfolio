import type { Metadata } from "next";
import { MenuBar } from "@/components/desktop/MenuBar";
import { Footer } from "@/components/Footer";
import caseStyles from "@/components/case/case.module.css";
import {
  CaseHeader,
  Section,
  Heading,
  Lead,
  Prose,
  Callout,
  Rows,
  Insights,
  NextProject,
} from "@/components/case/Case";
import { CaseNav } from "@/components/case/CaseNav";
import fm from "./findme.module.css";

const sections = [
  { id: "overview", label: "Overview" },
  { id: "problem", label: "Problem" },
  { id: "decisions", label: "Decisions" },
  { id: "solution", label: "Solution" },
  { id: "system", label: "System" },
];

export const metadata: Metadata = {
  title: "FindMe — Case Study · Tim Tang",
  description:
    "Redesigning FindMe, a digital business card, so the card leads with a 3-second first impression — an end-to-end UX redesign distilled into a scalable design system.",
};

/* ---------- Local placeholder primitives ---------- */
function Slot({ code, note, ratio }: { code: string; note: string; ratio: string }) {
  return (
    <div className={fm.slot} style={{ aspectRatio: ratio }}>
      <div className={fm.slotInner}>
        <span className={fm.slotCode}>{code}</span>
        <span className={fm.slotNote}>{note}</span>
      </div>
    </div>
  );
}

function Figure({
  code,
  note,
  ratio,
  caption,
  portrait,
}: {
  code: string;
  note: string;
  ratio: string;
  caption?: string;
  portrait?: boolean;
}) {
  return (
    <figure className={`${fm.figure} ${portrait ? fm.portrait : ""}`}>
      <Slot code={code} note={note} ratio={ratio} />
      {caption && <figcaption className={fm.figcaption}>{caption}</figcaption>}
    </figure>
  );
}

const PROBLEMS = [
  ["1", "Card hero sits below the fold", "The core content requires scrolling to see"],
  ["2", "Empty state scares off new users", "First open shows a blank screen + off-putting copy"],
  ["3", "Plan name is obscured", "Users don’t know which plan they’re on"],
  ["4", "Insufficient contrast", "Readability and accessibility issues"],
  ["5", "Overloaded carousel", "Too much info at once, causing decision paralysis"],
  ["6", "Oversized template filters", "Takes up space, distracts from the main task"],
];

const DECISIONS = [
  {
    n: "1",
    title: "Card to top",
    code: "DECISION-01",
    note: "Card-to-top before/after",
    problem: "The product’s protagonist (the card) sat below the fold.",
    did: "Pulled the card to the very top of the home screen — visible on open.",
    tradeoff:
      "Gave up some of the original top nav space, but those were secondary tasks — handing the prime real estate to the protagonist was the right call.",
  },
  {
    n: "2",
    title: "Template grid replacing the carousel",
    code: "DECISION-02",
    note: "Template grid replacing carousel before/after",
    problem:
      "The carousel exposed only a sliver at a time while cramming in too much info; users had to keep swiping to compare.",
    did: "Switched to a template grid you can scan all at once.",
    tradeoff:
      "The grid takes more vertical space, but “compare at a glance” matters more than “save space” — this is a selection task.",
  },
  {
    n: "3",
    title: "Guided empty state",
    code: "DECISION-03",
    note: "Guided empty state before/after",
    problem: "The empty state showed nothing and made users feel they’d done something wrong.",
    did: "Turned it into a guided empty state that tells users exactly what to do next, turning the blank into a starting point.",
    tradeoff:
      "It meant designing an extra “zero-content” screen, but that’s the new user’s first impression — the most worth investing in.",
  },
];

export default function FindMe() {
  return (
    <>
      <MenuBar />
      <CaseNav items={sections} />
      <main id="main" tabIndex={-1} className={caseStyles.page}>
        <CaseHeader
          category="Product Design · Self-initiated"
          title="FindMe"
          subtitle="Turning a digital business card from “hidden below the fold” into a 3-second first impression."
          meta={[
            { label: "Role", value: "Product Designer (self-initiated)" },
            { label: "Scope", value: "End-to-end UX" },
            { label: "Year", value: "2025" },
            { label: "Method", value: "Audit → Redesign → System" },
          ]}
        />

        <p className={fm.oneLiner}>
          I broke down 6 homepage experience problems, redesigned the web / mobile
          flows, and distilled the work into a scalable design system.
        </p>

        <Figure
          code="HERO-01"
          note="Final redesigned home screen"
          ratio="9 / 16"
          portrait
          caption="Reserve for the final redesigned home screen (mobile)."
        />

        {/* ---------- 01 · Context ---------- */}
        <Section id="overview" num="01" name="Context">
          <Lead>
            A business card is a “first impression” product — so the first thing a
            new user sees is the whole game. FindMe was giving that moment away.
          </Lead>
          <Prose>
            <p>
              <strong>What FindMe is.</strong> A digital business card and
              networking app. Users create a shareable digital card and exchange
              contact info via QR code or link.
            </p>
            <p>
              <strong>Why this problem is worth solving.</strong> A business card
              is a “first impression” product — but the original homepage buried
              the most important thing (the card) below the fold. The first thing a
              new user saw was an empty, even off-putting screen. The first
              impression was wasted right there.
            </p>
            <p>
              <strong>My role.</strong> This is a self-initiated project. I
              independently handled competitive research, the UX audit, the
              web/mobile redesign, and the final design system.
            </p>
          </Prose>
          <Figure
            code="CONTEXT-01"
            note="FindMe product overview / what a card looks like"
            ratio="16 / 9"
            caption="Reserve for a product overview — what a FindMe card looks like."
          />
        </Section>

        {/* ---------- 02 · Problem ---------- */}
        <Section id="problem" num="02" name="Problem">
          <Heading>How I diagnosed it.</Heading>
          <Prose>
            <p>
              <strong>Method.</strong> I didn’t start from “what looks ugly to
              me.” I used Mobbin to break down a set of reference apps (LinkedIn,
              Instagram, Clay, etc.) — their profile and home patterns — to find
              what mature products do in common, then mapped FindMe’s gaps against
              that.
            </p>
            <p>Found 6 problems, ranked by “severity × cost to fix”:</p>
          </Prose>

          <div className={fm.tableWrap}>
            <table className={fm.table}>
              <thead>
                <tr>
                  <th>#</th>
                  <th>Problem</th>
                  <th>Why it’s a problem</th>
                </tr>
              </thead>
              <tbody>
                {PROBLEMS.map(([n, p, why]) => (
                  <tr key={n}>
                    <td className={fm.num}>{n}</td>
                    <td className={fm.key}>{p}</td>
                    <td className={fm.body}>{why}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <Prose>
            <p>
              <strong>Conclusion:</strong> After ranking, I focused on 3 priority
              fixes — highest impact, and doable first.
            </p>
          </Prose>
          <Figure
            code="AUDIT-01"
            note="Annotated original home screen pointing out the 6 problems"
            ratio="16 / 10"
            caption="Reserve for the annotated original home screen (the 6 problems called out)."
          />
        </Section>

        {/* ---------- 03 · Decisions ---------- */}
        <Section id="decisions" num="03" name="Decisions">
          <Heading>3 priority fixes.</Heading>
          <div className={fm.decisions}>
            {DECISIONS.map((d) => (
              <div key={d.n} className={fm.decision}>
                <h3 className={fm.decisionHead}>
                  <span>Decision {d.n}</span> · {d.title}
                </h3>
                <div className={fm.decisionGrid}>
                  <Figure code={d.code} note={d.note} ratio="4 / 3" />
                  <div className={fm.decisionLabels}>
                    <p className={fm.dText}>
                      <span className={fm.dLabel}>Problem</span>
                      {d.problem}
                    </p>
                    <p className={fm.dText}>
                      <span className={fm.dLabel}>What I did</span>
                      {d.did}
                    </p>
                    <p className={fm.dText}>
                      <span className={fm.dLabel}>Trade-off</span>
                      {d.tradeoff}
                    </p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </Section>

        {/* ---------- 04 · Solution ---------- */}
        <Section id="solution" num="04" name="Solution">
          <Heading>Outcomes.</Heading>
          <Prose>
            <p>Home screen — before → after.</p>
          </Prose>

          <div className={fm.beforeAfter}>
            <div className={fm.baCell}>
              <span className={fm.baLabel}>Before</span>
              <Slot code="SOLUTION-BEFORE" note="Home screen before" ratio="9 / 16" />
            </div>
            <div className={fm.baArrow} aria-hidden="true">→</div>
            <div className={fm.baCell}>
              <span className={`${fm.baLabel} ${fm.baLabelAfter}`}>After</span>
              <Slot code="SOLUTION-AFTER" note="Home screen after" ratio="9 / 16" />
            </div>
          </div>

          <Heading>An onboarding flow built around one aha moment.</Heading>
          <Prose>
            <p>
              I designed an 8-step onboarding flow, with this core principle:
            </p>
          </Prose>
          <Callout label="Core principle">
            Aha moment = the user finishes a card they can share right away. Defer
            all friction until after that.
          </Callout>
          <Prose>
            <p>Key decisions:</p>
          </Prose>
          <Insights
            items={[
              "Autocomplete for job title, to lower input cost.",
              "Skippable profile photo (doesn’t block the way).",
              "A small quiz to learn the user’s purpose, so the card fits better.",
              "Theme colors offered at card reveal — let people “own” their card first, worry about the rest later.",
            ]}
          />
          <Figure
            code="ONBOARDING-01"
            note="8-step onboarding screens banner"
            ratio="21 / 9"
            caption="Reserve for a banner of the 8 onboarding screens."
          />
        </Section>

        {/* ---------- 05 · Design System ---------- */}
        <Section id="system" num="05" name="Design System">
          <Heading>Distilling decisions into a system.</Heading>
          <Prose>
            <p>
              <strong>Why build a system.</strong> The redesign involved a lot of
              scattered decisions. If they aren’t consolidated, the next screen
              starts from scratch. So I turned them into repeatable, scalable
              rules.
            </p>
            <p>
              <strong>Three-layer tokens (like paint jars).</strong> Brand → Alias
              → Mapped, three layers. The bottom is the raw color, the middle is
              the “purpose,” the top maps to the actual UI. To switch brands, you
              only change the bottom layer — components don’t need rebuilding.
            </p>
          </Prose>
          <Figure
            code="SYSTEM-TOKENS"
            note="Three-layer token diagram"
            ratio="16 / 9"
            caption="Reserve for the three-layer token diagram."
          />

          <Prose>
            <p>
              <strong>Type system.</strong> One display face for personality, one
              sans for the interface, one mono for data.
            </p>
          </Prose>
          <Rows
            keyLabel="Use"
            valLabel="Typeface"
            items={[
              { key: "Card names", val: "DM Serif Display" },
              { key: "UI", val: "DM Sans" },
              { key: "Data / URLs", val: "IBM Plex Mono" },
            ]}
          />
          <Figure
            code="SYSTEM-TYPE"
            note="Type specimen"
            ratio="16 / 9"
            caption="Reserve for the type specimen."
          />

          <Prose>
            <p>
              <strong>Other subsystems.</strong>
            </p>
          </Prose>
          <Insights
            items={[
              "Glass token subsystem (glassy surfaces).",
              "4 plan tiers mapped to physical print finishes: matte → gold foil.",
              "Motion scale + voice guidelines.",
            ]}
          />
          <Figure
            code="SYSTEM-COMPONENTS"
            note="Component library / plan tiers (matte → gold foil)"
            ratio="16 / 9"
            caption="Reserve for the component library / plan tiers (matte → gold foil)."
          />
        </Section>

        {/* ---------- 06 · Reflection ---------- */}
        <Section id="reflection" num="06" name="Reflection">
          <Lead>
            This is a concept-stage self-initiated project, so I don’t fabricate
            growth numbers — instead I explain how I’d validate.
          </Lead>
          <Rows
            keyLabel="Area"
            valLabel="Approach"
            items={[
              {
                key: "Metrics to track",
                val: "First-share completion rate, onboarding completion rate, and time to create a card.",
              },
              {
                key: "Validation method",
                val: "Run the new onboarding through a 5-person usability test and see where people get stuck.",
              },
              {
                key: "What I learned",
                val: "“Let users own the outcome first, ask for investment later” ran through the entire flow design — that was my biggest takeaway this time.",
              },
            ]}
          />
          <p className={fm.figcaption}>Self-initiated concept project · 2025</p>
        </Section>

        <NextProject meta="Next project" name="Dented Puck" href="/dented-puck" />
      </main>
      <Footer />
    </>
  );
}
