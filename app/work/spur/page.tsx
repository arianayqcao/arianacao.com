import {
  CaseStudyLayout,
  Compare,
  Extra,
  Feature,
  Intro,
  Media,
  Picture,
  Section,
  Stats,
} from "@/components/case-study/CaseStudy";
import Clip from "@/components/case-study/Clip";
import { pageMetadata, portfolioPages } from "@/lib/seo";

export const metadata = pageMetadata(
  portfolioPages.spur,
  "Spur | Product Design Case Study by Ariana Cao",
  "How Ariana Cao used research and prototyping to design Spur, an app that keeps the context behind saved inspiration so creatives can find it again and use it.",
  { url: "/images/Spur/hero-cover.jpg", alt: "Spur product design case study cover" },
);

const sections = [
  ["problem", "Problem"],
  ["research", "Research"],
  ["prototype", "First prototype"],
  ["changes", "What changed"],
  ["final-solution", "Final design"],
  ["reflection", "Reflection"],
] as const;

const FINDINGS = [
  {
    title: "Context beats chronology",
    description:
      "People look for a save by what it was for, not when they saved it.",
  },
  {
    title: "Filers in intention, pilers in practice",
    description:
      "People save with a purpose and plan to organize later. Without the context, saves become a graveyard.",
  },
  {
    title: "Saving isn’t doing",
    description:
      "Psychology sources describe inspiration as something that fades unless you act on it.",
  },
];

export default function SpurPage() {
  return (
    <CaseStudyLayout
      sections={sections}
      cover={{
        src: "/images/Spur/spur-hero.png",
        alt: "Five Spur screens: a workspace, the inspiration feed, the welcome screen, a saved image with its description, and a board",
      }}
      next={{
        href: "/work/dubcoin-system",
        title: "DubCoin",
        description: "Getting a hackathon prize line from two hours over schedule to on time.",
        src: "/images/DubCoin/dubcoins-case-study-hero.webp",
        alt: "DubCoin dashboard screens",
      }}
    >
      <Intro
        title="Turn cluttered saves into creative action"
        dek="Spur is a mobile app that keeps the context behind the inspiration you save, so you can find it again and make something with it."
        meta={[
          { label: "Role", value: "Product designer" },
          { label: "Timeline", value: "5 months, 2026" },
          { label: "Status", value: "Prototype" },
          {
            label: "Team",
            value: "Sam Lopez, Juna Kim, Ariana Cao, Inara Khan, Sabrina Turnes, Helen Nguyen",
          },
        ]}
      />

      <aside className="case-study-note" aria-label="My role and recognition">
        <p>
          <strong>What I owned:</strong> the research that showed context matters more than
          chronology, and the design of albums and shuffle.
        </p>
        <p>
          <strong>Recognition:</strong> Best Research-Driven Impact Award, Design For America Expo
          2026.
        </p>
      </aside>

      <Section
        id="problem"
        label="Problem"
        title="We save inspiration on impulse, then rarely go back to it."
      >
        <p>
          Saving takes a second. The reason you saved something disappears just as fast, and what
          was meant to spark an idea turns into digital clutter.
        </p>
      </Section>

      <Section id="research" label="Research" title="People look for saves by context, not by date.">
        <p>
          We wanted to know why people don’t return to what they save, and how they look for it when
          they do.
        </p>
        <Stats
          items={[
            { value: "100+", label: "survey responses" },
            { value: "8", label: "interviews with creatives" },
            { value: "25", label: "literature reviews" },
          ]}
        />
        <ul className="case-study-cards">
          {FINDINGS.map(({ title, description }) => (
            <li key={title}>
              <div className="case-study-card-copy">
                <h3>{title}</h3>
                <p>{description}</p>
              </div>
            </li>
          ))}
        </ul>

        <h3>Existing tools made people choose between exploring and acting</h3>
        <p>
          We compared mymind, Milanote, Eagle, and Obsidian. mymind stood out because it describes
          saves for you. That shaped how Spur holds on to context without adding work.
        </p>
        <Media>
          <Picture
            src="/images/Spur/competitive-analysis.webp"
            width={5950}
            height={3347}
            alt="App icons for the four tools we compared: mymind, Milanote, Eagle, and Obsidian"
          />
        </Media>
        <p className="case-study-question">
          How might we keep the context behind a save, so people can find it again and create with
          it?
        </p>
      </Section>

      <Section
        id="prototype"
        label="First prototype"
        title="Our first version was good at collecting. That was the problem."
      >
        <p>
          We started with user flows for searching, importing inspiration, creating a project, and
          onboarding, to map how one save becomes a finished idea.
        </p>
        <Media caption="Four early user flows.">
          <Picture
            src="/images/Spur/user-flows.webp"
            width={5950}
            height={3347}
            alt="Four user flow diagrams for Spur: media search, importing inspiration, project creation, and onboarding"
          />
        </Media>
        <p>
          Sam led a vibe-coded, mid-fidelity prototype for saving content and creating workspaces,
          and we tried it with three designers.
        </p>
        <Media caption="The first prototype: the feed, a save, adding a link, and a workspace.">
          <Picture
            src="/images/Spur/user-testing.webp"
            width={5950}
            height={3038}
            alt="Four screens from the first Spur prototype: inspiration feed, save detail, add by link, and a blank workspace with three images"
          />
        </Media>
        <h3>Testers didn’t see how it was different</h3>
        <p>
          They asked what set Spur apart from Cosmos, Are.na, or Pinterest. We had put curating
          ahead of making. We also saw that insights and actions were more useful inside a workspace
          than in the feed.
        </p>
        <p>So we moved Spur closer to the space between finding an image and making something.</p>
        <Media>
          <Picture
            src="/images/Spur/pivot.webp"
            width={8336}
            height={3000}
            alt="A row of app icons placing Spur between discovery apps Pinterest, Cosmos, and Are.na, and the creation tool Figma"
          />
        </Media>
      </Section>

      <Section
        id="changes"
        label="What changed"
        title="We redesigned the two moments where context was getting lost."
      >
        <h3>Saving: from an empty field to context that’s already there</h3>
        <p>
          The first version left the description to you. If you skipped it, the reason for the save
          was gone. Now Spur writes the first line, and you add your own thoughts under it.
        </p>
        <Compare
          early={{
            label: "Early",
            note: "Tags and an empty description to fill in.",
            src: "/images/Spur/compare-save-early.webp",
            width: 1200,
            height: 1200,
            alt: "Early save screen: a photo of a flower with two tags and an empty Add a description field",
          }}
          chosen={{
            label: "Final",
            note: "A generated description, with your own note below.",
            src: "/images/Spur/compare-save-final.webp",
            width: 1200,
            height: 1200,
            alt: "Final save screen: a green gradient poster with a generated description and a personal note about recreating the effect",
          }}
        />
        <h3>Making: from a blank canvas to a workspace with a purpose</h3>
        <p>
          A blank canvas was one more place to put images. A workspace now starts with what you’re
          making, and gives you boards for each part of it.
        </p>
        <Compare
          early={{
            label: "Early",
            note: "An open canvas with no direction.",
            src: "/images/Spur/compare-workspace-early.webp",
            width: 1200,
            height: 1200,
            alt: "Early workspace: three photos placed on an empty canvas",
          }}
          chosen={{
            label: "Final",
            note: "A short brief, with boards for colors, typography, content, and layout.",
            src: "/images/Spur/compare-workspace-final.webp",
            width: 1200,
            height: 1200,
            alt: "Final workspace: a Design Club Poster brief above a list of boards and a stack of saved posters",
          }}
        />
      </Section>

      <Section
        id="final-solution"
        label="Final design"
        title="Keep the context, bring saves back, and make something with them."
      >
        <div className="case-study-features">
          <Feature
            title="Every save keeps its context"
            description="Spur adds tags and a short description for you. Add your own note when you have one. The source link or image stays with the save."
          >
            <Clip
              src="/videos/spur/insights.mp4"
              poster="/videos/spur/insights-poster.jpg"
              width={1032}
              height={956}
              frame="fit"
              label="Opening a saved poster and adding a personal note under its generated description"
            />
          </Feature>
          <Feature
            title="Albums and shuffle bring saves back"
            description="I designed albums to group saves by what they’re for, and shuffle to put forgotten ones back in front of you, and back into memory."
          >
            <Clip
              src="/videos/spur/albums.mp4"
              poster="/videos/spur/albums-poster.jpg"
              width={1056}
              height={952}
              frame="tall"
              label="Browsing albums and opening one of portfolio inspiration"
            />
            <Clip
              src="/videos/spur/shuffle.mp4"
              poster="/videos/spur/shuffle-poster.jpg"
              width={954}
              height={956}
              frame="tall"
              label="Shuffling the inspiration feed to bring up different saves"
            />
          </Feature>
          <Feature
            title="Workspaces turn saves into a project"
            description="Describe what you’re making, and Spur sets up boards that fit it. Pull in saves, and work from there."
          >
            <Clip
              src="/videos/spur/creating-workspace.mp4"
              poster="/videos/spur/creating-workspace-poster.jpg"
              width={1046}
              height={956}
              frame="fit"
              label="Creating a workspace for a design club poster"
            />
          </Feature>
          <Feature
            title="Search intentionally"
            description="Spur reminds you what you’re looking for while you browse, so you take quick deep dives instead of falling down rabbit holes. Everything you save goes straight to your active workspace."
          >
            <Clip
              src="/videos/spur/search-with-intent.mp4"
              poster="/videos/spur/search-with-intent-poster.jpg"
              width={1234}
              height={956}
              frame="fit"
              label="Starting an intentional search from a typography board"
            />
          </Feature>
        </div>

        <h3>Smaller details</h3>
        <div className="case-study-extras">
          <Extra
            title="Voice and text notes"
            description="Catch a thought on the board before it fades."
          >
            <Picture
              src="/images/Spur/spur-notes.png"
              width={1020}
              height={1007}
              frame="fit"
              alt="A typography board with a voice memo and a text note next to saved posters"
            />
          </Extra>
          <Extra
            title="Figma plugin"
            description="Bring a workspace into Figma as separate images, or export it as a PNG."
          >
            <Picture
              src="/images/Spur/figma-plugin.webp"
              width={5697}
              height={3996}
              frame="fill"
              alt="The Spur plugin in Figma, importing a workspace of posters onto the canvas"
            />
          </Extra>
        </div>
      </Section>

      <Section
        id="reflection"
        label="Reflection"
        title="What I’d take into the next version."
      >
        <ol className="case-study-steps">
          <li>
            <p>
              <strong>Fake the AI before building it.</strong> Testing AI interactions takes a lot
              of “Wizard of Oz” prototyping, where a person plays the part of the AI.
            </p>
          </li>
          <li>
            <p>
              <strong>Keep only the AI people rely on.</strong> Generated descriptions and insights
              took the most effort in the prototype. I’d test which ones people use before investing
              more.
            </p>
          </li>
          <li>
            <p>
              <strong>Get to an insight in fewer steps.</strong> The flow works, and it can still be
              simpler.
            </p>
          </li>
        </ol>
      </Section>
    </CaseStudyLayout>
  );
}
