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
  MediaFrame,
  Callout,
  Rows,
  Insights,
  Feature,
  NextProject,
  Impact,
} from "@/components/case/Case";
import { CaseNav } from "@/components/case/CaseNav";

const sections = [
  { id: "context", label: "Context" },
  { id: "research", label: "What we learned" },
  { id: "navigation", label: "Decision 1" },
  { id: "dashboard", label: "Decision 2" },
  { id: "onboarding", label: "Decision 3" },
  { id: "not-built", label: "Not built" },
  { id: "validation", label: "Validation" },
  { id: "reflection", label: "Reflection" },
];

export const metadata: Metadata = {
  title: "Spendifique — Case Study · Tim Tang",
  description:
    "Redesigning navigation, the dashboard, and onboarding of an expense-management MVP so founders without accounting training know what to do next.",
};

export default function Spendifique() {
  return (
    <>
      <MenuBar />
      <CaseNav items={sections} />
      <main id="main" tabIndex={-1} className={caseStyles.page}>
        <CaseHeader
          category="Fintech · Product Design · Shipped"
          title="Spendifique"
          subtitle="Helping founders understand their money without an accounting degree. Early users could see their numbers but didn’t know what to do with them, so I redesigned navigation, the dashboard, and onboarding around one question: what does a non-expert need to decide next?"
          meta={[
            { label: "Role", value: "Product Designer" },
            { label: "Timeline", value: "2 months · 2025" },
            { label: "Team", value: "Designer (me), researcher, engineer, CEO" },
            { label: "Client", value: "Fingarde" },
          ]}
        />

        <Impact
          items={[
            { value: "Shipped", label: "Redesign launched to production" },
            { value: "3", label: "Core areas redesigned: navigation, dashboard and onboarding" },
            { value: "5", label: "Founder interviews behind every decision" },
            { value: "3.5× faster", label: "Prototyping: 1 week down to 2 days with Lovable and ChatGPT" },
          ]}
          note="No usability study before launch, so there are no measured outcomes yet. See Validation for what I’d track."
        />

        <MediaFrame
          src="/spendifique/hero.jpg"
          label="Redesigned Spendifique analytics dashboard with summary cards, expense categories, and Financial Signals"
          caption="The shipped dashboard: key numbers first, then plain-language signals, then charts."
          bleed
        />

        <Section id="tldr" num="00" name="TL;DR">
          <Rows
            keyLabel="Decision"
            valLabel="What changed"
            items={[
              {
                key: "Organize navigation by what people do most",
                val: "Daily actions on top, setup tools grouped below, and an Add Expense button on every screen.",
              },
              {
                key: "Explain the numbers, not just chart them",
                val: "Summary cards and Financial Signals that say what changed and why.",
              },
              {
                key: "Ask for less during onboarding",
                val: "Four required steps, everything else optional, customization held for later.",
              },
              {
                key: "Chose not to build",
                val: "An in-app founder community, despite user and client interest.",
              },
            ]}
          />
        </Section>

        <Section id="context" num="01" name="Context">
          <Heading>
            Founders make financial decisions every day. Their tools were built
            for accountants.
          </Heading>
          <Prose>
            <p>
              Spendifique is an expense-management MVP by Fingarde. When I
              joined, it had a working product and early beta users, but{" "}
              <strong>no UX research behind it</strong>. Product decisions came from the team’s CPA
              expertise.
            </p>
            <p>
              Our job was to find{" "}
              <strong>where non-experts got stuck</strong> before the public
              launch, and fix the parts of the product they touched most.
            </p>
          </Prose>
        </Section>

        <Section id="research" num="02" name="What we learned">
          <Heading>Plenty of data, very little guidance.</Heading>
          <Prose>
            <p>
              We interviewed <strong>5 founders</strong> and reviewed tools like
              Expensify, Brex, and Xero. The same pattern showed up in both.
            </p>
          </Prose>
          <Callout label="Founder interview">
            “There’s a lot of data, but I don’t know what I’m supposed to do
            with it.”
          </Callout>
          <Callout label="Founder interview" plain>
            “There were so many options on the screen. I wasn’t sure where to
            start.”
          </Callout>
          <Prose>
            <p>Competitors shared four gaps:</p>
          </Prose>
          <Insights
            items={[
              "Dashboards designed for finance professionals.",
              "Feature-heavy workflows that add cognitive load.",
              "Data without interpretation or next steps.",
              "A high onboarding barrier for first-time users.",
            ]}
          />
          <MediaFrame
            src="/spendifique/research-original-dashboard.jpg"
            label="The original Spendifique dashboard: a pie chart and two trend charts with no interpretation"
            caption="Before: the original dashboard opened on charts with no explanation."
          />
        </Section>

        <Section id="navigation" num="03" name="Decision 1">
          <Heading>Organize navigation by what people do most.</Heading>
          <Feature title="Problem">
            <p>
              The sidebar was grouped by system structure, so users had to scan
              a long list to find the few things they used daily.
            </p>
          </Feature>
          <Callout label="Founder interview" plain>
            “I only use a few of these sections regularly. The rest just make it
            feel overwhelming.”
          </Callout>
          <Feature title="What I did">
            <p>
              I reordered the sidebar by frequency. Expenses and Analytics sit
              at the top. Operations and Configuration are grouped and pushed
              down.
            </p>
            <p>
              A persistent <strong>Add Expense</strong> button is available from
              every major screen, with upload, manual entry, and email
              forwarding in one menu. Required fields are minimal, and details
              expand only when needed.
            </p>
          </Feature>
          <MediaFrame
            src="/spendifique/nav-before-after.jpg"
            label="Sidebar before and after: system-based list versus behavior-based groups"
            caption="Before (left) and after (right): grouped by how often people use each area."
          />
          <Feature title="Why">
            <p>
              Logging is the habit the whole product depends on, and it was the
              step people put off.
            </p>
          </Feature>
          <Callout label="Founder interview" plain>
            “Sometimes I postpone logging expenses because it feels like too
            many steps.”
          </Callout>
          <MediaFrame
            src="/spendifique/add-expense.jpg"
            label="Add Expense button and its menu: upload, manual entry, or copy forwarding email"
            caption="One entry point, three ways to log."
            narrow
          />
        </Section>

        <Section id="dashboard" num="04" name="Decision 2">
          <Heading>Explain the numbers, not just chart them.</Heading>
          <Feature title="Problem">
            <p>
              The original dashboard opened on a pie chart and two trend graphs.
              Users could read them but couldn’t tell if the numbers were good
              or bad.
            </p>
          </Feature>
          <Callout label="Founder interview" plain>
            “I can see the numbers, but I’m not always sure what they mean for
            my business.”
          </Callout>
          <Feature title="What I did">
            <p>
              I moved four decision-critical numbers to the top as summary
              cards. Below them, I added <strong>Financial Signals</strong>:
              short cards that say what changed and why, such as “Marketing
              expenses increased by 18% this month, driven by the campaign
              launch on Feb 5.” The charts stay, but lower on the page.
            </p>
          </Feature>
          <MediaFrame
            src="/spendifique/dashboard-before-after.jpg"
            label="Dashboard before and after: charts only versus summary cards and Financial Signals"
            caption="Before (left) and after (right)."
            bleed
          />
          <Callout label="Founder interview" plain>
            “I don’t read the whole report… I just need a quick snapshot.”
          </Callout>
          <MediaFrame
            src="/spendifique/financial-signals.jpg"
            label="Financial Signals: Spending Alert, Cash Flow Warning, and Recurring Expense Insight cards"
            caption="Each signal pairs a change with its likely cause."
          />
        </Section>

        <Section id="onboarding" num="05" name="Decision 3">
          <Heading>Ask for less during onboarding.</Heading>
          <Feature title="Problem">
            <p>
              Early users were overwhelmed by setup. The team wanted to add
              customization questions (role, industry, input habits) to tailor
              the product.
            </p>
          </Feature>
          <Feature title="Trade-off">
            <p>
              Customization would make the product feel more personal, but it
              adds questions before users see any value. I recommended shipping
              clear defaults first and holding customization for later.
            </p>
          </Feature>
          <Feature title="What I did">
            <p>
              I split setup into two layers. Required configuration has a
              progress bar and only four steps. Optional features sit in a
              second layer, and anything skipped comes back later as a small
              prompt in the corner, not a blocker.
            </p>
          </Feature>
          <MediaFrame
            src="/spendifique/setup-required.jpg"
            label="Setup guide with four required steps and a progress bar"
            caption="Layer 1: four required steps with visible progress."
          />
          <MediaFrame
            src="/spendifique/setup-optional.jpg"
            label="Optional setup features and the reminder that appears after skipping them"
            caption="Layer 2: optional features, with a quiet reminder if skipped."
          />
        </Section>

        <Section id="not-built" num="06" name="What we chose not to build">
          <Heading>A founder community, for now.</Heading>
          <Prose>
            <p>
              Users were interested in learning from other founders, and the
              client liked the idea of an in-app community where owners could
              create profiles, share opinions, and learn from peers.
            </p>
          </Prose>
          <Callout label="Founder interview" plain>
            “Sometimes I just wish I knew how other founders handle this. It
            feels like I’m figuring out everything alone.”
          </Callout>
          <Prose>
            <p>
              <strong>We didn’t build it for this release.</strong> It was too large for the
              scope we had, and sharing financial information between businesses
              raises privacy risks we couldn’t design around in time.
            </p>
          </Prose>
          <MediaFrame
            src="/spendifique/community-concept.jpg"
            label="Explored concept: an industry community page for café and bakery owners"
            caption="Explored, not shipped."
          />
        </Section>

        <Section id="validation" num="07" name="Validation">
          <Heading>Shipped, not yet measured.</Heading>
          <Prose>
            <p>
              <strong>The redesign shipped to Spendifique’s users.</strong> We didn’t run a
              formal usability study before launch, so I can’t claim measured
              results yet. Here is how I’d judge whether each decision worked:
            </p>
          </Prose>
          <Rows
            keyLabel="Decision"
            valLabel="What I’d track"
            items={[
              {
                key: "Navigation: less friction in daily logging",
                val: "Time to log an expense, weekly logging frequency, 30-day retention.",
              },
              {
                key: "Dashboard: better interpretation",
                val: "Whether users can explain a signal correctly, and what they do after reading one.",
              },
              {
                key: "Onboarding: faster activation",
                val: "Completion rate, time to first expense, drop-off by step.",
              },
            ]}
          />
        </Section>

        <Section id="reflection" num="08" name="Reflection">
          <Lead>
            The hardest part wasn’t the screens, it was saying no. Customization
            and a founder community were both good ideas, and holding them back
            only worked because I could point to what founders told us: fewer
            steps before they see value. Next time I’d set up measurement
            before launch, so “shipped” comes with a number.
          </Lead>
        </Section>

        <NextProject
          meta="Next project"
          name="Dented Puck"
          href="/dented-puck"
        />
      </main>
      <Footer />
    </>
  );
}
