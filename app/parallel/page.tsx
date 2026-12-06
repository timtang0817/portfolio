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
  { id: "problem", label: "Problem" },
  { id: "research", label: "Research" },
  { id: "concepts", label: "Concepts" },
  { id: "testing", label: "Testing" },
  { id: "iterations", label: "Iterations" },
  { id: "final", label: "Final Design" },
  { id: "outcome", label: "Outcome" },
  { id: "reflection", label: "Reflection" },
];

export const metadata: Metadata = {
  title: "Parallel — Case Study · Tim Tang",
  description:
    "An accountability-driven body-doubling app that helps people with ADHD start tasks and stay focused through structured, reliable virtual co-working.",
};

export default function Parallel() {
  return (
    <>
      <MenuBar />
      <CaseNav items={sections} />
      <main className={caseStyles.page}>
        <CaseHeader
          tag="Case Study"
          category="Accessibility · Mobile Product Design"
          title="Parallel"
          subtitle="Helping people with ADHD start tasks and stay focused through structured, reliable virtual co-working — turning informal “body doubling” into a mobile experience."
          meta={[
            { label: "Role", value: "UX Researcher · Product Designer" },
            { label: "Timeline", value: "Spring 2026 · ~14 weeks" },
            { label: "Team", value: "4 · UMD Graduate HCI" },
            { label: "Focus", value: "Research · Accessibility · Mobile" },
          ]}
        />

        <MediaFrame
          label="Hero — Parallel across the session lifecycle (planning → matching → live session → reflection)"
          caption="Reserve for a hero image: a lineup of key screens, or the live co-working session."
          ratio="16 / 9"
          bleed
        />

        {/* ---------- 01 · Overview ---------- */}
        <Section id="overview" num="01" name="Overview">
          <Lead>
            About 16% of college students worldwide are diagnosed with — or
            self-identify as having — ADHD. Parallel turns a strategy this
            community already uses informally, working alongside another person,
            into a structured mobile experience.
          </Lead>
          <Prose>
            <p>
              “Body doubling” — working in the presence of another person — helps
              people with ADHD start tasks and stay focused. Parallel makes that
              deliberate and reliable through{" "}
              <strong>
                AI-assisted task breakdown, peer matching, low-distraction live
                co-working sessions, and a shared reward system
              </strong>
              .
            </p>
            <p>
              This was a graduate HCI project at the University of Maryland,
              carried through a full research-to-design cycle: a literature
              review and semi-structured user interviews feeding an interactive
              Figma prototype, a mid-semester research presentation, and a final
              design report. I worked as UX researcher and product designer in a
              team of four (Abhinav Das, Joan Li, Tim Tang, Ritvika Warrier).
            </p>
          </Prose>
        </Section>

        {/* ---------- 02 · Problem ---------- */}
        <Section id="problem" num="02" name="Problem">
          <Heading>
            People with ADHD often know exactly what to do — the struggle is
            starting, and staying with it.
          </Heading>
          <Prose>
            <p>
              Initiating a task and sustaining focus is hardest when working
              alone. Existing tools fall short in two ways:
            </p>
          </Prose>
          <Rows
            keyLabel="Tool type"
            valLabel="Why it falls short"
            items={[
              {
                key: "Generic productivity apps (timers, to-do lists)",
                val: "They lean on the user’s own willpower — which is precisely what’s depleted.",
              },
              {
                key: "Existing body-doubling platforms (e.g. Focusmate)",
                val: "Real presence creates accountability, but users report no-shows, no task-initiation support, no in-session guidance, and no motivation system.",
              },
            ]}
          />
          <Callout label="How might we">
            Support people with ADHD in initiating tasks and maintaining focus
            through a structured and reliable body-doubling experience?
          </Callout>
          <Prose>
            <p>
              We chose a <strong>mobile-first</strong> design deliberately — so
              the phone, usually the biggest source of distraction, becomes part
              of the focus session itself.
            </p>
          </Prose>
        </Section>

        {/* ---------- 03 · Research ---------- */}
        <Section id="research" num="03" name="Research">
          <Heading>Grounding the design in evidence.</Heading>
          <Prose>
            <p>
              We anchored the project in recent HCI and accessibility research
              before designing anything.
            </p>
          </Prose>
          <Insights
            items={[
              "Body doubling helps ADHD users initiate tasks, stay focused, receive emotional support, and build momentum (Eagle et al., 2024).",
              "EEG studies found body doubling is safe and highly preferred — unmedicated ADHD participants experienced fewer distractions with a body double present (Schuenke et al., 2025).",
              "Preferences split between human doubles (more real, stronger accountability) and AI doubles (less judgmental, less stressful) — a tension we later tested directly (Ara et al., 2025).",
              "ADHD students already improvise co-presence via Discord and Reddit; researchers call for peer-matching and reward systems to sustain participation (Arnold et al., 2025).",
            ]}
          />

          <Heading>Where Focusmate leaves ADHD users behind.</Heading>
          <Compare
            items={[
              {
                name: "Focusmate",
                focus: "Body doubling",
                strengths:
                  "Real human presence creates accountability · simple book → join → work flow · proven effectiveness for ADHD users.",
                gaps:
                  "No task breakdown, so it doesn’t help initiation · no in-session guidance or check-ins · no rewards or progress tracking · no-shows undermine reliability.",
              },
            ]}
          />
          <Prose>
            <p>
              These gaps mapped directly onto Parallel’s four pillars:{" "}
              <strong>
                Task Planning → Matching → During Session → Reflection &amp;
                Rewards
              </strong>
              .
            </p>
          </Prose>
        </Section>

        {/* ---------- 04 · Design Concepts ---------- */}
        <Section id="concepts" num="04" name="Design Concepts">
          <Heading>Designing the whole session lifecycle.</Heading>
          <Rows
            keyLabel="Stage"
            valLabel="What happens"
            items={[
              {
                key: "Before the session",
                val: "Enter a goal, break it into manageable steps, and get matched with a partner who has similar goals.",
              },
              {
                key: "During the session",
                val: "A shared focused environment with lightweight guidance — kickoff encouragement, check-ins, and distraction reminders.",
              },
              {
                key: "After the session",
                val: "Reflect on progress, earn rewards, and plan the next session.",
              },
            ]}
          />
          <Prose>
            <p>
              Early concepts included an AI body-double avatar and multiple
              accountability modes (silent / encouragement / coach). User testing
              would later prove decisive on which of these survived.
            </p>
          </Prose>
          <MediaFrame
            label="Early concepts — session lifecycle, AI avatar, accountability modes"
            caption="Reserve for concept sketches / early wireframes."
          />
        </Section>

        {/* ---------- 05 · User Testing ---------- */}
        <Section id="testing" num="05" name="User Testing">
          <Heading>Testing with people who live it.</Heading>
          <Prose>
            <p>
              We ran <strong>semi-structured interviews and think-aloud
              prototype walkthroughs</strong> with three UMD graduate students who
              were formally diagnosed or self-identified with ADHD (30-minute
              video sessions, April 2026). Each session covered four areas — task
              planning, matching &amp; accountability, the during-session
              experience, and rewards — anchored in tasks participants chose
              themselves rather than hypotheticals.
            </p>
          </Prose>
          <Rows
            keyLabel="Participant"
            valLabel="Context"
            items={[
              {
                key: "P1 · 26, formal diagnosis",
                val: "Rated focusing “extremely difficult”; had given up on productivity apps entirely; biggest struggle is getting started.",
              },
              {
                key: "P2 · 28, formal diagnosis",
                val: "Uses only a Pomodoro timer; struggles with procrastination and staying motivated to finish.",
              },
              {
                key: "P3 · 25, self-identified, PhD student",
                val: "Relies on self-imposed pressure and friends checking in; “without external stakes I would not motivate myself to focus at all.”",
              },
            ]}
          />
        </Section>

        {/* ---------- 06 · Key Iterations ---------- */}
        <Section id="iterations" num="06" name="Key Iterations">
          <Lead>
            User testing drove seven major design changes. The strongest theme:
            every ounce of friction before or during a session is a potential
            exit point for an ADHD user.
          </Lead>

          <Feature title="01 · Task planning — from manual setup to AI-first breakdown">
            <p>
              Manually naming every subtask was itself a barrier —{" "}
              <em>“if it feels like 10 steps I’m overwhelmed by 10 steps” (P1)</em>
              . We redesigned entry around conversational input: type your goal in
              natural language, tap <strong>“Let AI Break It Down,”</strong> and
              get a structured subtask list. Manual setup stays as a secondary
              option.
            </p>
          </Feature>
          <MediaPair
            items={[
              { label: "Figure 1 — Setup Task, before (manual entry)" },
              { label: "Figure 2 — Setup Task, after (AI breakdown)" },
            ]}
          />

          <Feature title="02 · Enriched task breakdown">
            <p>
              Users wanted to know what they were committing to. Each subtask card
              now shows a <strong>time estimate, star difficulty rating, and a
              linked resource</strong> (e.g. a Google Drive file), plus a deadline
              field and a reward preview — reducing the uncertainty that blocks
              initiation.
            </p>
          </Feature>
          <MediaPair
            items={[
              { label: "Figure 3 — Enriched subtask card" },
              { label: "Figure 4 — Deadline field & reward preview" },
            ]}
          />

          <Feature title="03 · Matching — killing the AI partner">
            <p>
              All three participants rejected the AI partner —{" "}
              <em>“absolutely not an AI avatar” (P1)</em>;{" "}
              <em>“a straight up no” (P2)</em>; accountability{" "}
              <em>“only works when another real person is involved” (P3)</em>. We
              removed it entirely, leaving <strong>Peer and Group modes</strong>.
              A feature we liked lost to the evidence — and the product got
              simpler.
            </p>
          </Feature>
          <MediaPair
            items={[
              { label: "Figure 5 — Matching, before (incl. AI partner)" },
              { label: "Figure 6 — Matching, after (Peer / Group only)" },
            ]}
          />

          <Feature title="04 · During session — presence without distraction">
            <p>
              The original large camera view and open chat created more
              distraction than accountability. We shrank the camera to a{" "}
              <strong>compact corner overlay</strong>, replaced free-text chat
              with <strong>emoji reactions only</strong>, and surfaced the{" "}
              <strong>partner’s checklist progress</strong> as an ambient cue —{" "}
              <em>“being able to see their progress will definitely help” (P1)</em>
              ; P3 wanted to feel <em>“some pressure.”</em>
            </p>
          </Feature>
          <MediaPair
            items={[
              { label: "Figure 7 — Live session, before (large camera + chat)" },
              { label: "Figure 8 — Live session, after (compact + emoji + progress)" },
            ]}
          />

          <Feature title="05 · Reflection — shared scoring">
            <p>
              <em>“I want to feel accountable to the person, not the app” (P1)</em>
              . Both partners now earn points together based on how long they
              stayed in session — turning reflection from a solo review into a
              shared outcome.
            </p>
          </Feature>
          <MediaFrame
            label="Figure 9 — Shared partner scoring"
            caption="Reserve for the shared-scoring screen."
            ratio="4 / 5"
          />

          <Feature title="06 · Reflection — visualizing progress over time">
            <p>
              <em>“I need quantified data to really feel that I’m improving” (P3)</em>
              . We added a detailed distraction chart showing exactly when the
              user switched to a distracting app, and a{" "}
              <strong>monthly Focus Trend tile map</strong> on the home screen
              (darker tiles = longer sessions).
            </p>
          </Feature>
          <MediaPair
            items={[
              { label: "Figure 10 — Distraction timeline chart" },
              { label: "Figure 11 — Monthly Focus Trend tile map" },
            ]}
          />

          <Feature title="07 · Rewards — closeable comparison & a richer shop">
            <p>
              Social comparison motivates only when the gap feels closeable —{" "}
              <em>“if the distance is drastic it can also be very demotivating” (P2)</em>
              . The rewards home now shows partner levels with concrete catch-up
              statements (“250 points to catch Jordan”). We also reorganized the
              shop into categories (Plants, Lighting, Wall Art, Furniture) with
              visible three-stage item evolutions tied to streaks.
            </p>
          </Feature>
          <MediaPair
            items={[
              { label: "Figures 14–15 — Partner levels & catch-up statements" },
              { label: "Figure 16 — Categorized shop with item evolutions" },
            ]}
          />
        </Section>

        {/* ---------- 07 · Final Design ---------- */}
        <Section id="final" num="07" name="Final Design">
          <Heading>The full session, end to end.</Heading>

          <Feature title="Task planning & matching">
            <p>
              From the <strong>home dashboard</strong> (focus tile map, upcoming
              sessions, task list), users describe a goal, let AI generate the
              breakdown, configure duration and session type, then{" "}
              <strong>match instantly or schedule for later</strong> — optionally
              inviting specific buddies for Deep Work or Casual Work sessions.
            </p>
          </Feature>
          <MediaFrame
            label="Final — home dashboard, task planning & matching"
            caption="Reserve for the final planning / matching screens."
            ratio="4 / 5"
          />

          <Feature title="During the session">
            <p>
              A live side-by-side video feed with a countdown timer and subtask
              progress bar. Every choice minimizes distraction: compact video,
              the partner’s steps shown only as a lightweight top-corner cue,
              communication limited to emoji reactions, and brief 2-second
              celebration animations on subtask completion.
            </p>
          </Feature>
          <MediaFrame
            label="Final — live co-working session"
            caption="Reserve for the live-session screen."
            ratio="4 / 5"
          />

          <Feature title="Reflection">
            <p>
              A post-session sequence: task completion overview → distraction line
              chart → earned badges → punctuality check →{" "}
              <strong>combined partner score</strong> → summary → short,
              actionable AI suggestions (e.g. “try shorter focus sessions”)
              instead of the lengthy behavioral analysis users said they’d skip.
            </p>
          </Feature>
          <MediaFrame
            label="Final — reflection sequence"
            caption="Reserve for the reflection flow."
            ratio="4 / 5"
          />

          <Feature title="Rewards">
            <p>
              Points fund a cosmetics shop; items evolve through three visible
              stages with continued streaks; purchases decorate a customizable{" "}
              <strong>Focus Room</strong> used as the video background during
              sessions; and the Partner Progress section keeps friendly
              competition close and achievable.
            </p>
          </Feature>
          <MediaFrame
            label="Final — rewards, shop & customizable Focus Room"
            caption="Reserve for the rewards / Focus Room screens."
            ratio="4 / 5"
          />
        </Section>

        {/* ---------- 08 · Outcome ---------- */}
        <Section id="outcome" num="08" name="Outcome">
          <Insights
            items={[
              "Delivered a high-fidelity interactive Figma prototype covering the full session lifecycle across four modules — planning, matching, live session, and reflection & rewards.",
              "Seven evidence-based design iterations, each traceable to direct participant quotes.",
              "Validated a core thesis: for ADHD users, accountability must come from real people, and friction is the enemy of initiation — insights that eliminated an entire feature (the AI partner) and reshaped every pre-session screen.",
            ]}
          />
        </Section>

        {/* ---------- 09 · Reflection ---------- */}
        <Section id="reflection" num="09" name="Reflection">
          <Lead>
            A full research-to-design cycle — translating literature into concrete
            mechanics, then letting user evidence overrule our own assumptions.
          </Lead>
          <Prose>
            <p>
              <strong>What I learned.</strong> The AI-partner removal was the
              clearest lesson: a plausible, research-suggested feature that real
              users unanimously rejected. Grounding decisions in participants’ own
              words kept the team honest and the product focused.
            </p>
            <p>
              <strong>Limitations.</strong> Three participants from a single
              university can’t generalize to the broader ADHD population; a larger,
              more diverse sample would strengthen validity.
            </p>
          </Prose>
          <Rows
            keyLabel="Future work"
            valLabel="Direction"
            items={[
              {
                key: "Sustain motivation",
                val: "Expand social features — progress sharing and achievements — that participants said would keep them coming back.",
              },
              {
                key: "Validate the data layer",
                val: "Simulate body-doubling sessions to confirm which distraction data can actually be collected reliably to power the visualizations.",
              },
              {
                key: "Measure behavior change",
                val: "Evaluate whether the reflection visualizations genuinely drive behavior change over time.",
              },
            ]}
          />
          <Prose>
            <p className={caseStyles.caption}>
              References available in the full report: Arnold et al. (ASSETS ’25),
              Schrevel et al. (2016), Eagle et al. (TACCESS 2024), Schuenke et al.
              (ASSETS ’25), Ara et al. (2025), Focusmate.
            </p>
          </Prose>
        </Section>

        <NextProject meta="Next project" name="Spendifique" href="/spendifique" />
      </main>
      <Footer />
    </>
  );
}
