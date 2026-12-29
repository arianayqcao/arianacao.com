import Image from "next/image";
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
  portfolioPages.dubcoin,
  "DubHacks DubCoin | Product Design Case Study by Ariana Cao",
  "How Ariana Cao helped take DubHacks prize redemption from two hours over schedule to on time, then redesigned the hacker dashboard around what people use most.",
  { url: "/images/DubCoin/dubcoins-hero.png", alt: "DubHacks DubCoin prize redemption interface" },
);

const sections = [
  ["problem", "Problem"],
  ["options", "Three options"],
  ["release", "At the event"],
  ["redesign", "Redesign"],
  ["final-solution", "Final design"],
  ["outcome", "Outcome"],
  ["reflection", "Reflection"],
] as const;

const ISSUES = [
  {
    title: "Manual",
    description: "Someone had to edit the spreadsheet by hand for every prize.",
  },
  {
    title: "Hidden",
    description: "Hackers couldn’t see their own balance, so they had to ask staff.",
  },
  {
    title: "Disconnected",
    description: "Staff matched each balance to the prizes left from memory.",
  },
];

const OPTIONS = [
  {
    title: "Pick-up",
    tag: "Not chosen",
    description:
      "Hackers redeem on their own device, then collect at a table. It needed pick-up waves, item caps, and staff controlling when prizes unlock.",
    src: "/images/DubCoin/ideation-sketches-pick-up-system.jpg",
    width: 3606,
    height: 2909,
    alt: "Marker storyboard of the pick-up flow: redeem on a laptop, wait for a pick-up time, then collect from staff",
  },
  {
    title: "Typing a name",
    tag: "Not chosen in 2025",
    description:
      "Staff search for each hacker in a tool built for it. Better than a spreadsheet, but it still felt manual and dated.",
    src: "/images/DubCoin/ideation-sketches-typing.jpg",
    width: 3777,
    height: 2273,
    alt: "Marker storyboard of the typing flow: staff type a hacker’s name, see their prizes, and redeem one",
  },
  {
    title: "Scanning a QR code",
    tag: "Chosen",
    description:
      "Staff scan a personal code to open a hacker’s account. It matched how hackers already checked in with Luma.",
    src: "/images/DubCoin/ideation-sketch-qr-codes.jpg",
    width: 3505,
    height: 2876,
    alt: "Marker storyboard of the QR flow: a hacker shows a code on their phone and staff scan it",
  },
];

export default function DubcoinSystemPage() {
  return (
    <CaseStudyLayout
      sections={sections}
      cover={{
        src: "/images/DubCoin/dubcoins-case-study-hero.webp",
        alt: "The redesigned DubHacks dashboard, showing the schedule and DubCoin balance",
      }}
      next={{
        href: "/work/spur",
        title: "Spur",
        description: "Keeping the context behind saved inspiration, so people make something with it.",
        src: "/images/Spur/spur-hero.png",
        alt: "Spur app screens",
      }}
    >
      <Intro
        title="Getting a hackathon’s prize line back on schedule"
        dek="Hackers at DubHacks earn DubCoins and trade them for prizes. I helped replace the spreadsheet behind it with QR codes, then led a redesign of the whole dashboard."
        meta={[
          {
            label: "Role",
            value: (
              <>
                Product designer, 2025
                <br />
                Product design lead, 2026
              </>
            ),
          },
          { label: "Timeline", value: "Jul 2025 to Oct 2026" },
          { label: "Team", value: "Ariana Cao, Annie Chang, Medha Rawat, Audrey Wu" },
          { label: "Tools", value: "Figma, Figr, Lovable, Codex, Tailwind CSS" },
        ]}
      />

      <Stats
        items={[
          {
            value: "2 hrs over to on time",
            label: "prize redemption against its schedule, 2024 to 2026",
          },
          { value: "78%", label: "of checked-in hackers adopted the hacker profile, 2025" },
          { value: "237 prizes", label: "redeemed by 148 hackers, 2025" },
        ]}
      />

      <Section
        id="problem"
        label="Problem, 2024"
        title="Prize redemption was scheduled for one hour. It took about three."
      >
        <p>
          Five tired staff members shared one spreadsheet to look up hackers, update balances, track
          stock, and hand out prizes. Lines wrapped around the room, and some prizes ran out before
          people reached the table. Directors called it the biggest pain point of the year.
        </p>
        <Media caption="Hackers waiting for prize redemption in 2024.">
          <Picture
            src="/images/DubCoin/line-of-hackers-cropped.webp"
            width={1097}
            height={328}
            alt="A crowded hall of hackers, some standing and waiting behind tables of laptops"
          />
        </Media>
        <Media caption="The 2024 system. Data is blurred.">
          <Picture
            src="/images/DubCoin/dubcoin-spreadsheet.webp"
            width={3840}
            height={1567}
            alt="A Google Sheet named DubCoin FINAL listing prize items and quantities"
          />
        </Media>
        <h3>Staff were acting as the database</h3>
        <p>
          We mapped the 2024 flow with co-directors Erika and Nolan and design advisor Meiyao.
        </p>
        <Media caption="Journey map for a first-time hacker, from before the event to after it.">
          <Picture
            src="/images/DubCoin/journey-map-cropped.webp"
            width={2880}
            height={1397}
            alt="Journey map in five stages: excited before the event, overwhelmed on arrival, short on time while hacking, stuck in long lines without a visible DubCoin balance, and unable to revisit projects afterward"
          />
        </Media>
        <p>Three issues stood out around DubCoins:</p>
        <ul className="case-study-cards">
          {ISSUES.map(({ title, description }) => (
            <li key={title}>
              <div className="case-study-card-copy">
                <h4>{title}</h4>
                <p>{description}</p>
              </div>
            </li>
          ))}
        </ul>
      </Section>

      <Section
        id="options"
        label="Three options, 2025"
        title="We sketched three ways to redeem a prize, and chose QR codes."
      >
        <p>
          The brief was a personal hub for every hacker. The hardest part was how people would trade
          DubCoins for prizes, so we compared three flows before designing screens.
        </p>
        <ul className="case-study-cards">
          {OPTIONS.map(({ title, tag, description, alt, ...image }) => (
            <li key={title} className={tag === "Chosen" ? "is-chosen" : undefined}>
              <Image {...image} alt={alt} sizes="(max-width: 1000px) 100vw, 320px" />
              <div className="case-study-card-copy">
                <p className="case-study-tag">{tag}</p>
                <h3>{title}</h3>
                <p>{description}</p>
              </div>
            </li>
          ))}
        </ul>
      </Section>

      <Section
        id="release"
        label="At the event, 2025 to 2026"
        title="QR codes shipped. Then the event showed us they needed a backup."
      >
        <p>
          The 2025 profile gave every hacker a personal code, a DubCoin balance, and event details
          in one place. I worked on the home page logic, countdown, navigation, and judging. Annie
          designed the staff side, and Medha led most screens and that year’s design system.
        </p>
        <Media caption="The 2025 release: a personal QR code, a DubCoin balance, and the prize list.">
          <Picture
            src="/images/DubCoin/hacker-profile-screens.png"
            width={1024}
            height={768}
            alt="Three phone screens from 2025: a personal QR code, a DubCoin balance with activity, and a prize list"
          />
        </Media>
        <h3>What we learned in 2025</h3>
        <p>Afterward, I asked the tech lead for the usage data and compared it with our assumptions.</p>
        <ul>
          <li>
            <strong>Scanning could be slow.</strong> Camera focus, lighting, and Wi-Fi added an
            estimated 1 to 4 seconds per scan.
          </li>
          <li>
            <strong>Most people skipped the social profile.</strong> About 17% added a bio,
            LinkedIn, or GitHub.
          </li>
          <li>
            <strong>Phones and laptops were split 50/50.</strong> Laptops came out at desks, and
            phones at the prize table and workshops.
          </li>
        </ul>
        <h3>In 2026, typing came back next to QR</h3>
        <p>
          Venmo lets you pay by code or by username, and the same idea works at a prize table. A QR
          code is faster and avoids typos. A username still works when a phone dies or a scan fails,
          and staff can help from whichever device they have.
        </p>
        <p>
          The 2026 event ran on the 2025 design with that change, plus small updates to type and
          color. Redemption finished on time.
        </p>
        <Media caption="Staff at the prize table during the 2026 hackathon.">
          <Clip
            src="/videos/dubcoin/prize-table-2026.mp4"
            poster="/videos/dubcoin/prize-table-2026-poster.jpg"
            width={1080}
            height={608}
            label="Staff in pink shirts helping a line of hackers redeem prizes with laptops and phones"
          />
        </Media>
      </Section>

      <Section
        id="redesign"
        label="Redesign, 2026"
        title="Meanwhile, I redesigned the dashboard around what hackers use most."
      >
        <p>
          I led a new dashboard, DubCoin flow, and design system, and tested them with three
          hackers. These are the decisions that changed the most.
        </p>

        <h3>Home: the schedule and DubCoins come first</h3>
        <p>
          The bio started out as part of the home page. Hackers didn’t think it would be of any use,
          which fit what we saw in 2025. I moved it behind the profile, where you click to edit it,
          the way other apps do.
        </p>
        <p>
          That left room for what they do use. One hacker said the schedule is what they use the
          most, and hackers also relied on their DubCoin balance, so both now show first.
        </p>
        <Compare
          wide
          early={{
            label: "2025",
            note: "The countdown fills the screen, and DubCoins sit in a corner.",
            src: "/images/DubCoin/compare-home-2025.webp",
            width: 1500,
            height: 1040,
            alt: "2025 home page: a large pink countdown above the start of the schedule",
          }}
          chosen={{
            label: "Redesign",
            note: "The schedule and DubCoin balance sit side by side.",
            src: "/images/DubCoin/compare-home-redesign.webp",
            width: 1500,
            height: 1040,
            alt: "Redesigned home page: a slim countdown above the schedule and a DubCoin balance of 20",
          }}
        />

        <h3>Redeeming: a code or a username</h3>
        <p>
          The backup from the event became part of the design. One screen shows both, with the
          username large enough to read across a table.
        </p>
        <Compare
          early={{
            label: "2025",
            note: "QR code only.",
            src: "/images/DubCoin/compare-redeem-2025.webp",
            width: 1200,
            height: 1200,
            alt: "2025 redeem screen with a name, balance, and QR code",
          }}
          chosen={{
            label: "Redesign",
            note: "QR code and username, with the balance below.",
            src: "/images/DubCoin/compare-redeem-redesign.webp",
            width: 1200,
            height: 1200,
            alt: "Redesigned redeem screen with a QR code, the username annakim, and a balance of 50",
          }}
        />

        <h3>Checking out: a cart or no cart</h3>
        <p>I first designed redemption like a store checkout, then took the cart out.</p>
        <ul className="case-study-cards case-study-cards--two">
          <li>
            <div className="case-study-card-copy">
              <p className="case-study-tag">Early</p>
              <h4>With a cart</h4>
              <p>Add prizes, review the cart total and remaining balance, then check out.</p>
            </div>
          </li>
          <li className="is-chosen">
            <div className="case-study-card-copy">
              <p className="case-study-tag">Chosen</p>
              <h4>No cart</h4>
              <p>Choose a prize, confirm it, and hand it over.</p>
            </div>
          </li>
        </ul>
      </Section>

      <Section
        id="final-solution"
        label="Final design"
        title="Staff can find a hacker, redeem a prize, and fix a mistake on one screen."
      >
        <p>This design has been tested with hackers. It isn’t live yet.</p>
        <div className="case-study-features">
          <Feature
            title="Find a hacker, then redeem"
            description="Scan a code or search a username. Search handles typos and partial names, and both paths lead to the same confirmation."
          >
            <Clip
              src="/videos/dubcoin/staff-find-and-redeem.mp4"
              poster="/videos/dubcoin/staff-find-and-redeem-poster.jpg"
              width={1200}
              height={790}
              label="Staff searching for a hacker, choosing a prize, and confirming the redemption"
            />
          </Feature>
          <Feature
            title="See what they can afford"
            description="Filters narrow the list to prizes a hacker can redeem. Anything out of reach is labeled, so nobody has to do the math."
          >
            <Clip
              src="/videos/dubcoin/prize-filters.mp4"
              poster="/videos/dubcoin/prize-filters-poster.jpg"
              width={1054}
              height={616}
              label="Filtering the prize list by what is in stock and affordable"
            />
          </Feature>
          <Feature
            title="Undo a mistake at the table"
            description="Recent redemptions stay on the same screen, so staff can reverse one without holding up the line."
          >
            <Clip
              src="/videos/dubcoin/undo-redemption.mp4"
              poster="/videos/dubcoin/undo-redemption-poster.jpg"
              width={1200}
              height={790}
              label="Staff undoing a recent redemption from the list beside the prizes"
            />
          </Feature>
        </div>

        <h3>The system behind it</h3>
        <div className="case-study-extras">
          <Extra
            title="Design system"
            description="Figr helped generate a starting point. I directed the color, type, spacing, and components. Buttons are near-black because white on our pink only reaches 3.6:1 contrast."
          >
            <Clip
              src="/videos/dubcoin/design-system-components.mp4"
              poster="/videos/dubcoin/design-system-components-poster.jpg"
              width={1000}
              height={752}
              frame="fill"
              label="Scrolling through design system components, including inputs, toggles, and list rows"
            />
          </Extra>
          <Extra
            title="Dark mode"
            description="The same system in a dark theme, for a dim venue late at night."
          >
            <Clip
              src="/videos/dubcoin/dark-mode.mp4"
              poster="/videos/dubcoin/dark-mode-poster.jpg"
              width={1000}
              height={632}
              frame="fill"
              label="Switching the dashboard from light to dark mode"
            />
          </Extra>
        </div>
      </Section>

      <Section
        id="outcome"
        label="Outcome"
        title="Redemption went from two hours over schedule to on time."
      >
        <ul>
          <li>
            <strong>Live:</strong> the hacker profile, with QR and username redemption. In 2025, 78%
            of checked-in hackers adopted it.
          </li>
          <li>
            <strong>Tested, not live yet:</strong> the redesigned dashboard, DubCoin flow, and
            design system.
          </li>
        </ul>
        <h3>Before the redesign ships</h3>
        <ol className="case-study-steps">
          <li>
            <p>Design for 5 to 9 staff working at once, so two people can’t give away the same item.</p>
          </li>
          <li>
            <p>Raise screen brightness automatically when a hacker opens their code.</p>
          </li>
          <li>
            <p>Work with tech on admin controls for which prizes are visible.</p>
          </li>
        </ol>
      </Section>

      <Section id="reflection" label="Reflection" title="What I’d tell my past self.">
        <ul>
          <li>
            <strong>Test in the real room.</strong> Lighting, lines, and crowded Wi-Fi mattered more
            than how neat the QR prototype looked.
          </li>
          <li>
            <strong>Ask for the data.</strong> The usage files changed the direction of the
            redesign.
          </li>
          <li>
            <strong>An idea you turn down can come back.</strong> Typing lost to QR in 2025, and was
            the right backup a year later.
          </li>
        </ul>
      </Section>
    </CaseStudyLayout>
  );
}
