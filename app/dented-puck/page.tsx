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
  SideBySide,
  FigmaEmbed,
  Cards,
  Decision,
  FlowShowcase,
} from "@/components/case/Case";
import { CaseNav } from "@/components/case/CaseNav";

// Text in [brackets] is a placeholder for Tim to fill in.
const sections = [
  { id: "context", label: "Context" },
  { id: "constraints", label: "Constraints" },
  { id: "handoff", label: "Accessibility handoff" },
  { id: "decisions", label: "Design decisions" },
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
          category="Dented Puck · Mobile app · Accessibility · 0 to 1"
          longTitle
          title="A team app designed for blind hockey players."
          subtitle="The Dented Puck Foundation runs blind hockey for about 30 teams in the U.S. and Canada. Its teams ran on tools screen readers couldn’t use, so we designed one accessible app for them, launching in April 2027."
          meta={[
            { label: "Role", value: "UX Designer" },
            { label: "Timeline", value: "Sep 2026 – Present" },
            { label: "Team", value: "2 PMs, 3 designers, 10 engineers" },
            { label: "Status", value: "Launching in April 2027" },
          ]}
        />

        <Impact
          items={[
            { value: "300–500", label: "Users expected at launch" },
            { value: "80+", label: "Screens annotated for screen readers, built directly by engineers" },
            { value: "6+", label: "Flows designed from scratch" },
            { value: "~30", label: "Teams across the U.S. and Canada" },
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
                val: "Launching April 2027 for 300 to 500 users across about 30 teams in the U.S. and Canada.",
              },
            ]}
          />
        </Section>

        <Section id="context" num="01" name="Context">
          <Heading>Blind hockey was running on apps its players couldn’t use.</Heading>
          <SideBySide
            src="https://images.squarespace-cdn.com/content/v1/637fbd6ed85c037faa376939/2a2fe2cc-d804-4b54-bce4-ac9084e00f08/Photo+May+15%2C+10+14+28+AM.jpg?format=1500w"
            alt="Blind hockey players in black and yellow Dented Pucks jerseys huddle on the ice with the opposing team in red."
            credit="Photo: The Dented Puck Foundation"
          >
            <Prose>
              <p>
                The Dented Puck Foundation is a nonprofit that grows and supports
                blind hockey. It works with{" "}
                <strong>about 15 active teams in the U.S. and a similar number in
                Canada</strong>. Teams range from 6 players to 20+
                players with 40+ volunteers, and players range from{" "}
                <strong>12 to 65 years old</strong>, some fully blind, some with partial vision or color
                blindness.
              </p>
              <p>
                Teams ran on TeamSnap, SportsEngine, email and texts,{" "}
                <strong>none built for screen readers</strong>. That caused
                three problems:
              </p>
              <ul className={caseStyles.problemList}>
                <li>
                  <strong>Access:</strong> players couldn’t check schedules or
                  updates on their own.
                </li>
                <li>
                  <strong>Coordination:</strong> coaches, guardians and staff
                  struggled to track attendance and plan events.
                </li>
                <li>
                  <strong>Community:</strong> players without a local team had
                  no way to find one.
                </li>
              </ul>
              <p>
                The foundation asked for{" "}
                <strong>one accessibility-first app</strong> to run teams,
                communicate and discover events, for 300 to 500 users at launch
                and built to grow internationally.
              </p>
            </Prose>
          </SideBySide>
        </Section>

        <Section id="constraints" num="02" name="Constraints">
          <Heading>Five constraints shaped every screen.</Heading>
          <Rows
            keyLabel="Constraint"
            valLabel="What it meant for the design"
            items={[
              {
                key: "Screen readers first",
                val: "Every screen had to work with VoiceOver and the player’s own text size settings. Braille and audio descriptions were left as stretch goals.",
              },
              {
                key: "WCAG AA in every component",
                val: (
                  <>
                    The design system had to pass before any screen could.{" "}
                    <strong>Every text and color pair was contrast-checked</strong>{" "}
                    (yellow on white fails at 1.46:1, so it’s never used), every
                    tap target is <strong>at least 48px</strong>, focus rings sit
                    2px off yellow buttons so they stay visible, and selected and
                    error states use a thick border, not color alone.
                  </>
                ),
              },
              {
                key: "18px minimum text",
                val: (
                  <>
                    Even captions are 18px, so a phone screen holds far less. For
                    every screen we had to decide{" "}
                    <strong>what core information a player needs to act</strong>,
                    like the time, place and RSVP on an event, and cut or move the
                    rest. No decorative images, no dense detail.
                  </>
                ),
              },
              {
                key: "10 engineers building from specs",
                val: "Features, design decisions and screen reader behavior had to be documented clearly and in the same structure every time, or they would be built differently.",
              },
              {
                key: "Users from 12 to 65",
                val: "Minors need a guardian, so registration had to handle an adult signing up for themselves or for a child, without making either path longer.",
              },
            ]}
          />
          <Feature title="What the audit showed">
            We didn’t run formal research. I audited{" "}
            <strong>TeamSnap</strong> and <strong>SportsEngine</strong> screen
            by screen, and we talked informally with the client and with a
            player who is visually impaired. Three findings led straight to the
            decisions below:
          </Feature>
          <Insights
            items={[
              <>Some players are color blind, so <strong>no answer or state can depend on color alone</strong>. → Decision 1</>,
              <>Calendars and pickers scroll and use small targets, so they’re <strong>hard to use by touch, with zoom or with VoiceOver</strong>. → Decision 2</>,
              <>Minors need a guardian on their account, so <strong>one family often signs up two people</strong>. → Decision 3</>,
            ]}
          />
          <MediaFrame
            src="/dented-puck/lofi.png"
            label="Four low-fi wireframes: who the account is for, join or make a team, team channels, and a channel room"
            caption="Low-fi flows built from the audit: one sign-up for adults or a parent and child, join or start a team, and chat split into staff and team channels."
          />
        </Section>

        <Section id="handoff" num="03" name="Accessibility handoff">
          <Heading>How I handed off screen reader behavior to 10 engineers.</Heading>
          <Prose>
            <p>
              <strong>10 engineers were building in parallel</strong>, and
              reading order is invisible in a mockup. Left to each engineer,
              screen reader behavior would be built 10 different ways and
              patched in QA. So I set up an annotation system that{" "}
              <strong>all 80+ screens follow</strong>, in the same format on
              every screen.
            </p>
          </Prose>
          <Rows
            keyLabel="Every screen specifies"
            valLabel="Why engineers need it"
            items={[
              {
                key: "Reading order",
                val: "Numbered in the order VoiceOver should read, so layout never decides it by accident.",
              },
              {
                key: "Label and role",
                val: "What VoiceOver says for each element, and whether it is a button, heading or link.",
              },
              {
                key: "Announcements",
                val: "What gets read out when something changes on screen, like a new search result count.",
              },
            ]}
          />
          <MediaFrame
            src="/dented-puck/annotation.png"
            label="Find a team screen annotated with numbered reading order, screen reader labels and roles, and live region announcements"
            caption="Find a team, annotated: reading order, label and role for each element, and how the result count is announced."
          />
          <Cards
            items={[
              {
                title: "How it reached engineers",
                body: (
                  <>
                    The annotations live on <strong>their own page in Figma</strong>,
                    next to the screens. I ran a session with the engineers on{" "}
                    <strong>how to read the docs and the annotations</strong>, so
                    everyone built from the same source.
                  </>
                ),
              },
              {
                title: "How I checked it",
                body: (
                  <>
                    I tested each built flow <strong>with VoiceOver against the
                    annotations</strong>. It caught <strong>icon buttons with no
                    label</strong> that VoiceOver read only as “button”, event cards
                    that read the RSVP <strong>before the time and place</strong>, and
                    pop-ups that <strong>didn’t move focus</strong> when they opened or
                    closed. Each went back to engineers as a fix.
                  </>
                ),
              },
              {
                title: "Impact",
                body: (
                  <>
                    Engineers <strong>built directly from the annotations</strong>,
                    and they became the checklist for screen reader testing. The
                    other designers on the team <strong>adopted the same handoff
                    format</strong>, so every flow reaches engineers the same way.
                  </>
                ),
              },
            ]}
          />
        </Section>

        <Section id="decisions" num="04" name="Design decisions">
          <Heading>Three decisions where accessibility changed the design.</Heading>
          <Decision num="1" title="Color never carries the meaning on its own.">
            <Feature level={4} title="Problem">
              Our first RSVP states used <strong>green for Going, blue for Maybe
              and red for Can’t go</strong>. Some of our players are color blind,
              and <strong>red and green are the pair they confuse most</strong>.
              On sign-up, a <strong>white secondary button sat right under white
              input fields</strong> and looked like one more field.
            </Feature>
            <Feature level={4} title="Solution">
              We made <strong>one brand style for anything selected or
              secondary</strong>: a dark yellow fill with a yellow outline. Every
              RSVP answer uses it, so <strong>the icon and the word carry the
              meaning</strong>, not the color. The same style became the secondary
              button, so it reads as a button, not a field.
            </Feature>
            <MediaFrame
              src="/dented-puck/rsvp-color.png"
              label="RSVP states before and after: green, blue and red fills replaced by one dark yellow style where the icon and word tell the answers apart"
              caption="RSVP before and after: the answer no longer depends on telling colors apart."
            />
            <MediaFrame
              src="/dented-puck/secondary-button.png"
              label="Three secondary button options next to white input fields: white filled, dark yellow, and black outlined, with dark yellow chosen"
              caption="Three secondary button options tested next to input fields. Dark yellow was chosen."
            />
            <Feature level={4} title="Impact">
              An RSVP no longer depends on telling colors apart, so{" "}
              <strong>color blind players and VoiceOver users get the same
              answer</strong>. “Never use color alone” also became a{" "}
              <strong>design system rule</strong> that every component follows.
            </Feature>
          </Decision>
          <Decision num="2" title="Typing a time instead of scrolling a wheel.">
            <Feature level={4} title="Problem">
              Our first event time picker used <strong>scroll wheels</strong>. With
              VoiceOver, a wheel is an adjustable control:{" "}
              <strong>you swipe up or down once for every step</strong>, on the
              hour, the minute and AM or PM, and each value is read aloud as it
              passes. The faded numbers above and below the selection were also
              hard to read for players with low vision.
            </Feature>
            <Feature level={4} title="Solution">
              Start and end times became <strong>text fields with an AM/PM
              toggle</strong>. A player types the time like any other field, and
              the toggle is just two buttons to choose from.
            </Feature>
            <MediaFrame
              narrow
              src="/dented-puck/time-input.png"
              label="Event time before and after: two scroll wheels replaced by text fields for start and end time, each with an AM and PM toggle"
              caption="Event time before and after: wheels out, typed time and an AM/PM toggle in."
            />
            <Feature level={4} title="Impact">
              Setting a time went from a swipe per step to{" "}
              <strong>typing four digits</strong>. VoiceOver{" "}
              <strong>reads the whole field at once</strong>, and players with low
              vision no longer have to read faded numbers.
            </Feature>
          </Decision>
          <Decision num="3" title="One sign-up for adults and for parents signing up a child.">
            <Feature level={4} title="Problem">
              Players range from <strong>12 to 65</strong>, and minors need a
              guardian on their account. Registration had to work for an adult
              signing up alone and for a parent signing up a child,{" "}
              <strong>without making either path longer</strong>.
            </Feature>
            <Feature level={4} title="Solution">
              I owned the registration flow. The first step asks one question:{" "}
              <strong>who is this account for?</strong> Adults go straight to
              their own info. Parents add their child’s info first, then fill in
              their own with <strong>the same steps an adult sees</strong>. One
              flow, one set of screens and annotations, with a single branch.
            </Feature>
            <MediaFrame
              src="/dented-puck/signup-paths.png"
              label="Sign-up screens: who is this account for, with Adult or Parent and child; then Child's info; then Parent's info"
              caption="The parent path: choose who the account is for, add the child, then the same steps an adult fills in."
            />
            <Feature level={4} title="Impact">
              Engineers build and annotate{" "}
              <strong>one flow instead of two</strong>, and a parent can{" "}
              <strong>sign up themselves and their child in one go</strong>.
            </Feature>
          </Decision>
        </Section>

        <Section id="design" num="05" name="Final design">
          <Heading>Six flows, one accessible system.</Heading>
          <Prose>
            <p>
              The app is built around six flows for players, coaches and team
              staff. <strong>I owned registration, login and chat.</strong>
            </p>
          </Prose>
          <FigmaEmbed
            fileUrl="https://www.figma.com/board/HIq9ieGYfj54yeuBHTvS1x/Dented-Puck-User-flows"
            title="Dented Puck user flows in FigJam: registration, login, finding a team, home and chat"
            caption="Drag to pan, scroll to zoom."
          />
          <FlowShowcase
            title="Registration"
            intro={
              <>
                Getting a player from the invite link to their own team.{" "}
                <strong>One clear action per screen</strong>, a progress bar so
                players know how far along they are, and Google or Apple
                sign-in to skip typing a password.
              </>
            }
            screens={[
              { src: "/dented-puck/screens/welcome.png", name: "Welcome", alt: "Welcome screen with the Dented Puck Foundation logo, Your team, all in one place, and Log in and Sign up buttons", note: "Two choices only, Log in or Sign up, with a hint for players who got an invite." },
              { src: "/dented-puck/screens/sign-up.png", name: "Create an account", alt: "Create an account with email and password fields, a Show password button, and Continue with Google or Apple", note: "Password rules are written under the field before you type, not only shown after an error." },
              { src: "/dented-puck/screens/verify-email.png", name: "Verify email", alt: "Verify email screen showing the email the link was sent to and a Resend verification email button", note: "Shows the exact email the link went to, with one button to resend it." },
              { src: "/dented-puck/screens/your-info.png", name: "Your info", alt: "Your info step with a progress bar, an optional photo, and First name and Last name fields", note: "One topic per step, with a progress bar at the top. Next comes gender and birthday, then contact info." },
            ]}
          />
          <FlowShowcase
            title="Home and RSVP"
            intro={
              <>
                Where players land every day. The schedule comes first, each
                event shows only <strong>the date, time and place a player needs
                to decide</strong>, and answering takes one tap on the event
                itself.
              </>
            }
            screens={[
              { src: "/dented-puck/screens/home.png", name: "For You", alt: "Home screen: Welcome back, Jason, a search field, For You and Discover tabs, and a schedule of three upcoming events with large date blocks", note: "Upcoming events from your teams, each with a large date block, the time, the rink and a team tag." },
              { src: "/dented-puck/screens/event-details.png", name: "Event details", alt: "Event Details for Haunted Hat Trick: date, time, rink address, Add to calendar, Are you going? with Going, Maybe and Can’t go, and a note from the coach", note: "Time and place come before the RSVP, so VoiceOver reads them first. Each answer has an icon and a word." },
              { src: "/dented-puck/screens/event-going.png", name: "Replied: Going", alt: "The same event after answering: the three buttons collapse into one Going card with a check icon and an edit button", note: "After answering, the three buttons collapse into one card that says Going, with an edit button to change it." },
              { src: "/dented-puck/screens/notifications.png", name: "Notifications", alt: "Notifications page with Unread and Read filters, an announcement from the coach and a schedule change alert", note: "Announcements and schedule changes in one place, split into Unread and Read." },
            ]}
          />
          <FlowShowcase
            title="Event creation"
            intro={
              <>
                How coaches and staff put a practice or game on the schedule.{" "}
                <strong>One field per question</strong>, each opening its own
                screen, so nothing has to be set with a scroll wheel.
              </>
            }
            screens={[
              { src: "/dented-puck/screens/new-event.png", name: "New event", alt: "New Event form with Event name, Date, Time, Location and an optional Note for players, and a Create event button", note: "Five labeled fields, with the optional one marked as optional." },
              { src: "/dented-puck/screens/event-date.png", name: "Date", alt: "Date picker showing November 2026 as a month grid with past days crossed out, today outlined and the 21st selected", note: "A month grid with large targets. Past days are crossed out, not just greyed, so they don’t rely on color." },
              { src: "/dented-puck/screens/event-time.png", name: "Time", alt: "Time screen with typed start and end time fields, each with an AM and PM toggle", note: "Typed times with an AM/PM toggle, the change from Decision 2." },
              { src: "/dented-puck/screens/new-event-filled.png", name: "Ready to create", alt: "The New Event form filled in: Saturday practice, Saturday November 21, 10 am to 12 pm, College Park Ice Arena, and a note about jerseys", note: "Every answer is written out in full words, so it can be checked by ear before creating the event." },
            ]}
          />
          <FlowShowcase
            title="Chat"
            intro={
              <>
                Replacing group texts and email chains.{" "}
                <strong>Channels for the team and for staff</strong>, direct
                messages, and unread counts on every conversation.
              </>
            }
            screens={[
              { src: "/dented-puck/screens/channels.png", name: "Channels", alt: "Chats tab showing Admins and Team channels with the latest message and unread counts", note: "Each channel shows who spoke last and how many messages are unread." },
              { src: "/dented-puck/screens/channel-room.png", name: "Channel room", alt: "Team channel with messages from Coach Riley marked with a Coach tag, and replies from players", note: "A Coach tag marks staff messages, so players know which ones to act on." },
              { src: "/dented-puck/screens/messages.png", name: "Messages", alt: "Messages tab with a New message button and a list of direct and group conversations with unread counts", note: "Direct and group messages in one list, with New message as the first thing on the screen." },
              { src: "/dented-puck/screens/direct-message.png", name: "Direct message", alt: "Direct message between a coach and a player about practice time and bringing pucks", note: "Large bubbles with 18px text and a time under every message." },
            ]}
          />
          <MediaFrame
            src="/dented-puck/community.png"
            label="Discover tab with upcoming events and teams nearby, and the Find a team list"
            caption="Discover events and teams nearby, or search for a team by name or city, so the community can grow beyond people who already know each other."
            narrow
          />
        </Section>

        <Section id="next" num="06" name="Validation and next steps">
          <Heading>Checked with screen readers. Testing with players comes next.</Heading>
          <Prose>
            <p>
              <strong>I tested every flow myself with VoiceOver</strong>, checking
              labels, reading order and focus against the annotations. It hasn’t
              been{" "}
              <strong>tested with screen reader users who are visually impaired</strong>{" "}
              yet. Next
              semester we’ll <strong>test the whole app with 3 to 5 players who are
              visually impaired</strong>, each using VoiceOver with their own
              settings. The app launches in April 2027, and after launch we’ll
              watch the <strong>RSVP reply rate</strong>, <strong>weekly active
              players</strong>, and <strong>how often players need a coach or
              staff member to help them</strong> use the app.
            </p>
          </Prose>
        </Section>

        <Section id="reflection" num="07" name="Reflection">
          <Prose>
            <p>
              Designing for screen readers taught me that{" "}
              <strong>reading order is part of the design</strong>, not something
              engineering adds at the end. The annotations were the most useful
              thing I made, because they gave 10 engineers one source of truth.
            </p>
            <p>
              What I’d do differently: <strong>bring a VoiceOver user in from
              the first sketch</strong>, not near the end. Our biggest decisions
              came from an audit and my own testing, and I want the next round
              to come from players.
            </p>
          </Prose>
        </Section>

        <NextProject meta="Next project" name="Spendifique" href="/spendifique" />
      </main>
      <Footer />
    </>
  );
}
