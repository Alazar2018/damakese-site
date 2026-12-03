import { frames } from "@/lib/photos";

export const KINDS = [
  "Conference",
  "State occasion",
  "Concert",
  "Exhibition",
  "Launch",
] as const;

export type Kind = (typeof KINDS)[number];

export const practices: {
  index: string;
  kind: Kind;
  title: string;
  line: string;
  detail: string;
  includes: string[];
  image: string;
  imageAlt: string;
}[] = [
  {
    index: "01",
    kind: "Conference",
    title: "Conferences",
    line: "Three halls, four days, one crew.",
    detail: "The stage is built and tested the day before the guests arrive.",
    includes: ["Programme and room plan", "Stage, sound, and screens", "Registration and badges", "A crew that stays for the turnover"],
    image: frames.conference,
    imageAlt: "A speaker at a lectern, with the room listening.",
  },
  {
    index: "02",
    kind: "State occasion",
    title: "State occasions",
    line: "The room is right at six.",
    detail: "A room finished before the first car is at the gate.",
    includes: ["Protocol and running order", "Seating and arrival", "Permits and venue liaison", "A quiet crew at the door"],
    image: frames.state,
    imageAlt: "A banquet room set with white linen and glassware.",
  },
  {
    index: "03",
    kind: "Concert",
    title: "Concerts",
    line: "Doors at six. We are ready at four.",
    detail: "Sound, light, and doors, with the artist and the room on one plan.",
    includes: ["Stage, sound, and light", "Doors and crowd flow", "Artist and rider coordination", "The crew through the last truck"],
    image: frames.concert,
    imageAlt: "Stage lights over a concert audience.",
  },
  {
    index: "04",
    kind: "Exhibition",
    title: "Exhibitions and trade fairs",
    line: "A route through the hall, and a floor that holds.",
    detail: "One route through the hall, from the first concept to the last truck.",
    includes: ["Floor plan and build-up", "Exhibitor services", "Signage and power", "Public hours, then strike"],
    image: frames.exhibition,
    imageAlt: "A wide conference stage with a large screen.",
  },
  {
    index: "05",
    kind: "Launch",
    title: "Launches and activations",
    line: "One idea. The room is built around it.",
    detail: "Every brief gets thinking of its own.",
    includes: ["Concept before suppliers", "The room built around one idea", "Guest list and promotion", "The photograph the brand needs"],
    image: frames.launch,
    imageAlt: "A presenter opening a launch in a seated room.",
  },
];

export const manifesto = [
  "rooted in experience.",
  "driven by creativity.",
  "before the doors open.",
  "the crowd takes over.",
] as const;

export const aboutCopy = {
  opening: "By the time the doors open, the experience has already begun.",
  who: "Damakese Marketing & Events plans campaigns, identities, and produced days from Addis Ababa.",
  years: "A new company, built on more than nine years of team experience.",
  close: "The work now answers to one name.",
};

export const mission = "Help brands communicate clearly, and bring people together.";

export const vision = "Known for original thinking and dependable work.";

export const values: { index: string; title: string; body: string }[] = [
  {
    index: "01",
    title: "Keep our word.",
    body: "A date we confirm is a date we keep. Scope is never quietly reduced in the hope that nobody notices.",
  },
  {
    index: "02",
    title: "Plan for the break.",
    body: "Every plan carries a second plan for the part most likely to fail. “It should be fine” is not a contingency.",
  },
  {
    index: "03",
    title: "Sweat the detail.",
    body: "The chair line, the cable run, the name spelled right on the badge. We do not sign off a room we would not photograph.",
  },
  {
    index: "04",
    title: "Bring an idea.",
    body: "Every brief gets thinking of its own. We do not recycle a concept because it is easier to produce.",
  },
  {
    index: "05",
    title: "Stay in the room.",
    body: "We work to be asked back, not to close one invoice. A small event is never a small client.",
  },
];

export const disciplines: {
    index: string;
    id: string;
    title: string;
  line: string;
  body: string;
  image: string;
  imageAlt: string;
}[] = [
  {
    index: "01",
    id: "marketing",
    title: "Marketing and brand activations",
    line: "Give people a reason to stop.",
    body: "Campaigns and launches that give people a reason to stop.",
    image: "/img/adedotun-adegborioye--xW1mO33bWw-unsplash.jpg",
    imageAlt: "A crowd facing a lit stage, with screens on either side.",
  },
  {
    index: "02",
    id: "branding",
    title: "Branding and creative communication",
    line: "An identity that holds together.",
    body: "An identity that still holds from the sign to the stage.",
    image: "/addis/table.jpg",
    imageAlt: "A woven basket of roasted barley, edged in green.",
  },
  {
    index: "03",
    id: "events",
    title: "Event management and production",
    line: "Before the doors open.",
    body: "One plan for the client, the crew, and the suppliers.",
    image: "/img/arindam-mahanta-z1Mr51q7tRg-unsplash.jpg",
    imageAlt: "A band on stage under blue and green light, with the crowd in front.",
  },
  {
    index: "04",
    id: "concerts",
    title: "Concerts and live entertainment",
    line: "The moment the crowd takes over.",
    body: "The room is ready before the crowd takes over.",
    image: "/img/bemnet-mesfin-XqrA7pnJqYA-unsplash.jpg",
    imageAlt: "A performer reaching into the crowd from a blue-lit stage.",
  },
];

export const howWeWork = [
  "The question: what do we want people to take away?",
  "The audience, the setting, and what makes the brief worth doing.",
  "One plan for the client, the crew and the suppliers.",
  "What could shift, and who makes the call when it does.",
  "Delivery and handover. We stay until the work is done.",
];

export const faqs: { question: string; answer: string }[] = [
  {
    question: "What events does Damakese produce?",
    answer: "Campaigns, identities, concerts, exhibitions, trade fairs, and institutional days.",
  },
  {
    question: "What is included?",
    answer: "The concept, the plan, the suppliers, and a crew on the day.",
  },
  {
    question: "How far ahead should we book?",
    answer: "A large day wants two to six months. A smaller room can move faster.",
  },
  {
    question: "How much does it cost?",
    answer: "The quote follows the date, the room, and what the day has to achieve.",
  },
  {
    question: "Do you work only in Addis Ababa?",
    answer: "Addis Ababa is home. The programme can travel when the brief does.",
  },
];

export const workLanes = ["All", "Marketing", "Branding", "Events", "Concerts"] as const;
export type WorkLane = (typeof workLanes)[number];

export type WorkPiece = {
  id: string;
  lane: Exclude<WorkLane, "All">;
  badge: string;
  title: string;
  line: string;
  image: string;
  video?: string;
};

export function laneForKind(kind: string): Exclude<WorkLane, "All"> {
  if (kind === "Concert") return "Concerts";
  if (kind === "Launch") return "Marketing";
  return "Events";
}

export const workPieces: WorkPiece[] = [
  {
    id: "film-crowd",
    lane: "Concerts",
    badge: "Concerts",
    title: "The crowd",
    line: "A live show, from the door to the last cue. Reference film of the kind of night we produce.",
    image: frames.concert,
    video: "https://videos.pexels.com/video-files/2022395/2022395-sd_640_360_30fps.mp4",
  },
  {
    id: "film-stage",
    lane: "Concerts",
    badge: "Concerts",
    title: "The stage",
    line: "Lights, sound, and a stage that is finished before the first guest is in the room.",
    image: frames.stage,
    video: "https://videos.pexels.com/video-files/854216/854216-sd_640_360_25fps.mp4",
  },
  {
    id: "film-room",
    lane: "Events",
    badge: "Events",
    title: "The room",
    line: "The hour before doors. The plan is already in the room.",
    image: frames.hall,
    video: "https://videos.pexels.com/video-files/853889/853889-sd_640_360_25fps.mp4",
  },
  {
    id: "film-brief",
    lane: "Events",
    badge: "Events",
    title: "The brief",
    line: "A working room, where the day is still being written.",
    image: frames.conference,
    video: "https://videos.pexels.com/video-files/3571264/3571264-sd_640_360_30fps.mp4",
  },
  {
    id: "campaign-stop",
    lane: "Marketing",
    badge: "Marketing",
    title: "A reason to stop",
    line: "Campaigns and brand activations that give people a reason to pay attention.",
    image: frames.launch,
  },
  {
    id: "campaign-identity",
    lane: "Branding",
    badge: "Branding",
    title: "An identity that holds",
    line: "Visual identities and event branding that carry from the sign to the stage.",
    image: frames.about,
  },
  {
    id: "campaign-fair",
    lane: "Events",
    badge: "Events",
    title: "The fair floor",
    line: "A route through the hall, with signage that holds for the public hours.",
    image: frames.exhibition,
  },
  {
    id: "campaign-launch",
    lane: "Marketing",
    badge: "Marketing",
    title: "The launch",
    line: "One idea, and a room built around it.",
    image: frames.fair,
  },
  {
    id: "event-doors",
    lane: "Events",
    badge: "Events",
    title: "Before the doors",
    line: "Corporate and institutional days, finished before the first car is at the gate.",
    image: frames.hall,
  },
  {
    id: "event-congress",
    lane: "Events",
    badge: "Events",
    title: "The congress",
    line: "Three halls, one plan, a crew that stays for the turnover.",
    image: frames.conference,
  },
  {
    id: "event-protocol",
    lane: "Events",
    badge: "Events",
    title: "The protocol room",
    line: "Arrival, seating, and a room that is right before six.",
    image: frames.state,
  },
  {
    id: "event-show",
    lane: "Concerts",
    badge: "Concerts",
    title: "The show",
    line: "Concerts and live programmes, from rehearsal to the last truck.",
    image: frames.concert,
  },
];

export const clientMarks: { name: string; short: string; src: string }[] = [
  { name: "Vortex Visual Electronics", short: "Vortex Visual", src: "/clients/vortex-visual.png" },
  { name: "Sheger Wedding Store", short: "Sheger", src: "/clients/sheger.png" },
  { name: "Addis Jazz Festival", short: "Addis Jazz", src: "/clients/addis-jazz.png" },
  { name: "Selam Ethiopia", short: "Selam Ethiopia", src: "/clients/selam-ethiopia.png" },
  { name: "Ethiopian Gastronomy Festival Expo", short: "Gastronomy Expo", src: "/clients/gastronomy-expo.png" },
  { name: "Golden Plate Restaurant", short: "Golden Plate", src: "/clients/golden-plate.png" },
  { name: "Heni's", short: "Heni's", src: "/clients/henis.png" },
  { name: "Zeleman", short: "Zeleman", src: "/clients/zeleman.png" },
  { name: "Craft Addis", short: "Craft Addis", src: "/clients/craft-addis.png" },
  { name: "Addis Ababa City Administration Bureau of Youth and Sport", short: "Youth and Sport", src: "/clients/youth-sport.png" },
  { name: "Addis Ababa City Administration Labor and Skills Bureau", short: "Labor and Skills", src: "/clients/labor-skills.png" },
  { name: "Office of the Mayor, Addis Ababa", short: "Office of the Mayor", src: "/clients/office-of-the-mayor.png" },
  { name: "Addis Ababa Tourism Commission", short: "Tourism Commission", src: "/clients/aatc.png" },
];

export const partnerSectors = ["All", "Brands", "Live", "Institutions", "Exhibitions"] as const;
export type PartnerSector = (typeof partnerSectors)[number];

export const partners: { name: string; sector: Exclude<PartnerSector, "All">; line: string }[] = [
  { name: "Brand activations", sector: "Brands", line: "A campaign people can walk into." },
  { name: "Product launches", sector: "Brands", line: "One idea, and the room built around it." },
  { name: "Visual identities", sector: "Brands", line: "A direction that holds from the sign to the stage." },
  { name: "Consumer campaigns", sector: "Brands", line: "A reason to stop, take part, or try something new." },
  { name: "Concert promoters", sector: "Live", line: "The show, from the door to the last cue." },
  { name: "Artists", sector: "Live", line: "Rehearsal, backstage, and the rider in the same plan." },
  { name: "Production teams", sector: "Live", line: "Sound, light, and a crew that stays through strike." },
  { name: "Cultural programmes", sector: "Live", line: "A live moment people remember after they leave." },
  { name: "Ministries", sector: "Institutions", line: "Protocol, arrival, and a room that is finished early." },
  { name: "Embassies", sector: "Institutions", line: "A quiet crew, and the name spelled right." },
  { name: "Associations", sector: "Institutions", line: "Congresses and the rooms between the sessions." },
  { name: "Corporate houses", sector: "Institutions", line: "Meetings and institutional days with one plan." },
  { name: "Trade fairs", sector: "Exhibitions", line: "A route through the hall, and a floor that holds." },
  { name: "Exhibitors", sector: "Exhibitions", line: "Power, signage, and public hours that start on time." },
  { name: "Multi-hall programmes", sector: "Exhibitions", line: "Several rooms, one crew, one running order." },
  { name: "International brands", sector: "Exhibitions", line: "A first room in Ethiopia, planned before the quote." },
];

export const stories: {
  slug: string;
  date: string;
  title: string;
  lede: string;
  body: string;
  image: string;
  imageAlt: string;
}[] = [
  {
    slug: "one-name",
    date: "9 November 2026",
    title: "A new company. Nine years in the work.",
    lede: "Damakese is a new name for a team that has already spent years inside Ethiopia’s biggest rooms.",
    body: "The thinking, the plan, and the crew now answer to one name.",
    image: frames.hall,
    imageAlt: "A hall set for an audience, before the doors open.",
  },
  {
    slug: "four-ways",
    date: "20 October 2026",
    title: "Four ways the work shows up.",
    lede: "A campaign, an identity, a produced day, or a live show. The brief decides which one leads.",
    body: "A launch keeps the brand. A concert keeps the plan.",
    image: frames.launch,
    imageAlt: "A presenter opening a seated launch.",
  },
  {
    slug: "before-doors",
    date: "8 September 2026",
    title: "Before the doors open.",
    lede: "By the time people arrive, the experience has already started.",
    body: "The stage is tested the day before.",
    image: frames.conference,
    imageAlt: "A speaker and a listening room.",
  },
  {
    slug: "the-crowd",
    date: "12 August 2026",
    title: "The moment the crowd takes over.",
    lede: "Live shows are a plan, until the room decides they are a night.",
    body: "The room is ready before that moment arrives.",
    image: frames.concert,
    imageAlt: "Stage lights over a concert audience.",
  },
];

export const roles: {
  slug: string;
  desk: string;
  title: string;
  type: string;
  line: string;
  summary: string;
  asks: string[];
}[] = [
  {
    slug: "open-application",
    desk: "Studio",
    title: "Open application",
    type: "Write in",
    line: "A role we have not listed, and the work you actually do.",
    summary:
      "If the seat you want is not on this board, write anyway. Tell us the work you have already done in rooms, campaigns, or on a stage, and the kind of day you want to be responsible for.",
    asks: [
      "A short note on the work you want to do here.",
      "Where you have done that work before.",
      "A way to reach you.",
    ],
  },
  {
    slug: "event-producer",
    desk: "Events",
    title: "Event producer",
    type: "A seat",
    line: "Own the day from the brief to the handover.",
    summary:
      "The producer keeps one plan for the client, the crew, and the suppliers. You hold the date, the room, and the question of what people should take away.",
    asks: [
      "You have produced conferences, launches, or institutional days.",
      "You speak early when something affects the plan.",
      "You stay through delivery, not only through the meeting where the idea was agreed.",
    ],
  },
  {
    slug: "production-coordinator",
    desk: "Production",
    title: "Production coordinator",
    type: "A seat",
    line: "The schedule, the suppliers, and the room on the day.",
    summary:
      "You turn the plan into a running order: who arrives, what is built, and what has to be finished before the doors. The details are the job.",
    asks: [
      "You can hold a schedule and a supplier list at the same time.",
      "You have been on site for build, show, and strike.",
      "You write things down so the next person can pick them up.",
    ],
  },
  {
    slug: "creative",
    desk: "Branding",
    title: "Creative",
    type: "A seat",
    line: "An identity that still holds when it reaches the room.",
    summary:
      "You give a brief its own thinking: the campaign, the identity, and the way that direction shows up on signage, print, and the stage.",
    asks: [
      "A portfolio of identities, campaigns, or event branding.",
      "You can explain what the audience is meant to do, not only how it looks.",
      "You care about the name being spelled right on the thing people hold.",
    ],
  },
  {
    slug: "stage-and-technical",
    desk: "Live",
    title: "Stage and technical",
    type: "A seat",
    line: "Sound, light, cues, and a stage that is ready early.",
    summary:
      "You look after the technical side of concerts and live programmes: rehearsals, show cues, and the crew that stays until the last truck.",
    asks: [
      "You have run sound, light, or stage on a live show.",
      "You can read a rider and say what the room can actually do.",
      "You rehearse the cue before the crowd is in the building.",
    ],
  },
];
