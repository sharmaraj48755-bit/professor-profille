/**
 * ============================================================================
 * REUSABLE PORTFOLIO DATA SCHEMA (data.js)
 * ============================================================================
 * Edit only this file to adapt the entire website for another professor,
 * researcher, author, or creative professional — no HTML or CSS edits needed.
 *
 * Schema sections:
 *   1. identity             — Name, title, hero copy, biography, education, imagery
 *   2. highlights           — 4-column key metrics strip beneath the hero
 *   3. capabilities         — 4 numbered research pillars / core strengths
 *   4. projects             — Selected work / research case studies & modal detail
 *   5. experience           — Chronological academic & leadership appointments
 *   6. achievements         — Awards, honors, academies & fellowships
 *   7. featuredInitiatives  — Secondary 2-column showcase (institutes, books, policy)
 *   8. quotes               — Interactive quote / reflection switcher
 *   9. contact              — Public institutional details, links, subject options
 *
 * Note: The default profile below contains publicly verified information for
 * Dr. Fei-Fei Li (Stanford University) as of December 2026. All local images
 * use relative paths (no leading "/") so index.html works over file://.
 */

const PORTFOLIO_DATA = {
  /* ------------------------------------------------------------------------
   * 1. IDENTITY & HERO
   * ---------------------------------------------------------------------- */
  identity: {
    brandWordmark: "Fei-Fei Li",
    pageTitle: "Fei-Fei Li — Professor of Computer Science",
    metaDescription:
      "Academic portfolio of Dr. Fei-Fei Li — Sequoia Capital Professor of Computer Science at Stanford University, creator of ImageNet, and pioneer in human-centered AI.",
    eyebrow: "Stanford University · Computer Science",
    headline: "Teaching machines to see, grounded in human purpose.",
    summary:
      "Sequoia Capital Professor of Computer Science at Stanford University, Founding Co-Director of Stanford HAI (on leave), and Executive Vice President & Chief Scientist at AMD. Creator of ImageNet and co-founder of AI4ALL.",
    primaryCtaLabel: "Explore Research",
    primaryCtaHref: "#work",
    secondaryCtaLabel: "Academic Record",
    secondaryCtaHref: "#experience",
    metaLine: "Gates Computer Science Building · Stanford, CA · 200+ Refereed Papers",
    heroImage: "images/hero-campus.jpg",
    heroImageAlt:
      "Warm sandstone colonnade and illuminated engineering library at twilight",
    heroCaption:
      "Editorial architectural plate — University engineering library & colonnade at dusk (symbolic study; not a portrait likeness).",
    aboutHeading: "From visual perception in brains to systems that serve people.",
    aboutParagraphs: [
      "Trained in physics at Princeton and electrical engineering at Caltech, Dr. Fei-Fei Li has spent more than two decades studying how biological and artificial systems make sense of the visual world. After early faculty appointments at the University of Illinois Urbana-Champaign (2005–2006) and Princeton University (2007–2009), she joined Stanford University in 2009 and directed the Stanford Artificial Intelligence Laboratory (SAIL) from 2013 to 2018.",
      "Her lab conceived ImageNet and the ImageNet Large Scale Visual Recognition Challenge — an open, large-scale benchmark of more than 14 million labeled images across over 21,000 categories that helped catalyze modern deep learning. Beyond benchmarks, her research spans cognitively inspired AI, visual reasoning, ambient intelligent systems for healthcare delivery, and 3D spatial intelligence.",
      "Committed to interdisciplinary stewardship and broader access to computing, she co-founded the Stanford Institute for Human-Centered Artificial Intelligence (HAI) with John Etchemendy in 2019 and co-founded the national nonprofit AI4ALL. In 2024 she co-founded World Labs to advance spatial intelligence, joining AMD as Executive Vice President and Chief Scientist following AMD's acquisition of World Labs in November 2026."
    ],
    education: [
      {
        year: "2001–2005",
        degree: "Ph.D. & M.S., Electrical Engineering",
        institution: "California Institute of Technology (Caltech)",
        note: "Advisors: Pietro Perona & Christof Koch · Visual Recognition & Human Psychophysics"
      },
      {
        year: "1995–1999",
        degree: "B.S., Physics (High Honors)",
        institution: "Princeton University",
        note: "Paul & Daisy Soros Fellow for New Americans (1999)"
      }
    ],
    footerCopyright: "Dr. Fei-Fei Li · Publicly verified academic profile · Reusable template via data.js"
  },

  /* ------------------------------------------------------------------------
   * 2. HIGHLIGHTS / METRICS STRIP (4 columns)
   * Note: `countTo` drives the animated counter; `suffix` appends K+, M+, etc.
   * ---------------------------------------------------------------------- */
  highlights: [
    {
      value: "385K+",
      countTo: 385,
      suffix: "K+",
      label: "Google Scholar Citations",
      detail: "h-index 181 · i10-index 471 (Dec 2026)"
    },
    {
      value: "200+",
      countTo: 200,
      suffix: "+",
      label: "Peer-Reviewed Papers",
      detail: "Nature, PNAS, NEJM, CVPR, NeurIPS, ECCV"
    },
    {
      value: "14M+",
      countTo: 14,
      suffix: "M+",
      label: "ImageNet Images",
      detail: "14,197,122 labeled images · 21,841 synsets"
    },
    {
      value: "21",
      countTo: 21,
      suffix: "",
      label: "Years on Faculty",
      detail: "UIUC (2005) · Princeton (2007) · Stanford (2009–)"
    }
  ],

  /* ------------------------------------------------------------------------
   * 3. CORE CAPABILITIES / RESEARCH PILLARS (4 numbered items)
   * ---------------------------------------------------------------------- */
  capabilities: [
    {
      number: "01",
      title: "Visual Datasets & Open Benchmarks",
      description:
        "Designing large-scale, human-verified visual databases and public evaluation challenges—from ImageNet to Visual Genome—that turn abstract perceptual questions into measurable scientific frontiers."
    },
    {
      number: "02",
      title: "Human-Centered & Ambient AI",
      description:
        "Developing privacy-conscious computer vision and machine learning systems that assist clinicians, protect dignity in care environments, and evaluate technical performance alongside human impact."
    },
    {
      number: "03",
      title: "Spatial & Embodied Intelligence",
      description:
        "Investigating 3D world models, scene graphs, and physics-aware benchmarks like BEHAVIOR so machines can perceive, reason about, and safely navigate complex physical environments."
    },
    {
      number: "04",
      title: "Curriculum & Academic Mentorship",
      description:
        "Teaching foundational computer vision through Stanford CS231n, advising doctoral scholars across academia and industry, and expanding inclusive AI education globally through AI4ALL."
    }
  ],

  /* ------------------------------------------------------------------------
   * 4. SELECTED WORK / RESEARCH CASE STUDIES
   * First item in the active filter renders as the wide featured lead plate.
   * ---------------------------------------------------------------------- */
  projects: [
    {
      id: "imagenet",
      category: "Benchmarks",
      year: "2009–2017",
      title: "ImageNet & ILSVRC",
      subtitle:
        "A large-scale hierarchical image database and eight-year public benchmark that catalyzed the modern deep learning era.",
      summary:
        "Built across Princeton and Stanford with more than 14 million hand-annotated photographs mapped to WordNet's semantic hierarchy, released freely to accelerate open research.",
      metric: "94,654 citations (CVPR 2009 paper)",
      image: "images/work-imagenet.jpg",
      imageAlt: "Archival photographic slides arranged across an illuminated dark light table",
      role: "Creator & Principal Investigator",
      venues: "CVPR 2009 · IJCV 2015",
      collaborators: "Jia Deng, Olga Russakovsky, Alexander Berg & Princeton/Stanford teams",
      overview:
        "In the late 2000s, computer vision algorithms were evaluated on narrow datasets containing only a few thousand photographs across a score of object categories. Real-world visual complexity demanded a fundamentally broader, semantically structured testbed—even though reviewers initially doubted such a database could be built on an academic budget.",
      approach:
        "Grounded in the WordNet lexical hierarchy, the project organized English nouns into synonym sets (synsets) and pioneered large-scale crowdsourced verification using Amazon Mechanical Turk. Between July 2008 and April 2010, roughly 49,000 contributors across 167 countries filtered over 160 million candidate images so that each of 14 million verified frames was checked multiple times.",
      contributions: [
        "Indexed 14,197,122 photographs across 21,841 non-empty WordNet synsets, with more than 1,034,908 object bounding boxes.",
        "Released annotations openly to the global research community rather than commercializing the dataset.",
        "Co-launched the annual ImageNet Large Scale Visual Recognition Challenge (ILSVRC, 2010–2017) spanning 1,000 non-overlapping object classes.",
        "Documented benchmark limitations alongside scale, encouraging later research into fairness, robustness, and out-of-distribution generalization."
      ],
      outcomes: [
        "In 2012, AlexNet trained on GPUs won ILSVRC with a 15.3% top-5 error rate—over 10 percentage points better than the runner-up (26.2%)—sparking widespread adoption of deep neural networks.",
        "The foundational CVPR 2009 paper has accumulated 94,654 citations and the ILSVRC IJCV 2015 paper 54,986 citations (Google Scholar via CitationMap, Dec 2026).",
        "Explicitly recognized in the 2025 Queen Elizabeth Prize for Engineering citation naming benchmark datasets as one of the three pillars of modern machine learning."
      ],
      quote: {
        text: "Modern machine learning rests on three interrelated pillars: neural-network algorithms, GPU hardware, and high-quality benchmark datasets.",
        cite: "Summary of the 2025 Queen Elizabeth Prize for Engineering citation"
      },
      links: [
        { label: "Stanford Profile", url: "https://profiles.stanford.edu/fei-fei-li" },
        { label: "ImageNet Overview", url: "https://en.wikipedia.org/wiki/ImageNet" }
      ]
    },
    {
      id: "visual-genome",
      category: "Benchmarks",
      year: "2016",
      title: "Visual Genome",
      subtitle:
        "Bridging object recognition and semantic understanding through dense scene graphs, attributes, and natural-language descriptions.",
      summary:
        "A 108,000-image dataset connecting objects, pairwise relationships, attributes, and region-level captions to move vision beyond flat category labels.",
      metric: "108,000 densely annotated images",
      image: "images/work-visual-genome.jpg",
      imageAlt: "Sculptural brass rods connecting matte obsidian spheres above dark slate",
      role: "Co-Author & Faculty Advisor",
      venues: "IJCV 2016 · CVPR 2016",
      collaborators: "Ranjay Krishna, Yuke Zhu, Oliver Groth, Justin Johnson & Stanford Vision Lab",
      overview:
        "Recognizing isolated nouns in an image falls far short of human visual comprehension. To reason about what is happening inside a scene, vision systems needed structured supervision capturing interactions, spatial layouts, and descriptive language.",
      approach:
        "Working with doctoral students in the Stanford Vision Lab, the team paired 108,000 photographs with rich human-authored region descriptions, normalized into structured scene graphs linking object nodes via predicate edges and visual attributes. Companion projects such as DenseCap (CVPR 2016) and CLEVR (CVPR 2017) built directly on this compositional framing.",
      contributions: [
        "Constructed graph-structured annotations uniting computer vision recognition with natural-language semantics.",
        "Enabled downstream work including DenseCap dense captioning (with Andrej Karpathy and Justin Johnson) and Image Generation from Scene Graphs (CVPR 2018).",
        "Provided diagnostic benchmarks for compositional reasoning and grounded visual question answering."
      ],
      outcomes: [
        "Adopted across academic labs as a standard reference for scene-graph parsing, visual reasoning, and multimodal pretraining.",
        "Helped shift computer vision from isolated single-label classification toward relational, language-grounded perception."
      ],
      links: [
        { label: "Paper Reference (arXiv)", url: "https://arxiv.org/abs/1602.07332" }
      ]
    },
    {
      id: "ambient-healthcare",
      category: "Systems & Healthcare",
      year: "2018–Present",
      title: "Ambient Intelligence for Healthcare",
      subtitle:
        "Illuminating the unmeasured spaces of clinical care delivery with privacy-preserving computer vision.",
      summary:
        "Interdisciplinary research combining depth sensors, machine learning, and clinical collaboration to monitor bedside safety, patient mobilization, and care quality.",
      metric: "Published in Nature & Nature Digital Medicine",
      image: "images/work-healthcare.jpg",
      imageAlt: "Quiet minimalist university medical research atrium with warm ambient lighting",
      role: "Co-Lead Researcher",
      venues: "Nature · Nature Digital Medicine (2019)",
      collaborators: "Arnold Milstein, Serena Yeung, Albert Haque & Stanford Medicine",
      overview:
        "Many preventable errors and recovery bottlenecks in hospitals occur in the physical spaces between electronic health record entries—during patient turns, hand hygiene moments, or early mobility exercises—where clinicians are already stretched thin.",
      approach:
        "Rather than deploying invasive cameras or burdening staff with manual logging, the team designed ambient intelligence prototypes using privacy-preserving depth and thermal-compatible sensing paired with activity-recognition models validated alongside physicians and nursing teams.",
      contributions: [
        "Published a Nature Digital Medicine (2019) clinical study evaluating a computer vision system to detect bedside patient mobilization.",
        "Co-authored the Nature perspective 'Illuminating the dark spaces of healthcare with ambient intelligence' with Albert Haque and Arnold Milstein.",
        "Established interdisciplinary design standards centering clinician workflow, patient consent, and physical dignity."
      ],
      outcomes: [
        "Demonstrated that automated, non-intrusive visual sensing can capture clinically meaningful care events reliably in real hospital rooms.",
        "Informed a broader national research agenda in AI-assisted healthcare delivery and elder-care environments."
      ],
      links: [
        { label: "Stanford HAI Bio", url: "https://hai.stanford.edu/people/fei-fei-li" }
      ]
    },
    {
      id: "cs231n",
      category: "Curriculum",
      year: "2015–Present",
      title: "Stanford CS231n: Deep Learning for Computer Vision",
      subtitle:
        "Open university curriculum introducing neural network foundations and modern visual recognition to a global generation.",
      summary:
        "Co-designed and co-taught Stanford's flagship vision course alongside Justin Johnson, Andrej Karpathy, Serena Yeung, and Ehsan Adeli.",
      metric: "Canonical open-access lecture series",
      image: "images/work-cs231n.jpg",
      imageAlt: "Empty tiered walnut university lecture hall illuminated by warm brass desk lamps",
      role: "Faculty Co-Instructor",
      venues: "Stanford University · School of Engineering",
      collaborators: "Justin Johnson, Andrej Karpathy, Serena Yeung, Ehsan Adeli",
      overview:
        "As deep learning reshaped computer vision in the mid-2010s, existing textbooks lagged behind practical training methodologies, architectures, and optimization fundamentals needed by undergraduates and doctoral researchers alike.",
      approach:
        "CS231n paired rigorous mathematical grounding—from backpropagation and convolutional architectures to visualization and generative models—with hands-on programming assignments built from scratch, while publishing lecture videos and syllabus materials openly.",
      contributions: [
        "Authored and continuously updated course modules connecting biological vision insights to modern deep learning architectures.",
        "Mentored doctoral teaching fellows who themselves became leading educators and research directors across academia and industry.",
        "Kept lecture playlists, course notes, and project galleries publicly accessible for self-learners worldwide."
      ],
      outcomes: [
        "Widely cited as one of the most influential public-curriculum resources in modern computer vision education.",
        "Trained thousands of Stanford students alongside a global community of engineers and scientists."
      ],
      links: [
        { label: "Official CS231n Site", url: "https://cs231n.stanford.edu/" }
      ]
    },
    {
      id: "behavior",
      category: "Spatial AI",
      year: "2021–Present",
      title: "BEHAVIOR Embodied AI Benchmark",
      subtitle:
        "Measuring robotic generalization across 1,000 everyday household tasks in interactive simulation.",
      summary:
        "A transparent Stanford benchmark confronting the gap between narrow software demos and adaptable, physically grounded assistance in everyday homes.",
      metric: "1,000 everyday household tasks",
      image: "images/work-behavior.jpg",
      imageAlt: "Minimalist matte-charcoal robotic arm poised above ceramic cups on a smoked-oak table",
      role: "Senior Faculty Lead",
      venues: "Stanford Vision & Learning Lab",
      collaborators: "Stanford SVL, Silvio Savarese, Jiajun Wu & Embodied AI Community",
      overview:
        "While AI systems mastered digital games and static pattern recognition, everyday physical tasks—folding linen, pouring liquids, organizing cluttered rooms—require long-horizon planning, tactile feedback, and causal reasoning about geometry and materials.",
      approach:
        "The BEHAVIOR initiative created diverse, physics-simulated household environments where embodied agents must complete realistic multi-step chores under varied lighting, layouts, and object states—evaluated through rigorous, reproducible public challenges.",
      contributions: [
        "Defined 1,000 ecologically valid everyday tasks spanning kitchen, living, and maintenance scenarios.",
        "Built open-source simulation infrastructure encouraging cross-disciplinary progress in perception, control, and manipulation.",
        "Focused community evaluation on generalization and safety in unconstrained human spaces."
      ],
      outcomes: [
        "Established a clear yardstick revealing how far current embodied agents remain from general-purpose human dexterity.",
        "Provided shared simulation tooling for robotics and cognitive-science labs worldwide."
      ],
      links: [
        { label: "Stanford CS Profile", url: "https://www.cs.stanford.edu/people/fei-fei-li" }
      ]
    },
    {
      id: "spatial-intelligence",
      category: "Spatial AI",
      year: "2024–Present",
      title: "Spatial Intelligence & 3D World Models",
      subtitle:
        "Moving from flat language and pixels toward models that construct, simulate, and reason inside interactive 3D worlds.",
      summary:
        "Research and applied leadership launched at World Labs (including Marble) and continuing within AMD's open AI compute ecosystem after its November 2026 acquisition.",
      metric: "Acquired by AMD for $8.2B (Nov 2026)",
      image: "images/work-spatial.svg",
      imageAlt: "Geometric 3D polyhedron and brass orbital coordinate diagram on obsidian slate",
      role: "Co-Founder & CEO (World Labs) · EVP & Chief Scientist (AMD)",
      venues: "TED2024 · World Labs · AMD",
      collaborators: "Justin Johnson, Christoph Lassner, Ben Mildenhall & World Labs / AMD teams",
      overview:
        "Human intelligence evolved inside a three-dimensional physical world governed by geometry, occlusion, light, and physics. Language models describe reality eloquently, yet spatial reasoning remains an essential missing faculty for creative design, scientific simulation, and robotics.",
      approach:
        "Co-founded in September 2024, World Labs developed multimodal 3D world models—such as Marble—that generate and simulate persistent, interactive 3D environments. Following AMD's completion of its acquisition of World Labs in November 2026, the research program integrates model insights directly with open-ecosystem hardware, software, and systems engineering.",
      contributions: [
        "Articulated the scientific agenda for spatial intelligence in public lectures including TED2024.",
        "Led World Labs from its founding ($230M initial raise in 2024 and $1B financing round in early 2026) through the launch of Marble.",
        "Transitioned to AMD as Executive Vice President & Chief Scientist in November 2026 to align foundational world-model research with open compute infrastructure."
      ],
      outcomes: [
        "AMD completed the acquisition of World Labs on November 16, 2026 (reported at ~$8.2B all-stock transaction).",
        "Accelerated open-ecosystem collaboration uniting frontier 3D model research with full-stack AI infrastructure."
      ],
      quote: {
        text: "Joining AMD will give our team the resources and engineering depth to accelerate our research.",
        cite: "Dr. Fei-Fei Li, AMD / World Labs announcement (September 2026)"
      },
      links: [
        { label: "World Labs Announcement", url: "https://worldlabs.ai/blog/amd-announcement" },
        { label: "AMD Press Release", url: "https://ir.amd.com/news-events/press-releases/detail/1306/amd-completes-acquisition-of-world-labs" }
      ]
    }
  ],

  /* ------------------------------------------------------------------------
   * 5. EXPERIENCE / ACADEMIC & LEADERSHIP TIMELINE
   * ---------------------------------------------------------------------- */
  experience: [
    {
      period: "2026 – Present",
      role: "Executive Vice President & Chief Scientist",
      organization: "AMD",
      note: "Joined following the completed acquisition of World Labs (Nov 16, 2026), uniting foundational world-model research with open AI hardware, software, and systems."
    },
    {
      period: "2024 – 2026",
      role: "Co-Founder & Chief Executive Officer",
      organization: "World Labs",
      note: "Founded to advance spatial intelligence and multimodal 3D world models for simulation, creativity, and robotic learning."
    },
    {
      period: "2019 – Present",
      role: "Founding Co-Director (On Leave)",
      organization: "Stanford Institute for Human-Centered AI (HAI)",
      note: "Co-founded with philosopher and former Provost John Etchemendy to bridge computer science, medicine, law, economics, and public policy."
    },
    {
      period: "2017 – 2018",
      role: "VP & Chief Scientist of AI/ML",
      organization: "Google Cloud",
      note: "Academic sabbatical from Stanford (Jan 2017–Sep 2018) overseeing foundational AI research and machine-learning engineering."
    },
    {
      period: "2013 – 2018",
      role: "Director",
      organization: "Stanford Artificial Intelligence Laboratory (SAIL)",
      note: "Led one of the world's oldest AI laboratories, founded in 1962 by John McCarthy."
    },
    {
      period: "2009 – Present",
      role: "Sequoia Capital Professor of Computer Science",
      organization: "Stanford University",
      note: "Joined as Assistant Professor in 2009, progressing through Associate and Full Professor to hold the inaugural Sequoia Capital endowed chair."
    },
    {
      period: "2007 – 2009",
      role: "Assistant Professor, Computer Science",
      organization: "Princeton University",
      note: "Associated Assistant Professor of Psychology; initiated large-scale construction of the ImageNet database."
    },
    {
      period: "2005 – 2006",
      role: "Assistant Professor, Electrical & Computer Engineering",
      organization: "University of Illinois Urbana-Champaign",
      note: "Associated Assistant Professor of Psychology; early research in natural scene understanding and cognitive neuroscience."
    }
  ],

  /* ------------------------------------------------------------------------
   * 6. ACHIEVEMENTS / AWARDS & HONORS
   * ---------------------------------------------------------------------- */
  achievements: [
    {
      year: "2025",
      title: "Queen Elizabeth Prize for Engineering",
      organization: "Awarded jointly for modern machine learning (benchmark datasets pillar)"
    },
    {
      year: "2025",
      title: "TIME Person of the Year",
      organization: "Recognized among 'The Architects of AI'"
    },
    {
      year: "2024",
      title: "VinFuture Grand Prize",
      organization: "Co-laureate for transformational deep learning breakthroughs"
    },
    {
      year: "2023",
      title: "United Nations Scientific Advisory Board",
      organization: "Appointed by UN Secretary-General António Guterres"
    },
    {
      year: "2023",
      title: "TIME100 AI Most Influential People",
      organization: "TIME Magazine"
    },
    {
      year: "2021",
      title: "Elected Member",
      organization: "American Academy of Arts and Sciences"
    },
    {
      year: "2020",
      title: "Elected Member (Dual Election)",
      organization: "National Academy of Engineering & National Academy of Medicine"
    },
    {
      year: "2018",
      title: "ACM Fellow",
      organization: "For large knowledge bases for machine learning & visual understanding"
    },
    {
      year: "2016",
      title: "Mark Everingham Prize & J.K. Aggarwal Prize",
      organization: "IEEE PAMI & International Association for Pattern Recognition"
    },
    {
      year: "2011",
      title: "Alfred P. Sloan Research Fellow",
      organization: "Alfred P. Sloan Foundation"
    },
    {
      year: "2009",
      title: "NSF CAREER Award",
      organization: "National Science Foundation"
    },
    {
      year: "2006",
      title: "Microsoft Research New Faculty Fellowship",
      organization: "Microsoft Research"
    }
  ],

  /* ------------------------------------------------------------------------
   * 7. FEATURED INITIATIVES / IMPACT (2-column secondary showcase)
   * ---------------------------------------------------------------------- */
  featuredInitiatives: [
    {
      category: "Research Institute",
      year: "2019",
      title: "Stanford Human-Centered AI Institute (HAI)",
      description:
        "Co-founded with John Etchemendy to ensure AI research, education, and policy remain anchored in human dignity. HAI brings together computer scientists, legal scholars, ethicists, economists, and physicians.",
      linkLabel: "Visit Stanford HAI",
      url: "https://hai.stanford.edu/people/fei-fei-li"
    },
    {
      category: "Education Nonprofit",
      year: "2015–Present",
      title: "AI4ALL",
      description:
        "Evolved from Stanford's SAILORS outreach summer program into a national nonprofit co-founded with Olga Russakovsky, partnering with universities and publishing free curriculum resources to broaden participation in AI.",
      linkLabel: "Explore AI4ALL",
      url: "https://ai-4-all.org/our-people/fei-fei-li/"
    },
    {
      category: "Book · Monograph",
      year: "2023",
      title: "The Worlds I See",
      description:
        "Published by Flatiron Books (Nov 7, 2023 · 336 pages · ISBN 978-1-250-89794-7). A first-person scientific memoir tracing curiosity, immigration, visual neuroscience, and the making of ImageNet at the dawn of modern AI.",
      linkLabel: "Book Record",
      url: "https://www.goodreads.com/book/show/144405196-the-worlds-i-see"
    },
    {
      category: "Public Policy & Essays",
      year: "2018–Present",
      title: "Testimony, Governance & Writing",
      description:
        "U.S. Congressional and Senate testimony, California Future of Work Commission (2019–2020), White House OSTP/NSF NAIRR Task Force (2021–2022), UN briefings, and public essays on Substack and The New York Times.",
      linkLabel: "Read Substack Essays",
      url: "https://drfeifei.substack.com/"
    }
  ],

  /* ------------------------------------------------------------------------
   * 8. QUOTES / VOICES SWITCHER
   * ---------------------------------------------------------------------- */
  quotes: [
    {
      shortLabel: "01 · NYT 2018",
      text: "There is nothing 'artificial' about this technology — it is made by humans, intended to behave like humans and affects humans.",
      author: "Dr. Fei-Fei Li",
      source: "The New York Times (2018) · Guiding thesis of Stanford HAI"
    },
    {
      shortLabel: "02 · Ed Catmull",
      text: "It's both a moving and personal coming of age story of a young scientist and a riveting narrative that brings the reader into the earliest days of one of the most consequential scientific developments of our time.",
      author: "Ed Catmull",
      source: "Co-founder, Pixar · Endorsement of The Worlds I See (2023)"
    },
    {
      shortLabel: "03 · Human Potential",
      text: "AI is about amplifying human potential, not replacing it.",
      author: "Dr. Fei-Fei Li",
      source: "Stanford University · Public address on human-centered AI"
    },
    {
      shortLabel: "04 · Creativity",
      text: "That ability that humans have, it's the combination of creativity and abstraction. I do not see today's AI or tomorrow's AI being able to do that yet.",
      author: "Dr. Fei-Fei Li",
      source: "Public commentary on artificial & human intelligence"
    }
  ],

  /* ------------------------------------------------------------------------
   * 9. CONTACT & PUBLIC LINKS
   * ---------------------------------------------------------------------- */
  contact: {
    intro:
      "For academic correspondence, research inquiries, or speaking requests, please refer to the verified Stanford University office details below or compose a validated note stored locally in your browser.",
    email: "feifeili@cs.stanford.edu",
    phone: "+1-650-725-3860",
    office: "Gates Computer Science Building, 353 Jane Stanford Way, Stanford, CA 94305",
    affiliation: "Computer Science Department · Stanford University",
    subjects: [
      "Research Collaboration",
      "Keynote or Guest Lecture",
      "Academic Curriculum & Advising",
      "Press or Media Inquiry",
      "Policy & Advisory"
    ],
    links: [
      { label: "Stanford Profiles", url: "https://profiles.stanford.edu/fei-fei-li" },
      { label: "Stanford CS", url: "https://www.cs.stanford.edu/people/fei-fei-li" },
      { label: "Stanford HAI", url: "https://hai.stanford.edu/people/fei-fei-li" },
      { label: "CS231n Course", url: "https://cs231n.stanford.edu/" },
      { label: "AI4ALL", url: "https://ai-4-all.org/our-people/fei-fei-li/" },
      { label: "Substack", url: "https://drfeifei.substack.com/" }
    ]
  }
};

/* Starter blank template loaded by the "Adapt Profile Schema" modal */
const PORTFOLIO_STARTER_TEMPLATE = {
  identity: {
    brandWordmark: "Prof. Elena Vance",
    pageTitle: "Elena Vance — Professor of Environmental History",
    metaDescription: "Academic portfolio and research archive.",
    eyebrow: "Department of History · Example University",
    headline: "Archival scholarship for a changing climate.",
    summary:
      "Replace this summary in data.js or inside the Adapt Profile Schema modal to launch a tailored portfolio with zero code changes.",
    primaryCtaLabel: "View Research",
    primaryCtaHref: "#work",
    secondaryCtaLabel: "Academic Record",
    secondaryCtaHref: "#experience",
    metaLine: "Hall of Humanities · Room 412 · Replace with verified details",
    heroImage: "images/hero-campus.jpg",
    heroImageAlt: "University library colonnade at dusk",
    heroCaption: "Replace heroImage with any relative image path inside images/.",
    aboutHeading: "Short biographical headline goes here.",
    aboutParagraphs: [
      "Write a concise two- to three-paragraph biography detailing academic training, teaching philosophy, and core lines of inquiry.",
      "Every section updates instantly when you apply valid JSON matching this schema."
    ],
    education: [
      {
        year: "2010–2016",
        degree: "Ph.D., Discipline Name",
        institution: "University Name",
        note: "Dissertation title or advisor"
      }
    ],
    footerCopyright: "Starter Template · Edit data.js to personalize"
  },
  highlights: [
    { value: "42", countTo: 42, suffix: "", label: "Published Papers", detail: "Peer-reviewed journals" },
    { value: "3", countTo: 3, suffix: "", label: "Monographs", detail: "University presses" },
    { value: "12", countTo: 12, suffix: "", label: "Courses Taught", detail: "Undergraduate & graduate" },
    { value: "14", countTo: 14, suffix: "", label: "Years Teaching", detail: "Faculty appointments" }
  ],
  capabilities: [
    { number: "01", title: "Primary Research Area", description: "Describe your central scholarly method or subject." },
    { number: "02", title: "Teaching & Seminars", description: "Describe core courses and pedagogical approach." },
    { number: "03", title: "Public Scholarship", description: "Describe essays, exhibitions, or policy work." },
    { number: "04", title: "Mentorship", description: "Describe advising for graduate or undergraduate researchers." }
  ],
  projects: [
    {
      id: "sample-project-1",
      category: "Books",
      year: "2025",
      title: "Sample Monograph or Study",
      subtitle: "Concise subtitle displayed inside the case-study modal.",
      summary: "One- or two-sentence summary for the featured card.",
      metric: "Published by Example Press",
      image: "",
      imageAlt: "",
      role: "Author",
      venues: "Example Journal",
      collaborators: "Department Colleagues",
      overview: "Describe the research question or historical problem.",
      approach: "Describe archival, empirical, or experimental methodology.",
      contributions: ["First key contribution", "Second key contribution"],
      outcomes: ["Primary outcome or citation milestone"],
      quote: { text: "Optional pull quote for the detail modal.", cite: "Source or review" },
      links: [{ label: "View Publication", url: "https://example.edu" }]
    },
    {
      id: "sample-project-2",
      category: "Teaching",
      year: "2024",
      title: "Seminar Curriculum Design",
      subtitle: "Interactive graduate syllabus and open reading list.",
      summary: "Demonstrates the clean typographic fallback plate when image is empty.",
      metric: "48 enrolled students",
      image: "",
      imageAlt: "",
      role: "Instructor",
      venues: "Example University",
      collaborators: "Teaching Fellows",
      overview: "Explain why this course was created.",
      approach: "Outline seminar structure and primary assignments.",
      contributions: ["Open-access syllabus", "Primary-source lab module"],
      outcomes: ["Adopted across two partner departments"],
      links: []
    }
  ],
  experience: [
    { period: "2020 – Present", role: "Associate Professor", organization: "Example University", note: "Department leadership and core graduate seminars." },
    { period: "2016 – 2020", role: "Assistant Professor", organization: "Example College", note: "Early faculty appointment and research lab launch." }
  ],
  achievements: [
    { year: "2025", title: "Distinguished Teaching Award", organization: "Example University" },
    { year: "2022", title: "Research Fellowship", organization: "National Humanities Center" }
  ],
  featuredInitiatives: [
    {
      category: "Initiative",
      year: "2024",
      title: "Open Archive Project",
      description: "Describe a community program, institute, or public-facing initiative.",
      linkLabel: "Learn More",
      url: "https://example.edu"
    },
    {
      category: "Writing",
      year: "2023",
      title: "Public Essays & Commentary",
      description: "Summarize essays, podcasts, or guest lectures.",
      linkLabel: "Read Archive",
      url: "https://example.edu"
    }
  ],
  quotes: [
    {
      shortLabel: "01 · Philosophy",
      text: "Replace with an attributed quote from a colleague, review, or published lecture.",
      author: "Name, Title",
      source: "Publication or Event (Year)"
    },
    {
      shortLabel: "02 · Teaching",
      text: "Add multiple entries to populate the interactive switcher tabs below.",
      author: "Student or Colleague",
      source: "Seminar Evaluation (Year)"
    }
  ],
  contact: {
    intro: "Replace with public institutional office hours and contact instructions.",
    email: "professor@example.edu",
    phone: "+1-000-000-0000",
    office: "Building Name, Room 000, City, State",
    affiliation: "Department Name · Example University",
    subjects: ["Research Collaboration", "Guest Lecture", "Student Advising", "Media Inquiry"],
    links: [
      { label: "Faculty Page", url: "https://example.edu" },
      { label: "Google Scholar", url: "https://scholar.google.com" }
    ]
  }
};
