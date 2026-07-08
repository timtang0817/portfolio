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
  Metrics,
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
  { id: "approach", label: "Approach" },
  { id: "market", label: "Market" },
  { id: "strategy", label: "Strategy" },
  { id: "journey", label: "Journey" },
  { id: "problem", label: "Problem" },
  { id: "solution", label: "Solution" },
  { id: "outcome", label: "Outcome" },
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
          subtitle="An early-stage fintech product by Fingarde that helps small business owners and founders manage expenses — without needing formal accounting knowledge."
          meta={[
            { label: "Role", value: "Team Lead · Product Designer" },
            { label: "Duration", value: "5 weeks" },
            { label: "Team", value: "3 people" },
            { label: "Focus", value: "Research · UX · Prototyping" },
          ]}
        />

        <MediaFrame
          label="Product cover — Spendifique dashboard & onboarding"
          caption="Hero shot / product overview. Swap in a high-res cover image."
          ratio="16 / 9"
          bleed
        />

        <Section id="overview" num="01" name="Overview">
          <Lead>
            An expense-management MVP with early beta users, but no formal UX
            research yet — a timely moment to shape product direction before
            launch.
          </Lead>
          <Prose>
            <p>
              Spendifique is an expense-management MVP developed by Fingarde,
              built to become an intelligent business assistant that automates
              repetitive financial tasks for small business owners. At the time
              of this project it had a working MVP and early beta users, but
              product decisions were guided primarily by internal CPA expertise.
            </p>
            <p>
              That created a clear opening: introduce{" "}
              <strong>user-centered research</strong> to validate assumptions and
              guide the experience before public launch — improving onboarding
              and dashboard usability without losing the simple, modern,
              non-intimidating design language.
            </p>
          </Prose>
        </Section>

        <Section id="challenge" num="02" name="The Challenge">
          <Heading>
            Financial tools built for accountants overwhelm the people actually
            running the business.
          </Heading>
          <Prose>
            <p>
              Small business owners and founders often manage expenses without
              formal accounting training, which makes jargon-heavy financial
              tools overwhelming and time-consuming to use. Many spend excessive
              effort on repetitive tracking without gaining meaningful insight
              into their finances.
            </p>
            <p>
              At the same time, Fingarde needed to validate assumptions about
              user needs while preparing for a beta launch — improving onboarding
              and dashboard usability while keeping the experience approachable.
            </p>
          </Prose>
        </Section>

        <Section id="approach" num="03" name="Approach">
          <Heading>From founder interviews to validated design priorities.</Heading>
          <Prose>
            <p>
              I started by <strong>interviewing founders</strong> to understand
              how they currently track expenses and where existing tools break
              down in real workflows.
            </p>
            <p>
              From those insights, I translated user pain points into clear
              design priorities: reducing financial jargon, clarifying
              information hierarchy, and making expense data more actionable.
            </p>
            <p>
              I then iterated on low-fidelity prototypes and validated decisions
              through <strong>usability testing</strong>, refining the experience
              to better match users&apos; mental models and day-to-day needs.
            </p>
          </Prose>
          <MediaFrame
            label="Research synthesis — interview insights → design priorities"
            caption="Affinity map / synthesis board."
          />
        </Section>

        <Section id="market" num="04" name="Market · 3C Analysis">
          <Heading>Where Spendifique fits — and where competitors leave gaps.</Heading>
          <Prose>
            <p>
              Spendifique&apos;s core value is giving small business owners an
              intuitive, approachable way to understand and manage their finances
              — framing the product as <strong>&ldquo;money management&rdquo;</strong>{" "}
              rather than &ldquo;financial management&rdquo; to lower the entry
              barrier. Its primary customers have limited accounting knowledge and
              find external accounting services too costly.
            </p>
          </Prose>
          <Compare
            items={[
              {
                name: "Expensify",
                focus: "Expense reporting",
                strengths:
                  "Strong automation for receipts and reimbursements; widely adopted.",
                gaps:
                  "Dense, workflow-heavy interface with limited guidance on interpreting spending.",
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
        </Section>

        <Section id="strategy" num="05" name="Strategy · STP">
          <Heading>
            Targeting small-business finance users — and what the research
            surfaced.
          </Heading>
          <Prose>
            <p>
              Using the STP framework, I focused on{" "}
              <strong>small business finance users</strong> as the primary group:
              they make financial decisions daily but often lack the time, tools,
              or expertise to interpret complex expense data and turn it into
              action. Three insights shaped the direction:
            </p>
          </Prose>
          <Insights
            items={[
              "Users can see their expense numbers, but struggle to understand whether their spending is “good” or “problematic” without a clear reference point.",
              "Positive peer comparisons reinforce a sense of control and competence — while negative comparisons can cause anxiety or avoidance if presented too bluntly.",
              "Users prefer concise, takeaway-driven feedback over detailed financial charts.",
            ]}
          />
        </Section>

        <Section id="journey" num="06" name="Journey Map">
          <Prose>
            <p>
              After gathering initial insights, I led a{" "}
              <strong>user journey mapping workshop</strong> with my team of three
              to identify the persona, goals, scenarios, and steps for users
              logging into Spendifique.
            </p>
            <p>
              The shared vision from the session helped the team communicate and
              understand users, and became the basis for our design decisions and
              a clear plan for the direction ahead.
            </p>
          </Prose>
          <MediaFrame
            label="User journey map — persona, goals, scenarios, steps"
            caption="Workshop output from the mapping session."
            bleed
          />
        </Section>

        <Section id="problem" num="07" name="Problem">
          <Callout label="How might we">
            Make financial management easy, enjoyable, and socially engaging?
          </Callout>
          <Prose>
            <p>
              That framing turned three research needs into concrete product
              offers — the backbone of the design direction.
            </p>
          </Prose>
          <Rows
            keyLabel="User need"
            valLabel="Design offer"
            items={[
              {
                key: "Clear, step-by-step guidance without jargon",
                val: "Persona-based tutorials in plain language, paired with visual icons.",
              },
              {
                key: "Not just numbers, but suggestions for decisions",
                val: "Automated, UX-written tips (e.g. “Ingredient costs ↑20%”).",
              },
              {
                key: "Feeling supported while managing finances",
                val: "Fast, peer-based community support within the product.",
              },
            ]}
          />
        </Section>

        <Section id="solution" num="08" name="The Solution">
          <Heading>A hi-fi prototype that guides rather than overwhelms.</Heading>
          <Prose>
            <p>
              The high-fidelity prototype introduces Spendifique&apos;s core
              functions in a simple, friendly way. The tone stays light and
              approachable, so even users new to expense management can get
              started without feeling overwhelmed.
            </p>
          </Prose>

          <Feature title="Onboarding tutorial">
            <p>
              Short cards highlight each core feature — Navigation, Analytics,
              Community, Peer Benchmarking, and Expense — while a setup guide with
              a clear progress bar gives users a sense of achievement and keeps
              them oriented. Customization questions (“What&apos;s your role?”,
              “How do you prefer to input expenses?”) tailor the experience and
              build trust.
            </p>
          </Feature>
          <MediaPair
            items={[
              { label: "Onboarding — short feature cards" },
              { label: "Setup guide — progress bar" },
            ]}
          />

          <Feature title="Peer benchmarking in analytics">
            <p>
              Financial overviews with automated benchmarking and
              infographic-style comparisons make performance easy to understand —
              showing how a user compares to industry averages, so numbers finally
              have a reference point.
            </p>
          </Feature>
          <MediaFrame
            label="Analytics — peer benchmarking & infographic comparisons"
            caption="Benchmarking view."
          />

          <Feature title="Industry communities">
            <p>
              Groups organized by industry (cafés, restaurants, retail) keep
              discussions and benchmarking relevant. A clean central page with
              announcements, posts, and suggested connections builds belonging and
              keeps engagement focused and effortless.
            </p>
          </Feature>

          <Feature title="Q&A board">
            <p>
              Dedicated Q&amp;A cards with multiple answers on industry-specific
              topics turn individual struggles into collective solutions —
              practical advice sourced from peers.
            </p>
          </Feature>
          <MediaPair
            items={[
              { label: "Industry community — feed & join" },
              { label: "Q&A board — question cards" },
            ]}
          />
        </Section>

        <Section id="outcome" num="09" name="Outcome">
          <Heading>Measured impact from usability validation.</Heading>
          <Metrics
            items={[
              {
                value: <>~<em>35%</em></>,
                label: "reduction in time-to-understanding across the redesigned experience.",
              },
              {
                value: <><em>75%</em></>,
                label: "of users could identify clear, actionable next steps.",
              },
              {
                value: <>~<em>40%</em></>,
                label: "less initial confusion thanks to guided onboarding.",
              },
              {
                value: <><em>60%+</em></>,
                label:
                  "gain in user confidence through community-based benchmarking.",
              },
              {
                value: <><em>1.7×</em></>,
                label:
                  "more likely to explore insights beyond surface-level metrics.",
              },
            ]}
          />
        </Section>

        <Section id="learnings" num="10" name="Learnings">
          <Lead>
            Strong design outcomes depend on clear ownership, shared
            understanding, and disciplined decision-making.
          </Lead>
          <Prose>
            <p>
              Leading this project deepened how I translate user research into
              focused design priorities — helping the team move with clarity while
              keeping the client aligned on scope and goals.
            </p>
            <p>
              It also reinforced the value of{" "}
              <strong>simplicity and intentional constraint</strong>: reducing
              complexity, prioritizing essential information, and designing
              workflows that support user confidence rather than overwhelm.
              Balancing user needs, business goals, and technical limits sharpened
              my ability to make thoughtful product decisions — and to communicate
              their rationale with clarity and empathy.
            </p>
          </Prose>
        </Section>

        <NextProject
          meta="Next project"
          name="HTC Creative Labs"
          href="/#work"
        />
      </main>
      <Footer />
    </>
  );
}
