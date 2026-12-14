import type { Metadata } from "next";
import { MenuBar } from "@/components/desktop/MenuBar";
import { Footer } from "@/components/Footer";
import {
  CaseHeader,
  Section,
  Heading,
  Prose,
  MediaFrame,
  Rows,
  Insights,
  Feature,
  NextProject,
  Impact,
  Decision,
  FlowShowcase,
  IAMap,
  Process,
} from "@/components/case/Case";
import caseStyles from "@/components/case/case.module.css";
import { CaseNav } from "@/components/case/CaseNav";

const sections = [
  { id: "context", label: "Context" },
  { id: "constraints", label: "Constraints" },
  { id: "research", label: "Research" },
  { id: "decisions", label: "Design decisions" },
  { id: "design", label: "Final design" },
  { id: "next", label: "Next steps" },
  { id: "reflection", label: "Reflection" },
];

export const metadata: Metadata = {
  title: "Treasora — Case Study · Tim Tang",
  description:
    "Turning a federal budget tool into one grant workflow that states, counties and nonprofits can all use: 11 interviews, a new information architecture and 28 hi-fi screens.",
};

export default function Treasora() {
  return (
    <>
      <MenuBar />
      <CaseNav items={sections} />
      <main className={caseStyles.page}>
        <CaseHeader
          category="PFF · Treasora · B2G SaaS · Research to IA"
          longTitle
          title="One grant workflow for every kind of agency."
          subtitle="PFF’s Treasora tracks federal money from budget to closeout. PFF wanted to sell it to states, counties and nonprofits too. After 11 interviews across those agencies, we rebuilt it around one grant workflow they can all configure, and I designed the side that applies for and manages grants."
          meta={[
            { label: "Role", value: "Product Designer" },
            { label: "Timeline", value: "Oct – Dec 2026 (phase 1 of 2)" },
            { label: "Team", value: "1 PM, 2 researchers, 2 designers" },
            { label: "Client", value: "PFF, LLC · UMD iConsultancy" },
          ]}
        />

        <Impact
          items={[
            { value: "11", label: "Interviews across federal, state, county and nonprofit teams" },
            { value: "9 → 7", label: "Workflow stages merged into 7 product modules" },
            { value: "28", label: "Hi-fi screens covering every applicant feature" },
            { value: "1", label: "Information architecture, delivered to the client" },
          ]}
        />

        <MediaFrame
          src="/treasora/hero.png"
          label="Treasora Home with a Needs Attention list across all grants, and an active grant page with award, spending and key dates"
          caption="Home shows everything waiting on you across every grant. Each grant gets one page with everything about it."
          bleed
        />

        <Section id="tldr" num="00" name="TL;DR">
          <Rows
            items={[
              {
                key: "Problem",
                val: "Treasora was built for federal agencies. PFF wanted to know whether states, counties and nonprofits work the same way, and what the product would need to become to serve them all.",
              },
              {
                key: "What we found",
                val: "Every agency uses different tools, but the way money moves is almost the same. The differences are in the rules, not the steps.",
              },
              {
                key: "My part",
                val: "I ran research with the team, merged the workflow into 7 modules and owned 4 of them, then designed the information architecture and 28 hi-fi screens for the side that applies for and manages grants.",
              },
              {
                key: "Result",
                val: "The information architecture went into PFF’s Fall 2026 deliverable. Prototyping, testing and the funder side continue in Spring 2027.",
              },
            ]}
          />
        </Section>

        <Section id="context" num="01" name="Context">
          <Heading>A federal budget tool looking for its next market.</Heading>
          <Prose>
            <p>
              <strong>Treasora</strong> is PFF’s budget execution system. It
              follows money from the budget to closeout, through either a
              contract with a vendor or an agreement with another federal
              agency. The front and back of that process are shared, and{" "}
              <strong>the middle can be swapped</strong>.
            </p>
            <p>
              PFF wanted to grow beyond federal agencies, toward organizations
              that <strong>both receive and pass on restricted money</strong>:
              states, counties, universities and nonprofits. Our team had to
              answer two questions: how much of their money work is the same,
              and what Treasora would need to become to serve all of them.
            </p>
            <p>
              Going in, we assumed the pain was in the handoffs. Applications,
              budgets, reports and payments live in{" "}
              <strong>Excel, email and systems that don’t talk to each
              other</strong>, and people move the data between them by hand.
            </p>
          </Prose>
        </Section>

        <Section id="constraints" num="02" name="Constraints">
          <Heading>Five constraints shaped the work.</Heading>
          <Rows
            keyLabel="Constraint"
            valLabel="What it meant for the design"
            items={[
              {
                key: "About 10 weeks, two phases",
                val: "The fall phase ends at information architecture and hi-fi drafts. Usability testing is planned for spring.",
              },
              {
                key: "An existing design system",
                val: "Screens follow the previous team’s handoff style (navy, Public Sans, white cards), so the work is about structure, not a new look.",
              },
              {
                key: "A partner team",
                val: "Agreements between agencies belong to the other module team. When our research touched them, we flagged it instead of designing it.",
              },
              {
                key: "One or two people per role",
                val: "Some findings came from a single interview, so every insight had to show how strong its evidence was.",
              },
              {
                key: "Don’t replace their systems",
                val: "Agencies’ accounting systems are set by law or by the level above them. Treasora fills the gaps between systems instead of becoming a new one.",
              },
            ]}
          />
        </Section>

        <Section id="research" num="03" name="Research">
          <Heading>Different tools, same skeleton.</Heading>
          <Prose>
            <p>
              We went from desktop research to hi-fi screens in eight steps.
              Every insight and feature is traced back to the interviews it
              came from.
            </p>
          </Prose>
          <Process
            phases={[
              {
                phase: "Discover",
                steps: [
                  {
                    name: "Desktop research",
                    out: "Competitor analysis, a market assessment of two new markets, and how grants and contracts work at federal, state and county levels.",
                  },
                  {
                    name: "11 interviews",
                    out: "People who build budgets, apply for grants and give them out, plus the designer of the system Treasora was modeled on.",
                  },
                ],
              },
              {
                phase: "Synthesize",
                steps: [
                  {
                    name: "Interpretation sessions",
                    out: "Each interview became a workflow column, with notes tagged by who, tools, pain points and workarounds.",
                  },
                  {
                    name: "Workflow mapping",
                    out: "9 workflows laid side by side to find the shared steps.",
                  },
                ],
              },
              {
                phase: "Define",
                steps: [
                  {
                    name: "Affinity diagram and feature brainstorm",
                    out: "3 rounds of sorting: by role, by theme, then into features.",
                  },
                  {
                    name: "One workflow and a priority list",
                    out: "7 modules, and features ranked P0 to P2, each tied to the interviews behind it.",
                  },
                ],
              },
              {
                phase: "Design",
                steps: [
                  { name: "Information architecture", out: "One Home, one page per grant." },
                  { name: "Hi-fi screens", out: "28 screens for the applicant side." },
                ],
              },
            ]}
          />
          <Prose>
            <p>
              We ran <strong>11 semi-structured interviews</strong> at a federal
              health agency, a county budget office, a state green bank, a state
              justice grants office, an environmental nonprofit and more. When
              sorting, I marked which findings came from only one person, so the
              team knew how much weight each one could carry.
            </p>
          </Prose>
          <Insights
            items={[
              <><strong>Everyone waits on the number above them.</strong> 5 of the first 6 interviews said work stalls until the level above confirms the amount. → Home’s Needs Attention</>,
              <><strong>Data lives between tools.</strong> Excel, state portals and grant software don’t connect, so people print, highlight, scan and retype. → Decision 2</>,
              <><strong>The budget decides whether to apply.</strong> Applicants work out the money first, because they carry the financial risk. → Decision 3</>,
              <><strong>Mistakes happen before submitting.</strong> One system designer estimated about 40% of filings have errors. → Checks before submit, dropdowns instead of free text</>,
              <><strong>Approvals leave no trail.</strong> A budget change can pass through 5 levels of review, mostly over email. → Activity and change history on every grant</>,
              <><strong>The skeleton is shared.</strong> Across agencies we found the same 7 data types, 5 roles, 9 transaction states and 5 checks. → Decision 1</>,
            ]}
          />
        </Section>

        <Section id="decisions" num="04" name="Design decisions">
          <Heading>Three decisions that turned research into structure.</Heading>

          <Decision num="1" title="One configurable workflow, not one product per market.">
            <Feature level={4} title="Problem">
              PFF needed new markets, and the easy move was to{" "}
              <strong>pick one vertical</strong>, like transportation or clean
              energy, and tailor Treasora to it. We explored transportation
              early on. But a tailored product would have to be rebuilt for
              every new kind of agency.
            </Feature>
            <Feature level={4} title="Solution">
              A <strong>fixed skeleton with settings on top</strong>. Every
              agency shares the same data types, roles, states and checks, and
              changes only its rules and dropdown options. I merged our 9
              workflow stages into <strong>7 modules</strong> plus a shared
              platform layer, and owned 4 of them.
            </Feature>
            <Rows
              keyLabel="Module"
              valLabel="Owner"
              items={[
                { key: "M0 Setup", val: <strong>Me</strong> },
                { key: "M1 Plan the money", val: <strong>Me</strong> },
                { key: "M2 Request and review", val: <strong>Me</strong> },
                { key: "M3 Award and fund", val: "Team" },
                { key: "M4 Pay", val: "Team" },
                { key: "M5 Manage the active grant", val: "Team" },
                { key: "M6 Close out and audit", val: <strong>Me</strong> },
              ]}
            />
            <Feature level={4} title="Impact">
              One product can serve a state, a county or a nonprofit{" "}
              <strong>without a separate version for each</strong>, and it fits
              Treasora’s existing build, where the shared front and back stay
              and the middle can change.
            </Feature>
          </Decision>

          <Decision num="2" title="One page per grant.">
            <Feature level={4} title="Problem">
              People’s biggest pain was that <strong>a grant’s data is spread
              across tools</strong>. The obvious navigation, with Budget,
              Reports, Documents and Inbox each at the top level, would copy
              that same split into Treasora. Applicants think in{" "}
              <strong>“this grant”</strong>, not “the reports feature”.
            </Feature>
            <Feature level={4} title="Solution">
              <strong>Home is the only top-level entry</strong>, opening on
              everything that needs attention. Everything about a grant lives
              in tabs on its own page, grouped by the kind of work: day to day,
              with the funder, at the end, and links and history. When a
              revision dropped the Budget Plan entry, I added it back under
              Budget and Sheets and Create New.
            </Feature>
            <IAMap
              root="Home"
              rootNote="Opens on Needs Attention"
              areas={[
                { name: "Find Funding", note: "Drafted, scope still open", open: true },
                {
                  name: "Pending Grants",
                  groups: [{ items: ["Application info", "Requirements", "Eligibility", "Documents", "Budget", "Status", "Activity"] }],
                },
                {
                  name: "Active Grants",
                  groups: [
                    { label: "Day to day", items: ["Overview", "Grant inbox", "Budget and sheets", "Documents"] },
                    { label: "With the funder", items: ["Reports", "Payments", "Changes"] },
                    { label: "At the end", items: ["Closeout"] },
                    { label: "Links and history", items: ["Funded projects", "Activity"] },
                  ],
                },
                { name: "Finished Grants", groups: [{ items: ["Full record", "Final report", "Documents archive"] }] },
                { name: "Projects", note: "One project, many funding sources" },
                { name: "Reports", note: "Across all grants" },
                { name: "Settings", note: "Organization and shared lists" },
              ]}
            />
            <Feature level={4} title="Impact">
              A grant’s budget, reports, payments and conversations are{" "}
              <strong>one click from each other</strong> instead of in
              different tools, and every funder comment, change and approval
              stays <strong>on record with the grant</strong>.
            </Feature>
          </Decision>

          <Decision num="3" title="Grants split by stage, with eligibility before the budget.">
            <Feature level={4} title="Problem">
              One big grants table with a status filter was simpler, but{" "}
              <strong>each stage needs different tools</strong>: an
              application needs requirements and a budget, a live grant needs
              reports and payments. And applicants told us they decide whether
              to apply <strong>only after checking they qualify and the money
              works</strong>.
            </Feature>
            <Feature level={4} title="Solution">
              Pending, Active and Finished each get{" "}
              <strong>their own table and their own tabs</strong>. On a pending
              grant, <strong>Eligibility comes before Documents and
              Budget</strong>, showing each of the funder’s rules, whether the
              organization meets it, and how to fix the ones it doesn’t.
            </Feature>
            <MediaFrame
              src="/treasora/eligibility.png"
              label="Pending grant Eligibility tab: a table of the funder's program rules, each marked Met or Not yet, and steps to resolve the unmet local cost match"
              caption="Eligibility comes first: 5 of 6 rules met, and what to do about the one that isn’t."
            />
            <Feature level={4} title="Impact">
              Applicants find out they don’t qualify{" "}
              <strong>before spending hours on a budget</strong>, and each table
              shows only what matters at that stage.
            </Feature>
          </Decision>
        </Section>

        <Section id="design" num="05" name="Final design">
          <Heading>From application to closeout, one grant at a time.</Heading>
          <Prose>
            <p>
              28 hi-fi screens cover <strong>every applicant feature</strong> in
              the fall deliverable, from finding funding to closing a grant out.
              Each screen is mapped to the parts of the information architecture
              and the features it covers.
            </p>
          </Prose>
          <FlowShowcase
            desktop
            title="The life of a grant"
            intro={
              <>
                Following one organization’s grants through Treasora, from
                what needs attention today to the final report.
              </>
            }
            screens={[
              { src: "/treasora/home.png", name: "Home", alt: "Home: Needs Attention table with reports due, returned budget lines, missing documents, approvals and mentions across all grants, plus Create New and Next 30 Days", note: "Everything due, returned or waiting on you across all grants, in one list. It replaces a separate inbox." },
              { src: "/treasora/pending.png", name: "Pending grants", alt: "Pending Grants table with four applications, their funder, request, deadline, stage and next step", note: "Applications not yet awarded, each with its stage and the next step to take." },
              { src: "/treasora/status.png", name: "Returned for revision", alt: "Pending grant Status tab: a submission timeline at Returned for revision, and funder comments tied to budget lines with Revise line buttons", note: "Where the application is, without emailing the funder. Comments are tied to the exact budget line and stay on record." },
              { src: "/treasora/active-overview.png", name: "Active grant", alt: "Active grant Overview: award, received, spent and remaining totals, spending by category, needs attention and key dates", note: "One page per grant: money in and out, what needs attention, and key dates, with every other task one tab away." },
              { src: "/treasora/closeout.png", name: "Closeout", alt: "Closeout tab: a checklist from final billing to funder sign-off, outstanding invoices, and a final report assembled from deliverables", note: "A checklist to sign-off, with the final report assembled from what was tracked during the grant." },
            ]}
          />
        </Section>

        <Section id="next" num="06" name="Next steps">
          <Heading>Spring: test the structure, then design the funder side.</Heading>
          <Prose>
            <p>
              The screens haven’t been tested yet. In Spring 2027 we’ll{" "}
              <strong>finish the remaining screens</strong>, draft the{" "}
              <strong>funder side</strong> on the same grant page with review
              and approval actions added, and{" "}
              <strong>ask applicants to walk through key tasks</strong>, like
              submitting a quarterly report or requesting a budget change.
            </p>
            <p>
              We also left open questions for PFF, the biggest being{" "}
              <strong>whether applying for grants is in scope at all</strong>,
              or whether Treasora starts once a grant is awarded.
            </p>
          </Prose>
        </Section>

        <Section id="reflection" num="07" name="Reflection">
          <Prose>
            <p>
              [Draft for Tim to confirm] I came in knowing nothing about
              government finance. What got me up to speed was{" "}
              <strong>walking through every interviewee’s workflow again</strong>{" "}
              and keeping a glossary, and{" "}
              <strong>tracing every insight and feature back to who said
              it</strong>, so the team knew which ideas rested on one person.
            </p>
            <p>
              What I’d do differently: <strong>confirm scope with the client
              earlier</strong>. We designed the application flow before knowing
              whether PFF wants it.
            </p>
          </Prose>
        </Section>

        <NextProject meta="Next project" name="Blossom" href="/blossom" />
      </main>
      <Footer />
    </>
  );
}
