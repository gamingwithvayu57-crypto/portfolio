export interface Swatch {
  hex: string;
  name: string;
  desc: string;
}

export interface SwatchGroup {
  title: string;
  desc: string;
  swatches: [string, string][];
}

export interface MediaItem {
  src: string;
  caption: string;
  wide?: string;
  poster?: string;
}

export interface ProjectSection {
  h: string;
  html: string;
  swatches?: [string, string, string][];
  groups?: [string, [string, string][], string][];
  imgs?: [string, string, string?][];
  vids?: [string, string, string, string?][];
  type?: boolean;
}

export interface ProjectData {
  title: string;
  kicker: string;
  cover?: string;
  sub?: string;
  meta: [string, string][];
  tools: string[];
  special?: string;
  sections?: ProjectSection[];
}

export interface OrderItem {
  k: string;
  n: string;
  d: string;
}

export const ORDER: OrderItem[] = [
  { k: "student-learning", n: "Student Learning Beyond Lectures", d: "Academic UX Research" },
  { k: "behaviour-decode", n: "Behaviour Decode: Why Do We Snooze?", d: "UX Behaviour Study" },
  { k: "nep-2020", n: "National Education Policy (NEP 2020)", d: "Information Design & Policy UX" }
];

export const FILE_MAP: Record<string, string> = {
  "student-learning": "STUDENT_LEARNING.EXE",
  "behaviour-decode": "BEHAVIOUR_DECODE.EXE",
  "nep-2020": "NEP_2020.EXE"
};

export const LEG_SEGMENTS = [
  {
    k: "coxa",
    n: "Coxa",
    l: "segment 1 · hip",
    t: "The thick base that joins the leg to the body. In Podomeres this became the heavy entry stroke where a letter starts, the weight a stem pushes off from."
  },
  {
    k: "trochanter",
    n: "Trochanter",
    l: "segment 2 · hinge",
    t: "A tiny pivot between hip and thigh. It shows up as the tight kink just after a stroke begins, as in the bent shoulder of the n and m."
  },
  {
    k: "femur",
    n: "Femur",
    l: "segment 3 · thigh",
    t: "The longest and strongest segment. Its length set the proportion of the main stems, which run long and slightly tilted, never perfectly vertical."
  },
  {
    k: "tibia",
    n: "Tibia",
    l: "segment 4 · shin",
    t: "Long and thin, angled away from the femur at the knee. Its bend angle drove the diagonals: the lean of k, v, w and x."
  },
  {
    k: "tarsus",
    n: "Tarsus",
    l: "segment 5 · foot",
    t: "A chain of tiny sub-segments ending in a claw. These became the small hooked feet and sharp terminals that finish each letter."
  }
];

export const PROJECTS: Record<string, ProjectData> = {
  "student-learning": {
    title: "Understanding How Students Learn Beyond Lectures",
    kicker: "Academic UX Research · Case Study",
    cover: "/images/student-learning-cover.svg",
    sub: "Exploring why university students attend classroom lectures but still rely on YouTube and digital resources to understand the same topics.",
    meta: [
      ["Researcher", "Shivam Singh"],
      ["Institution", "Graphic Era Deemed to be University"],
      ["Program", "Bachelor of Design (UI/UX)"],
      ["Tools", "Figma · FigJam · Empathy Mapping · Journey Mapping"]
    ],
    tools: ["figma", "figjam", "miro"],
    sections: [
      {
        h: "The Core Research Question",
        html: `<p><b>Why do students attend classroom lectures every single day yet turn to YouTube and digital videos to genuinely understand the same topics?</b></p>
        <p>As a B.Des UI/UX design student at Graphic Era University, I became fascinated by the disconnect between physical instruction and actual digital comprehension. Students sit through 60-minute classes, take handwritten notes, and still go home to search for 12-minute YouTube explanations.</p>
        <p>This project examines the friction points inside traditional lecture pacing, cognitive overload during passive listening, and what interface designers can learn from self-directed digital learning behaviors.</p>`,
        imgs: [["/images/student-learning-cover.svg", "Research Overview: Bridging Lecture Confusion and Digital Mastery", "wide"]]
      },
      {
        h: "Why This Topic Matters",
        html: `<p>My interest in UX started with interface design, but it quickly grew into understanding why users struggle, how they behave, and how research informs better product design decisions.</p>
        <p>Students often experience comprehension gaps during lectures due to rigid pacing, lack of visual step-by-step demonstrations, or the inability to pause, re-examine, and re-listen to complex concepts. Digital platforms provide autonomy, speed control (1.25x – 1.75x), and instant feedback through comments and timestamps.</p>`
      },
      {
        h: "Research Methodology & Empathy Mapping",
        html: `<p>To investigate the problem systematically, I applied user-centered design and empathy mapping frameworks:</p>
        <ul class="rules">
          <li><b>Say & Think:</b> Students feel pressure to keep up with lecture slide notes while mentally missing the foundational logic behind equations or UX methodologies.</li>
          <li><b>Hear & See:</b> Fast-paced lecture delivery without visual breakdowns vs. modular screen recordings with annotations and visual animations.</li>
          <li><b>Pain Points:</b> Fear of asking questions in large lecture halls; lack of bookmarking; one-size-fits-all instruction cadence.</li>
          <li><b>Gains:</b> Visual diagrams, chapter timestamps, user comment discussions clarifying edge cases, and asynchronous self-pacing.</li>
        </ul>`
      },
      {
        h: "Key Research Findings",
        html: `<p>Across student interviews and journey mapping, three decisive factors emerged that drive students from classrooms to digital screens:</p>
        <ul class="rules">
          <li><b>1. Speed & Autonomy:</b> Students need variable playback speed and scrubbing control to slow down during difficult passages and skim through familiar concepts.</li>
          <li><b>2. Micro-Modular Content:</b> Long monolithic 60-minute lectures induce cognitive fatigue. YouTube creators chunk topics into focused 5-to-12 minute modular units.</li>
          <li><b>3. Multi-Modal Visuals:</b> Concepts presented with diagrams, color coding, and real-time cursor callouts are retained 60% better than slides with bullet walls.</li>
        </ul>`,
        swatches: [
          ["#1747B5", "Cognitive Focus Blue", "Clarity, calm comprehension, and primary structured interface elements."],
          ["#2FB24C", "Active Mastery Green", "Concept validation, quiz checkpoints, and comprehension milestones."],
          ["#F6D02C", "Emphasis Amber", "Key terminology highlights, timestamps, and active bookmark markers."],
          ["#E4263B", "Confusion Flag Red", "Identified friction points, drop-off moments, and pacing bottlenecks."]
        ]
      },
      {
        h: "UX Design Recommendations",
        html: `<p>The research concludes with actionable interface recommendations for higher education digital tools:</p>
        <ul class="rules">
          <li><b>Synchronous-to-Asynchronous Bridge:</b> Generate automated modular micro-chapters from lecture audio with integrated visual cards.</li>
          <li><b>Interactive Timeline Annotation:</b> Allow students to drop confusion flags on lecture timelines that teachers can address asynchronously.</li>
          <li><b>Peer Clarification Threads:</b> Timestamp-anchored community questions inspired by YouTube's high-retention comment threads.</li>
        </ul>`
      }
    ]
  },
  "behaviour-decode": {
    title: "Behaviour Decode: Why Do We Snooze?",
    kicker: "UX Behaviour Study · Observational Research · Cognitive UX",
    cover: "/img/cover-behaviour-decode.png",
    sub: "An interactive digital UX research case study decoding the recurring human behaviour of repeatedly snoozing an alarm—mapping observable facts, environmental variables, coping workarounds, and unarticulated user needs.",
    meta: [
      ["Research Team", "Shivam Singh · Rishi Upadhyay · Vanshika Pandey"],
      ["My Role", "UX Research Lead · Behavioral Observation · Cognitive Mapping"],
      ["Institution", "Graphic Era Deemed to be University"],
      ["Methodology", "Direct Observation · Variable Analysis · Qualitative Inquiry"],
      ["Live Experience", "https://behaviour-decode.vercel.app/"]
    ],
    tools: ["figma", "figjam", "miro", "notion"],
    sections: [
      {
        h: "01 / Observation: Decoding the Snooze Loop",
        html: `<p>We noticed a recurring morning behaviour: a user sets an alarm to wake up, yet repeatedly chooses <b>Snooze</b> instead of rising. At this initial stage, we recorded only what was strictly observable without introducing speculative explanations.</p>
        <div class="callout-box">
          <p class="callout-label">OBSERVATION PRINCIPLE</p>
          <p>We begin with observable behaviour, not assumptions. These facts describe what the user does when the alarm rings, without prematurely explaining why they do it.</p>
        </div>
        <ul class="rules">
          <li><b>01 Alarm Rings:</b> The alert sounds at the scheduled wake-up time.</li>
          <li><b>02 Snooze Tapped:</b> The user interacts with the device, tapping Snooze rather than ending the alarm and rising.</li>
          <li><b>03 Returns to Rest:</b> The user re-enters a restful state in bed.</li>
          <li><b>04 Cycle Repeats:</b> The alarm triggers again after a fixed duration (5–9 min), and the cycle repeats multiple times. Final wake-up occurs significantly later than the initial alarm.</li>
        </ul>`
      },
      {
        h: "02 / Methodology: How We Decoded the Behaviour",
        html: `<p>To study this habit rigorously, we broke our inquiry down into four methodical stages:</p>
        <div class="steps-grid">
          <div class="step-card">
            <span class="step-num">01</span>
            <b>DEFINE</b>
            <p>Isolated one specific behaviour: <i>"A user repeatedly snoozes their alarm."</i> This bounded the scope and prevented speculative scope-creep.</p>
          </div>
          <div class="step-card">
            <span class="step-num">02</span>
            <b>QUESTION</b>
            <p>Formulated core behavioral questions: When do users snooze? How often? What triggers another snooze? What finally forces them out of bed?</p>
          </div>
          <div class="step-card">
            <span class="step-num">03</span>
            <b>INVESTIGATE</b>
            <p>Collected observational responses, identifying repeated scenarios, physical environments, and common triggers across participant groups.</p>
          </div>
          <div class="step-card">
            <span class="step-num">04</span>
            <b>CONNECT</b>
            <p>Mapped observational data to goals, pain points, motivations, environmental contexts, and behavioral workarounds.</p>
          </div>
        </div>`
      },
      {
        h: "03 / Environmental Context: Where & When It Happens",
        html: `<p>Behaviour does not happen in a vacuum. It is heavily mediated by physical proximity, state of arousal, and immediate surroundings:</p>
        <ul class="rules">
          <li><b>When:</b> Occurs at a predetermined waking hour during the sleep-to-wake circadian transition.</li>
          <li><b>Where:</b> The user is physically still lying in bed, in low ambient light and comfortable thermal conditions.</li>
          <li><b>Access:</b> The alarm clock or smartphone is within arm's reach (bedside table or pillow), enabling zero-effort physical interaction.</li>
          <li><b>Action:</b> The user deliberately selects Snooze rather than dismissing the alarm and stepping out of bed.</li>
        </ul>
        <div class="variables-grid">
          <div class="var-card">
            <b>TIME OF DAY</b>
            <span>Morning darkness · Weekdays vs. weekends · Perceived urgency of the schedule</span>
          </div>
          <div class="var-card">
            <b>SURROUNDINGS</b>
            <span>Bedroom environment · Light exposure · Ambient noise · Bed comfort & warmth</span>
          </div>
          <div class="var-card">
            <b>COMMITMENTS</b>
            <span>Work shifts · University lectures · High-stakes meetings · Flexible responsibilities</span>
          </div>
          <div class="var-card">
            <b>REPETITION</b>
            <span>Single snooze buffer (5 min) vs. persistent cyclic snoozing (30–60 min)</span>
          </div>
        </div>`
      },
      {
        h: "04 / Behavioural Workaround: How Users Cope",
        html: `<p>Repeated snoozing is not merely procrastination; it functions as an intuitive <b>behavioural workaround</b>. Instead of turning the alarm off completely (which risks missing the commitment) or getting up immediately, the user delays waking while keeping another scheduled reminder as an active safety net.</p>
        <div class="compare-row">
          <div class="compare-card goal">
            <b>POSSIBLE GOAL</b>
            <p>Wake up on time for daily commitments while allowing a gradual, gentle transition from sleep to full alertness.</p>
          </div>
          <div class="compare-card pain">
            <b>POSSIBLE PAIN POINT</b>
            <p>Immediate rising upon the first alarm feels jarring and uncomfortable; the sudden cognitive jump from sleep inertia to task orientation is jarring.</p>
          </div>
        </div>
        <p>This suggests an unaddressed product need: <i>a more manageable transition from sleep to wakefulness that still guarantees timely rising</i>.</p>`
      },
      {
        h: "05 / Research Roadmap: Questions & Unknowns",
        html: `<p>Our direct observation provides facts, but facts alone cannot explain the psychological decision tree. We structured an interview roadmap around three core unknown pillars:</p>
        <ul class="rules">
          <li><b>Reason:</b> What specific thoughts or physical sensations make a user choose Snooze over rising during that initial split-second?</li>
          <li><b>Stopping Point:</b> What is the decisive trigger that terminates the snooze cycle and finally compels the user out of bed (e.g. panic, time threshold, sunlight)?</li>
          <li><b>Contextual Fluctuations:</b> How does this pattern transform between high-stress workdays, relaxed weekends, or late-night fatigue?</li>
        </ul>
        <p class="roadmap-note"><i>These research questions serve as the guide for the upcoming qualitative user interview phase.</i></p>`
      },
      {
        h: "06 / Synthesis: Fact vs. Interpretation",
        html: `<p>A fundamental principle of our research is strictly separating confirmed facts from hypotheses:</p>
        <div class="synthesis-table">
          <div class="synth-col fact">
            <b>FACT · WHAT WE OBSERVED</b>
            <p>The user repeatedly presses Snooze when the alarm rings and remains in bed until subsequent alarms sound. This is directly observable behaviour without interpretation.</p>
          </div>
          <div class="synth-col interp">
            <b>INTERPRETATION · WHAT IT MAY MEAN</b>
            <p>The user desires to wake up on time but finds the abrupt transition difficult. Snoozing acts as a coping mechanism for gradual cognitive awakening.</p>
          </div>
        </div>
        <div class="highlight-banner">
          <b>HYPOTHESES ≠ FINDINGS</b>
          <p>These inferences represent structured hypotheses that must be validated through qualitative field interviews.</p>
        </div>`,
        swatches: [
          ["#7c3aed", "Action Purple", "Snooze interaction trigger, active state transitions, and primary UI highlights."],
          ["#facc15", "Observation Yellow", "Fact callouts, hypothesis badges, and high-contrast observational markers."],
          ["#0f172a", "Obsidian Dark", "Structural frames, high-contrast borders, and editorial typography."],
          ["#faf9f6", "Canvas Ivory", "Warm editorial paper background supporting extended reading and contemplation."],
          ["#64748b", "Analytical Slate", "Secondary data connectors, timeline dots, and environmental metadata."]
        ]
      }
    ]
  },
  "nep-2020": {
    title: "India National Education Policy (NEP 2020)",
    kicker: "Information Design Elective · Policy Simplification · Interactive UX",
    cover: "/img/cover-nep-2020.webp",
    sub: "An interactive digital information design experience translating India's National Education Policy 2020 into accessible, human-centered pathways—featuring the 5+3+3+4 pedagogical structure simulator, an interactive student journey map, and the Academic Bank of Credits (ABC) framework.",
    meta: [
      ["Designer & Author", "Shivam Singh"],
      ["Degree Program", "Bachelor of Design (B.Des)"],
      ["Course / Elective", "Information Design Elective Project"],
      ["Institution", "Graphic Era Deemed to be University"],
      ["Live Experience", "https://new-education-policy-2020.vercel.app/"]
    ],
    tools: ["figma", "notion", "react", "illustrator"],
    sections: [
      {
        h: "01 / The Design Challenge: Demystifying National Policy",
        html: `<p>National policy documents are often published as monolithic 60+ page legal texts filled with dense administrative vocabulary. As a B.Des UI/UX student exploring information design, I took on the challenge of transforming the <b>Ministry of Education's National Education Policy 2020 (NEP 2020)</b> into an engaging, accessible, and interactive digital experience.</p>
        <div class="callout-box">
          <p class="callout-label">INFORMATION DESIGN OBJECTIVE</p>
          <p>Translate 66 pages and 27 chapters into three empathetic, audience-specific lenses (Parents, Educators, and Students) backed by interactive simulators and zero bureaucratic jargon.</p>
        </div>
        <ul class="rules">
          <li><b>For Parents:</b> Clarifying why preschool starts at age 3 in Anganwadis and why high-stakes exams are eliminated in favor of play-based developmental cognitive growth.</li>
          <li><b>For Educators:</b> Visualizing continuous professional development (50 hours annual CPD) and the shift toward experiential inquiry pedagogy.</li>
          <li><b>For Students:</b> Mapping flexible subject combinations with zero rigid stream barriers, low-stakes bi-annual board exams, and transferable digital credits.</li>
        </ul>`,
        imgs: [["/img/cover-nep-2020.webp", "NEP 2020 Visual Experience: Official Policy Dossier & Interactive Portal", "wide"]]
      },
      {
        h: "02 / The 5+3+3+4 Pedagogical Structure Simulator",
        html: `<p>NEP 2020 replaces the historic 34-year-old 10+2 educational model with a progressive <b>5+3+3+4 cognitive developmental structure</b>. To communicate this transition effectively, I designed an interactive age-range slider simulator allowing users to explore curriculum focus and assessment methods dynamically across four stages:</p>
        <div class="steps-grid">
          <div class="step-card">
            <span class="step-num">01</span>
            <b>FOUNDATIONAL (Ages 3–8)</b>
            <p>Balvatika/Anganwadi &amp; Grades 1–2. Play-based discovery, language immersion, and zero written examinations.</p>
          </div>
          <div class="step-card">
            <span class="step-num">02</span>
            <b>PREPARATORY (Ages 8–11)</b>
            <p>Grades 3–5. Gradual transition from play to interactive classroom learning, building literacy and numeracy.</p>
          </div>
          <div class="step-card">
            <span class="step-num">03</span>
            <b>MIDDLE (Ages 11–14)</b>
            <p>Grades 6–8. Subject-oriented learning across Math, Sciences, Humanities, Coding, and 10 Bagless vocational days.</p>
          </div>
          <div class="step-card">
            <span class="step-num">04</span>
            <b>SECONDARY (Ages 14–18)</b>
            <p>Grades 9–12. Multidisciplinary study, critical inquiry, low-stakes board exams, and custom subject combinations.</p>
          </div>
        </div>`,
        imgs: [["/img/nep-5334-diagram.webp", "Official 5+3+3+4 Pedagogical Restructuring Framework from Ministry of Education Page 6", "wide"]]
      },
      {
        h: "03 / The 6-Stop Interactive Student Journey Map",
        html: `<p>A centerpiece of the experience is the <b>Student Journey Map (Ages 3 to 21+)</b>—a spatial progression tracing a learner's growth through six milestone policy stops. Each stop provides auditory read-aloud support, interactive hotspot pins, and deep policy citations:</p>
        <ul class="rules">
          <li><b>Stop 1 (Ages 3–6):</b> Early Childhood Care (ECCE) in Anganwadis fostering 85% early brain development.</li>
          <li><b>Stop 2 (Ages 6–8):</b> Foundational Literacy &amp; Numeracy (FLN) through mother tongue and regional languages.</li>
          <li><b>Stop 3 (Ages 8–11):</b> Preparatory experiential pedagogy replacing rote memorization.</li>
          <li><b>Stop 4 (Ages 11–14):</b> Middle school coding, hands-on craft exploration, and vocational integration.</li>
          <li><b>Stop 5 (Ages 14–18):</b> Secondary freedom—blending Physics with Design Thinking, Music with Mathematics.</li>
          <li><b>Stop 6 (Ages 18–21+):</b> Higher education multidisciplinary degrees with DigiLocker credit banking.</li>
        </ul>`,
        imgs: [["/img/nep-student-journey.jpg", "Interactive Student Journey Map: Tracing educational milestones across ages 3 to 21+", "wide"]]
      },
      {
        h: "04 / Academic Bank of Credits (ABC) & Multiple Degree Exits",
        html: `<p>Under NEP 2020, higher education eliminates rigid drop-out penalties. Through the <b>Academic Bank of Credits (ABC)</b>, students earn digital credits deposited directly into DigiLocker, allowing them to pause, work, and resume studies at any institution nationwide:</p>
        <ul class="rules">
          <li><b>Year 1 (44 Credits):</b> Undergraduate Certificate — entry-level professional qualification.</li>
          <li><b>Year 2 (88 Credits):</b> Undergraduate Diploma — technical or vocational credential.</li>
          <li><b>Year 3 (132 Credits):</b> Bachelor's Degree — major discipline graduation.</li>
          <li><b>Year 4 (176 Credits):</b> Multidisciplinary Bachelor's with Research — direct pathway to doctoral research.</li>
        </ul>
        <div class="highlight-banner">
          <b>DIGITAL-FIRST ACCESSIBILITY</b>
          <p>Featuring full bilingual English/Hindi localization, real-time reading progress indicators, and WCAG AA color contrast standards.</p>
        </div>`,
        swatches: [
          ["#8d4f30", "National Terracotta", "Warm authoritative hero framing, educator pathways, and primary branding."],
          ["#cc8861", "Warm Ochre Accent", "Active progression chips, timeline milestones, and gradient highlights."],
          ["#ebeae7", "Oyster Linen", "Warm high-contrast paper background supporting comfortable extended reading."],
          ["#c98a42", "Emblem Gold", "Official seal accents, verification badges, and key policy citations."],
          ["#1b1919", "Obsidian Body Ink", "High-legibility typography optimized for screens across multiple languages."]
        ]
      }
    ]
  }
};
