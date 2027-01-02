// English copy — the reference version.
// Source: docs/VETRINA_TESTI.md in the contracts repo, "EN — the page".
// Later edits are made here.
import { links } from "@/links";
import { sections } from "./sections";
import type { SiteCopy } from "./types";

export const en: SiteCopy = {
  lang: "en",
  path: "/",
  meta: {
    description:
      "A protocol nobody owns. It does not promise returns. It guarantees rules.",
  },
  ui: {
    sections: "Sections",
    language: "Language",
    theme: "Toggle light or dark theme",
    footerLinks: "Footer links",
    constants: "The rules written in the code",
    currentStage: "current stage",
  },
  nav: [
    { label: "Why it exists", href: `#${sections.why}` },
    { label: "The name is the architecture", href: `#${sections.name}` },
    { label: "The proofs", href: `#${sections.proofs}` },
    { label: "Where the project stands", href: `#${sections.status}` },
  ],

  opening: {
    title: "Daimon",
    tagline: "A protocol nobody owns.",
    lead:
      "It has no owner, no administrator, and no minting function. Fees go to those who hold, to those who stake, and to a treasury that only a vote can open. Every parameter, and the token's own code, can be changed only by a public vote followed by seven days in the open — by anyone, including the people who built it, or by no one at all.",
    sub: "It does not promise returns. It guarantees rules.",
    ctaApp: { label: "Launch app", href: links.app },
    ctaPaper: { label: "Read the protocol paper", href: links.protocolPaper },
  },

  constants: [
    { value: "0", label: "owners" },
    { value: "21", unit: "B", label: "supply floor" },
    { value: "7", unit: "days", label: "on every decision" },
    { value: "2", unit: "of 3", label: "guardian signatures" },
    { value: "36", unit: "months", label: "guardian lifespan" },
    { value: "10", unit: "%", label: "fee ceiling" },
  ],

  why: {
    heading: "The problem was never the asset",
    paragraphs: [
      "Most tokens are deployed with an owner: an account that can change fees, freeze transfers, withdraw funds, in many cases mint. Those powers are not hidden — they are written in the contract, visible to anyone who reads it. The question is what stands between those powers and their misuse, and in almost every case the answer is the owner's intentions. Nothing else.",
      "That is not a criticism of anyone's honesty. It is an observation about structure. A system whose safety depends on the continued good faith of a single private key is not a safe system — it is a bet on a person. And a bet that pays out reliably for two years is still a bet.",
      "The pattern is not unique to crypto. Decisions that determine the value of ordinary people's savings are taken by institutions that do not consult those affected and explain themselves afterwards. Inflation is the clearest example: not a natural phenomenon, but a decision taken by a small number of people, whose effect is to reduce the value of savings held by everyone else.",
      "There is a form of dissent that consists of demanding that those in charge behave differently. There is another that consists of building something that does not require them to. This project is the second kind.",
    ],
  },

  name: {
    heading: "The name is the architecture",
    intro: [
      "In ancient Greece the *daimon* was not a demon. It was a guiding spirit that dwelt between gods and mortals — neither above humanity nor beneath it, but alongside. The word comes from a verb meaning *to divide, to apportion a share*.",
      "This protocol was not built and then named. The concept produced the project, and where the two ever conflicted during development, the concept won. Four readings, four mechanisms:",
    ],
    readings: [
      {
        text: "**It gives each their share.** Part of the fees goes to holders, part to those who lock, part to a treasury governed by vote, and part is kept to buy back and burn supply. No share is reserved for an owner or for the team.",
      },
      {
        text: "**Socrates — a restraint, not a command.** His *daimonion* never told him what to do; it only stopped him. The timelock has no opinion about the proposal passing through it: its entire contribution is a refusal conditioned on time.",
        code: "if (block.timestamp < op.readyTimestamp) revert TooEarly();",
      },
      {
        text: "**Plato — the guide is chosen before the question arises.** Voting power is measured at the last block sealed before a proposal was created. Influence bought afterwards, even in the same block, counts for nothing.",
      },
      {
        text: "**Heraclitus — twice.** *Character is destiny*: nobody governs the protocol from above: the only role that can change it is held by a contract, which executes what the community already decided. A guardian can only block: pause the token or cancel a decision, until 2029. It cannot move funds, change a rule, or approve anything. And *everything flows*: a few limits are written into the code itself — no minting, a floor of 21 billion, a fee ceiling, a mandatory delay — so that everything else can move between them. No setting reaches them. Changing the token's limits would take new code, a public vote and seven days in the open.",
      },
    ],
    more: {
      label: "The full reading, with the code for each: protocol paper, Section 2",
      href: links.protocolPaperSection2,
    },
  },

  proofs: {
    heading: "Don't trust this page",
    intro: "Everything above is either true on chain or it isn't. Here is how to check:",
    items: [
      {
        icon: "audit",
        text: "**Independently audited — the full report is public.** 37 findings: one critical, one high, seven medium, twelve low, sixteen informational. Twenty-nine fixed in the code, eight accepted with written reasoning — including the eight, and the reasoning.",
        link: { label: "The report", href: links.auditReport },
      },
      {
        icon: "frozen",
        text: "**Contracts frozen, 203 tests.** The deployed code is byte-identical to the audited tag, and every contract is verified on BscScan and Sourcify. The test suite is public and anyone can run it, and the diff against that tag is verified empty before anything is published.",
        link: { label: "The repository and the tag", href: links.repositoryTag },
      },
      {
        icon: "rehearsed",
        text: "**Rehearsed before being launched.** Thirty-one scenarios on a local fork, then a full deployment on a public test chain — including a complete governance cycle in real time: proposed, voted, queued, seven real days of waiting, executed. Every transaction recorded in a public journal, deviations included.",
        link: { label: "The journals", href: links.journals },
      },
      {
        icon: "monitor",
        text: "**A monitor that watches and cannot touch.** Read-only, no private keys, on a server of its own. It reports the protocol's state every six hours and raises an alarm when something changes that should not.",
        link: { label: "Its specification", href: links.monitorSpec },
      },
      {
        icon: "contracts",
        text: "**The contracts themselves.** Read them, or read what others found in them.",
        link: { label: "The contracts", href: links.contracts },
      },
    ],
  },

  status: {
    heading: "Where it stands",
    stages: [
      {
        label: "Done",
        text: "external audit concluded and published · contracts frozen · two full rehearsals, the second on a public chain · deployed on BNB Smart Chain mainnet, every contract verified · the guardian: two signatures out of three, purely negative powers, expiring 36 months after launch · migration closed on 28 December 2026: DMX no longer converts to DMN",
        links: { 5: { label: "The migration contract", href: links.migrationContract } },
      },
      {
        label: "Now",
        text: "the first public vote is in force: since 29 November 2026, the revenue share of the fees goes 60% to stakers and 40% to the treasury · nothing leaves the treasury without another public vote and seven days of waiting",
        links: { 0: { label: "The proposal", href: links.g1Proposal } },
      },
      {
        label: "Next",
        text: "service modules, each audited independently before deployment",
      },
    ],
    current: 1,
    note: "No dates for what comes next. Every step depends on a public vote and the seven days that precede it.",
    closing: "**The destination is not fixed. The method is.**",
  },

  faq: {
    heading: "What Daimon is not.",
    items: [
      {
        question: "Is it an investment?",
        answer:
          "Not an investment product, and it promises no returns: a shrinking supply does not mechanically increase value.",
      },
      {
        question: "Who can help me if something goes wrong?",
        answer:
          "The rules change only through a public vote and seven days of waiting. Nobody can step in to help you: no support desk can reverse a transaction or recover a lost key.",
      },
      {
        question: "Is the code safe?",
        answer: "The code has been audited; it is not perfect.",
      },
    ],
    terms: { label: "Full terms and disclaimer", href: links.terms },
  },

  footer: {
    nav: [
      { label: "Protocol paper", href: links.protocolPaper },
      { label: "GitHub", href: links.github },
      { label: "X", href: links.x },
      { label: "Telegram", href: links.telegram },
      { label: "Terms and disclaimer", href: links.terms },
      { label: "Contact: info@daimon.money", href: links.contact },
    ],
    official:
      "**The only official address is daimon.money. The app lives at app.daimon.money. Anything else is not us.**",
    disclaimer:
      'Daimon is experimental open-source software provided "as is", without warranties. Nothing here is an offer, a solicitation, or financial advice. You interact directly with smart contracts on a public blockchain, at your own risk. Digital assets can lose all value. Where this page and the deployed code disagree, the code is the only authority.',
  },
};
