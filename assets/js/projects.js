/* =========================================================
   AKAASH KARVANNAN — PORTFOLIO
   Project data + card / modal rendering
   Order: 1) WorkAxis 2) Oracle Red Bull Racing 3) RootLens
          4) Oceanium 5) Rove
   ========================================================= */

const PROJECTS = [
  {
    id: "workaxis",
    font: "'Poppins', sans-serif",
    title: "WorkAxis",
    subtitle: "Corporate Productivity Tool",
    platform: "Web App · Desktop",
    category: "Productivity / SaaS",
    year: "2026",
    overview: "A corporate productivity platform that helps employees maintain focused work without invasive monitoring — while giving managers meaningful, non-intrusive visibility into how work actually gets done.",
    tags: ["Enterprise UX", "Research-led", "Design System", "Focus Systems"],
    thumb: "assets/images/workaxis-thumb.jpg",
    hero: "assets/images/workaxis-thumb.jpg",
    behance: "https://www.behance.net/gallery/247299993/Work-Axis-Corporate-Productivity-Tool",
    stats: [
      { num: "82%", label: "of employees say constant monitoring increases stress and reduces trust" },
      { num: "28%", label: "productivity lift from structured focus systems vs. passive tracking" },
      { num: "3.1h", label: "average deep-focus time lost per day to interruptions & context switching" }
    ],
    problem: {
      title: "Monitoring isn't the same thing as productivity.",
      text: "Corporate tools default to watching activity instead of outcomes — and that pressure erodes trust without improving results.",
      list: [
        "Frequent interruptions, meetings and notifications break concentration, making it hard to complete meaningful work.",
        "Most tools track activity instead of outcomes, creating pressure without actually improving results.",
        "Switching between multiple tools and tasks causes context loss and slows down progress.",
        "Employees rarely get protected time blocks for uninterrupted, high-value work.",
        "Invasive productivity tracking creates stress and negatively impacts work culture.",
        "Leaders need clear, non-intrusive visibility into productivity without micromanaging teams."
      ]
    },
    approach: {
      title: "Structured focus, measured by outcomes — not screen time.",
      text: "WorkAxis reframes the manager/employee relationship around protected focus sessions and outcome-based insight, rather than activity surveillance. Every screen was built to answer one question honestly: is the work moving, not is the person watched.",
      list: [
        "Dedicated focus sessions that protect uninterrupted blocks of deep work.",
        "A dashboard that reports streaks, completed sessions and task movement — not keystrokes.",
        "Manager-facing insight that summarizes outcomes across a team without exposing individual surveillance data."
      ],
      image: "assets/images/workaxis/shot2.jpg"
    },
    research: {
      title: "Research that shaped every decision",
      text: "Qualitative interviews surfaced the emotional cost of surveillance-style tools; a follow-up quantitative survey validated how widespread the pattern was across corporate teams.",
      stats: [
        { num: "83%", label: "said interruptions significantly reduce their productivity" },
        { num: "81%", label: "preferred a system that supports focus without constant monitoring" },
        { num: "72%", label: "found it difficult to maintain uninterrupted focus during the work day" },
        { num: "64%", label: "agreed short, structured focus sessions would improve work quality" }
      ]
    },
    persona: {
      name: "Vasuki",
      role: "Student Counsellor · Chennai",
      image: "assets/images/workaxis/persona.jpg",
      goals: [
        "Complete daily counselling and follow-ups efficiently.",
        "Maintain work quality despite frequent interruptions."
      ],
      frustrations: [
        "Constant interruptions and context switching.",
        "Productivity judged only by numbers, not real focus.",
        "Tools that assume ideal, uninterrupted workflows."
      ]
    },
    gallery: [
      { src: "assets/images/workaxis/shot1.jpg", caption: "Focus dashboard — today's sessions, streaks and task list at a glance." },
      { src: "assets/images/workaxis/shot3.jpg", caption: "Dark-mode workspace view for deep-focus sessions." }
    ],
    design: {
      typefaceName: "Poppins",
      typefaceNote: "A geometric, rounded sans-serif that keeps dense dashboard data feeling approachable rather than clinical.",
      colorGroups: [
        {
          label: "Light Theme",
          colors: [
            { name: "Moderate Azure Blue", hex: "#4993CF" },
            { name: "White", hex: "#FFFFFF" },
            { name: "Jet Grey", hex: "#2F2F2F" }
          ]
        },
        {
          label: "Dark Theme",
          colors: [
            { name: "Azure Blue", hex: "#53B2FF" },
            { name: "Dark Grey", hex: "#252525" },
            { name: "Rich Black", hex: "#141414" }
          ]
        }
      ]
    },
    outcome: {
      title: "Outcome & key learnings",
      text: "WorkAxis reframes measurement as a trust exercise, not a surveillance one. The biggest lesson: the interface itself has to visibly withhold the data it isn't using — every screen intentionally omits granular activity logs to keep the product's promise credible.",
      list: [
        "Designing for trust means deciding what not to show, as much as what to show.",
        "Outcome-based metrics need to feel earned, not performative — streaks and session history do that better than raw activity logs.",
        "Manager and employee views must tell the same story from two angles, or the tool reads as surveillance in disguise."
      ]
    }
  },

  {
    id: "redbull",
    font: "'Inter', sans-serif",
    title: "Oracle Red Bull Racing",
    subtitle: "Ecommerce Experience Redesign",
    platform: "Ecommerce Website · Desktop & Mobile",
    category: "Ecommerce / Retail",
    year: "2026",
    overview: "A UI/UX redesign of the Oracle Red Bull Racing merchandise store — moving away from generic sports-retail templates toward a driver-led, editorial shopping experience built around the team's two drivers and their collections.",
    tags: ["Ecommerce", "Editorial Layout", "Design System", "Redesign"],
    thumb: "assets/images/redbull-thumb.jpg",
    hero: "assets/images/redbull-thumb.jpg",
    behance: "https://www.behance.net/gallery/249000919/Oracle-Red-Bull-Racing-Ecommerce-Experience-Redesign",
    stats: [
      { num: "05", label: "primary navigation sections: Home, Max Verstappen, Isack Hadjar, Essential, Spark" },
      { num: "02", label: "driver-led collections, each with its own identity within one system" },
      { num: "01", label: "unified design system spanning homepage, collections and newsletter" }
    ],
    problem: {
      title: "Team merchandise stores rarely feel like the team.",
      text: "Most official racing-team stores read as generic sports retail — dense banners, weak hierarchy between collections, and little of the personality that makes fans follow a driver in the first place.",
      list: [
        "Driver identity gets buried under generic promotional banners.",
        "Collections compete with each other instead of being clearly wayfinding.",
        "Product photography does the selling, but layouts rarely give it room to breathe."
      ]
    },
    approach: {
      title: "Driver-first, editorial, unmistakably Red Bull Racing.",
      text: "The redesign puts large-format driver photography at the center of the homepage and gives each collection — Max Verstappen and Isack Hadjar — its own dedicated, cinematic entry point, while keeping navigation, delivery information and checkout consistent across the whole store.",
      list: [
        "A full-bleed hero built around seasonal driver photography, not banner graphics.",
        "Two dedicated collection entries, staged side by side with equal visual weight.",
        "A consistent trust row — official merchandise, worldwide delivery, exclusive products, tracked delivery — anchoring every page."
      ],
      image: "assets/images/redbull/shot2.jpg"
    },
    research: {
      title: "Structuring the store around fandom, not just SKUs",
      text: "The information architecture was organized around how fans actually browse: by driver first, by collection type second. Essential and Spark collections give a lighter, everyday entry point alongside the seasonal driver drops.",
      stats: [
        { num: "2026", label: "seasonal collection anchoring the homepage hero" },
        { num: "100%", label: "of collection pages share one consistent product-card system" },
        { num: "1-click", label: "path from homepage hero to either driver's collection" }
      ]
    },
    gallery: [
      { src: "assets/images/redbull/shot1.jpg", caption: "Driver-led lifestyle photography anchors the homepage hero." },
      { src: "assets/images/redbull/shot3.jpg", caption: "Isack Hadjar and Max Verstappen collection entries, staged with equal weight." },
      { src: "assets/images/redbull/shot4.jpg", caption: "Newsletter and payment-partner footer module." }
    ],
    design: {
      typefaceName: "Inter",
      typefaceNote: "A clean, highly-legible grotesk used across driver names, collection titles and product/delivery information.",
      colors: [
        { name: "Royal Blue", hex: "#2551A5" },
        { name: "Deep Navy", hex: "#011527" },
        { name: "Silver Mist", hex: "#E8E8E8" },
        { name: "Midnight Navy", hex: "#000D19" }
      ]
    },
    outcome: {
      title: "Outcome & key learnings",
      text: "Reframing the store around drivers rather than a generic catalog made the site's personality legible in seconds — the biggest lesson was that restraint on promotional banners actually strengthens brand presence, because it lets the photography and team colors carry the identity.",
      list: [
        "Big, confident photography can replace most of what banners try to do — and does it with more credibility.",
        "A shared product-card system across driver collections keeps the store feeling unified rather than fragmented.",
        "Trust signals (delivery, authenticity) work best as a quiet, repeated row — not a hero-level claim."
      ]
    }
  },

  {
    id: "rootlens",
    title: "RootLens",
    subtitle: "Plant Health Management",
    platform: "Mobile App · iOS",
    category: "AI & AR / Consumer",
    year: "2026",
    overview: "RootLens is an AI-powered plant care app designed to make plant parenting simple and stress-free — pairing instant AI diagnosis with AR-based placement guidance, for people who love plants but don't speak the technical language of plant care.",
    tags: ["AI Diagnosis", "AR Placement", "Mobile-first", "Beginner UX"],
    thumb: "assets/images/rootlens-thumb.jpg",
    hero: "assets/images/rootlens-thumb.jpg",
    behance: "https://www.behance.net/gallery/250033567/RootLens-Plant-Health-Management-UIUX",
    stats: [
      { num: "1", label: "primary action per screen — no competing decisions" },
      { num: "3", label: "steps from scan to diagnosis: capture, identify, review" },
      { num: "4", label: "UX principles guiding every screen in the product" }
    ],
    problem: {
      title: "Plant care is simple — plant terminology isn't.",
      text: "Most beginner plant owners aren't short on care instructions; they're short on confidence. Technical jargon and generic advice make simple problems feel harder than they are.",
      list: [
        "Beginners are unfamiliar with technical plant terminology and diagnostic language.",
        "Generic care advice doesn't account for a plant's actual light, space or condition.",
        "Existing apps overload screens with information instead of one clear next step."
      ]
    },
    approach: {
      title: "A calm, guided, beginner-first plant care experience.",
      text: "The UX strategy prioritizes simplicity, visual communication and actionable guidance over dense information — every screen was designed around four principles that keep the experience calm rather than clinical.",
      list: [
        "Reduce cognitive overload through minimal interfaces and focused interactions.",
        "Guide users visually using icons, indicators and contextual feedback.",
        "Simplify decision-making by presenting one primary action per screen.",
        "Build user confidence through clear recommendations and real-time assistance."
      ],
      image: "assets/images/rootlens/shot1.jpg"
    },
    research: {
      title: "Smart scanning, explained simply",
      text: "RootLens identifies plant health instantly through AI-powered scanning of leaves, stems and soil — surfacing possible matches with confidence scores so users always understand why a diagnosis was made, not just what it is.",
      list: [
        "Scan → Capture → Identify → Diagnosis, with plain-language confidence scores at each step.",
        "Multiple candidate matches (e.g. Peace Lily, Dieffenbachia, Golden Pothos) shown side-by-side so users can visually confirm the AI's read.",
        "A dedicated placement feature recommends the best spot for a plant based on lighting, space and aesthetics — not just care instructions."
      ]
    },
    persona: {
      name: "RootLens Special Feature",
      role: "AR Placement Guidance",
      image: "assets/images/rootlens/persona.jpg",
      goals: [
        "Find the perfect spot for a plant based on lighting, space and aesthetics.",
        "Diagnose plant health issues in seconds, without prior expertise."
      ],
      frustrations: [
        "Overwhelmed by technical plant terminology.",
        "Unsure whether a diagnosis actually applies to their specific plant.",
        "Generic advice that ignores their home's actual light and space."
      ]
    },
    gallery: [
      { src: "assets/images/rootlens/shot2.jpg", caption: "AR placement guidance — matching plants to real light and space." },
      { src: "assets/images/rootlens/shot3.jpg", caption: "Care detail screen with light, water and difficulty indicators." }
    ],
    design: {
      typefaceName: "Google Sans Flex",
      typefaceNote: "A soft, rounded grotesk that keeps diagnostic information feeling approachable rather than clinical.",
      colors: [
        { name: "Deep Leaf", hex: "#2C5047" },
        { name: "Sprout Mint", hex: "#EBFBE1" },
        { name: "Warm Cream", hex: "#F8F3EB" },
        { name: "Background", hex: "#FAFAFA" }
      ]
    },
    outcome: {
      title: "Outcome & key learnings",
      text: "Designing for total beginners meant constantly resisting the urge to add more information. The strongest screens in RootLens are the quietest ones — a single confidence score, a single next action, a single reason to trust the app.",
      list: [
        "Confidence scores build more trust than exhaustive plant data ever could.",
        "AR placement turns an abstract care instruction ('bright indirect light') into a concrete, visual answer.",
        "One primary action per screen isn't a constraint — it's the feature beginners actually need."
      ]
    }
  },

  {
    id: "oceanium",
    title: "Oceanium",
    subtitle: "Apple Vision Pro Spatial Interface",
    platform: "Spatial Computing · visionOS",
    category: "AR/VR / Spatial Design",
    year: "2026",
    overview: "A conceptual spatial-computing application for Apple Vision Pro that turns marine biology, ocean history and conservation science into an environment you move through — not a screen you scroll past. Built natively on visionOS's gaze, gesture and voice model, the interface stays quiet so the ocean can stay the focus.",
    tags: ["visionOS", "Spatial UX", "Gaze & Gesture", "Conservation"],
    thumb: "assets/images/oceanium-thumb.jpg",
    hero: "assets/images/oceanium-thumb.jpg",
    behance: "https://www.behance.net/gallery/252283699/Oceanium-Apple-Vision-Pro-UIUX-Case-Study",
    stats: [
      { num: "04", label: "core experience pillars, one continuous world" },
      { num: "07+", label: "historic shipwrecks walkable inside the Oceanium Museum" },
      { num: "1:1", label: "species rendered at true, life-size scale" }
    ],
    problem: {
      title: "Ocean literacy today is passive.",
      text: "Static images, videos and text can describe a blue whale — but they can't communicate what standing next to one actually feels like. Scale, movement and consequence all get lost in translation.",
      list: [
        "Traditional ocean education relies on flat media that asks people to imagine scale rather than experience it.",
        "Conservation messaging is usually reduced to statistics rather than felt, spatial consequence.",
        "Zero of Oceanium's primary navigation relies on traditional dropdown menus — the environment itself is the interface."
      ]
    },
    approach: {
      title: "From spectator to explorer.",
      text: "Oceanium turns the user from spectator into explorer: marine life is encountered at life-size, shipwrecks are walked rather than watched, and ecosystem collapse is experienced as a place transforming around you — not a chart.",
      list: [
        "Explore Oceans — coral reefs, deep-sea trenches and submerged ruins, each with its own light, sound and discovery points.",
        "Marine Life — an interactive species library with behavioral data and life-size spatial visualization.",
        "Ocean Conservation — side-by-side spatial comparisons of healthy and threatened ecosystems, staged as places, not percentages.",
        "Oceanium Museum — walkable reconstructions of the Titanic, Britannic, Bismarck, USS Arizona, Endurance, Vasa and Mary Rose."
      ],
      image: "assets/images/oceanium/shot3.jpg"
    },
    research: {
      title: "Three principles, tested against every screen",
      text: "Every interaction in Oceanium was validated against a strict UX strategy built for spatial computing, not adapted from flat-screen habits.",
      list: [
        "Explore Naturally — gaze handles intent, gesture handles action, voice handles everything else. No menu hunting.",
        "Learn Contextually — information is earned through attention; panels fade in on gaze and fade out on release.",
        "Experience Emotionally — facts don't change behavior, feeling does. Conservation is staged as storytelling first, data second."
      ]
    },
    gallery: [
      { src: "assets/images/oceanium/shot_home.jpg", caption: "Oceanium home — today's discovery, live ocean feed and ocean health index." },
      { src: "assets/images/oceanium/shot_museum.jpg", caption: "Oceanium Museum — a walkable RMS Titanic reconstruction with expedition details." }
    ],
    design: {
      typefaceName: "SF Pro",
      typefaceNote: "Apple's system typeface, chosen for clarity and consistency across a spatial, gaze-driven interface.",
      colors: [
        { name: "Pure White", hex: "#FFFFFF" },
        { name: "Glacier Blue", hex: "#BFE3FA" },
        { name: "Pacific Mist", hex: "#65C4FF" },
        { name: "Abyssal Blue", hex: "#387397" }
      ]
    },
    outcome: {
      title: "Outcome & key learnings",
      text: "A blue whale described in a paragraph and a blue whale that fills your living-room ceiling are not the same piece of information — one is a fact, the other is a memory. That distinction shaped every design decision in Oceanium.",
      list: [
        "In spatial interfaces, restraint is the interaction model — the UI should recede so the subject can lead.",
        "Gaze-based information disclosure lets users control pacing without ever touching a menu.",
        "Conservation storytelling lands harder as a place transforming around you than as a dashboard of statistics."
      ]
    }
  },

  {
    id: "rove",
    font: "-apple-system, BlinkMacSystemFont, 'SF Pro Display', 'SF Pro Text', 'Inter', sans-serif",
    title: "Rove",
    subtitle: "Wearable Navigation Experience",
    platform: "Wearable · Apple Watch + iPhone",
    category: "Navigation / Wearable UX",
    year: "2026",
    overview: "A wearable-first navigation platform that lets users plan routes on their iPhone and navigate confidently through haptic guidance and glanceable interactions on their Apple Watch — built around a simple question: what if the wrist did the talking instead?",
    tags: ["Haptic Design", "Apple Watch", "Wearable-first", "Interaction Design"],
    thumb: "assets/images/rove-thumb.jpg",
    hero: "assets/images/rove-thumb.jpg",
    behance: "https://www.behance.net/gallery/253843235/Rove-Wearable-Navigation-Experience",
    stats: [
      { num: "7", label: "distinct haptic patterns, learned in a single onboarding session" },
      { num: "1", label: "actuator, one axis — spatial direction encoded entirely through rhythm" },
      { num: "0", label: "reliance on constant screen-checking to stay on route" }
    ],
    problem: {
      title: "Wearable navigation still thinks like a phone.",
      text: "Phone navigation was built for a fixed hand, a stable grip and a moment to stop and look. None of that holds up on a wrist in motion — so most watch apps just carry the same demands onto a smaller, harder-to-read screen.",
      list: [
        "Attention, taxed twice — moving a phone map to the wrist relocates cognitive load onto a smaller surface without removing it.",
        "Voice fails when it matters most — traffic, wind and crowds are loudest exactly where turn-by-turn guidance counts.",
        "Small screens punish density — route lines and pins that read fine on a phone compress into noise at 41mm.",
        "The watch rarely leads — most wearable nav apps treat the watch as a mirror of the phone, not a device with its own sensors worth designing around."
      ]
    },
    approach: {
      title: "The Taptic Engine as an unclaimed channel.",
      text: "A wrist is touched constantly and looked at rarely — the exact inverse of a phone screen. Rove treats that asymmetry as the opening: build the primary interaction around the channel that's already always on, and let the screen exist only as an optional, secondary confirmation.",
      list: [
        "A learned physical vocabulary — pulse count, length and shape — ordered by escalating urgency.",
        "Three core patterns (straight, turn left, turn right) cover the majority of real events, so onboarding drills those individually.",
        "U-Turn, Recalculating and Arrived extend the same short/long vocabulary rather than requiring separate memorization."
      ],
      image: "assets/images/rove/shot3.jpg"
    },
    research: {
      title: "Five decisions that shaped everything else",
      text: "Rove's UX strategy was built specifically for a 41mm display and a channel — haptics — that no competing wearable nav app treats as primary.",
      list: [
        "Recognition over recall — a felt pattern the user has met before, not a menu to remember under motion.",
        "Progressive disclosure — each setup screen asks for exactly one commitment, never several at once.",
        "Glanceability — one instruction per screen, sized to read in half a second.",
        "Minimalism as constraint — not a style choice, but what a 41mm display needs to stay legible outdoors.",
        "Context awareness — the interface shows only what matches the current navigation state."
      ]
    },
    comparison: {
      title: "Everyone has haptics. No one made it the interface.",
      text: "Apple Maps, Google Maps, Komoot and Garmin all buzz the wrist today — but in every case, that buzz is a \"look now\" alert, not a substitute for looking. Rove inverts the relationship: the screen confirms, it doesn't lead.",
      headers: ["Product", "Primary channel", "Role of haptics", "The gap"],
      rows: [
        ["Apple Maps", "Voice + visual map", "Single generic tap", "No distinction between turn types through touch alone"],
        ["Google Maps", "Voice + visual map", "Same buzz for every maneuver", "Watch UI is a dense, direct port of the phone map"],
        ["Komoot", "Route line + voice", "Off-route alert only", "No turn-level haptic vocabulary at all"],
        ["Garmin", "Map + tone/vibration", "Directional buzz on some models", "No unified, learnable rhythm — varies by device"],
        ["Rove", "Rhythmic haptic pattern", "The primary channel, always", "A consistent language across every navigation event"]
      ],
      highlightLastRow: true
    },
    quote: {
      text: "I don't mind wearing my watch all day, but I don't want to keep taking my phone out just to check if I'm going the right way. If my watch could guide me without needing my attention every few seconds, that would feel much more natural.",
      cite: "— Daily Commuter, user interview"
    },
    gallery: [
      { src: "assets/images/rove/shot2.jpg", caption: "Glanceable haptic confirmation on Apple Watch." },
      { src: "assets/images/rove/shot4.jpg", caption: "Companion mode — the phone plans, the watch moves." }
    ],
    design: {
      typefaceName: "SF Pro",
      typefaceNote: "Apple's system typeface, chosen for native legibility across iPhone and Apple Watch at every glanceable size.",
      colors: [
        { name: "Pulse Cyan", hex: "#2DD7C4" },
        { name: "Pole White", hex: "#FEFEFE" },
        { name: "Titan Grey", hex: "#8B8B8B" },
        { name: "Carbon Steel", hex: "#595959" },
        { name: "Stealth Black", hex: "#1B1B1B" },
        { name: "Phantom Black", hex: "#010101" }
      ]
    },
    outcome: {
      title: "Outcome & key learnings",
      text: "Once a wearable communicates through a learned physical vocabulary, it stops being a secondary display and becomes a genuinely different interface — one that keeps people present in their environment instead of pulling them into a screen.",
      list: [
        "A single actuator can still encode direction, if rhythm replaces spatial cues.",
        "Teaching a haptic language up front (onboarding) pays off in every session afterward.",
        "The most confident wearable interaction is often the one with the least on the screen."
      ]
    }
  },

  {
    id: "lomo",
    title: "Lomo",
    subtitle: "Premium Camera Landing Page",
    platform: "Landing Page · Web (Motion)",
    category: "Motion Design / Ecommerce",
    year: "2026",
    overview: "A modern, animated landing page concept for Lomo, a premium camera brand. Rather than leading with spec sheets, the site uses cinematic motion, editorial-inspired layouts and choreographed scroll transitions to foreground the emotional connection between photography and preserving memories — balancing aesthetics, usability and brand storytelling across the product journey.",
    tags: ["Motion Design", "Storytelling", "Editorial Layout", "Scroll Animation"],
    thumb: "assets/images/lomo-thumb.jpg",
    hero: "assets/images/lomo/lomo-poster.jpg",
    heroVideo: "assets/images/lomo/lomo-showcase.mp4",
    behance: "https://www.behance.net/gallery/253411607/Premium-Camera-Landing-Page",
    stats: [
      { num: "4", label: "primary navigation sections — Home, Products, About Us, Contact" },
      { num: "1", label: "continuous, scroll-driven cinematic sequence in place of a static hero" },
      { num: "0", label: "reliance on static product photography to carry the opening moment" }
    ],
    problem: {
      title: "Spec sheets don't sell a feeling.",
      text: "Most camera ecommerce pages lead with technical specifications — sensor size, aperture range, ISO. That's information a buyer can compare, but it rarely explains why a camera matters to the person who'll actually carry it.",
      list: [
        "Feature-first layouts treat every visitor like they've already decided to compare specs.",
        "Static hero images struggle to communicate motion, texture and the feeling of shooting with a device.",
        "Editorial storytelling is usually reserved for brand campaigns, not the product page itself."
      ]
    },
    approach: {
      title: "Let the scroll tell the story.",
      text: "The concept reframes the landing page as a choreographed sequence rather than a stack of sections — cinematic motion and editorial-style typography carry the narrative from first impression through to product detail, so usability and emotional storytelling develop together instead of competing.",
      list: [
        "A full-bleed opening sequence built around the product itself, not a banner graphic.",
        "Editorial-scale type (\"CAPTURE MOMENTS\") used as a structural layout element, not just a headline.",
        "Transitions choreographed to guide attention deliberately from moment to moment down the page."
      ],
      image: "assets/images/lomo/lomo-approach.jpg"
    },
    research: {
      title: "Balancing story with usability",
      text: "Motion-led storytelling only works on a product page if it doesn't get in the way of shopping. Every transition was designed to earn its place rather than decorate the page.",
      list: [
        "Navigation stays fixed and immediate (Home, Products, About Us, Contact) even while the hero sequence is fully cinematic.",
        "Testimonial and product-detail sections settle into calmer, static layouts once the opening narrative has made its point.",
        "Motion is concentrated at the top of the journey, where emotional first impressions matter most — not sprinkled evenly across every section."
      ]
    },
    design: {
      typefaceName: "Inter",
      typefaceNote: "A clean grotesk paired with oversized editorial type treatments, letting layout scale and motion carry the brand voice rather than a decorative typeface.",
      colors: [
        { name: "Blush Rose", hex: "#DECECD" },
        { name: "Deep Maroon", hex: "#592C2F" },
        { name: "Ink Black", hex: "#1A1A1A" },
        { name: "Pure White", hex: "#FFFFFF" }
      ]
    },
    outcome: {
      title: "Outcome & key learnings",
      text: "Treating the product page as a directed sequence — rather than a set of independent sections — made the brand feel considered before a single spec was read. The biggest lesson: motion earns trust fastest when it's concentrated at the top of the journey and steps back once the story has landed.",
      list: [
        "Editorial-scale typography can double as a layout system, not just a headline.",
        "Cinematic motion works best as an opening statement, then handing off cleanly to calmer, task-focused sections.",
        "Storytelling and usability aren't in tension if the choreography has a clear beginning, middle and end."
      ]
    }
  }
];

/* ---------------------------------------------------------
   Rendering — project list cards
   --------------------------------------------------------- */
function renderProjectCards(){
  const list = document.getElementById("projectList");
  if (!list) return;
  list.innerHTML = PROJECTS.map((p, i) => `
    <article class="project-card stagger-item" data-project="${p.id}" tabindex="0" role="button" aria-haspopup="dialog" aria-label="Open ${p.title} case study">
      <span class="project-index">${String(i + 1).padStart(2, "0")}</span>
      <div class="project-thumb">
        <img src="${p.thumb}" alt="${p.title} — ${p.subtitle}" loading="lazy">
        <div class="project-thumb-overlay">
          <span class="project-view-btn" aria-hidden="true">
            <svg width="16" height="16" viewBox="0 0 16 16" fill="none"><path d="M3 8h10M9 4l4 4-4 4" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/></svg>
          </span>
        </div>
      </div>
      <div class="project-copy">
        <div class="project-info-top">
          <span class="project-platform">${p.platform}</span>
          <span class="project-category">${p.category}</span>
        </div>
        <h3 class="project-title">${p.title} <span style="color:var(--text-soft); font-weight:500;">— ${p.subtitle}</span></h3>
        <p class="project-overview">${p.overview}</p>
        <div class="project-tags">${p.tags.map(t => `<span>${t}</span>`).join("")}</div>
      </div>
    </article>
  `).join("");
}

/* ---------------------------------------------------------
   Rendering — modal case study (same layout for every project)
   --------------------------------------------------------- */
function heroMediaBlock(p){
  if (p.heroVideo){
    return `
      <video
        class="modal-hero-video"
        poster="${p.hero}"
        controls
        muted
        loop
        playsinline
        preload="metadata"
        aria-label="${p.title} project showcase video">
        <source src="${p.heroVideo}" type="video/mp4">
      </video>`;
  }
  return `<img src="${p.hero}" alt="${p.title} hero" loading="lazy">`;
}

function statBlock(s){
  return `<div class="stat-block modal-block"><span class="stat-num">${s.num}</span><span class="stat-label">${s.label}</span></div>`;
}

function listBlock(items){
  return `<ul class="modal-list">${items.map(t => `<li><span class="bullet"></span>${t}</li>`).join("")}</ul>`;
}

function personaBlock(persona){
  if (!persona) return "";
  return `
    <div class="modal-section modal-block">
      <p class="modal-section-label">User Persona</p>
      <div class="modal-persona">
        <div class="modal-persona-img"><img src="${persona.image}" alt="${persona.name}" loading="lazy"></div>
        <div>
          <h3 class="modal-persona-name">${persona.name}</h3>
          <p class="modal-persona-role">${persona.role}</p>
          <div class="modal-persona-cols">
            <div>
              <h4>Goals</h4>
              <ul>${persona.goals.map(g => `<li>${g}</li>`).join("")}</ul>
            </div>
            <div>
              <h4>Frustrations</h4>
              <ul>${persona.frustrations.map(f => `<li>${f}</li>`).join("")}</ul>
            </div>
          </div>
        </div>
      </div>
    </div>`;
}

function comparisonBlock(c){
  if (!c) return "";
  return `
    <div class="modal-section modal-block">
      <p class="modal-section-label">Competitive Landscape</p>
      <h3 class="modal-section-title">${c.title}</h3>
      <p class="modal-section-text">${c.text}</p>
      <div class="modal-table-wrap">
        <table class="modal-table">
          <thead><tr>${c.headers.map(h => `<th>${h}</th>`).join("")}</tr></thead>
          <tbody>
            ${c.rows.map((r, i) => `<tr class="${c.highlightLastRow && i === c.rows.length - 1 ? "is-rove" : ""}">${r.map(cell => `<td>${cell}</td>`).join("")}</tr>`).join("")}
          </tbody>
        </table>
      </div>
    </div>`;
}

function swatchesBlock(design){
  const swatchHtml = (colors) => colors.map(c => `
    <div class="swatch">
      <div class="swatch-color" style="background:${c.hex}"></div>
      <span>${c.name}<br>${c.hex}</span>
    </div>`).join("");

  if (design.colorGroups){
    // Use the same column count for every group so swatch rows share identical X positions.
    const cols = Math.max(...design.colorGroups.map(g => g.colors.length));
    return design.colorGroups.map(g => `
      <p class="modal-swatch-group-label">${g.label}</p>
      <div class="modal-swatches" style="grid-template-columns:repeat(${cols}, 1fr)">${swatchHtml(g.colors)}</div>
    `).join("");
  }
  return `<div class="modal-swatches" style="grid-template-columns:repeat(${design.colors.length}, 1fr)">${swatchHtml(design.colors)}</div>`;
}

function quoteBlock(q){
  if (!q) return "";
  return `
    <div class="modal-section modal-block">
      <blockquote class="modal-quote">“${q.text}”<cite>${q.cite}</cite></blockquote>
    </div>`;
}

function renderModal(p, index){
  const prev = PROJECTS[(index - 1 + PROJECTS.length) % PROJECTS.length];
  const next = PROJECTS[(index + 1) % PROJECTS.length];
  const fontStyle = p.font ? ` style="--font-display:${p.font}"` : "";

  return `
    <div class="modal-inner"${fontStyle}>

      <div class="modal-eyebrow-row modal-block">
        <span class="modal-platform">${p.platform}</span>
        <span class="modal-category">${p.category}</span>
        <span class="modal-year">${p.year}</span>
      </div>
      <h1 class="modal-title modal-block">${p.title} — ${p.subtitle}</h1>
      <p class="modal-overview modal-block">${p.overview}</p>
      <div class="modal-tags modal-block">${p.tags.map(t => `<span>${t}</span>`).join("")}</div>

      <div class="modal-hero-img modal-media modal-block">
        ${heroMediaBlock(p)}
      </div>

      <div class="modal-section modal-block">
        <p class="modal-section-label">Snapshot</p>
        <div class="modal-stats">${p.stats.map(statBlock).join("")}</div>
      </div>

      <div class="modal-section modal-block">
        <p class="modal-section-label">The Problem</p>
        <h3 class="modal-section-title">${p.problem.title}</h3>
        <p class="modal-section-text">${p.problem.text}</p>
        ${listBlock(p.problem.list)}
      </div>

      <div class="modal-section modal-block">
        <p class="modal-section-label">The Approach</p>
        <div class="modal-row">
          <div>
            <h3 class="modal-section-title">${p.approach.title}</h3>
            <p class="modal-section-text">${p.approach.text}</p>
            ${listBlock(p.approach.list)}
          </div>
          <div class="modal-row-media"><img src="${p.approach.image}" alt="${p.title} approach detail" loading="lazy"></div>
        </div>
      </div>

      <div class="modal-section modal-block">
        <p class="modal-section-label">Research &amp; Strategy</p>
        <h3 class="modal-section-title">${p.research.title}</h3>
        <p class="modal-section-text">${p.research.text}</p>
        ${p.research.stats ? `<div class="modal-stats">${p.research.stats.map(statBlock).join("")}</div>` : listBlock(p.research.list)}
      </div>

      ${personaBlock(p.persona)}
      ${comparisonBlock(p.comparison)}
      ${quoteBlock(p.quote)}

      <div class="modal-section modal-block">
        <p class="modal-section-label">Design System</p>
        <h3 class="modal-section-title">${p.design.typefaceName}</h3>
        <p class="modal-section-text">${p.design.typefaceNote}</p>
        ${swatchesBlock(p.design)}
      </div>

      <div class="modal-section modal-block">
        <p class="modal-section-label">Outcome</p>
        <h3 class="modal-section-title">${p.outcome.title}</h3>
        <p class="modal-section-text">${p.outcome.text}</p>
        ${listBlock(p.outcome.list)}
      </div>

      <div class="modal-cta modal-block">
        <h3 class="modal-cta-title">Like what you see?</h3>
        <div class="modal-cta-actions">
          <button class="btn-primary magnetic" data-collaborate>
            <span>Let's Collaborate</span>
            <svg width="16" height="16" viewBox="0 0 16 16" fill="none"><path d="M3 8h10M9 4l4 4-4 4" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/></svg>
          </button>
          <a href="${p.behance}" target="_blank" rel="noopener" class="btn-secondary magnetic">
            <span>View full case study on Behance</span>
          </a>
        </div>
      </div>

      <div class="modal-nav-projects modal-block">
        <button class="modal-nav-btn" data-open-project="${prev.id}">
          <svg width="14" height="14" viewBox="0 0 14 14" fill="none"><path d="M11 2L4 7l7 5" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/></svg>
          <span>${prev.title}</span>
        </button>
        <button class="modal-nav-btn" data-open-project="${next.id}">
          <span>${next.title}</span>
          <svg width="14" height="14" viewBox="0 0 14 14" fill="none"><path d="M3 2l7 5-7 5" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/></svg>
        </button>
      </div>
    </div>
  `;
}

function getProjectIndex(id){
  return PROJECTS.findIndex(p => p.id === id);
}
