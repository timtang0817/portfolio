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
} from "@/components/case/Case";
import { CaseNav } from "@/components/case/CaseNav";

// Images are hosted on Tim's Framer site.
const img = (file: string) => `https://framerusercontent.com/images/${file}`;

const sections = [
  { id: "context", label: "Context" },
  { id: "what-changed", label: "What changed" },
  { id: "process", label: "Process" },
  { id: "reflection", label: "Reflection" },
];

export const metadata: Metadata = {
  title: "HTC Creative Labs — Case Study · Tim Tang",
  description:
    "Two years of XR research at HTC Creative Labs: post-launch headset research, multimodal interaction testing, creator tools and accessibility.",
};

export default function HTC() {
  return (
    <>
      <MenuBar />
      <CaseNav items={sections} />
      <main id="main" tabIndex={-1} className={caseStyles.page}>
        <CaseHeader
          category="XR · User Research · Work"
          title="HTC Creative Labs"
          subtitle="How people actually use XR devices and platforms in real life. Across headsets, metaverse platforms and AI wearables, I turned what users did and said into product opportunities for software, UX and hardware teams."
          meta={[
            { label: "Role", value: "UX Researcher" },
            { label: "Timeline", value: "Jul 2023 – Jun 2025" },
            { label: "Team", value: "3 researchers, 10+ designers, 10+ engineers, 2 PMs" },
            {
              label: "Methods",
              value: "Surveys, interviews, usability testing, competitive analysis",
            },
          ]}
        />

        <Impact
          items={[
            { value: "6+", label: "XR research projects across headsets, platforms and AI wearables" },
            { value: "1,000+", label: "Users reached through surveys, interviews and usability tests" },
            { value: "4+", label: "Usability studies on multimodal XR interaction" },
            { value: "7+", label: "Competitive studies of XR platforms, creator tools and AI devices" },
          ]}
        />

        <MediaFrame
          src={img("ONJ6RCs1kzmpC305mfGmVcDGWAY.jpg?scale-down-to=2048")}
          label="VIVE XR Elite headset and controllers"
          caption="VIVE XR Elite, one of the headsets my post-launch research covered."
          bleed
        />

        <Section id="tldr" num="00" name="TL;DR">
          <Rows
            keyLabel="Area"
            valLabel="What changed"
            items={[
              {
                key: "Post-launch headset research",
                val: "Scattered VIVE XR Elite feedback became a ranked list of opportunity areas the team could act on.",
              },
              {
                key: "Multimodal interaction testing",
                val: "Usability tests showed gesture, controller and spatial breakdowns that usage data alone couldn’t.",
              },
              {
                key: "Accessibility in XR and AI glasses",
                val: "Moved accessibility from an edge case to a core part of how teams judged everyday usability.",
              },
            ]}
          />
        </Section>

        <Section id="context" num="01" name="Context">
          <Heading>XR products were shipping. Nobody knew how people used them day to day.</Heading>
          <Prose>
            <p>
              At HTC Creative Labs I worked across several XR projects: research
              on headsets after launch, interaction design evaluation, creator
              tool exploration, and accessibility research.
            </p>
            <p>
              Instead of studying one feature, I focused on how{" "}
              <strong>people use XR devices and platforms in real situations</strong>, and turned that into{" "}
              <strong>product opportunities</strong> for software, UX and hardware teams.
            </p>
          </Prose>
        </Section>


        <Section id="what-changed" num="02" name="What changed">
          <Heading>From scattered complaints to evidence teams could act on.</Heading>
          <Feature title="Post-launch feedback became priorities">
            <p>
              I turned scattered feedback from VIVE XR Elite users into ranked
              opportunity areas. Team discussions moved from single complaints
              to evidence grounded in how people really used the headset.
            </p>
          </Feature>
          <Feature title="Usability issues became product risks">
            <p>
              I framed problems like unreliable interactions, headset fit and
              multimodal input breakdowns as risks to the whole experience, not
              one-off UX bugs. That framing shaped decisions across teams.
            </p>
          </Feature>
          <Feature title="Testing showed what data couldn’t">
            <p>
              I led usability tests on multimodal interaction. They showed
              gesture, controller and spatial breakdowns that telemetry alone
              never surfaced.
            </p>
          </Feature>
          <Feature title="Creator tools: quick fixes versus platform bets">
            <p>
              For 3D world creation tools, I found where creators got stuck and
              helped teams separate short-term UX fixes from longer-term
              platform and tooling investments.
            </p>
          </Feature>
          <Feature title="Accessibility became a core topic">
            <p>
              I researched visual, hearing and cognitive impairments to define
              accessibility requirements for XR products and AI smart glasses,
              so teams treated inclusivity as part of everyday usability.
            </p>
          </Feature>
          <Feature title="Faster research with AI">
            <p>
              I added AI-assisted analysis and synthesis to our qualitative
              research, which sped up the work and kept it consistent without
              losing rigor.
            </p>
          </Feature>
        </Section>

        <Section id="process" num="03" name="Process">
          <Heading>Research run like a product, not a one-off.</Heading>
          <Prose>
            <p>
              I followed a structured but flexible process that supported
              continuous learning across projects. Because of my NDA, I can’t
              share internal workflows or artifacts, so here is the high-level
              version.
            </p>
          </Prose>
          <Insights
            items={[
              "Problem framing: agree on the decision the research needs to support.",
              "Method selection: pick surveys, interviews or testing based on that decision.",
              "Synthesis and opportunity framing: turn findings into ranked opportunities.",
              "Communication and alignment: share results so software, UX and hardware teams act on them.",
            ]}
          />
        </Section>

        <Section id="reflection" num="04" name="Reflection">
          <Lead>
            Two years of XR research taught me that a finding only matters if
            the team that owns the fix can act on it. The same issue meant
            different things to hardware, software and UX teams, so I learned
            to frame each finding around the decision it changes for the people
            reading it.
          </Lead>
          <Feature title="Balancing speed and quality">
            <p>
              Deadlines were tight. I learned when to move fast and when a
              detail was too important to skip.
            </p>
          </Feature>
          <Feature title="Navigating ambiguity">
            <p>
              I moved projects forward without complete answers up front, by
              exploring several directions, testing assumptions quickly and
              iterating.
            </p>
          </Feature>
          <Feature title="Feedback-driven iteration">
            <p>
              I worked with designers, engineers and stakeholders to understand
              their constraints, and used that input to refine the research and
              its recommendations.
            </p>
          </Feature>
        </Section>

        <NextProject meta="Next project" name="Blossom" href="/blossom" />
      </main>
      <Footer />
    </>
  );
}
