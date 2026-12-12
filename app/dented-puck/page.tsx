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
  Rows,
  Insights,
  Feature,
  NextProject,
  Impact,
  FlowMap,
} from "@/components/case/Case";
import { CaseNav } from "@/components/case/CaseNav";

// Text in [brackets] is a placeholder for Tim to fill in.
const sections = [
  { id: "context", label: "Context" },
  { id: "research", label: "What we learned" },
  { id: "annotations", label: "Decision 1" },
  { id: "communication", label: "Decision 2" },
  { id: "motion", label: "Decision 3" },
  { id: "design", label: "Final design" },
  { id: "next", label: "Validation" },
  { id: "reflection", label: "Reflection" },
];

export const metadata: Metadata = {
  title: "Dented Puck — Case Study · Tim Tang",
  description:
    "Designing a 0-to-1, accessibility-first team app for a hockey community of visually impaired players: 6+ flows and 80+ screens annotated for screen readers.",
};

export default function DentedPuck() {
  return (
    <>
      <MenuBar />
      <CaseNav items={sections} />
      <main className={caseStyles.page}>
        <CaseHeader
          category="Mobile app · Accessibility · 0 to 1"
          title="Dented Puck"
          subtitle="A team app built for hockey players who are visually impaired. Teams were running on group chats and scattered tools that weren’t made for screen readers, so we designed one accessible place to manage teams, plan events and stay in touch."
          meta={[
            { label: "Role", value: "UX Designer" },
            { label: "Timeline", value: "Sep 2026 – Present" },
            { label: "Team", value: "2 PMs, 3 designers, 10 engineers" },
            { label: "Status", value: "Launching in April 2027" },
          ]}
        />

        <Impact
          items={[
            { value: "200+", label: "Players the app is built for" },
            { value: "80+", label: "Screens annotated for screen readers, built directly by engineers" },
            { value: "6+", label: "Flows designed from scratch" },
            { value: "19+", label: "Teams supported, and growing" },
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
                val: "I owned the registration, login and chat flows, set up the screen reader annotation system all 80+ screens follow, built the design system, and ran accessibility tests.",
              },
              {
                key: "Result",
                val: "Launching April 2027 for 200+ players across 19+ teams.",
              },
            ]}
          />
        </Section>

        <Section id="context" num="01" name="Context">
          <Heading>A growing sport running on tools that weren’t built for its players.</Heading>
          <Prose>
            <p>
              The Dented Puck Foundation is a nonprofit that grows and supports
              blind hockey. It works with about 15 active teams in the U.S. and
              a similar number in Canada. Teams range from 6 players to 20+
              players with 40+ volunteers, and players range from 12 to 65 years
              old, some fully blind, some with partial vision or color
              blindness.
            </p>
            <p>
              Teams were coordinating through TeamSnap, SportsEngine, email and
              personal messages, none of them built around screen readers.
              Players couldn’t reliably check schedules, get updates or reach
              staff on their own, and players without a local team had no way to
              find the wider community. The foundation asked for one
              accessibility-first app to run teams, communicate and discover
              events, for 300 to 500 users at launch and built to grow
              internationally.
            </p>
          </Prose>
          <Rows
            keyLabel="Constraint"
            valLabel="What it meant for the design"
            items={[
              {
                key: "Screen readers first",
                val: "Every screen had to work with VoiceOver and TalkBack and meet WCAG 2.2 AA, so layout followed reading order, not the other way round.",
              },
              {
                key: "18px minimum text",
                val: "Large type leaves little room on a phone screen, so every screen had to earn its content. No decorative images, no dense detail.",
              },
              {
                key: "10 engineers building from specs",
                val: "Features, design decisions and screen reader behavior had to be documented clearly and in the same structure every time, or they would be built differently.",
              },
              {
                key: "Users from 12 to 65",
                val: "Minors need a guardian, so registration had to handle an adult signing up for themselves or for a child, without making either path longer.",
              },
              {
                key: "Work with the tools they already use",
                val: "Accessibility meant fitting into each player’s own screen reader and text size settings. Braille support and audio descriptions were left as stretch goals.",
              },
            ]}
          />
        </Section>

        <Section id="research" num="02" name="What we learned">
          <Heading>The apps teams already used weren’t built for players who can’t see the screen.</Heading>
          <Prose>
            <p>
              We didn’t have time for formal research before design started, so
              we learned from three places. I mapped the sign-up, home, roster
              and schedule flows of <strong>TeamSnap</strong> and{" "}
              <strong>SportsEngine</strong> screen by screen and read through
              TeamSnap’s community requests. We studied how WhatsApp, Discord,
              Slack, Meetup and Luma handle chat, settings and text size, and
              worked from Apple’s VoiceOver guidelines, Google’s TalkBack
              labeling guide and the Helen Keller National Center’s writing on
              Braille users. And we talked informally with the client and with a
              player who is visually impaired. [What did they tell you? One line.]
            </p>
          </Prose>
          <Insights
            items={[
              "Key tasks hide behind pop-ups. RSVPing to practice meant several taps through modals and bottom sheets, which screen readers handle poorly.",
              "Calendars scroll sideways and buttons are small, so they’re hard to find by touch or with zoom.",
              "Urgent updates and team banter share one chat, with no way to mute one and keep the other.",
              "Nothing reflects blind hockey itself: IBSF vision classifications (a line-up can’t exceed 14 points of vision on the ice) or the sighted guides who support players.",
              "Braille input lives in the phone’s system settings (the VoiceOver rotor, the TalkBack keyboard), so the app has to work with it, not rebuild it.",
            ]}
          />
          <MediaFrame
            src="/dented-puck/lofi.png"
            label="Four low-fi wireframes: who the account is for, join or make a team, team channels, and a channel room"
            caption="Low-fi flows built from the audit: one sign-up for adults or a parent and child, join or start a team, and chat split into staff and team channels."
          />
        </Section>

        <Section id="annotations" num="03" name="Decision 1">
          <Heading>Every screen ships with a screen reader spec.</Heading>
          <Feature title="The choice">
            I annotated <strong>all 80+ screens</strong> with reading order,
            a label and role for each element, and how changes are announced
            on iOS and Android. Engineers built directly from these
            annotations, and they became the basis for screen reader testing.
          </Feature>
          <MediaFrame
            src="/dented-puck/annotation.png"
            label="Find a team screen annotated with numbered reading order, screen reader labels and roles, and live region announcements for iOS and Android"
            caption="Find a team, annotated: reading order, label and role for each element, and how the result count is announced on iOS and Android."
          />
          <Feature title="Instead of">
            Leaving screen reader behavior to each engineer and fixing it in QA.
          </Feature>
          <Feature title="Why">
            With 10 engineers building in parallel, anything not written down
            gets built 10 different ways. Reading order is invisible in a
            mockup, so it had to be a spec, in the same format on every screen.
          </Feature>
        </Section>

        <Section id="communication" num="04" name="Decision 2">
          <Heading>One place for the team, split by what matters.</Heading>
          <Feature title="The choice">
            Chat, event RSVPs and announcements live in one app, but
            announcements from coaches and staff have their own channel, apart
            from team chat. RSVP (Going, Maybe, Can’t go) sits right on the
            event, one tap, no pop-up.
          </Feature>
          <MediaFrame
            src="/dented-puck/communication.png"
            label="Team chat channel with a coach message, and an event RSVP set to Going with a note from the coach"
            caption="Team chat with coach badges, and RSVP with a note from the coach in the same place."
            narrow
          />
          <Feature title="Instead of">
            One big group chat, like the tools teams used before, or RSVP in a
            modal or bottom sheet, like TeamSnap.
          </Feature>
          <Feature title="Why">
            For a screen reader user, every message is read out in order. When
            practice changes are mixed with banter, the one message that matters
            is easy to miss. Pop-ups move focus away and back, which is where
            screen reader users lose their place.
          </Feature>
        </Section>

        <Section id="motion" num="05" name="Decision 3">
          <Heading>Motion only where it doesn’t move focus.</Heading>
          <Feature title="The disagreement">
            Engineers wanted to add richer animations. We pushed back: for
            screen reader users, motion that shifts content or focus can break
            reading order.
          </Feature>
          <Feature title="Where we landed">
            We kept only the animations that don’t change reading order, and
            dropped the rest. [Example: which animation stayed, which went?]
          </Feature>
        </Section>

        <Section id="design" num="06" name="Final design">
          <Heading>[Final design: interactive hi-fi flows]</Heading>
          <Prose>
            <p>
              The app is built around six flows for players, coaches and team
              staff. I owned registration, login and chat, highlighted below.
            </p>
          </Prose>
          <FlowMap
            lanes={[
              {
                name: "Registration",
                who: "Players, coaches, team staff",
                mine: true,
                steps: [
                  "Open an invite link or the app",
                  "Sign up with email and password",
                  "Verify email (link expires in 10 min)",
                  "Who is this account for? An adult, or a guardian and a minor",
                  "Profile and accessibility preferences",
                  "Find a team",
                ],
              },
              {
                name: "Login",
                who: "Returning users",
                mine: true,
                steps: [
                  "Log in with email and password",
                  "Stay signed in next time",
                  "Home",
                ],
                branches: [
                  {
                    label: "Forgot password",
                    steps: ["Reset link sent by email", "Set a new password"],
                  },
                ],
              },
              {
                name: "Find a team",
                who: "Players and coaches",
                steps: [
                  "Search teams nearby",
                  "Team page: Join or Follow",
                  "Request pending until a coach approves",
                  "On the roster: see events, RSVP",
                ],
                branches: [
                  {
                    label: "Follow",
                    steps: ["See the team’s public events and announcements on Home"],
                  },
                  {
                    label: "Create a team",
                    steps: [
                      "Team name, age group, location",
                      "Pending until an admin approves",
                      "Become the team’s coach",
                    ],
                  },
                  {
                    label: "Denied",
                    steps: ["See the reason", "Reapply when allowed"],
                  },
                ],
              },
              {
                name: "Home",
                who: "Everyone",
                steps: [
                  "Teams you joined and follow",
                  "Pick an event",
                  "Date, time, location and RSVP",
                ],
                branches: [
                  {
                    label: "Announcements",
                    steps: ["Pick an announcement", "Who posted it, when, and the full message"],
                  },
                ],
              },
              {
                name: "Chat",
                who: "Players, coaches, team staff",
                mine: true,
                steps: [
                  "Chat",
                  "Team group chat with players, coaches and staff",
                ],
                branches: [
                  {
                    label: "Direct",
                    steps: ["Contacts by team", "Chat with a coach or team staff"],
                  },
                ],
              },
              {
                name: "Profile and settings",
                who: "Everyone",
                steps: [
                  "Notifications and text size",
                  "Link a calendar",
                  "Manage child accounts",
                  "Edit personal info (re-verify to change)",
                ],
              },
            ]}
          />
          <MediaFrame
            src="/dented-puck/community.png"
            label="Discover tab with upcoming events and teams nearby, and the Find a team list"
            caption="Discover events and teams nearby, or search for a team by name or city, so the community can grow beyond people who already know each other."
            narrow
          />
        </Section>

        <Section id="next" num="07" name="Validation and next steps">
          <Heading>Checked with screen readers. Testing with players comes next.</Heading>
          <Prose>
            <p>
              I tested every flow myself with VoiceOver and TalkBack, checking
              labels, reading order and focus against the annotations. It hasn’t
              been tested with screen reader users who are visually impaired
              yet. Next
              semester we plan to [test the core flows (sign-up, RSVP, team
              chat) with players who are visually impaired]. The app launches in
              April 2027, and after launch we’ll watch [which numbers: RSVP
              rate, weekly active players, support requests?].
            </p>
          </Prose>
        </Section>

        <Section id="reflection" num="08" name="Reflection">
          <Lead>
            [Reflection placeholder: 2–3 sentences on what designing for screen
            reader users taught you.]
          </Lead>
        </Section>

        <NextProject meta="Next project" name="Spendifique" href="/spendifique" />
      </main>
      <Footer />
    </>
  );
}
