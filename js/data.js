/*
 * All site content lives here.
 *
 * Projects: the card opens `live` if set, else `github`, else its detail page
 * (project.html?project=<project>). Drop a cover image at assets/projects/<project>/cover.png
 * and it shows up automatically. Gallery images listed in `gallery` go in the
 * same folder; until a file exists, a labelled placeholder is shown.
 */

const PROFILE = {
  name: 'Fatima Eryn Egusquiza',
  short: 'Fatima Eryn',
  role: 'Junior Computer Science student · Developer',
  location: 'Sta. Rosa City, Laguna, Philippines',
  email: 'fatimaerynn@gmail.com',
  github: 'https://github.com/ErynErin',
  linkedin: 'https://www.linkedin.com/in/fatima-eryn-egusquiza',
};

const SKILLS = [
  { group: 'Languages', items: ['Python', 'JavaScript', 'Dart', 'Java', 'C', 'GDScript'] },
  { group: 'Web', items: ['React', 'Node.js', 'Express.js', 'Flask', 'HTML', 'CSS'] },
  { group: 'Mobile', items: ['Flutter', 'Firebase'] },
  { group: 'Data', items: ['Firestore', 'MongoDB', 'MySQL'] },
  { group: 'Tools', items: ['Git', 'GitHub', 'Linux', 'Godot', 'VS Code', 'Canva'] },
];

const PROJECTS = [
  {
    project: 'ted',
    category: ['Game'],
    highlight: true,
    why: 'A team-built platformer that placed 3rd at UNIDO ITPO Bahrain\u2019s Global Call 2026. I built the player movement, enemy AI and level progression.',
    title: 'Ted: The Pond',
    when: 'Jul 2025 – Jan 2026',
    summary: 'A 2D action-adventure platformer about a tadpole surviving a polluted pond, themed on SDG 14: Life Below Water.',
    tags: ['Godot', 'GDScript'],
    live: 'https://leafyerinn.itch.io/the-pond',
    github: 'https://github.com/ErynErin/The-Pond',
    awards: [
      'UNIDO ITPO Bahrain Global Call 2026 · 3rd Place',
      'DTI Young Creatives Challenge Season 3 · Semi-Finalist',
    ],
  },
  {
    project: 'sagap-ai',
    category: ['Web app', 'Mobile app'],
    cover: 'assets/projects/sagap-ai/dashboard.png',
    title: 'Sagap.AI',
    when: 'Mar 2026',
    summary: 'AI-powered disaster command: an LGU dashboard and a citizen app for alerts, evacuation routes and verified reports.',
    tags: ['Product design', 'Prototype', 'AI'],
    badge: 'Proposal + prototype',
    awards: [
      'AI Ready ASEAN Youth Challenge - Certificate of Appreciation',
    ],
    detail: {
      lead: 'An AI-powered disaster command system proposed for the AI Ready ASEAN Youth Challenge 2026 (Google.org, Crisis Response track).',
      role: 'Co-founder and contact person, team Qataract Studios',
      team: 'Fatima Eryn Egusquiza, Emarie Andalajao',
      problem: 'During floods and typhoons, local governments get scattered reports from calls and social media, and residents lack clear, current guidance on where to go.',
      sections: [
        {
          heading: 'LGU command dashboard',
          points: [
            'Live map of incidents, evacuation centers and resources.',
            'NLP triage that sorts social media posts into urgent requests.',
            'Predictive logistics for relief goods and responders.',
            'Mass alerts sent to residents by area.',
          ],
        },
        {
          heading: 'Citizen app',
          points: [
            '"Ligtas", a multilingual AI assistant for disaster questions.',
            'Dynamic evacuation routes that avoid flooded roads.',
            'Go-bag checklist and preparedness guides.',
            'Bayanihan photo reports, verified with computer vision.',
            'Resilience Points and badges to reward preparedness.',
            'Offline and SMS mode for low-signal areas.',
          ],
        },
      ],
      facts: [
        ['Pilot areas', 'Marikina and Cainta'],
        ['Stage', 'Proposal with clickable prototypes'],
      ],
      demos: [
        ['Open desktop prototype', 'demos/sagap-ai/desktop.html'],
        ['Open mobile prototype', 'demos/sagap-ai/mobile.html'],
      ],
      gallery: [
        ['dashboard.png', 'LGU command dashboard: live map, social triage and predictive logistics'],
        ['dashboard-alert.png', 'Sending a mass emergency alert'],
        ['mobile-home.png', 'Citizen app: Ligtas home', 'tall'],
        ['mobile-routes.png', 'Safe route with live rerouting', 'tall'],
        ['mobile-gobag.png', 'Go-bag checklist', 'tall'],
        ['mobile-bayanihan.png', 'Bayanihan reporting with AI verification', 'tall'],
      ],
    },
  },
  {
    project: 'lto-system',
    category: ['Web app'],
    cover: 'assets/projects/lto-system/cover.png',
    coverFit: 'contain',
    coverBg: '#ffffff',
    title: 'LTO Management System',
    when: 'Apr – May 2026',
    summary: 'A database-backed app for managing drivers, vehicles, registrations and traffic violations, with search, record validation and operational reports.',
    tags: ['Python', 'SQL', 'Streamlit', 'MariaDB'],
    github: 'https://github.com/faegusquiza/lto-system',
    detail: {
      lead: 'A Streamlit-based Land Transportation Office management app that brings driver, vehicle, registration and traffic violation records into one database-driven workspace.',
      problem: 'LTO records cover related entities such as drivers, vehicles, registrations and violations. This project organizes those records in a relational database and provides dedicated screens to manage and review them.',
      sections: [
        {
          heading: 'Record management',
          points: [
            'Create, search, edit and remove driver records, including license renewals and expired or suspended license reports.',
            'Manage vehicles and owners, and create vehicle registration records as vehicles are added.',
            'Review registration history, renew registrations and update their status or expiration date.',
            'Record traffic violations, update payment status and look up violations by driver, date, plate, officer or violation type.',
          ],
        },
        {
          heading: 'Reports and validation',
          points: [
            'View summaries for drivers, expired licenses, vehicle owners, expired registrations and violations.',
            'Check for duplicate license, plate, registration and violation records, with input validation and database relationship safeguards.',
          ],
        },
      ],
      facts: [
        ['Stack', 'Python, Streamlit, MariaDB, mysql-connector-python'],
        ['Database', 'Relational schema with driver, vehicle, registration and traffic violation tables'],
        ['Course', 'CMSC 127: Database and File Processing System'],
      ],
    },
  },
  {
    project: 'panko',
    category: ['Mobile app'],
    coverBg: '#8f1537',
    highlight: true,
    why: 'A food-sharing app with QR-verified exchanges, location-based discovery within a set radius, and real-time notifications, built with Flutter and Firebase.',
    title: 'Panko',
    when: 'Apr – May 2026',
    summary: 'A food-sharing app for Elbi: post, request and exchange food, with QR-verified handoffs and location-based discovery.',
    tags: ['Flutter', 'Dart', 'Firebase'],
    coverFit: 'contain',
    detail: {
      lead: 'A mobile app that helps people in Los Baños (Elbi) share extra food instead of throwing it away.',
      role: 'Developer, team project',
      problem: 'Students and residents often have leftover food or ingredients, but no simple, trusted way to pass them on to someone nearby.',
      sections: [
        {
          heading: 'Features',
          points: [
            'Post, request and exchange food items.',
            'Accept or decline incoming requests.',
            'QR code verification when an exchange happens.',
            'Transaction history for every exchange.',
            'Location-based discovery within a chosen radius.',
            'Push notifications, user profiles and dark mode.',
          ],
        },
      ],
      facts: [
        ['Stack', 'Flutter, Dart, Firebase Auth, Firestore, Cloud Messaging'],
        ['Platform', 'Android and iOS'],
      ],
      gallery: [
        ['home.png', 'Home feed', 'tall'],
        ['post.png', 'Posting an item', 'tall'],
        ['qr.png', 'QR exchange', 'tall'],
        ['profile.png', 'Profile', 'tall'],
      ],
    },
  },
  {
    project: 'aniway',
    category: ['Web app'],
    highlight: true,
    why: 'A full-stack farm-to-table store. I built the MongoDB schemas, REST API and authentication, plus the customer and merchant profiles.',
    title: 'AniWay',
    when: 'Apr – May 2026',
    summary: 'A farm-to-table e-commerce app with a product catalog, cart, order tracking and an admin dashboard with sales reports.',
    tags: ['React', 'Node.js', 'Express', 'MongoDB'],
    github: 'https://github.com/CMSC100-Laboratory/jeenosaur',
  },
  {
    project: 'climate-clustering',
    category: ['Data science'],
    coverBg: '#ffffff',
    coverFit: 'contain',
    highlight: true,
    why: 'Compared K-means, Hierarchical, GMM and DBSCAN on NASA POWER data to group the 18 Philippine regions by climate, scored with Silhouette and Davies-Bouldin.',
    title: 'Philippine Climate Zone Clustering',
    when: 'Oct – Nov 2026',
    summary: 'Groups the 18 Philippine regions by monthly climate using NASA POWER data, comparing K-means, Hierarchical, GMM and DBSCAN.',
    tags: ['Python', 'Matplotlib', 'NASA POWER'],
    live: 'https://faegusquiza.github.io/cmsc170-k/',
    github: 'https://github.com/faegusquiza/cmsc170-k',
  },
  {
    project: 'dorm-manager',
    category: ['Mobile app'],
    coverBg: '#fbf8ff',
    title: 'Dorm Manager',
    when: '2026',
    summary: 'A mobile app for dorm managers and tenants: rooms, monthly rent, payments and maintenance reports.',
    tags: ['Flutter', 'Dart', 'Firebase'],
    github: 'https://github.com/ErynErin/dorm-app',
    cover: 'assets/projects/dorm-manager/01-login.png',
    coverFit: 'contain',
    detail: {
      lead: 'A Flutter + Firebase app for running a dormitory. Managers handle rooms, tenants, rent and maintenance; tenants see their room, monthly bill and announcements.',
      role: 'Developer (solo)',
      problem: 'Small dorms often track rooms, rent and repair requests in notebooks or group chats, so payments get missed and problems go unreported.',
      sections: [
        {
          heading: 'For managers',
          points: [
            'Create rooms with a capacity and see who lives in each one.',
            'Create, edit, deactivate or delete tenant accounts; search the tenant directory.',
            'Record payments. Rent is tracked per month with a due date on the 15th and an overdue flag.',
            'See problem reports, schedule room cleaning and post announcements.',
          ],
        },
        {
          heading: 'For tenants',
          points: [
            'Dashboard with your room, dormmates and this month’s bill.',
            'Report a room problem and view your payment history.',
          ],
        },
        {
          heading: 'Engineering',
          points: [
            'Firestore transactions keep room totals correct when payments are recorded or tenants are deleted.',
            'Live updates with Firestore streams and push notifications with Firebase Cloud Messaging.',
            'Unit tests for the monthly rent logic.',
          ],
        },
      ],
      facts: [
        ['Stack', 'Flutter, Dart, Firebase Auth, Cloud Firestore, Cloud Messaging'],
        ['Platform', 'Android, iOS and web'],
      ],
      gallery: [
        ['01-login.png', 'Login for managers and tenants', 'tall'],
      ],
    },
  },
  {
    project: 'aralin',
    category: ['Pitch'],
    cover: 'assets/projects/aralin/prototype-home.png',
    title: 'Aralin',
    when: 'Jan – Mar 2026',
    summary: 'A peer-to-peer academic marketplace where upper-year students tutor and sell study notes to first and second years.',
    tags: ['Startup', 'Market research', 'SDG 4'],
    badge: 'Startup pitch',
    detail: {
      lead: 'Learn better, earn faster. A peer tutoring and study-notes marketplace, pitched to Startup QC.',
      role: 'Market research and competitor analysis',
      team: 'Emarie Andalajao (CEO), Rayven, RJ, Fatima Eryn Egusquiza',
      problem: 'Licensure exam results show an average failing rate of 47.26%, and paid tutoring is expensive. Upper-year students already have the knowledge and notes that lower years need.',
      sections: [
        {
          heading: 'How it works',
          points: [
            'Learners (1st–2nd year) book peer tutoring sessions or buy study notes.',
            'Tutors (3rd–4th year) earn from sessions and notes they upload.',
            'An AI meeting transcriber turns sessions into notes.',
            'Chat filtering keeps conversations safe and on-platform.',
          ],
        },
        {
          heading: 'My work',
          points: [
            'Market analysis: board exam results and tutoring market size.',
            'Competitor feature matrix against existing tutoring and notes platforms.',
          ],
        },
      ],
      facts: [
        ['Validation', 'Survey: 52% of tutees and 87% of tutors said yes or maybe to using it'],
        ['Goal', 'SDG 4: Quality Education'],
      ],
      gallery: [
        ['prototype-home.png', 'Prototype: home page'],
        ['prototype-tutor.png', 'Prototype: tutor profile and video session'],
        ['features.png', 'System features'],
        ['survey.png', 'Survey results'],
      ],
    },
  },
  {
    project: 'city-pollution',
    category: ['Web app'],
    title: 'City Pollution Reduction Plan',
    when: 'Nov 2025',
    summary: 'A linear programming solver that picks the cheapest mix of 30 mitigation projects to meet targets for 10 pollutants, showing every simplex step.',
    tags: ['Python', 'Flask', 'JavaScript'],
    github: 'https://github.com/ErynErin/City-Pollution-Reduction-Plan',
    cover: 'assets/projects/city-pollution/01-select.png',
    detail: {
      lead: 'A Flask web app that finds the cheapest combination of pollution mitigation projects for a city using the Simplex method, and shows every step of the solution.',
      role: 'Developer (individual project, CMSC 150)',
      problem: 'The fictional City of Greenvale must cut 10 pollutants (CO₂, NOₓ, SO₂, PM2.5, CH₄, VOC, CO, NH₃, black carbon and N₂O) to meet annual targets, at the lowest possible cost.',
      sections: [
        {
          heading: 'How it works',
          points: [
            'Pick any of 30 mitigation projects, from solar parks to reforestation, each with its own cost and pollutant reductions.',
            'The Python backend builds the tableau and runs the Simplex method, written from scratch with no LP library.',
            'Each iteration’s tableau and basic solution is shown, and can be hidden or shown.',
            'Results show the minimized total cost, the number of iterations, and a cost breakdown per project (at most 20 units each).',
            'If the selected projects can’t meet every target, the app reports the problem as infeasible.',
          ],
        },
      ],
      facts: [
        ['Stack', 'Python, Flask, HTML/CSS, JavaScript'],
        ['Example result', '13 projects, $233,966.99 total cost, 20 iterations'],
      ],
      gallery: [
        ['01-select.png', 'Choosing mitigation projects'],
        ['02-iterations.png', 'Simplex iterations'],
        ['03-results.png', 'Optimal cost and breakdown'],
      ],
    },
  },
  {
    project: 'ai-literacy',
    category: ['Pitch'],
    title: 'AI Literacy App',
    when: 'Mar 2026',
    summary: 'A mother-tongue-first reading app for Grades 3–6 with diagnostics, worksheets, games and a teacher dashboard.',
    tags: ['EdTech', 'SDG 4'],
    badge: 'Concept',
    detail: {
      lead: 'A concept for a mother-tongue-first literacy app, pitched by team NSGC Gals at the DisruptorX pitch competition. Idea stage; no build yet.',
      role: 'Co-founder, concept and research',
      team: 'Karl Margueritte Dimatatac, Franchesca Niña Marie Alvis, Fatima Eryn Egusquiza',
      problem: 'Only 30.52% of Grade 3 and 19.56% of Grade 6 learners are reading-proficient (Senate, 2026). Many learn best in their mother tongue first.',
      sections: [
        {
          heading: 'Planned features',
          points: [
            'Diagnostic test to place each learner at the right level.',
            'Worksheets in the learner’s mother tongue, then Filipino and English.',
            'A gamified visual novel and an obstacle game for practice.',
            'Teacher dashboard to track class progress.',
          ],
        },
      ],
      facts: [
        ['Users', 'Grade 3–6 learners and their teachers'],
        ['Stage', 'Concept / pitch'],
        ['Goal', 'SDG 4: Quality Education'],
      ],
      gallery: [
        ['concept.png', 'Concept slide'],
      ],
    },
  },
  {
    project: 'ic-sched',
    category: ['Desktop app'],
    title: 'IC-Sched',
    summary: 'A desktop course planner for UPLB ICS students: browse course offerings, pick sections and build a weekly schedule.',
    tags: ['Java', 'JavaFX'],
    github: 'https://github.com/ErynErin/IC-Sched',
    when: 'Nov – Dec 2025',
    cover: 'assets/projects/ic-sched/04-planner.png',
    detail: {
      lead: 'A JavaFX desktop app that helps UPLB Institute of Computer Science students plan a conflict-free semester.',
      role: 'Programmer',
      team: 'Fatima Eryn Egusquiza, John Bryan Escobia, Bealyn Olan',
      problem: 'During registration, students juggle course offerings, lecture and lab sections and unit limits by hand, and easily end up with time conflicts.',
      sections: [
        {
          heading: 'Features',
          points: [
            'Sign up and log in with a student profile; data is saved locally and auto-saved.',
            'Browse the ICS course catalog with search and a program filter.',
            'Pick a lecture section, then its lab section, and add both to your planner.',
            'Weekly Monday–Saturday timetable built from your chosen sections.',
            'Blocks time conflicts and duplicate courses, and caps the load at 24 units.',
            'Supports BS CS, MIT, MS CS and PhD CS course data.',
          ],
        },
      ],
      facts: [
        ['Stack', 'Java, JavaFX, CSV data, Java serialization'],
        ['Design', 'Course → LecCourse / LabCourse; Student has a Planner'],
      ],
      gallery: [
        ['01-login.png', 'Login'],
        ['02-dashboard.png', 'Dashboard with active courses'],
        ['03-courses.png', 'Course catalog'],
        ['04-planner.png', 'Weekly planner'],
        ['05-browse.png', 'Browse and add courses'],
      ],
    },
  },
  {
    project: 'rae-portfolio',
    category: ['Website'],
    title: 'Rae Carmel Portfolio',
    when: '2026',
    summary: 'A portfolio website for video editor and animator Rae Carmel, with skills, social channels, selected works and an all-works page.',
    tags: ['HTML', 'CSS', 'JavaScript'],
    live: 'https://raecarmel.github.io/portfolio/',
    github: 'https://github.com/raecarmel/portfolio',
    cover: 'assets/projects/rae-portfolio/home.png',
    detail: {
      lead: 'A personal portfolio website for Rae Carmel, a video editor, animator and scriptwriter.',
      role: 'Web developer',
      sections: [
        {
          heading: 'What’s on the site',
          points: [
            'Intro with roles, skills and an "Open for work" status.',
            'Social media section with each channel, its dates, video counts and roles.',
            'Selected works with embedded videos, roles and awards.',
            'A separate page listing all works.',
            'Light and dark mode.',
          ],
        },
      ],
      facts: [
        ['Stack', 'HTML, CSS, JavaScript'],
        ['Hosting', 'GitHub Pages'],
      ],
      gallery: [
        ['home.png', 'Home'],
        ['channels.png', 'Social media channels'],
        ['works.png', 'Selected works'],
      ],
    },
  },
  {
    project: 'hopeful-paw-tales',
    category: ['Website'],
    title: 'Hopeful Paw Tales',
    when: 'Feb – Apr 2024',
    summary: 'A campaign website for stray animal welfare in the Philippines, with articles, a short adoption documentary and a feedback page.',
    tags: ['Google Sites', 'Web design', 'Advocacy'],
    live: 'https://sites.google.com/uphsl.edu.ph/hopeful-paw-tales',
    cover: 'assets/projects/hopeful-paw-tales/home.png',
    detail: {
      lead: 'A social campaign website for stray animal welfare in the Philippines: "Empowering Stray Paws One Tale at a Time."',
      problem: 'The Philippines has an estimated 12 million stray dogs and many more stray cats, facing hunger, disease and abuse, often because of poor pet care and weak animal welfare policies.',
      sections: [
        {
          heading: 'What’s on the site',
          points: [
            'Home page on the stray animal problem, with an embedded short documentary on animal adoption.',
            'Posts with articles and updates.',
            'Feedback page for visitors, plus references and an About Us page.',
            'Calls to adopt, volunteer, donate and support spay and neuter programs.',
          ],
        },
      ],
      facts: [
        ['Built with', 'Google Sites'],
        ['Context', 'Senior high school project, UPHSL'],
      ],
      gallery: [
        ['home.png', 'Home'],
        ['strays.png', 'Animals lost and left behind the streets'],
      ],
    },
  },
];

/*
 * Logos: put an image at assets/logos/<logo>.png (square works best).
 * Until it exists, the org's initials are shown instead.
 */

/* Education, newest first */
const EDUCATION = [
  { logo: 'uplb', abbr: 'UPLB', school: 'University of the Philippines Los Baños · UPLB', degree: 'BS Computer Science', date: 'Aug 2024 – May 2028 (expected)' },
  { logo: 'uphsl', abbr: 'UPHSL', school: 'University of Perpetual Help System Laguna · UPHSL', degree: 'Junior Business High School and Senior High School · Accountancy, Business, and Management (ABM)', date: '2021-2024' },
  { logo: 'psd', abbr: 'PSD', school: 'Philippine School Doha · PSD', degree: 'Preschool, Elementary, and Junior High School', date: '2009-2020' },
];

/* Experience timeline, oldest first. type: 'exp' | 'next' */
const TIMELINE = [
  { type: 'exp', logo: 'uphsl', abbr: 'UPHSL', date: 'Aug 2023 – May 2024', title: 'Treasurer', sub: 'University of Perpetual Help System Laguna', note: 'Tracked daily expenses, balances, and collections in Google Sheets; coordinated transparent fund management and accurate reporting with fellow officers.' },
  { type: 'exp', logo: 'yes-binan', abbr: 'YES', date: 'Sep 2023 – May 2024', title: 'Secretariat Board Member', sub: 'Youth Entrepreneur Society, Biñan', note: 'Helped run a fundraiser that raised ₱10,000+' },
  { type: 'exp', logo: 'uphsl', abbr: 'UPHSL', date: 'Feb – Mar 2024', title: 'On-the-Job Trainee', sub: 'UPHSL University Library', note: 'Digitized theses for the library archive' },
  { type: 'exp', logo: 'facebook.svg', abbr: 'PC', date: 'May – Jul 2026', title: 'E-Commerce Reseller & Operations Manager', sub: 'Perfume Collection' },
  { type: 'exp', logo: 'video-editor', abbr: 'F', date: 'Jul 2026 – Present', title: 'Freelance Video Editor', sub: 'Fitness coaching & lifestyle brands', note: 'Edits 5 short-form reels a week' },
  { type: 'exp', logo: 'uxlb.jpg', abbr: 'UXLB', circle: true, date: 'Nov 2026 – Present', title: 'Member', sub: 'User Experience Los Baños (UXLB)' },
  { type: 'next', date: 'Next', title: 'Open to internships', sub: 'Mobile · Web · UX' },
];
