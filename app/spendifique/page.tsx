import type { Metadata } from "next";
import { Nav } from "@/components/Nav";
import { Footer } from "@/components/Footer";
import caseStyles from "@/components/case/case.module.css";
import {
  CaseHeader,
  Section,
  Heading,
  Lead,
  Prose,
  MediaFrame,
  MediaPair,
  Callout,
  Rows,
  Insights,
  Compare,
  Feature,
  NextProject,
} from "@/components/case/Case";
import { CaseNav } from "@/components/case/CaseNav";

const sections = [
  { id: "overview", label: "Overview" },
  { id: "challenge", label: "Challenge" },
  { id: "research", label: "Research" },
  { id: "strategy", label: "Strategy" },
  { id: "solution", label: "Solution" },
  { id: "validation", label: "Validation" },
  { id: "learnings", label: "Learnings" },
];

export const metadata: Metadata = {
  title: "Spendifique — Case Study · Tim Tang",
  description:
    "Designing an approachable expense-management experience for small business owners and founders — research, strategy, and hi-fi product design.",
};

export default function Spendifique() {
  return (
    <>
      <Nav />
      <CaseNav items={sections} />
      <main className={caseStyles.page}>
        <CaseHeader
          tag="Case Study"
          category="Fintech · Product Design"
          title="Spendifique"
          subtitle="An expense-management tool by Fingarde that helps founders and small-business owners understand and manage their money — without needing formal accounting knowledge."
          meta={[
            { label: "Role", value: "Product Designer · Research → Product" },
            { label: "Duration", value: "5 weeks" },
            { label: "Team", value: "Designer, UI, Engineer + CEO" },
            { label: "Focus", value: "Research · Strategy · UX" },
          ]}
        />

        <MediaFrame
          src="/spendifique/cover.png"
          alt="Spendifique analytics dashboard — summary metrics, expense breakdown, and plain-language financial signals"
          label="Spendifique dashboard"
          caption="The redesigned analytics dashboard — decision-critical metrics up top, an expense breakdown at a glance, and plain-language financial signals below."
          bleed
        />

        {/* ---------- 01 · Overview / Context ---------- */}
        <Section id="overview" num="01" name="Overview">
          <Lead>
            “Simplifying accounting workflows for founders.” Small-business
            owners make high-stakes financial decisions every day — but most
            tools are built for accountants, not for them.
          </Lead>
          <Prose>
            <p>
              Spendifique is an expense-management MVP developed by Fingarde,
              built to become an intelligent business assistant that automates
              repetitive financial tasks for small-business owners. At the time
              of this project it had a working product and early beta users, but
              its direction was guided almost entirely by internal CPA
              expertise.
            </p>
            <p>
              That created a clear opening: introduce{" "}
              <strong>user-centered research</strong> to validate assumptions and
              shape the experience before public launch — improving onboarding
              and dashboard usability without losing the simple, modern,
              non-intimidating design language.
            </p>
          </Prose>
          <Rows
            keyLabel="Focus"
            valLabel="What we did"
            items={[
              {
                key: "A dashboard that overwhelmed",
                val: "Simplified it to surface only decision-critical metrics.",
              },
              {
                key: "A steep first-run experience",
                val: "Redesigned onboarding to guide first-time users step by step.",
              },
              {
                key: "Repetitive daily logging",
                val: "Reduced friction with a fast, one-tap expense-logging path.",
              },
            ]}
          />
          <Prose>
            <p>
              I worked as the product designer bridging research and product
              decisions across a small team — a UI designer, an engineer, and the
              CEO. I synthesized interviews and surveys, prioritized features by
              user impact and feasibility, and defined the onboarding and
              dashboard direction through weekly cross-functional check-ins.
            </p>
          </Prose>
        </Section>

        {/* ---------- 02 · Challenge ---------- */}
        <Section id="challenge" num="02" name="The Challenge">
          <Heading>
            Financial tools built for accountants overwhelm the people actually
            running the business.
          </Heading>
          <Prose>
            <p>
              Founders and small-business owners often manage expenses without
              any formal accounting training, which makes jargon-heavy financial
              tools intimidating and slow to use. Many pour effort into
              repetitive tracking without ever gaining a meaningful read on their
              finances.
            </p>
            <p>
              At the same time, Fingarde needed to validate its assumptions about
              user needs while preparing for a beta launch — sharpening onboarding
              and dashboard usability while keeping the whole experience
              approachable.
            </p>
          </Prose>
        </Section>

        {/* ---------- 03 · Research ---------- */}
        <Section id="research" num="03" name="Research">
          <Lead>
            Our users are early-stage founders and small-business owners without
            accounting expertise — people who need tools that translate complex
            bookkeeping into clear, actionable insight.
          </Lead>

          <Heading>Where existing tools leave founders behind.</Heading>
          <Prose>
            <p>
              I mapped the landscape against Spendifique’s core promise: framing
              the product as <strong>“money management”</strong> rather than
              “financial management” to lower the entry barrier for owners with
              limited accounting knowledge, for whom outside accounting services
              are too costly.
            </p>
          </Prose>
          <MediaFrame
            src="/spendifique/competitor.png"
            alt="Competitor dashboards from professional finance tools, dense and feature-heavy"
            label="Competitor analysis"
            caption="Competitor scan — powerful, but built for professionals: dense dashboards, feature-heavy workflows, and a high onboarding barrier."
          />
          <Compare
            items={[
              {
                name: "Expensify",
                focus: "Expense reporting",
                strengths:
                  "Strong automation for receipts and reimbursements; widely adopted.",
                gaps:
                  "Dense, workflow-heavy interface with little guidance on interpreting spending.",
              },
              {
                name: "Bill",
                focus: "Accounts payable",
                strengths: "Robust controls and compliance for finance teams.",
                gaps:
                  "Built for accountants; steep learning curve for non-expert owners.",
              },
              {
                name: "Brex",
                focus: "Corporate card & spend",
                strengths: "Clean UI and real-time spend visibility.",
                gaps:
                  "Insights focus on tracking and control, not reflection or decisions.",
              },
              {
                name: "Xero",
                focus: "Cloud accounting",
                strengths: "Comprehensive accounting features and reports.",
                gaps:
                  "Data-heavy dashboards assume financial literacy; little contextual guidance.",
              },
            ]}
          />

          <Heading>What founders actually told us.</Heading>
          <Callout label="From the interviews">
            “There’s a lot of data, but I don’t know what I’m supposed to do with
            it.” · “There were so many options on the screen — I wasn’t sure where
            to start.” · “Sometimes I just wish I knew how other founders handle
            this. It feels like I’m figuring everything out alone.”
          </Callout>
          <Prose>
            <p>
              Those conversations turned three recurring needs into a design
              direction — the backbone for everything that followed.
            </p>
          </Prose>
          <Rows
            keyLabel="User need"
            valLabel="Design response"
            items={[
              {
                key: "Clear, step-by-step guidance without jargon",
                val: "Onboarding with explanation — persona-based tutorials in plain language, paired with visual icons.",
              },
              {
                key: "Not just numbers, but suggestions for decisions",
                val: "Actionable insights — decision-critical metrics and plain-language financial signals.",
              },
              {
                key: "Feeling supported while managing finances",
                val: "Motivation & support — fast, peer-based community help inside the product.",
              },
            ]}
          />
        </Section>

        {/* ---------- 04 · Strategy / Trade-offs ---------- */}
        <Section id="strategy" num="04" name="Strategy">
          <Heading>Choosing focus over features.</Heading>
          <Prose>
            <p>
              Using an STP lens, I anchored on{" "}
              <strong>small-business finance users</strong> as the primary group:
              people who make financial decisions daily but rarely have the time,
              tools, or expertise to interpret expense data and act on it. Getting
              there meant saying no to appealing ideas that didn’t serve activation
              and clarity.
            </p>
          </Prose>

          <Feature title="Trade-off — peer benchmarking in analytics">
            <p>
              There was strong user interest in peer support, and the client was
              enthusiastic: profiles, shared opinions, and peer learning. We{" "}
              <strong>chose not to pursue it</strong> for launch — the scope was
              large, and benchmarking on sensitive financial data carried real
              privacy risk. It stayed on the roadmap as a considered “later,” not
              a reflexive “yes.”
            </p>
          </Feature>
          <MediaFrame
            src="/spendifique/community.png"
            alt="Industry community concept — café and bakery owners sharing posts and benchmarks"
            label="Peer benchmarking concept"
            caption="The peer-benchmarking / community concept — high interest, but deferred over scope and the privacy sensitivity of financial data."
          />

          <Feature title="Trade-off — customization settings">
            <p>
              Early users were overwhelmed by setup complexity. Adding
              customization up front would have increased cognitive load and
              delayed activation, so we{" "}
              <strong>chose clarity and sensible defaults over early
              flexibility</strong> — guiding users first, and letting them adjust
              later.
            </p>
          </Feature>
          <MediaFrame
            src="/spendifique/customization.png"
            alt="Customization setting step during onboarding, deferred to reduce setup complexity"
            label="Customization settings"
            caption="Customization was scoped down to a light, optional step — clarity first, configuration later."
          />
        </Section>

        {/* ---------- 05 · Solution ---------- */}
        <Section id="solution" num="05" name="The Solution">
          <Heading>A product that guides rather than overwhelms.</Heading>
          <Prose>
            <p>
              The high-fidelity prototype reworks navigation, logging, the
              dashboard, and onboarding around one idea: reduce cognitive load,
              and turn data into decisions. The tone stays light and approachable,
              so even first-time users can get started without feeling out of
              their depth.
            </p>
          </Prose>

          <Feature title="Behavior-based navigation">
            <p>
              <em>
                “I only use a few of these sections regularly — the rest just make
                it feel overwhelming.”
              </em>{" "}
              I shifted the navigation from a system-based structure to a
              behavior-based hierarchy: high-frequency actions like expense
              logging move to the top, while operational and configuration tools
              are grouped and deprioritized — less to scan, faster to act.
            </p>
          </Feature>
          <MediaFrame
            src="/spendifique/behavior-nav.png"
            alt="Navigation redesign — before as a flat system-based list, after grouped by behavior"
            label="Behavior-based navigation"
            caption="Before → after: a flat system-based menu becomes a behavior-based hierarchy grouped by how often owners actually use each area."
          />

          <Feature title="One-tap expense logging">
            <p>
              <em>
                “Sometimes I postpone logging expenses because it feels like too
                many steps.”
              </em>{" "}
              A persistent “Add Expense” quick action lives on every major screen —
              upload a receipt, add a manual entry, or copy your invoice email
              address. One-tap entry, minimal required fields, and progressive
              detail keep logging effortless.
            </p>
          </Feature>
          <MediaFrame
            src="/spendifique/add-expense.png"
            alt="Persistent Add Expense quick action with upload, manual entry, and copy-email options"
            label="Add Expense quick action"
            caption="A persistent quick action for logging — upload, manual entry, or a forwarding email — reachable from anywhere."
          />

          <Feature title="From data to decisions">
            <p>
              <em>
                “I don’t read the whole report — I just need a quick snapshot,”
              </em>{" "}
              and <em>“I can see the numbers, but I’m not always sure what they
              mean for my business.”</em> The dashboard now surfaces glanceable
              summary cards first, and <strong>Financial Signals</strong>{" "}
              translate raw data into plain-language, decision-ready
              interpretation.
            </p>
          </Feature>
          <MediaFrame
            src="/spendifique/dashboard-signals.png"
            alt="Financial Signals cards — spending alert, cash-flow warning, and recurring-expense insight"
            label="Financial Signals"
            caption="Financial Signals turn trends into interpretation — a spending alert, a cash-flow warning, and a recurring-expense insight, each in plain language."
          />

          <Feature title="Smart receipt recognition">
            <p>
              <em>
                “Typing everything again after uploading the receipt feels
                unnecessary.”
              </em>{" "}
              Receipt scanning with automatic content recognition removes the
              double-entry — and validates uploads, flagging anything that isn’t a
              valid invoice so records stay clean.
            </p>
          </Feature>
          <MediaFrame
            src="/spendifique/receipt-scan.png"
            alt="Receipt upload and automatic recognition flow, with validation of invalid files"
            label="Smart receipt recognition"
            caption="Upload a receipt and let recognition fill in the details — with validation to catch anything that isn’t an invoice."
          />

          <Feature title="Onboarding that builds confidence">
            <p>
              A friendly welcome tutorial introduces the core functions with a
              light, encouraging tone. Short feature cards highlight each area,
              and a setup guide with a clear progress bar gives users a sense of
              achievement. Additional features sit in a secondary layer, and any
              skipped step quietly resurfaces as a subtle pop-out — nudging
              without nagging.
            </p>
          </Feature>
          <MediaPair
            items={[
              {
                src: "/spendifique/onboarding.png",
                alt: "Welcome to Spendifique onboarding modal with a friendly tone",
                label: "Welcome tutorial",
              },
              {
                src: "/spendifique/short-cards.png",
                alt: "Short feature cards introducing navigation, analytics, community, and expenses",
                label: "Feature cards",
              },
            ]}
          />
          <MediaPair
            items={[
              {
                src: "/spendifique/setup-required.png",
                alt: "Setup guide — required configuration with a progress bar and completed steps",
                label: "Setup guide — required",
              },
              {
                src: "/spendifique/setup-additional.png",
                alt: "Setup guide — additional, optional features in a secondary layer",
                label: "Setup guide — additional",
              },
            ]}
          />
        </Section>

        {/* ---------- 06 · Validation ---------- */}
        <Section id="validation" num="06" name="Validation">
          <Lead>
            Spendifique shipped as a validated hi-fi direction. If development
            continued, here’s how I’d measure whether each bet actually worked.
          </Lead>
          <Rows
            keyLabel="Goal"
            valLabel="How I’d measure it"
            items={[
              {
                key: "Onboarding — reduce cognitive overload, improve activation",
                val: "Onboarding completion rate · time to first successful expense · step-level abandonment · usability task completion & confusion points.",
              },
              {
                key: "Automation — reduce repetitive friction",
                val: "Reduction in manual fields entered · time to log an expense · weekly logging frequency · 30-day retention.",
              },
              {
                key: "Dashboard — improve interpretation & decision confidence",
                val: "Engagement with Financial Signals (CTR / expansion) · follow-up actions after viewing insights · return rate · can users explain an insight correctly?",
              },
            ]}
          />
        </Section>

        {/* ---------- 07 · Learnings ---------- */}
        <Section id="learnings" num="07" name="Learnings">
          <Lead>
            Good strategy isn’t about maximizing features — it’s about aligning
            user needs, business goals, and technical constraints into one
            focused direction.
          </Lead>
          <Insights
            items={[
              "Strategic prioritization — balancing clarity, scope, and activation under real-world constraints, and being willing to defer good ideas that don’t serve the core.",
              "Iterative validation — refining the experience through feedback and usability testing rather than internal assumptions.",
              "Cross-functional alignment — keeping user needs, technical constraints, and product priorities in sync through regular collaboration.",
            ]}
          />
          <Prose>
            <p>
              Leading this work sharpened how I translate research into focused
              design priorities — helping the team move with clarity while keeping
              the client aligned on scope and goals, and communicating the
              rationale behind each decision with empathy.
            </p>
          </Prose>
        </Section>

        <NextProject meta="Next project" name="HTC Creative Labs" href="/#work" />
      </main>
      <Footer />
    </>
  );
}
