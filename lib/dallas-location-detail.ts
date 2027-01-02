export interface DallasPricingRow {
  job: string;
  labor: string;
  notes: string;
}

export interface DallasNeighborhood {
  area: string;
  detail: string;
}

export interface DallasProcessStep {
  title: string;
  detail: string;
}

export interface DallasSection {
  heading: string;
  paragraphs: string[];
  list?: string[];
}

export const dallasPricingRows: DallasPricingRow[] = [
  {
    job: "First camera or doorbell",
    labor: "$49.99",
    notes: "Mounting, setup, pairing, motion zones, and a working app before the technician leaves.",
  },
  {
    job: "Each additional device",
    labor: "$39.99",
    notes: "Useful when a doorbell install becomes a front-door, driveway, and side-gate job.",
  },
  {
    job: "Multi-device bundle",
    labor: "$129.99",
    notes: "Covers up to four customer-supplied cameras or doorbells and is usually the better value at four devices.",
  },
  {
    job: "Typical six-camera labor range",
    labor: "$209.97–$249.94",
    notes: "The low end uses the four-device bundle plus two additional devices; the high end uses the published first-device plus five additional-device rates. Confirm bundle application when booking.",
  },
  {
    job: "NVR or DVR configuration",
    labor: "+$59.99",
    notes: "Recorder setup, storage check, remote viewing, and playback testing for local-recording systems.",
  },
  {
    job: "Wi-Fi extender or mesh help",
    labor: "+$29.99",
    notes: "For cameras that are mechanically fine but sit at the edge of usable wireless coverage.",
  },
]

export const dallasNeighborhoods: DallasNeighborhood[] = [
  {
    area: "Lake Highlands, Lakewood, and the M Streets",
    detail: "Older brick ranch homes and cottages often have rear-loaded garages, narrow side yards, and mature trees. The plan starts with the front approach and driveway, then adds the side gate and rear access people forget.",
  },
  {
    area: "Oak Cliff and Kessler Park",
    detail: "Deep lots, mature canopy, and uneven rear access make lighting part of the camera design. A camera aimed across a dark backyard may look impressive in daylight and produce very little usable evidence after sunset.",
  },
  {
    area: "Preston Hollow and North Dallas",
    detail: "Larger homes and longer driveways need deliberate coverage. One wide-angle garage camera rarely captures both a face at the door and a plate near the gate. Wired or PoE planning usually beats a cluster of battery cameras here.",
  },
  {
    area: "Uptown, Downtown, and townhome corridors",
    detail: "Shared walls, HOA rules, balconies, and limited drilling options change the job. Compact doorbell cameras, interior-facing cameras, and careful angles that avoid a neighbor's entry are often more important than raw camera count.",
  },
  {
    area: "Bishop Arts and Deep Ellum storefronts",
    detail: "Small businesses usually need a different split: entrances, point-of-sale or reception, stockroom doors, rear alleys, and the public-facing exterior. We aim cameras to protect the property without making the sidewalk the main subject.",
  },
  {
    area: "Plano, Frisco, Arlington, and the wider metroplex",
    detail: "Newer two-story brick homes often have generous attic access, which helps conceal cable runs. High rooflines also mean some useful mounting positions are well above a normal ladder, so placement has to balance view, safe installation, and future maintenance.",
  },
]

export const dallasProcessSteps: DallasProcessStep[] = [
  {
    title: "1. Start with the coverage problem",
    detail: "Call or book online, then tell us what you are protecting: packages, vehicles, a side gate, rear alley, storefront, or the whole perimeter. Exterior photos help us spot height, masonry, and access issues early.",
  },
  {
    title: "2. Walk the property before drilling",
    detail: "The technician checks doors, driveway approach, gates, garage access, cable paths, power, Wi-Fi strength, and each proposed view. You approve final placement before mounting starts.",
  },
  {
    title: "3. Confirm the labor scope",
    detail: "Customer-supplied device installs follow the published rates. Unusual ladder work, long cable runs, recorder configuration, or network correction are scoped before work begins — not afterward as a surprise.",
  },
  {
    title: "4. Mount, wire, and weather-seal",
    detail: "Cameras are anchored for the surface, cables are routed as cleanly as the construction allows, exterior penetrations are sealed, and exposed connections are protected from sprinkler spray and wind-driven rain.",
  },
  {
    title: "5. Configure the system people will actually use",
    detail: "We connect the app, name cameras clearly, set motion zones, check notification recipients, configure the recorder, and verify playback. A camera nobody can find in the app is not useful evidence.",
  },
  {
    title: "6. Test before payment",
    detail: "Every camera is checked live, viewing angles are adjusted, and you get a practical walkthrough. No payment is collected until the installation is complete and working.",
  },
]

export const dallasSections: DallasSection[] = [
  {
    heading: "The Dallas coverage pattern: gates, garages, and long side yards",
    paragraphs: [
      "Dallas security planning is usually won or lost away from the front door. A doorbell camera does not watch the side gate, rear driveway, or detached garage that stays out of sight from the house. Serious security camera installation in Dallas starts with paths of approach rather than a shopping list of gadgets.",
      "Dallas Police crime-prevention material makes the broader point plainly: doors, windows, garages, lighting, and recorded camera coverage work together. Cameras are not magic or a substitute for locking the house. They deter opportunistic behavior, document what happened, and show whether the person at the gate belongs there.",
      "Placement matters as much as count. Mount too high and you record the top of a cap; too low and the camera is easy to grab. Most homes need a protected position above normal reach but close enough for faces. Driveway cameras need a different angle because a plate, vehicle color, and direction of travel may matter more than a distant face.",
    ],
    list: [
      "Front approach and porch: faces, deliveries, and callers.",
      "Driveway: vehicles, license plates, and nighttime movement.",
      "Side gates: the most common blind spot on larger Dallas lots.",
      "Rear alley, garage, or fence line: especially important where access is hidden from the street.",
      "Backyard or patio: coverage without pointing directly into a neighbor's windows.",
    ],
  },
  {
    heading: "What Dallas weather means for camera placement",
    paragraphs: [
      "North Texas weather is not a footnote. The National Weather Service describes Dallas-Fort Worth as humid subtropical with hot summers, with severe weather frequency peaking in spring. Large hail, damaging winds, flooding, and tornadoes occur nearly every year somewhere in the Metroplex, so the installation should expect a real weather test.",
      "That is why we prefer sheltered eave positions when the view still works. A camera there is harder for hail to strike directly, better protected from horizontal rain, and less exposed to afternoon sun. Pushing it too far back can block the scene or create infrared reflection at night, so placement remains a trade-off.",
      "Heat also affects the recorder. A hot attic is useful for routing cable; it is a terrible home for an NVR. Use a ventilated interior space, ideally with a small battery backup. Winter ice is less frequent than hail, but mounts and cable entries still need to survive expansion, contraction, and frozen buildup.",
    ],
  },
  {
    heading: "Wired, wireless, or PoE for a Dallas property",
    paragraphs: [
      "Battery cameras are convenient, and sometimes they are the only practical answer for a rental or detached spot with no power. They are not the automatic best answer for a large brick house. Distance, exterior walls, insulation, and backyard interference can turn strong indoor Wi-Fi into a weak camera connection.",
      "For critical positions — driveway, main entry, rear access, small-business doors — wired power is safer. PoE carries power and data over one Ethernet cable, removing battery anxiety and Wi-Fi congestion. It takes more work up front but is often cleaner for two-story homes, larger lots, and commercial properties.",
      "The right question is which positions must never miss footage, which are convenience views, and where the recorder or cloud service fits. A hybrid is often sensible: wired perimeter coverage plus a simpler wireless device where drilling is impractical.",
    ],
  },
]

export const dallasInlineLinks = [
  {
    href: "/blog/security-camera-installation-cost-2026",
    label: "National installation cost breakdown",
  },
  {
    href: "/blog/how-many-cameras-home-needs",
    label: "How many cameras a house really needs",
  },
  {
    href: "/blog/poe-security-cameras-explained",
    label: "PoE camera systems explained",
  },
  {
    href: "/blog/security-camera-cloud-storage-vs-nvr",
    label: "Cloud storage versus local NVR recording",
  },
]

export const dallasFaqs = [
  {
    q: "How much does security camera installation cost in Dallas?",
    a: "For customer-supplied equipment, labor starts at $49.99 for the first device, $39.99 for each additional device, and $129.99 for up to four devices. Typical six-camera labor falls around $209.97–$249.94 before optional recorder or network add-ons. Hardware, subscriptions, unusual ladder work, and complex cabling are separate.",
  },
  {
    q: "How many cameras does a typical Dallas home need?",
    a: "Many Dallas homes land between four and eight cameras. A smaller townhome may need only three views; larger two-story homes often need six to ten because gates, driveways, rear yards, and garage approaches are far apart. The right number comes from walking the property, not buying the biggest bundle.",
  },
  {
    q: "Can you mount cameras on brick and high two-story rooflines?",
    a: "Yes. Brick veneer mounts well with correct masonry anchors, and many North Texas attics help conceal cable routing. High positions require proper ladders and safety practices, so some seemingly simple placements are not sensible DIY work.",
  },
  {
    q: "What happens to cameras during hail, heat, or ice storms?",
    a: "Quality outdoor cameras in sheltered positions usually handle normal North Texas weather. The bigger risks are exposed mounts, unsealed cable entries, direct sun on cheap housings, and recorders in hot attics. Good placement uses the architecture for cover without sacrificing the view.",
  },
  {
    q: "Do Dallas HOAs or landlords restrict security cameras?",
    a: "Sometimes. HOAs may regulate visible equipment or cameras facing common areas, and landlords may restrict drilling. Check before installation. Where drilling is not allowed, doorbell brackets, interior mounts, and reversible options may still work.",
  },
  {
    q: "Do you install cameras for Dallas storefronts and small businesses?",
    a: "Yes. Small-business work usually covers entrances, reception or point-of-sale areas, stockrooms, rear doors, alleys, and parking approaches. Recorder retention, remote access, employee privacy, and required views should be planned before installation.",
  },
]
