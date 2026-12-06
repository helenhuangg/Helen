import { CalendarDays, Search, ClipboardList } from "lucide-react";
import CaseStudyLayout from "../CaseStudyLayout";
import styles from "../case-study.module.css";
import DirectoryComparison from "./DirectoryComparison";
import DecisionComparison from "./DecisionComparison";
import decisionStyles from "./decisions.module.css";

const facts = [
  ["Role", "Product Designer"],
  ["Timeline", "Oct 2026 – Nov 2026"],
  ["Software", "Figma"],
  ["Team", "YaleClubs Dev Team"],
];

const sections = [
  {
    id: "design",
    label: "Design Decisions",
    title: "Designing around how students actually explore",
    paragraphs: [
      "I focused the experience around finding a club, understanding it, and deciding what to do next. Search and filters support exploration. Club profiles bring key details together, and events give students a lower-pressure way to engage before committing.",
    ],
  },
  {
    id: "reflection",
    label: "Reflection",
    title: "Designing for my own community",
    paragraphs: [
      "I’ve always been shy, and joining clubs gave me opportunities I wouldn’t have had otherwise. Designing something I’d actually want to use made me think about what it means to feel seen through design. I wanted students like me to feel welcome before they ever walked into a meeting.",
      "Research made me more confident in my decisions. My own experience gave me a place to start, and student feedback helped me see which problems mattered beyond my own. Next, I’d run comparative usability tests with the original and redesigned sites to see whether students can find a club that fits and figure out how to attend their first meeting.",
    ],
  },
];

const decisions = [
  {
    image: "filters",
    beforeAlt: "Original filters opened in a modal over the directory",
    title: "Side Panel Filter",
    description: "I moved filters into a sidebar so students can refine the list without losing sight of their results. They can narrow clubs by interest, membership process, or time commitment.",
    alt: "Filter sidebar showing categories, membership processes, and commitment levels",
  },
  {
    image: "card",
    beforeAlt: "Original club card with a follower count and a truncated description",
    title: "Club Cards",
    description: "I brought membership details onto the cards. Students can see what a club does, whether it’s open to join, and if it’s accepting members as they browse.",
    alt: "Club card for Yale Computer Society showing tags and recruitment status",
  },
  {
    image: "search",
    beforeAlt: "Original directory showing the search field and filter button above the results",
    title: "Search",
    description: "I put active filters below the search bar so students can see and remove them individually. For students who aren’t sure what to look for, “I’m Feeling Lucky” suggests a random club, borrowing the idea from CourseTable.",
    alt: "Search area with removable filter chips and an I’m Feeling Lucky link",
  },
  {
    image: "profile",
    beforeAlt: "Original club profile showing a description, contact links, and board members",
    title: "Club Profile Modal",
    description: "I designed an expandable profile for details like upcoming events and club contacts. Students can take a closer look, then return to their place in the directory.",
    alt: "Expanded Yale Computer Society profile with an event listing and club contacts",
  },
] as const;

const painPoints = [
  { Icon: CalendarDays, percent: "73%", title: "Hard to track events" },
  { Icon: Search, percent: "64%", title: "Hard to find clubs" },
  { Icon: ClipboardList, percent: "58%", title: "Unclear how to join" },
];

const outline = [
  { id: "summary", label: "TL;DR" },
  { id: "context", label: "Context" },
  { id: "problem", label: "Problem" },
  ...sections.map(({ id, label }) => ({ id, label })),
];

export default function YaleClubs() {
  return (
    <CaseStudyLayout
      cover={{
        src: "/images/yale-clubs-cover-sky.jpg",
        preview: {
          src: "/images/yaleclubs-case-study-preview.png",
          alt: "Redesigned YaleClubs directory with sidebar filters, club cards, and the site footer",
        },
        alt: "",
      }}
      sections={outline}
    >
      <h1>
        Helping Yale students go from discovering a club to showing up for their
        first meeting
      </h1>
      <dl className={styles.facts}>
        {facts.map(([label, value]) => (
          <div key={label}>
            <dt>{label}</dt>
            <dd>{value}</dd>
          </div>
        ))}
      </dl>
      <section
        id="summary"
        className={styles.summary}
        aria-labelledby="yale-clubs-summary"
      >
        <p className={styles.label}>TL;DR</p>
        <h2 id="yale-clubs-summary">
          Finding your people shouldn’t be this hard
        </h2>
        <p>
          I kept noticing the same thing: when Yalies who were struggling to
          make friends asked for advice, the answers always came back to{" "}
          <strong>join a club</strong>.
        </p>
        <p>
          Between overflowing newsletters, crowded extracurricular bazaars, and
          easily missed social posts, even figuring out when to show up could feel
          overwhelming. I wanted the redesign to make that easier.
        </p>
        <div>
          <h3>This included:</h3>
          <ul className={`${styles.tasks} list-disc pl-6 text-sm`}>
            <li>
              <strong>Led the redesign.</strong> As the sole product designer, I
              used student feedback to identify where club discovery and joining
              could be easier.
            </li>
            <li>
              <strong>Redesigned the core experience.</strong> I designed club
              discovery, search and filters, club profiles, and events.
            </li>
            <li>
              <strong>Worked with the development team.</strong> I presented
              concepts and walked the team through design decisions and how the
              interactions should work.
            </li>
          </ul>
        </div>
      </section>
      <DirectoryComparison />
      <section id="context" className={styles.section}>
        <div className={styles.sectionHeading}>
          <p className={styles.label}>Context</p>
          <h2>Club information was scattered across campus</h2>
        </div>
        <p>
          Yale College has about{" "}
          <strong>500 registered student organizations</strong>. Yale directs
          students to <strong>Yale Connect</strong>, its campus platform for
          student groups, to find club details and contacts.{" "}
          <a
            className="underline underline-offset-2"
            href="https://studentorgs.yale.edu/group-management/find-an-organization"
          >
            Source: Yale College Student Organizations
          </a>
        </p>
        <p>
          When I tried browsing Yale Connect, repeated logins and long filter
          lists made it easy to lose my place. I still had to piece together
          when clubs met and how to join from newsletters, social posts, and the
          extracurricular bazaar.
        </p>
        <p>
          YaleClubs, a Yale Computer Society project, gave students a dedicated
          place to browse. I wanted to help them get from finding a club to
          actually showing up.
        </p>
      </section>
      <section id="problem" className={styles.section}>
        <div className={styles.sectionHeading}>
          <p className={styles.label}>Problem</p>
          <h2>Could I see myself in this club?</h2>
        </div>
        <p>
          Students could browse club names, but it was harder to tell what a club
          actually did, when it met, or whether it was accepting new members.
        </p>
        <p>
          I reviewed user feedback from <strong>over 50 responses</strong>.
        </p>
        <div className="grid gap-4">
          <h3>Pain points</h3>
          <dl className="grid grid-cols-[repeat(auto-fit,minmax(min(100%,155px),1fr))] gap-3">
            {painPoints.map(({ Icon, percent, title }) => (
              <div
                key={title}
                className="grid gap-1.5 rounded-[3px] border border-[#d9e0e7] bg-[#f3f6fa] p-3"
              >
                <dt className="flex items-center gap-2 text-sm font-semibold">
                  <Icon
                    size={16}
                    strokeWidth={1.6}
                    aria-hidden="true"
                    className="shrink-0 text-[#45658a]"
                  />
                  {title}
                </dt>
                <dd className="font-[family-name:var(--font-eb-garamond)] text-2xl leading-none text-[#1a2d3e]">
                  {percent}
                </dd>
              </div>
            ))}
          </dl>
        </div>
        <p>
          <strong>What this meant for the design:</strong> Help students find a
          club that feels right, see when it meets, and know how to join.
        </p>
        <figure className="grid gap-2 border-s-2 border-[#b3bfcb] ps-4">
          <blockquote className={`${styles.uprightQuote} !pl-0`}>
            “A club directory answers ‘What exists?’; students also need to know
            ‘How do I actually become part of it?’”
          </blockquote>
          <figcaption className={styles.label}>Student quote</figcaption>
        </figure>
        <div
          className={`${styles.guidingQuestion} grid gap-3 rounded-[3px] border border-[#bbc9d8] bg-[#edf3fa] p-5`}
        >
          <h3 className={styles.label}>Guiding Question</h3>
          <p>
            How might we make it less intimidating to find a club that feels
            right and show up for the first time?
          </p>
        </div>
      </section>
      {sections.map(({ id, label, title, paragraphs }) => (
        <section key={id}
          id={id}
          className={id === "design" ? `${styles.section} ${decisionStyles.section}` : styles.section}>
          <div className={styles.sectionHeading}>
            <p className={styles.label}>{label}</p>
            <h2>{title}</h2>
          </div>
          {paragraphs.map((paragraph) => (
            <p key={paragraph}>{paragraph}</p>
          ))}
          {id === "design" && (
            <div className={decisionStyles.decisions}>
              {decisions.map((decision) => (
                <DecisionComparison key={decision.image} {...decision} />
              ))}
            </div>
          )}
        </section>
      ))}
    </CaseStudyLayout>
  );
}
