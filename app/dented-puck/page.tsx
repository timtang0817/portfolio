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
  Metrics,
  Callout,
  Rows,
  Insights,
  Feature,
  NextProject,
} from "@/components/case/Case";
import { CaseNav } from "@/components/case/CaseNav";

// Text in [brackets] is a placeholder for Tim to fill in.
const sections = [
  { id: "context", label: "Context" },
  { id: "problem", label: "Problem" },
  { id: "research", label: "What we learned" },
  { id: "accessibility", label: "Decision 1" },
  { id: "communication", label: "Decision 2" },
  { id: "community", label: "Decision 3" },
  { id: "impact", label: "Impact" },
  { id: "reflection", label: "Reflection" },
];

export const metadata: Metadata = {
  title: "Dented Puck — Case Study · Tim Tang",
  description:
    "Designing a 0-to-1, accessibility-first team app for a hockey community of visually impaired players: 6 flows and 80+ screens annotated for screen readers.",
};

export default function DentedPuck() {
  return (
    <>
      <Nav />
      <CaseNav items={sections} />
      <main className={caseStyles.page}>
        <CaseHeader
          tag="Case Study"
          category="Mobile app · Accessibility · 0 to 1"
          title="Dented Puck"
          subtitle="A team app built for hockey players who are visually impaired. Teams were running on group chats and scattered tools that weren’t made for screen readers, so we designed one accessible place to manage teams, plan events and stay in touch."
          meta={[
            { label: "Role", value: "UX Designer" },
            { label: "Timeline", value: "Sep 2026 – Present" },
            { label: "Team", value: "2 PMs, 3 designers (incl. me), 10 engineers" },
            { label: "Status", value: "[Launched / launching on …]" },
          ]}
        />

        <MediaFrame
          src="/dented-puck/hero.png"
          label="Home, Event Details and team chat screens in the high-contrast black and yellow app"
          caption="Home, an event, and team chat: high contrast, large targets, one clear action per screen."
          bleed
        />

        <Section id="tldr" num="00" name="TL;DR">
          <Rows
            keyLabel="Question"
            valLabel="Answer"
            items={[
              {
                key: "Problem",
                val: "Sports team apps aren’t built for players who are visually impaired, and Dented Puck’s communication was spread across many channels.",
              },
              {
                key: "What we built",
                val: "An accessibility-first app for managing teams, chatting with coaches, RSVPing to events and finding teams nearby.",
              },
              {
                key: "My part",
                val: "Designed flows and screens, and annotated all 80+ screens with screen reader tags and reading order that engineers built from directly.",
              },
              {
                key: "Result",
                val: "Supports 200 active players at launch. [Add one more result]",
              },
            ]}
          />
        </Section>

        <Section id="context" num="01" name="Context">
          <Heading>A hockey community that had outgrown its group chats.</Heading>
          <Prose>
            <p>
              The Dented Puck Foundation runs hockey for players who are
              visually impaired. [One or two sentences more: how many teams,
              where, who plays.]
            </p>
            <p>
              As the community grew, coaches and players were coordinating
              across many tools, none of which worked well with screen readers.
              We were asked to design an app from scratch that brings it all
              together.
            </p>
          </Prose>
          <Insights
            items={["Accessibility", "Communication", "Community engagement"]}
          />
        </Section>

        <Section id="problem" num="02" name="Problem">
          <Heading>Existing sports apps leave these players out.</Heading>
          <Insights
            items={[
              "The community needs one accessible place to manage teams, coordinate activities and talk with players.",
              "Other sports management apps aren’t designed for the accessibility needs of athletes who are visually impaired.",
              "Communication is split across many channels. As Dented Puck grows, that makes it harder to keep the community connected.",
            ]}
          />
        </Section>

        <Section id="research" num="03" name="What we learned">
          <Heading>[One-line takeaway from research]</Heading>
          <Prose>
            <p>
              [How you learned about players’ needs: who you talked to (players,
              coaches, families), how many, and what methods you used.]
            </p>
          </Prose>
          <Callout label="Player or coach">
            [A real quote that shows the problem in their words.]
          </Callout>
          <Callout label="Player or coach">
            [A second quote, ideally about screen readers or communication.]
          </Callout>
        </Section>

        <Section id="accessibility" num="04" name="Decision 1">
          <Heading>Design accessibility in from the first screen.</Heading>
          <Feature title="Problem">
            <p>
              Players rely on screen readers and larger text. Most apps treat
              that as an afterthought, so content gets read in the wrong order
              or buttons are too small to find.
            </p>
          </Feature>
          <Feature title="What I did">
            <p>
              We designed a high-contrast color palette, generous touch
              targets and a clear focus order, and the app supports native
              settings like screen readers and font scaling.
            </p>
            <p>
              I annotated <strong>all 80+ screens</strong> with screen reader
              tags and reading order. Engineers built directly from those
              annotations, and they became the basis for screen reader testing.
            </p>
          </Feature>
          <MediaFrame
            src="/dented-puck/annotation.png"
            label="Find a team screen annotated with numbered reading order, screen reader labels and roles, and live region announcements for iOS and Android"
            caption="Find a team, annotated: reading order, label and role for each element, and how the result count is announced on iOS and Android."
          />
          <Feature title="Why">
            <p>
              [Why annotating every screen mattered, for example what went wrong
              before, or what engineers said about it.]
            </p>
          </Feature>
        </Section>

        <Section id="communication" num="05" name="Decision 2">
          <Heading>Put team communication in one place.</Heading>
          <Feature title="Problem">
            <p>
              Messages, schedules and announcements were spread across
              different channels, so players could miss what mattered.
            </p>
          </Feature>
          <Feature title="What we did">
            <p>
              We added chat between coaches and players, event RSVPs (Going,
              Maybe, Can’t go), and announcements from coaches and staff.
            </p>
          </Feature>
          <MediaFrame
            src="/dented-puck/communication.png"
            label="Team chat channel with a coach message, and an event RSVP set to Going with a note from the coach"
            caption="Team chat with coach badges, and RSVP with a note from the coach in the same place."
            narrow
          />
          <Feature title="Trade-off">
            <p>
              [Something you chose not to do here, and why.]
            </p>
          </Feature>
        </Section>

        <Section id="community" num="06" name="Decision 3">
          <Heading>Let people find teams and events beyond their own.</Heading>
          <Feature title="What we did">
            <p>
              Anyone can follow teams they’re interested in and discover teams
              and events near them, so the community can grow beyond people
              who already know each other.
            </p>
          </Feature>
          <MediaFrame
            src="/dented-puck/community.png"
            label="Discover tab with upcoming events and teams nearby, and the Find a team list"
            caption="Discover events and teams nearby, or search for a team by name or city."
            narrow
          />
        </Section>

        <Section id="impact" num="07" name="Impact">
          <Heading>[One-line summary of impact]</Heading>
          <Metrics
            items={[
              { value: "200", label: "active players supported at launch" },
              { value: "80+", label: "screens annotated for screen readers across 6 flows" },
              { value: "4+", label: "sprints refining flows from client feedback" },
              { value: "[XX]", label: "teams supported, and growing" },
            ]}
          />
        </Section>

        <Section id="reflection" num="08" name="Reflection">
          <Lead>
            [Reflection placeholder: 2–3 sentences on what designing for screen
            reader users taught you, for example something you assumed that
            testing proved wrong.]
          </Lead>
        </Section>

        <NextProject meta="Next project" name="Spendifique" href="/spendifique" />
      </main>
      <Footer />
    </>
  );
}
