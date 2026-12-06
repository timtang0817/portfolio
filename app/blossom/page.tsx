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
  Feature,
  NextProject,
} from "@/components/case/Case";
import { CaseNav } from "@/components/case/CaseNav";

// Images are hosted on Tim's Framer site.
const img = (file: string) => `https://framerusercontent.com/images/${file}?scale-down-to=2048`;

const sections = [
  { id: "context", label: "Context" },
  { id: "research", label: "What we learned" },
  { id: "concept", label: "Concept" },
  { id: "mechanism", label: "Mechanism" },
  { id: "outcome", label: "Outcome" },
  { id: "reflection", label: "Reflection" },
];

export const metadata: Metadata = {
  title: "Blossom — Case Study · Tim Tang",
  description:
    "A tangible biofeedback flower pot that wilts as stress builds and blooms again when remote workers take a break. Shown at TAICHI 2022 and CSCW 2022.",
};

export default function Blossom() {
  return (
    <>
      <Nav />
      <CaseNav items={sections} />
      <main className={caseStyles.page}>
        <CaseHeader
          tag="Case Study"
          category="Interaction Design · Well-being · CSCW 2022"
          title="Blossom"
          subtitle="Helping remote workers notice stress before it piles up. Blossom is a flower pot that wilts as stress builds and blooms again when you step away for a break, so you can see how you feel without having to think about it."
          meta={[
            { label: "Role", value: "Lead Designer" },
            { label: "Timeline", value: "Jul – Nov 2022" },
            { label: "Team", value: "3 researchers, 3 product designers" },
            { label: "Built with", value: "Arduino, heart-rate sensor, LED, motor" },
          ]}
        />

        <MediaFrame
          src={img("3M43xO7JNDGvd7CQizp193zAcw.jpg")}
          label="The Blossom prototype blooming, with its LED glowing blue"
          caption="Blooming: a blue glow means you’re in a steady state."
          bleed
        />

        <Section id="tldr" num="00" name="TL;DR">
          <Rows
            keyLabel="Question"
            valLabel="Answer"
            items={[
              {
                key: "Problem",
                val: "Remote workers struggle to switch off, and stress builds up without them noticing.",
              },
              {
                key: "What we made",
                val: "A flower pot that reads heart-rate signals and wilts or blooms with your stress level.",
              },
              {
                key: "Result",
                val: "Best Overall Award at an exhibition of 2,000+ visitors, then demos at TAICHI 2022 and a CSCW 2022 poster.",
              },
            ]}
          />
        </Section>

        <Section id="context" num="01" name="Context">
          <Heading>Working from home blurred the line between work and rest.</Heading>
          <Prose>
            <p>
              After the pandemic, hybrid and remote work became normal. Without
              a commute or an office to leave, many people found it hard to
              mentally switch off from work, which led to stress, fatigue and
              lower productivity.
            </p>
            <p>
              We wanted a way to make stress visible and encourage a break,
              without asking people to track yet another number.
            </p>
          </Prose>
        </Section>

        <Section id="research" num="02" name="What we learned">
          <Heading>Remote workers couldn’t tell when work ended.</Heading>
          <Prose>
            <p>
              We surveyed <strong>70+ remote workers</strong> in Taiwan through
              online communities and interviewed <strong>5</strong> in depth
              about their days, habits and how they felt working from home.
            </p>
          </Prose>
          <Metrics
            items={[
              { value: "56%", label: "said the line between work and rest had blurred, causing overtime and lower efficiency" },
              { value: "31.8%", label: "found it hard to switch between work and off-work mindsets" },
              { value: "28.8%", label: "felt more emotional strain from isolation and low motivation" },
            ]}
          />
          <MediaFrame
            src={img("7pD7F0a43eykzMbs9WUHb1D2OI.png")}
            label="Persona of a remote worker who struggles to separate work and rest"
            caption="Persona: someone who wants clear boundaries between work and rest."
          />
          <MediaFrame
            src={img("Eq6zbIabzFDd1wnSgNB1PBVw.png")}
            label="User journey map of a day working from home"
            caption="Journey map: where stress builds during a day at home."
          />
        </Section>

        <Section id="concept" num="03" name="Concept">
          <Heading>Turn stress into something you can see.</Heading>
          <Callout label="Problem statement">
            How can we help remote workers become aware of their mental state
            and encourage them to set aside work to take a break?
          </Callout>
          <Prose>
            <p>
              Blossom reads heart rate variability (HRV) to estimate stress. As
              stress rises, the flower wilts and its light turns red, nudging
              you to step outside. When you come back from a break, it blooms
              again.
            </p>
          </Prose>
          <Rows
            keyLabel="Step"
            valLabel="What happens"
            items={[
              { key: "Sense", val: "A connected wearable tracks heart rate to estimate stress." },
              { key: "Express", val: "Stress shows up as a flower that goes from blooming to wilting." },
              { key: "Intervene", val: "Gentle prompts suggest a break, escalating from light to vibration if ignored." },
              { key: "Recover", val: "After the break, the flower blooms again, closing the loop." },
            ]}
          />
        </Section>

        <Section id="mechanism" num="04" name="Mechanism">
          <Heading>Paper petals, a motor and an Arduino.</Heading>
          <Feature title="The flower">
            <p>
              We built the flower from paper and bamboo sticks. The base of the
              petals is attached to a ring, so pulling the ring up or down opens
              or closes the petals.
            </p>
          </Feature>
          <Feature title="Wilting and blooming">
            <p>
              When the LED turns red, a motor loosens the string holding the
              bud and the flower wilts. When it turns blue, the string tightens
              and the flower blooms.
            </p>
          </Feature>
          <Feature title="Knowing you took a break">
            <p>
              A light sensor detects whether the pot is in sunlight, and an
              MPU-6050 counts steps. An Arduino combines both to decide when the
              flower blooms again.
            </p>
          </Feature>
          <MediaFrame
            src={img("A1vptZoDbc4HFuRm2Amog6dac.png")}
            label="Diagram of Blossom's mechanism: petals, ring, motor, LED and sensors"
            caption="How the parts work together."
          />
          <MediaPair
            items={[
              {
                src: img("3M43xO7JNDGvd7CQizp193zAcw.jpg"),
                label: "Blossom blooming with a blue light",
              },
              {
                src: img("PBCk0yyZWxGt5H6RBeHt8IrfTG0.jpg"),
                label: "Blossom wilting with a red light",
              },
            ]}
          />
        </Section>

        <Section id="outcome" num="05" name="Outcome">
          <Heading>Best Overall, then on to TAICHI and CSCW.</Heading>
          <Prose>
            <p>
              We showed Blossom at an exhibition with more than 2,000 visitors,
              where people could play with it freely. It won the{" "}
              <strong>Best Overall Award</strong>, and we were invited to demo
              it at <strong>TAICHI 2022</strong> and present a poster at{" "}
              <strong>CSCW 2022</strong>.
            </p>
          </Prose>
          <Insights
            items={[
              "Visitors described the interaction as calming and poetic.",
              "It showed how tangible biofeedback can support emotional regulation during everyday work.",
            ]}
          />
        </Section>

        <Section id="reflection" num="06" name="Reflection">
          <Lead>
            [Reflection placeholder: 2–3 sentences on what Blossom taught you,
            for example how a physical prototype changed the way your team
            talked about an abstract idea like stress.]
          </Lead>
          <Feature title="Making abstract ideas concrete">
            <p>
              I learned to turn ideas like stress into clear metaphors and
              system logic the whole team could discuss and refine.
            </p>
          </Feature>
          <Feature title="Prototypes as a shared language">
            <p>
              Low- and mid-fidelity prototypes helped design, engineering and
              research agree on decisions instead of debating in the abstract.
            </p>
          </Feature>
          <Feature title="Comfort with ambiguity">
            <p>
              There was no correct answer up front. We made progress by
              exploring quickly, getting feedback and iterating.
            </p>
          </Feature>
        </Section>

        <NextProject meta="Next project" name="Spendifique" href="/spendifique" />
      </main>
      <Footer />
    </>
  );
}
