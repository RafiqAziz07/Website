import { slugifyCategory } from "../utils/site.js";

const categoryMeta = [
  {
    name: "World",
    slug: "world",
    description: "Diplomacy, climate, infrastructure, and society moving across borders in real time.",
    palette: ["#091726", "#144f7a", "#00b4d8"],
  },
  {
    name: "Technology",
    slug: "technology",
    description: "Devices, platforms, cybersecurity, and the systems quietly reshaping modern life.",
    palette: ["#0a1220", "#176178", "#41d3ff"],
  },
  {
    name: "Business",
    slug: "business",
    description: "Markets, retail, logistics, and the strategic shifts driving the global economy.",
    palette: ["#0d1728", "#1b5b46", "#31d0aa"],
  },
  {
    name: "AI",
    slug: "ai",
    description: "Applied artificial intelligence, product rollouts, and policy debates that matter right now.",
    palette: ["#10132a", "#2747c7", "#66c7ff"],
  },
  {
    name: "Health",
    slug: "health",
    description: "Care delivery, prevention, research, and public health innovation around the world.",
    palette: ["#0d1823", "#0d7664", "#54db93"],
  },
  {
    name: "Sports",
    slug: "sports",
    description: "Competition, recovery, streaming, and fan culture through a modern global lens.",
    palette: ["#0c1625", "#9a431b", "#ff9b5a"],
  },
];

export const categories = categoryMeta;

export const popularTags = [
  "Climate",
  "Startups",
  "Policy",
  "Markets",
  "Cybersecurity",
  "AI Chips",
  "Public Health",
  "Football",
  "Media",
  "Mobility",
];

const articleSeeds = [
  {
    id: "climate-grid-alliance",
    category: "World",
    tag: "Breaking",
    title: "Regional climate pact unlocks a shared clean-energy grid across three capitals",
    description: "A new cross-border agreement aims to stabilize peak demand by pooling solar, wind, and battery reserves between neighboring cities.",
    author: "Mila Navarro",
    context: "Officials say the pact is designed to cut outages during heat spikes while reducing the cost of emergency power imports for households and transit systems.",
    impact: "Energy analysts see the move as a practical model for climate cooperation: less symbolic summit language, more infrastructure that produces visible savings within months.",
    outlook: "The first linked substations are expected to come online this summer, with the wider rollout contingent on new digital coordination tools for balancing demand.",
    featured: true,
    trending: true,
  },
  {
    id: "flood-warning-corridors",
    category: "World",
    tag: "Climate",
    title: "Coastal cities pilot AI-driven flood warning corridors to speed neighborhood evacuations",
    description: "Urban resilience teams are combining street sensors and public transit data to guide residents away from fast-changing flood zones.",
    author: "Rina Patel",
    context: "Instead of a single citywide alert, the system pushes hyperlocal routing suggestions that adjust as roads close and stormwater barriers are repositioned.",
    impact: "Emergency planners say the approach could reduce bottlenecks for dense waterfront districts where standard evacuation maps become outdated within minutes.",
    outlook: "Three more ports are set to test the corridor model before the next storm season, with local broadcasters preparing dedicated alert formats for mobile viewers.",
  },
  {
    id: "digital-customs-lanes",
    category: "World",
    tag: "Trade",
    title: "Global shipping routes reopen faster as digital customs lanes replace manual cargo checks",
    description: "Ports are using shared logistics records to clear low-risk cargo in hours instead of days, helping retailers rebuild delivery confidence.",
    author: "Jonas Kim",
    context: "Customs agencies now verify shipment histories before vessels dock, allowing inspectors to focus on anomalies rather than every inbound container.",
    impact: "Freight operators believe the time savings could soften price spikes for electronics, pharmaceuticals, and household essentials during supply disruptions.",
    outlook: "Trade groups want the same framework extended to rail hubs next, especially for inland corridors linking warehouses to manufacturing centers.",
  },
  {
    id: "youth-media-coops",
    category: "World",
    tag: "Media",
    title: "Youth-led media cooperatives reshape local election coverage with neighborhood-first reporting",
    description: "Small newsroom collectives are producing multilingual explainers and turnout guides for younger audiences traditionally missed by national outlets.",
    author: "Lina Okafor",
    context: "The cooperatives rely on text messaging, short-form video, and volunteer fact-checking to respond quickly to rumors spreading across community channels.",
    impact: "Civic groups say the format builds trust because the reporting feels specific, practical, and grounded in the daily questions voters actually ask.",
    outlook: "Several public broadcasters are exploring partnerships that would syndicate the strongest co-op reporting during regional debates later this year.",
  },
  {
    id: "liquid-loop-data-centers",
    category: "Technology",
    tag: "Infrastructure",
    title: "Chipmakers race to cool data centers with liquid loops instead of louder industrial fans",
    description: "New cooling systems promise lower energy bills and quieter urban facilities as AI workloads continue to climb.",
    author: "Sofia Hart",
    context: "Operators are redesigning server rooms around sealed coolant pathways that capture excess heat and redirect it for nearby commercial buildings.",
    impact: "The shift matters because power and heat are becoming just as important as raw compute when companies choose where to expand next.",
    outlook: "Vendors expect retrofits to accelerate once insurers finalize new standards for monitoring pressure, leaks, and temperature spikes in dense racks.",
    trending: true,
  },
  {
    id: "foldable-newsroom-stations",
    category: "Technology",
    tag: "Hardware",
    title: "Foldable workstation concepts turn slim tablets into portable newsroom command centers",
    description: "A new class of accessories pairs lightweight screens with clip-on keyboards, broadcast mics, and battery docks for field teams.",
    author: "Noah Bennett",
    context: "Manufacturers are targeting journalists, creators, and analysts who need faster setup times than traditional laptops can offer in crowded spaces.",
    impact: "If pricing stays reasonable, hybrid work teams could swap bulky carry kits for compact modular setups without losing serious editing power.",
    outlook: "Expect first-gen releases to land with premium positioning, followed by more affordable versions once accessory ecosystems mature.",
  },
  {
    id: "open-satellite-maps",
    category: "Technology",
    tag: "Open Source",
    title: "Open-source satellite maps accelerate disaster response for small municipalities",
    description: "Volunteer developer groups are packaging climate and terrain data into lightweight dashboards that local agencies can deploy quickly.",
    author: "Aya Rahman",
    context: "The tools are intentionally simple: offline map layers, incident checklists, and camera upload workflows that work even with unstable connections.",
    impact: "For smaller towns, that simplicity can matter more than enterprise complexity because teams often need something dependable immediately, not eventually.",
    outlook: "Regional emergency coordinators are now looking at shared procurement to keep training and support consistent across neighboring districts.",
  },
  {
    id: "school-passkeys",
    category: "Technology",
    tag: "Security",
    title: "Cybersecurity startups push passkey adoption across school networks after another phishing surge",
    description: "District technology leaders are replacing fragile password reset flows with device-based sign-ins for staff and students.",
    author: "Tariq Monroe",
    context: "The goal is to reduce successful account takeovers during exam periods, when administrative systems and messaging platforms are especially vulnerable.",
    impact: "Education buyers say the shift is notable because schools often lag on security upgrades despite being frequent targets for ransomware and impersonation.",
    outlook: "Broader rollout depends on hardware refresh cycles, but shared pilots suggest a strong case for state-level support over isolated district spending.",
  },
  {
    id: "micro-retail-margins",
    category: "Business",
    tag: "Retail",
    title: "Retail giants lean on smaller neighborhood stores to protect margins and delivery speed",
    description: "Compact store formats are emerging as a lower-risk way to stay close to customers without overcommitting on massive leases.",
    author: "Elena Brooks",
    context: "The smaller footprints double as local fulfillment points, helping brands offer same-day pickup while keeping staffing and energy costs manageable.",
    impact: "Investors like the model because it improves convenience without requiring companies to bet heavily on one giant downtown flagship.",
    outlook: "Expect more experimentation with curated assortments and membership-driven perks as chains refine what each store should stock by block.",
    trending: true,
  },
  {
    id: "predictive-freight-pricing",
    category: "Business",
    tag: "Logistics",
    title: "Freight platforms use predictive pricing models to steady supply chains during volatile demand",
    description: "Logistics software firms are giving shippers earlier signals on when transport costs may spike across major corridors.",
    author: "Daniel Wu",
    context: "The systems blend booking history, weather disruptions, and port congestion to highlight likely pressure points before contracts need renewal.",
    impact: "For manufacturers and retailers, that foresight can translate into steadier shelves and fewer rushed decisions that erode profit margins.",
    outlook: "Analysts expect adoption to broaden once platforms connect rail, ocean, and trucking forecasts into a single procurement view.",
  },
  {
    id: "renewable-bond-rotation",
    category: "Business",
    tag: "Markets",
    title: "Renewable bonds attract the first wave of pension reallocations looking beyond fossil-heavy income",
    description: "Large funds are treating climate-aligned infrastructure debt as a sturdier long-term yield play than they did two years ago.",
    author: "Priya Sethi",
    context: "Portfolio managers say the appeal is not only ethics but resilience, especially when grid upgrades and storage projects are backed by long contracts.",
    impact: "That could lower financing costs for public-interest infrastructure while giving retirement portfolios a steadier story to tell members.",
    outlook: "The next test will be whether secondary markets stay liquid enough for cautious funds that still want the option to rebalance quickly.",
  },
  {
    id: "verified-resale-logistics",
    category: "Business",
    tag: "Commerce",
    title: "Luxury resale marketplaces move deeper into verified logistics to fight counterfeit returns",
    description: "Platforms are pairing authentication labs with tightly tracked shipping chains to reduce costly disputes after delivery.",
    author: "Caroline Ames",
    context: "Sellers want faster payouts, while buyers increasingly expect detailed provenance and tamper-evident packaging for high-value items.",
    impact: "The winners may be the platforms that make trust feel effortless instead of layering so many checks that transactions become slow and frustrating.",
    outlook: "Operators are now testing smart labels and item fingerprints that travel with products through each handoff in the return cycle.",
  },
  {
    id: "workflow-copilots",
    category: "AI",
    tag: "AI",
    title: "AI copilots shift from novelty to daily workflow infrastructure inside global teams",
    description: "Companies are weaving assistants into reporting, planning, scheduling, and support operations rather than keeping them in isolated pilot programs.",
    author: "Amina Yusuf",
    context: "The most durable use cases focus on repetitive coordination work: drafting briefs, translating notes, summarizing meetings, and routing follow-ups.",
    impact: "That makes this moment less about flashy demos and more about whether organizations can redesign processes around consistent machine assistance.",
    outlook: "Leaders are now prioritizing governance, model selection, and employee trust as strongly as they once prioritized raw feature counts.",
    trending: true,
  },
  {
    id: "triage-assistants",
    category: "AI",
    tag: "Health AI",
    title: "Hospitals test multilingual triage assistants under direct clinician review",
    description: "Front-desk teams are using guided AI translation and intake summaries to reduce wait-time confusion for non-native speakers.",
    author: "Grace Lin",
    context: "Hospitals say the assistants are positioned as support tools only, with nurses validating every recommendation before it reaches patients.",
    impact: "If done carefully, the model could improve access and dignity in crowded emergency departments without adding more strain to staff.",
    outlook: "Procurement teams are watching the pilots closely for evidence that better intake clarity can also reduce unnecessary repeat visits.",
  },
  {
    id: "licensed-media-watermarks",
    category: "AI",
    tag: "Policy",
    title: "Publishers build watermark systems for licensed media datasets used in generative AI",
    description: "Rights owners want clearer tracking for images and articles supplied to model builders through formal agreements.",
    author: "Marcus Hale",
    context: "The systems aim to separate licensed assets from scraped material, helping both sides document origin, terms, and expiration windows.",
    impact: "That matters because the next phase of AI content deals is increasingly about verification, not just access volume.",
    outlook: "Expect standards groups to propose interoperable metadata rules so publishers do not have to support a dozen incompatible tagging schemes.",
  },
  {
    id: "warehouse-route-vision",
    category: "AI",
    tag: "Robotics",
    title: "Robotics teams pair vision models with safer warehouse routes for mixed human traffic",
    description: "Automation vendors are redesigning machine paths to better handle crowded facilities where people and robots share narrow aisles.",
    author: "Jules Ortega",
    context: "Instead of maximizing raw speed, the newer systems emphasize anticipation, slowing earlier and rerouting more gracefully around unexpected movement.",
    impact: "That subtle change could make automation easier to deploy in legacy warehouses that cannot afford a full rebuild just to add smarter machines.",
    outlook: "Pilot customers want clearer safety reporting dashboards before approving larger contracts across multiple sites.",
  },
  {
    id: "evening-clinic-access",
    category: "Health",
    tag: "Care",
    title: "Community clinics expand evening care through digital triage and rotating local teams",
    description: "Neighborhood health networks are stretching limited capacity by routing low-acuity cases before doors open.",
    author: "Fatima Nasser",
    context: "Patients fill in symptom details earlier in the day, allowing staff to stack appointments, reserve translation help, and prioritize urgent walk-ins.",
    impact: "Clinics say the model keeps more people out of crowded emergency rooms while making primary care feel practical for shift workers.",
    outlook: "Expansion will depend on whether insurers keep reimbursing remote screening work that happens before a patient ever reaches the exam room.",
    trending: true,
  },
  {
    id: "wearables-heat-stress",
    category: "Health",
    tag: "Wellness",
    title: "Next-generation wearables detect heat stress before symptoms visibly spike",
    description: "Manufacturers are blending temperature, hydration, and motion data into alerts for outdoor workers and athletes.",
    author: "Megan Cho",
    context: "Rather than tracking steps alone, the devices focus on physical strain patterns that build quietly during extreme weather or long exertion.",
    impact: "Public health experts say early warnings could become increasingly valuable as hotter seasons expose more people to invisible risk.",
    outlook: "The next question is whether employers and schools will treat the alerts as actionable signals instead of optional wellness features.",
  },
  {
    id: "school-farm-nutrition",
    category: "Health",
    tag: "Nutrition",
    title: "Urban farms partner with schools to improve nutrition access through low-cost fresh meal kits",
    description: "City school systems are linking nearby growers with after-class pickup points to make healthier ingredients easier to bring home.",
    author: "Nora Delgado",
    context: "The programs often pair produce boxes with short recipe cards and classroom lessons so food education feels tangible, not abstract.",
    impact: "Community organizers say the model works because it reduces both cost and decision fatigue for families pressed on time.",
    outlook: "Several districts are now measuring whether regular kit pickup changes attendance and concentration during hotter months.",
  },
  {
    id: "mental-health-escalation",
    category: "Health",
    tag: "Mental Health",
    title: "Mental health apps add human escalation paths for high-risk check-ins",
    description: "Digital platforms are tightening the handoff between self-guided support tools and trained professionals when users signal distress.",
    author: "Harper Singh",
    context: "Teams are redesigning crisis flows so users can move from journaling prompts or mood logs into real-world care without repeating everything twice.",
    impact: "That handoff is crucial because the credibility of mental health technology increasingly depends on what happens at the limits of self-service.",
    outlook: "Expect regulators and clinicians to watch closely as companies publish more detail about response times, outcomes, and staffing coverage.",
  },
  {
    id: "womens-leagues-streaming",
    category: "Sports",
    tag: "Streaming",
    title: "Women’s leagues test global streaming bundles to turn fragmented audiences into loyal communities",
    description: "Sports executives are packaging live matches, highlights, and behind-the-scenes content into simpler subscriptions for international fans.",
    author: "Leah Santos",
    context: "The strategy reflects a belief that niche fans are willing to pay when discovery and scheduling feel easier across time zones and competitions.",
    impact: "If the bundles work, leagues could control more of their growth story rather than relying only on broad broadcast deals to reach viewers.",
    outlook: "Teams are watching churn carefully to see whether documentary and player-led programming keeps supporters engaged between fixtures.",
    trending: true,
  },
  {
    id: "biometric-recovery-labs",
    category: "Sports",
    tag: "Performance",
    title: "Training labs use biometric recovery data to reduce injuries during compact schedules",
    description: "Clubs are increasingly prioritizing sleep, strain, and recovery trends instead of pushing every athlete through the same workload template.",
    author: "Owen Price",
    context: "The data is helping coaches decide when to scale back intensity before fatigue turns into soft tissue problems or longer absences.",
    impact: "For teams juggling travel, tournaments, and media demands, smarter recovery may offer a competitive edge more sustainable than marginal fitness gains.",
    outlook: "Analysts expect wearables and recovery rooms to become harder to separate from mainstream coaching strategy over the next two seasons.",
  },
  {
    id: "transit-first-fan-zones",
    category: "Sports",
    tag: "Events",
    title: "Host cities redesign fan zones around transit-first access to ease congestion after matches",
    description: "Event planners are shifting entertainment hubs closer to rail, tram, and bus links rather than concentrating everything near stadium gates.",
    author: "Helena Costa",
    context: "The layout change is meant to improve crowd movement, spread local spending, and reduce the pressure on security teams managing exit surges.",
    impact: "That kind of planning matters because major tournaments are now judged as much by mobility and comfort as by the action on the pitch.",
    outlook: "Cities that get the balance right could turn temporary fan infrastructure into lasting public-space upgrades after the final whistle.",
  },
  {
    id: "academy-analytics-scouting",
    category: "Sports",
    tag: "Analytics",
    title: "Grassroots academies turn analytics into scouting leverage without elite-level budgets",
    description: "Smaller clubs are using affordable video tools and simple tracking metrics to surface overlooked prospects earlier.",
    author: "Theo Martins",
    context: "The systems focus on repeatable indicators coaches can trust, such as movement quality, positional habits, and workload consistency over time.",
    impact: "That democratization could widen the talent funnel by giving young players more ways to be noticed outside traditional powerhouses.",
    outlook: "Recruiters say the next step is pairing stats with richer context so promising clips do not get separated from coaching and personality insights.",
  },
];

function createStoryImage(title, categoryName) {
  const category = categoryMeta.find((entry) => entry.name === categoryName) ?? categoryMeta[0];
  const [start, middle, end] = category.palette;
  const trimmedTitle = title.length > 34 ? `${title.slice(0, 31)}...` : title;
  const svg = `
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 960 640" fill="none">
      <defs>
        <linearGradient id="surface" x1="0" y1="0" x2="1" y2="1">
          <stop stop-color="${start}" />
          <stop offset="0.55" stop-color="${middle}" />
          <stop offset="1" stop-color="${end}" />
        </linearGradient>
      </defs>
      <rect width="960" height="640" rx="40" fill="url(#surface)" />
      <circle cx="160" cy="138" r="130" fill="#ffffff" fill-opacity="0.18" />
      <circle cx="814" cy="106" r="174" fill="#ffffff" fill-opacity="0.12" />
      <circle cx="670" cy="520" r="230" fill="#ffffff" fill-opacity="0.10" />
      <path d="M0 434C120 396 220 514 360 472C492 432 550 332 676 322C790 314 870 384 960 438V640H0Z" fill="#ffffff" fill-opacity="0.12" />
      <path d="M0 500C134 468 224 580 388 540C528 506 614 406 738 408C840 410 902 460 960 508V640H0Z" fill="#ffffff" fill-opacity="0.08" />
      <text x="58" y="468" fill="#ffffff" opacity="0.88" font-size="30" font-family="Inter, Arial, sans-serif" font-weight="700" letter-spacing="4">${category.name.toUpperCase()}</text>
      <text x="58" y="530" fill="#ffffff" font-size="38" font-family="Inter, Arial, sans-serif" font-weight="800">${trimmedTitle}</text>
      <text x="58" y="582" fill="#ffffff" opacity="0.78" font-size="22" font-family="Inter, Arial, sans-serif">GlobalPulse / HeroUI</text>
    </svg>
  `.trim();

  return `data:image/svg+xml;charset=UTF-8,${encodeURIComponent(svg)}`;
}

function buildContent(seed) {
  return [
    { type: "paragraph", text: seed.description },
    { type: "paragraph", text: seed.context },
    { type: "heading", text: "Why it matters" },
    { type: "paragraph", text: seed.impact },
    { type: "heading", text: "What happens next" },
    { type: "paragraph", text: seed.outlook },
  ];
}

const baseTime = new Date("2026-03-28T08:30:00.000Z").getTime();

export const articles = articleSeeds.map((seed, index) => ({
  ...seed,
  slug: seed.id,
  categorySlug: slugifyCategory(seed.category),
  date: new Date(baseTime - index * 1000 * 60 * 39).toISOString(),
  readTime: 4 + (index % 4),
  image: createStoryImage(seed.title, seed.category),
  content: buildContent(seed),
}));

export function getCategoryMeta(slug) {
  return categoryMeta.find((category) => category.slug === slug || category.name === slug) ?? categoryMeta[0];
}

export function getFeaturedArticle() {
  return articles.find((article) => article.featured) ?? articles[0];
}

export function getTrendingArticles(limit = 6) {
  return articles.filter((article) => article.trending).slice(0, limit);
}

export function getLatestArticles(limit = 6) {
  return [...articles]
    .sort((left, right) => new Date(right.date) - new Date(left.date))
    .slice(0, limit);
}

export function getArticlesByCategory(categorySlug) {
  return articles.filter((article) => article.categorySlug === categorySlug);
}

export function getArticleById(articleId) {
  return articles.find((article) => article.id === articleId) ?? null;
}

export function getRelatedArticles(article, limit = 3) {
  if (!article) {
    return getTrendingArticles(limit);
  }

  const sameCategory = articles.filter(
    (item) => item.categorySlug === article.categorySlug && item.id !== article.id,
  );
  const fallback = articles.filter(
    (item) => item.categorySlug !== article.categorySlug && item.id !== article.id,
  );

  return [...sameCategory, ...fallback].slice(0, limit);
}

export function searchArticles(query, limit = 6) {
  const normalized = query.trim().toLowerCase();
  if (!normalized) {
    return getTrendingArticles(limit);
  }

  return articles
    .filter((article) =>
      [article.title, article.description, article.tag, article.category, article.author]
        .join(" ")
        .toLowerCase()
        .includes(normalized),
    )
    .slice(0, limit);
}
