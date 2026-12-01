/**
 * Point Pleasant Founding Advisory Committee announcement.
 *
 * Copy is approved word for word (spec v3, 1 December 2026; see spec/point-pleasant-announcement-cursor-spec.md, local only).
 * Do not reword. Strings carry no surrounding quote marks; the Testimonial
 * component adds typographic quotes.
 */

/**
 * Go-live switch. While false the page is `noindex, nofollow` and stays out of
 * the sitemap. Flip to true only after the remaining gates in the spec are met
 * (Point Pleasant's wording approval was received 1 December 2026; still needed:
 * Vishnu approves the preview and the publish date is set). The llms.txt News
 * block (spec section 10) is added by hand in the same go-live commit.
 */
export const PP_ANNOUNCEMENT_LIVE = false;

/** Single source for every date on the page, in America/Halifax (AST, UTC-4). */
export const PP_PUBLISHED_ISO = "2026-11-30T09:00:00-04:00";
export const PP_PUBLISHED_LABEL = "November 30, 2026";

export const PP_PATH = "/news/point-pleasant-founding-advisory-committee";

export const PP_ORG = "Point Pleasant Child Care Centre";

export const PP_META = {
  title: "Point Pleasant Child Care Centre Joins Acorns Nest | Halifax",
  description:
    "Halifax's Point Pleasant Child Care Centre is the first member of Acorns Nest's Founding Advisory Committee, helping shape the app for directors and educators.",
  imageAlt:
    "Point Pleasant Child Care Centre and Acorns Nest: Point Pleasant Child Care Centre joins the Acorns Nest Founding Advisory Committee",
} as const;

export const PP_ARTICLE = {
  h1: "Point Pleasant Child Care Centre joins the Acorns Nest Founding Advisory Committee",
  subhead: "A Halifax centre, helping shape the app built for directors and educators like them.",
  /** Rendered as: `${leadBefore}<time>${PP_PUBLISHED_LABEL}</time>${leadAfter}` */
  leadBefore: "Halifax, Nova Scotia, ",
  leadAfter:
    ": Point Pleasant Child Care Centre has joined Acorns Nest, a Halifax-built childcare management app for daycare directors and educators, as the first member of its Founding Advisory Committee.",
  intro: [
    "We're proud to share that Point Pleasant Child Care Centre has joined Acorns Nest as the first member of our Founding Advisory Committee, as our Founding Advisory Partner.",
    "Point Pleasant Child Care Centre began using Acorns Nest in August 2026. Since then, the partnership has involved ongoing collaboration, with features being tested, refined and developed around the realities of operating a licensed child care centre. This includes the day-to-day demands of educators, the administrative responsibilities of directors, and the documentation, record-keeping and licensing requirements that are essential to running a high-quality program. By working alongside an established centre with decades of experience in early learning, Acorns Nest has been able to develop its platform with insight from the people who understand these demands firsthand.",
  ],
  committee: {
    title: "Introducing the Founding Advisory Committee",
    body: [
      "The Founding Advisory Committee is a small group of licensed childcare centres who help guide how Acorns Nest grows. Its members are directors and educators who live the realities of a centre every day, and they bring that experience to the table as we build.",
      "We created the committee because we believe childcare software should be shaped by the people who use it, not designed from the outside. Directors know where the pressure in a day really comes from. Educators know what helps in the room and what gets in the way. Families know what gives them peace of mind. The committee brings those voices into Acorns Nest from the very beginning.",
    ],
  },
  bothSides: {
    title: "Both sides of the day, covered",
    intro:
      "Every childcare day has two sides: the directors and educators running the centre, and the parent waiting to hear how their child's day went. Acorns Nest is built to see both.",
    cards: [
      {
        lead: "The director and educator view, from our Founding Advisory Committee.",
        body: "Point Pleasant and future committee members bring the realities of running a licensed centre straight into how we build: the pressure, the pace, and what actually helps a team get through the day.",
      },
      {
        lead: "The parent's view, from our founders.",
        body: "One of our founders is a parent himself. He knows the questions a parent asks at pickup, and the quiet worry of wondering how their child's day went.",
      },
    ],
    outro:
      "Bringing both together means families get the confidence they're looking for, and directors and educators aren't stretched thin to provide it. That's the balance Acorns Nest is built on.",
  },
  keyFacts: {
    title: "Key facts",
    items: [
      "Point Pleasant Child Care Centre is in Halifax, Nova Scotia",
      "The centre was established in 1979",
      "It began using Acorns Nest in August 2026",
      "It is the first member of the Acorns Nest Founding Advisory Committee",
    ],
  },
  why: {
    title: "Why it matters",
    intro:
      "A product built only by its makers can drift away from real life. The committee keeps us grounded. It helps us make sure that:",
    bullets: [
      "what we build solves real problems that directors and educators face, not imagined ones",
      "the app supports educators instead of adding to their workload",
      "families stay informed without putting pressure on staff",
      "the product stays calm, practical and true to how licensed centres in Nova Scotia actually run",
    ],
    outro:
      "Their guidance helps shape our priorities. The responsibility for the product, and for getting it right, stays with us.",
  },
  whyPp: {
    title: "Why Point Pleasant",
    body: [
      "Established in 1979, Point Pleasant Child Care Centre has been a part of Halifax's early learning community for more than four decades. Throughout that time, the centre has remained committed to providing high-quality, engaging learning environments for children while continually evolving alongside the early learning sector. With a team that brings decades of combined experience, including many educators who have dedicated 10 to 30 years to the field, Point Pleasant has developed a depth of practical knowledge and expertise that extends well beyond its own classrooms. The centre has become a recognized example of quality in early learning in Nova Scotia, serving as a resource, mentor and source of inspiration for others in the sector.",
      "Point Pleasant has seen Acorns Nest up close, in real rooms on real days. They've been candid about what works, what doesn't, and what educators and children genuinely need from the tools they use. Their commitment to children, families and their team, combined with decades of hands-on experience and a willingness to continually reflect, question and improve, made them an ideal founding partner. For Acorns Nest, having the opportunity to learn from a centre with this level of experience and commitment to quality has been invaluable. And for a young company, there is no stronger vote of confidence than a centre choosing to keep building alongside us.",
    ],
  },
  everywhere: {
    title: "What it means for directors and educators everywhere",
    body: "For educators and directors, our commitment to quality means creating tools that genuinely support the work happening every day in early learning environments. The features and resources within Acorns Nest are shaped by the voices, experiences and expertise of the people who know this work best: the educators, directors and teams who show up for children and families every day. Through collaboration we strive to ensure the product remains practical, purposeful and responsive to the realities of early learning. As Acorns Nest grows, this commitment to listening, learning and continually improving will remain at the heart of what we do, creating tools that support educators in their work and help make the day a little lighter for everyone.",
  },
  halifax: {
    title: "Made in Halifax, for Nova Scotia",
    /** "licensed centres in Nova Scotia and Atlantic Canada" links to /nova-scotia. */
    before: "Acorns Nest is built here by a local team, for ",
    linkText: "licensed centres in Nova Scotia and Atlantic Canada",
    linkHref: "/nova-scotia",
    after:
      ". The Founding Advisory Committee keeps that local connection at the heart of what we do.",
  },
  pilot: {
    title: "Become a pilot centre",
    body: [
      "We're welcoming a small number of licensed Nova Scotia centres to pilot Acorns Nest. Pilot centres work closely with our team, see what's coming before others do, and help shape the product from the ground up. Seats on our Founding Advisory Committee are offered to centres from our pilot group, so piloting is the first step toward a seat at the table.",
      "If you're a director or educator who wants a real voice in the tools your centre uses, we'd love to hear from you.",
    ],
    primaryCta: { label: "Express pilot interest", href: "/#walkthrough" },
    secondaryCta: { label: "Book a director walkthrough", href: "/book" },
  },
  closing: {
    line: "Built for directors and educators, with families kept close.",
    cta: { label: "See how Acorns Nest works", href: "/#product" },
  },
} as const;

export const PP_QUOTES = {
  director:
    "We've been approached by many of the leading apps in the industry. They all focus on the parent side, which puts more pressure on directors and staff. Acorns Nest is built around what a director actually needs, keeping parents in mind without losing that focus.",
  educator:
    "At another centre I worked at, the app required two photos per child every day, so it felt like a sales app. Acorns Nest has zero pressure. It eases my day-to-day reporting and makes my day simpler.",
} as const;

/** Visible FAQ and FAQPage JSON-LD read from this one list, so they always match. */
export const PP_FAQ = [
  {
    question: "What is the Acorns Nest Founding Advisory Committee?",
    answer:
      "The Founding Advisory Committee is a small group of licensed childcare centres who help guide how Acorns Nest grows. Its members are directors and educators who live the realities of a centre every day, and they bring that experience to the table as we build.",
  },
  {
    question: "Who is the first member?",
    answer:
      "Point Pleasant Child Care Centre has joined Acorns Nest as the first member of our Founding Advisory Committee, as our Founding Advisory Partner.",
  },
  {
    question: "How long has Point Pleasant been using Acorns Nest?",
    answer: "Point Pleasant Child Care Centre began using Acorns Nest in August 2026.",
  },
  {
    question: "How can a centre join?",
    answer:
      "We're welcoming a small number of licensed Nova Scotia centres to pilot Acorns Nest. Pilot centres work closely with our team, see what's coming before others do, and help shape the product from the ground up. Seats on our Founding Advisory Committee are offered to centres from our pilot group, so piloting is the first step toward a seat at the table. If you're a director or educator who wants a real voice in the tools your centre uses, we'd love to hear from you.",
  },
] as const;

/** Homepage banner and teaser. */
export const PP_HOME = {
  bannerText: "Point Pleasant Child Care Centre joins our Founding Advisory Committee",
  readLink: "Read: Point Pleasant joins our Founding Advisory Committee",
  teaserTitle: "Point Pleasant Child Care Centre joins our Founding Advisory Committee",
  teaserBody: PP_ARTICLE.intro[0],
} as const;
