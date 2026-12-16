import type { Metadata } from "next";
import { MenuBar } from "@/components/desktop/MenuBar";
import { Footer } from "@/components/Footer";
import {
  CaseHeader,
  Section,
  Heading,
  Prose,
  MediaFrame,
  Cards,
  Feature,
  NextProject,
  Impact,
  Decision,
  IAMap,
  Process,
} from "@/components/case/Case";
import {
  MoneyFlow,
  Tiers,
  IconCards,
  PhaseGrid,
  PainCards,
  ModuleMerge,
  NavCompare,
  Lifecycle,
  Spotlights,
  Timeline,
  PullQuote,
  Carousel,
} from "@/components/case/Visuals";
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
          note="The IA went into PFF’s Fall 2026 deliverable. Prototyping, testing and the funder side continue in Spring 2027."
        />

        <MediaFrame
          src="/treasora/hero.png"
          label="Treasora Home with a Needs Attention list across all grants, and an active grant page with award, spending and key dates"
          caption="Home shows everything waiting on you across every grant. Each grant gets one page with everything about it."
          bleed
        />

        <Section id="tldr" num="00" name="TL;DR">
          <Cards
            items={[
              {
                title: "Problem",
                body: "Treasora was built for federal agencies. PFF wanted to know whether states, counties and nonprofits work the same way, and what the product would need to become to serve them all.",
              },
              {
                title: "What we found",
                body: "Every agency uses different tools, but the way money moves is almost the same. The differences are in the rules, not the steps.",
              },
              {
                title: "My part",
                body: "I ran research with the team, merged the workflow into 7 modules and owned 4 of them, then designed the information architecture and 28 hi-fi screens for the side that applies for and manages grants.",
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
          <MoneyFlow
            nodes={[
              { name: "Federal agencies", note: "Budget, contracts and agreements with other agencies", tag: "Treasora today", current: true },
              { name: "States", note: "Receive federal money and pass it on as grants", tag: "New market" },
              { name: "Counties", note: "Apply for grants and run local budgets", tag: "New market" },
              { name: "Nonprofits and universities", note: "Apply for, spend and report on restricted money", tag: "New market" },
            ]}
            caption="Restricted money passes down from federal agencies through states and counties to nonprofits. PFF wanted Treasora to work at every step, not just the first."
          />
          <Tiers
            title="Where we recommended PFF expand first"
            tiers={[
              { level: "High priority", strength: 3, items: ["Federal health agency", "Local government grants office", "Local government budget office"] },
              { level: "Medium–high", strength: 2, items: ["State grant-making agency", "State clean-energy grants manager", "Higher education"] },
              { level: "Low–medium", strength: 1, items: ["Grant-making nonprofits"] },
            ]}
          />
        </Section>

        <Section id="constraints" num="02" name="Constraints">
          <Heading>Five constraints shaped the work.</Heading>
          <IconCards
            items={[
              { icon: "clock", title: "About 10 weeks, two phases", body: "Fall ends at IA and hi-fi drafts. Usability testing is planned for spring." },
              { icon: "palette", title: "An existing design system", body: "Screens follow the previous team’s style (navy, Public Sans, white cards). The work is structure, not a new look." },
              { icon: "users", title: "A partner team", body: "Agreements between agencies belong to another module team. We flagged them instead of designing them." },
              { icon: "scale", title: "One or two people per role", body: "Some findings came from a single interview, so every insight shows how strong its evidence is." },
              { icon: "plug", title: "Don’t replace their systems", body: "Accounting systems are set by law or by the level above. Treasora fills the gaps between them." },
            ]}
          />
        </Section>

        <Section id="research" num="03" name="Research">
          <Heading>Different tools, same skeleton.</Heading>
          <Prose>
            <p>
              We interviewed <strong>11 people</strong> across the three places
              money passes through: organizations that award it, organizations
              that receive it, and offices that manage internal budgets. They
              came from federal (3), state (3), county (2), nonprofit (2) and
              higher education (1).
            </p>
          </Prose>
          <Process
            steps={[
              {
                name: "Exploratory interviews",
                out: "11 interviews across federal, state, county, nonprofit and higher education.",
              },
              {
                name: "Individual workflows",
                out: "Each interview mapped step by step: tools, handoffs, pain points.",
              },
              {
                name: "Interpretation sessions",
                out: "Team reviews of each workflow to fill gaps and record insights.",
              },
              {
                name: "General workflow",
                out: "All workflows combined into 9 shared phases, split into the side that gives money and the side that receives it.",
              },
              {
                name: "Pain points",
                out: "Two rounds of sorting into recurring pain-point themes.",
              },
            ]}
            note="Desktop research supplemented every stage"
          />
          <Carousel
            title="The full synthesis board in FigJam"
            slides={[
              { src: "/treasora/workflow.jpg", label: "Individual workflows", alt: "One interview's workflow on a FigJam board: step headers, each with a long pink note", caption: "One interview, rebuilt step by step: what happens, who, which tools, what's next, pain points, workarounds and open questions." },
              { src: "/treasora/fj-1-phases.jpg", label: "9 phases", alt: "FigJam board with every participant's pink notes grouped under the 9 shared phases", caption: "Step 1. Every participant's steps placed under the 9 shared phases, with extra context pulled from the interpretation sessions." },
              { src: "/treasora/fj-2-break-down.jpg", label: "Break it down", alt: "FigJam board where each pink note is split into single, color-coded sticky notes", caption: "Step 2. Each note broken into one point per sticky, color-coded by type: who, tools, pain points, workarounds and more." },
              { src: "/treasora/fj-3-sort.jpg", label: "Sort", alt: "FigJam board with color-coded sticky notes sorted into clusters for each phase", caption: "Step 3. Two rounds of sorting inside each phase, from clusters to themes, with each insight tied to a feature idea." },
              { src: "/treasora/fj-4-mini-ia.jpg", label: "Mini IAs", alt: "FigJam board with a small information architecture drafted for each phase", caption: "Step 4. A small IA for each phase, built from its features." },
              { src: "/treasora/fj-5-one-ia.jpg", label: "One IA", alt: "FigJam board consolidating the phase IAs into one module-by-module information architecture", caption: "Step 5. The mini IAs consolidated into one IA, module by module, as a team." },
            ]}
          />
          <Prose>
            <p>
              Terms differed across organizations, but{" "}
              <strong>the same 9 phases kept coming back</strong>, on both the
              side that gives money and the side that receives it.
            </p>
          </Prose>
          <PhaseGrid
            phases={[
              { name: "Setup", note: "Define the money" },
              { name: "Apply", note: "Ask for funds" },
              { name: "Budget", note: "Build the numbers" },
              { name: "Review", note: "Check and adjust" },
              { name: "Award", note: "Commit the money" },
              { name: "Pay", note: "Money moves" },
              { name: "Track", note: "Monitor spending" },
              { name: "Modify", note: "Adjust mid-stream" },
              { name: "Close", note: "Report and close out" },
            ]}
          />
          <Prose>
            <p>
              Sorting the notes inside each phase surfaced{" "}
              <strong>7 pain points that recur regardless of the organization
              type</strong>.
            </p>
          </Prose>
          <PainCards
            total={11}
            items={[
              { icon: "unlink", title: "Disconnected systems", count: 6, body: "Data is retyped at every handoff, so numbers never fully match across systems.", to: "One page per grant (Decision 2)" },
              { icon: "mail", title: "Work outside the system", count: 5, body: "Approvals, go/no-go calls and feedback live in email and on paper, so the reasoning is lost.", to: "Activity and change history on every grant" },
              { icon: "grid", title: "Shadow spreadsheets", count: 5, body: "No system shows the whole budget, so people keep trackers only they understand.", to: "Budget and sheets inside each grant" },
              { icon: "alert", title: "Errors caught late", count: 3, body: "Wrong codes and missing documents surface down the chain, so requests bounce back for days.", to: "Checks before submit, dropdowns instead of free text" },
              { icon: "eye", title: "Limited visibility", count: 4, body: "Once work is handed off, status is found by chasing people.", to: "Home’s Needs Attention and the Status tab" },
              { icon: "checklist", title: "Manual compliance", count: 4, body: "Eligibility and allowable costs are checked line by line from memory.", to: "Eligibility tab (Decision 3)" },
              { icon: "hourglass", title: "Timing and funding uncertainty", count: 4, body: "Guidance arrives late and awards come in below the request, so staff plan without reliable numbers.", to: "Budget before applying" },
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
            <ModuleMerge
              rows={[
                { phases: ["1 Setup"], module: "M0 Setup", mine: true },
                { phases: ["3 Budget"], module: "M1 Plan the money", mine: true },
                { phases: ["2 Apply", "4 Review"], module: "M2 Request and review", mine: true },
                { phases: ["5 Award"], module: "M3 Award and fund" },
                { phases: ["6 Pay"], module: "M4 Pay" },
                { phases: ["7 Track", "8 Modify"], module: "M5 Manage the active grant" },
                { phases: ["9 Close"], module: "M6 Close out and audit", mine: true },
              ]}
              caption="Phases that happen on the same screen merged into one module. I owned 4 of the 7."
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
            <NavCompare
              before={{ label: "Not this: by feature", caption: "Each feature at the top level. One grant’s budget, reports and messages end up in four places, just like today." }}
              after={{ label: "This: by grant", caption: "Home, then one page per grant. Everything about Grant A is one tab away." }}
            />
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
            <Lifecycle caption="A grant moves from pending to active to finished, and each stage gets its own table and tabs. A project can be funded by many grants, and a grant can fund many projects." />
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
          <MediaFrame
            src="/treasora/active-overview.png"
            label="Active grant Overview: award, received, spent and remaining totals, spending by category, needs attention and key dates"
            caption="One page per grant: money in and out, what needs attention, and key dates, with every other task one tab away."
            bleed
          />
          <Spotlights
            items={[
              { src: "/treasora/home.png", alt: "Home: Needs Attention table with reports due, returned budget lines, missing documents, approvals and mentions across all grants, plus Create New and Next 30 Days", kicker: "Home", title: "Everything waiting on you, across every grant.", body: "Reports due, returned budget lines, missing documents and approvals in one list. It replaces a separate inbox." },
              { src: "/treasora/pending.png", alt: "Pending Grants table with four applications, their funder, request, deadline, stage and next step", kicker: "Pending grants", title: "Each application shows its next step.", body: "Applications not yet awarded, with the funder, request, deadline and stage, so nothing stalls unnoticed." },
              { src: "/treasora/status.png", alt: "Pending grant Status tab: a submission timeline at Returned for revision, and funder comments tied to budget lines with Revise line buttons", kicker: "Returned for revision", title: "Feedback tied to the exact budget line.", body: "Where the application is, without emailing the funder. Comments stay on record with the grant." },
              { src: "/treasora/closeout.png", alt: "Closeout tab: a checklist from final billing to funder sign-off, outstanding invoices, and a final report assembled from deliverables", kicker: "Closeout", title: "The final report builds itself.", body: "A checklist to sign-off, with the final report assembled from what was tracked during the grant." },
            ]}
          />
        </Section>

        <Section id="next" num="06" name="Next steps">
          <Heading>Spring: test the structure, then design the funder side.</Heading>
          <Timeline
            items={[
              {
                when: "Fall 2026",
                status: "done",
                title: "Research to structure",
                points: ["11 interviews and 7 pain points", "One workflow in 7 modules", "Applicant-side IA, delivered to PFF", "28 hi-fi draft screens"],
              },
              {
                when: "Spring 2027",
                status: "next",
                title: "Test and extend",
                points: ["Finish the remaining screens", "Design the funder side on the same grant page", <>Ask applicants to walk through key tasks, like submitting a quarterly report</>, <>Settle with PFF <strong>whether applying for grants is in scope</strong></>],
              },
            ]}
          />
        </Section>

        <Section id="reflection" num="07" name="Reflection">
          <PullQuote>I came in knowing nothing about government finance.</PullQuote>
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
