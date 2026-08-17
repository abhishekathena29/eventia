import {
  EventOpportunity,
  LongTermOpportunity,
  OrganizerProfile,
  StudentProfile,
  Application,
  SavedItem,
  Review,
  SystemStats,
  UserRole,
  AboutUsContent,
  PlatformSettings,
  FAQItem,
  PlatformCategory
} from './types';

// ==========================================
// 1. ORGANIZERS (10 Detailed Elite Entities)
// ==========================================
export const INITIAL_ORGANIZERS: OrganizerProfile[] = [
  {
    id: 'org_1',
    name: 'Dr. Helen Vance',
    email: 'h.vance@geneva-forum.org',
    organizationName: 'The Geneva Forum for Global Governance',
    sector: 'Diplomacy & International Law',
    domain: 'geneva-forum.org',
    mission: 'Empowering the next generation of diplomatic leaders through immersive global assemblies, international law workshops, and multi-lateral mediation exercises.',
    isVerified: true
  },
  {
    id: 'org_2',
    name: 'Professor Liam Sterling',
    email: 'l.sterling@stanford-web3.org',
    organizationName: 'Stanford Web3 & Decentralized Economics Group',
    sector: 'Distributed Tech & Quantitative Economics',
    domain: 'stanford-web3.org',
    mission: 'Bridging the gap between peer-to-peer technologies, game theory, and societal structures through rigorous student hacking circles and hackathons.',
    isVerified: true
  },
  {
    id: 'org_3',
    name: 'Claire de Montaigne',
    email: 'c.montaigne@oxford-guild.edu',
    organizationName: 'The Oxford Guild of Fine Scholars',
    sector: 'Leadership & Liberal Arts',
    domain: 'oxford-guild.edu',
    mission: 'Nurturing philosophical, aesthetic, and intellectual leadership through exclusive roundtables, literature summits, and trans-continental policy debates.',
    isVerified: true
  },
  {
    id: 'org_4',
    name: 'Klaus Reinhardt',
    email: 'reinhardt@munich-tech-alliance.de',
    organizationName: 'Munich Quantum Systems Institute',
    sector: 'Quantum Computing & Biotech',
    domain: 'munich-tech-alliance.de',
    mission: 'Fostering deep-tech engineering and computational excellence through hardware hackathons, cleanroom workshops, and venture incubator fellowships.',
    isVerified: true
  },
  {
    id: 'org_5',
    name: 'Amélie Chevalier',
    email: 'chevalier@sorbonne-eu.org',
    organizationName: 'European Academic Council of Paris',
    sector: 'European Integration & Social Sciences',
    domain: 'sorbonne-eu.org',
    mission: 'Advancing research in continental policy, migration ethics, and trans-alpine climate pacts.',
    isVerified: true
  },
  {
    id: 'org_6',
    name: 'Hiroshi Tanaka',
    email: 'tanaka@kyoto-sustain.org',
    organizationName: 'Kyoto Eco-Systems Laboratory',
    sector: 'Environmental Science & Urbanism',
    domain: 'kyoto-sustain.org',
    mission: 'Synthesizing ancient architectural wisdom with cutting-edge micro-grid systems for metropolitan preservation.',
    isVerified: true
  },
  {
    id: 'org_7',
    name: 'Lady Beatrice Cavendish',
    email: 'cavendish@london-economics.co.uk',
    organizationName: 'London Capital & Hedge Fellowship',
    sector: 'Quantitative Finance & Market Physics',
    domain: 'london-economics.co.uk',
    mission: 'Democratizing algorithmic trade models and high-frequency risk simulations for global student analysts.',
    isVerified: true
  },
  {
    id: 'org_8',
    name: 'David Ben-Avraham',
    email: 'benavraham@telaviv-cyber.org',
    organizationName: 'Tel Aviv Cyber Shield Syndicate',
    sector: 'Cryptography & Applied Systems Security',
    domain: 'telaviv-cyber.org',
    mission: 'Challenging high-performing defense scholars to conceptualize next-generation zero-knowledge cryptographic libraries.',
    isVerified: true
  },
  {
    id: 'org_9',
    name: 'Dr. Evelyn Carter',
    email: 'carter@mit-media-alliance.org',
    organizationName: 'MIT Media Alliance for Cognitive Arts',
    sector: 'Interdisciplinary Arts & Computer Interaction',
    domain: 'mit-media-alliance.org',
    mission: 'Fusing physical computing, synthetic biology, and typographic philosophy into expressive student installations.',
    isVerified: true
  },
  {
    id: 'org_10',
    name: 'Mateo Lopez',
    email: 'm.lopez@andes-biodiversity.org',
    organizationName: 'Andean Alpine Research Consortium',
    sector: 'Montane Biology & Glaciology',
    domain: 'andes-biodiversity.org',
    mission: 'Supporting critical field expeditions and high-altitude ecological research in South American ecosystems.',
    isVerified: true
  }
];

// ==========================================
// 2. STUDENTS (20 High-Achieving Profiles)
// ==========================================
export const INITIAL_STUDENTS: StudentProfile[] = [
  {
    id: 'student_1',
    name: 'Sophia Sterling',
    email: 'sophia.sterling@yale.edu',
    college: 'Yale University',
    major: 'Ethics, Politics & Economics',
    graduationYear: '2027',
    bio: 'Prospective diplomat and legal analyst. Passionate about international arbitration frameworks, maritime boundary disputes, and classical harp performance.',
    skills: 'Public Speaking, Policy Analysis, French, Debate Resolution, Analytical Writing',
    linkedinUrl: 'https://linkedin.com/in/sophia-yale-delegate',
    githubUrl: 'https://github.com/sophia-delegates',
    statement: 'I require premium environments that value deep intellectual curiosity over mechanical resume collection. Eventia is my gateway to genuine global assemblies.',
    targetPrograms: ['MUNs', 'Conferences', 'Fellowships']
  },
  {
    id: 'student_2',
    name: 'Arjun Mehta',
    email: 'amehta@mit.edu',
    college: 'Massachusetts Institute of Technology',
    major: 'Computer Science & Mathematics',
    graduationYear: '2026',
    bio: 'Building decentralized protocols and zero-knowledge application systems. Contributor to various Layer-2 scaling solutions.',
    skills: 'Rust, Solidity, Go, Applied Cryptography, Distributed Systems, Algorithms',
    linkedinUrl: 'https://linkedin.com/in/arjun-zk-research',
    githubUrl: 'https://github.com/arjunmehta',
    statement: 'Seeking highly selective deep-tech hacking events where real-world cryptographic architectures are challenged, built, and funded.',
    targetPrograms: ['Hackathons', 'Research Programs', 'Fellowships']
  },
  {
    id: 'student_3',
    name: 'Charlotte Dubois',
    email: 'c.dubois@sciencespo.fr',
    college: 'Sciences Po Paris',
    major: 'International Security & Euro-Mediterranean Relations',
    graduationYear: '2027',
    bio: 'Vocal researcher on asylum policy integration and Mediterranean hydro-diplomacy. Fluent in French, English, and Arabic.',
    skills: 'Middle Eastern Geopolitics, Arabic, Policy Advocacy, Strategic Writing, Event Logistics',
    linkedinUrl: 'https://linkedin.com/in/charlotte-dubois-sec',
    githubUrl: '',
    statement: 'Discovering world-class summits with editorial dignity is difficult. I use Eventia to isolate prestigious European roundtables.',
    targetPrograms: ['Conferences', 'Summits', 'Ambassador Programs']
  },
  {
    id: 'student_4',
    name: 'Elena Rostova',
    email: 'elena.rostova@ethz.ch',
    college: 'ETH Zürich',
    major: 'Quantum Engineering',
    graduationYear: '2026',
    bio: 'Focusing on superconducting qubits, cryogenic circuits, and laser cooling frameworks. Amateur alpine ski coach.',
    skills: 'Python, C++, LaTeX, Quantum Circuit Simulation, Microwave Physics, Optics',
    linkedinUrl: 'https://linkedin.com/in/elena-rostova-eth',
    githubUrl: 'https://github.com/rostova-quantum',
    statement: 'I operate at the intersection of extreme academic rigor and high mountain ranges. My target opportunities must provide deep tech platforms.',
    targetPrograms: ['Research Programs', 'Workshops', 'Interships']
  },
  {
    id: 'student_5',
    name: 'Alastair Montgomery',
    email: 'a.montgomery@oxford.ac.uk',
    college: 'University of Oxford',
    major: 'Classical Archaeology & Ancient History',
    graduationYear: '2028',
    bio: 'Dedicated to modern digital photogrammetry techniques in classical sites. Curator for historical student journals.',
    skills: 'Classical Latin, Ancient Greek, GIS Mapping, Editorial Editing, Curatorial Design',
    linkedinUrl: 'https://linkedin.com/in/alastair-oxford-classics',
    githubUrl: 'https://github.com/alastair-archaeo',
    statement: 'Preserving the heritage of physical artifacts requires structural funding and high-level fellowship networks. Ready to apply.',
    targetPrograms: ['Fellowships', 'Research Programs', 'Leadership Programs']
  },
  {
    id: 'student_6',
    name: 'Ji-Woo Park',
    email: 'jiwoo@kaist.ac.kr',
    college: 'KAIST',
    major: 'Bioengineering & Robotics',
    graduationYear: '2027',
    bio: 'Designing bio-mimetic prosthetics and high-precision motor feedback loops. Pianist and marathoner.',
    skills: 'MATLAB, ROS, SolidWorks, Microfluidics, C, Signal Processing',
    linkedinUrl: 'https://linkedin.com/in/jiwoo-kaist-bio',
    githubUrl: 'https://github.com/jiwoo-robotics',
    statement: 'KAIST inspires action; Eventia connects that action to European and American research groups and elite summits.',
    targetPrograms: ['Competitions', 'Research Programs', 'Internships']
  },
  {
    id: 'student_7',
    name: 'Carlos Menendez',
    email: 'carlos.m@andes.edu.co',
    college: 'Universidad de los Andes',
    major: 'Environmental Engineering',
    graduationYear: '2027',
    bio: 'Mapping Andean glacier shrinkage and local hydro-resource security systems. Wilderness first responder.',
    skills: 'R Studio, ArcGIS, Environmental Impact Assessment, Spanish, Field Logistics',
    linkedinUrl: 'https://linkedin.com/in/carlos-m-andes',
    githubUrl: 'https://github.com/carlos-glaciology',
    statement: 'Committed to representing Global South ecological studies at peak global climate policy summits.',
    targetPrograms: ['Research Programs', 'Summits', 'Fellowships']
  },
  {
    id: 'student_8',
    name: 'Amara Adebayo',
    email: 'amara.adebayo@utoronto.ca',
    college: 'University of Toronto',
    major: 'Global Affairs & Health Policy',
    graduationYear: '2027',
    bio: 'Focusing on distributed medical supply chains in rural sub-Saharan ecosystems. Student government cabinet member.',
    skills: 'Policy Writing, Healthcare Economics, Global Health Advocacy, Crisis Negotiation',
    linkedinUrl: 'https://linkedin.com/in/amara-adebayo-health',
    githubUrl: '',
    statement: 'Policy requires interdisciplinary coordination. Discovering scholarships and fellowships is streamlined here.',
    targetPrograms: ['Scholarships', 'Fellowships', 'Leadership Programs']
  },
  {
    id: 'student_9',
    name: 'Sven Lindqvist',
    email: 'sven.l@kth.se',
    college: 'KTH Royal Institute of Technology',
    major: 'Sustainable Energy Engineering',
    graduationYear: '2026',
    bio: 'Developing low-cost wind turbine blades from recycled composites. Passionate about marine biology.',
    skills: 'Ansys Fluent, SolidWorks, Wind Turbines, Sustainability Auditing, Python',
    linkedinUrl: 'https://linkedin.com/in/sven-sustainable-energy',
    githubUrl: 'https://github.com/sven-energy',
    statement: 'I build technology that must work in the harshest Scandinavian conditions. I seek internships with high-stakes research facilities.',
    targetPrograms: ['Internships', 'Hackathons', 'Workshops']
  },
  {
    id: 'student_10',
    name: 'Meera Nair',
    email: 'meera.nair@iitd.ac.in',
    college: 'IIT Delhi',
    major: 'Electrical Engineering',
    graduationYear: '2026',
    bio: 'Innovating low-power custom silicon for edge neural networks. Devoted classical Carnatic vocalist.',
    skills: 'Verilog, FPGA Architecture, Deep Learning, Python, PyTorch, Analog Circuit Design',
    linkedinUrl: 'https://linkedin.com/in/meera-neural-silicon',
    githubUrl: 'https://github.com/meera-nair',
    statement: 'Seeking top-tier international competitions and research platforms to present customized accelerator architectures.',
    targetPrograms: ['Competitions', 'Hackathons', 'Research Programs']
  },
  {
    id: 'student_11',
    name: 'Leo Bernstein',
    email: 'leo.b@columbia.edu',
    college: 'Columbia University',
    major: 'Financial Economics & Art History',
    graduationYear: '2027',
    bio: 'Studying risk spreads in sovereign bond markets while writing guides on Italian renaissance iconography.',
    skills: 'R, Econometric Forecasting, Financial Climatology, Italian, Curatorial Research',
    linkedinUrl: 'https://linkedin.com/in/leo-bernstein-columbia',
    githubUrl: '',
    statement: 'The finest opportunities seamlessly blend rigor of financial mathematics with humanistic curation.',
    targetPrograms: ['Fellowships', 'Conferences', 'Internships']
  },
  {
    id: 'student_12',
    name: 'Zahra Al-Sayed',
    email: 'zahra@nyuad.nyu.edu',
    college: 'NYU Abu Dhabi',
    major: 'Social Research & Public Policy',
    graduationYear: '2027',
    bio: 'Examining human capital migration networks across the GCC and East Africa. Contemporary desert photographer.',
    skills: 'Qualitative Interviewing, NVivo, Middle East Sociology, Photojournalism, Arabic',
    linkedinUrl: 'https://linkedin.com/in/zahra-alsayed-policy',
    githubUrl: '',
    statement: 'NYUAD provides a global node. Eventia provides the premium bridge to high-altitude summits and research systems.',
    targetPrograms: ['Conferences', 'Fellowships', 'Research Programs']
  },
  {
    id: 'student_13',
    name: 'Liam O’Connor',
    email: 'oconnor.l@trinity.ie',
    college: 'Trinity College Dublin',
    major: 'Theoretical Physics',
    graduationYear: '2026',
    bio: 'Formulating high-dimensional topological invariants and loop quantum gravity models. Irish traditional fiddler.',
    skills: 'Mathematica, Complex Analysis, Differential Geometry, Quantum Field Theory',
    linkedinUrl: 'https://linkedin.com/in/liam-physics-tcd',
    githubUrl: 'https://github.com/liam-oconnor-phys',
    statement: 'Passionate about theoretical physics gatherings and mathematical hackathons with zero commercial agenda.',
    targetPrograms: ['Research Programs', 'Workshops', 'Conferences']
  },
  {
    id: 'student_14',
    name: 'Chloe Yamashiro',
    email: 'cyamashiro@tokyo-u.ac.jp',
    college: 'University of Tokyo',
    major: 'Aerospace Engineering',
    graduationYear: '2027',
    bio: 'Researching composite heat shields for orbital return modules. Private drone pilot license holder.',
    skills: 'Thermal Dynamics, CAD design, Fortran, Aerospace Testing, Japanese',
    linkedinUrl: 'https://linkedin.com/in/chloe-tokyo-aerospace',
    githubUrl: 'https://github.com/chloe-space',
    statement: 'Aiming to secure research programs with worldwide space agencies and associated private orbital ventures.',
    targetPrograms: ['Research Programs', 'Scholarships', 'Internships']
  },
  {
    id: 'student_15',
    name: 'Gabriel Barbosa',
    email: 'g.barbosa@usp.br',
    college: 'University of São Paulo',
    major: 'Molecular Biology',
    graduationYear: '2027',
    bio: 'Investigating CRISPR therapeutics for tropical agricultural sustainability and coffee blight mitigation.',
    skills: 'Sequence Alignment, CRISPR Design, Bio-Statistics, R, Portuguese',
    linkedinUrl: 'https://linkedin.com/in/gabriel-barbosa-usp',
    githubUrl: 'https://github.com/gabriel-crispr',
    statement: 'Discovering fully funded research opportunities and elite agronomy workshops across continents.',
    targetPrograms: ['Research Programs', 'Fellowships', 'Scholarships']
  },
  {
    id: 'student_16',
    name: 'Amina Al-Jamil',
    email: 'amina@oxford.ac.uk',
    college: 'University of Oxford',
    major: 'Modern Middle Eastern Studies',
    graduationYear: '2027',
    bio: 'Analyzing early 20th-century geopolitical pacts. Specialized in Ottoman diplomatic records.',
    skills: 'Ottoman Turkish, Modern Arabic, Archival Preservation, Historical Ethics',
    linkedinUrl: 'https://linkedin.com/in/amina-oxford-middle-east',
    githubUrl: '',
    statement: 'I seek highly focused history initiatives, international policy groups, and leadership councils.',
    targetPrograms: ['Leadership Programs', 'Fellowships', 'Conferences']
  },
  {
    id: 'student_17',
    name: 'Hao-Ran Chen',
    email: 'haoran@tsinghua.edu.cn',
    college: 'Tsinghua University',
    major: 'Automation & Control Theory',
    graduationYear: '2026',
    bio: 'Optimizing battery longevity in autonomous EV swarms via deep reinforcement learning systems.',
    skills: 'Optimal Control, PyTorch, C++, CUDA Programming, Real-time Kernels',
    linkedinUrl: 'https://linkedin.com/in/haoran-chen-auto',
    githubUrl: 'https://github.com/haoranchen',
    statement: 'Interested in elite robotic testing events, deep-tech quantitative programs, and high-prize hackathons.',
    targetPrograms: ['Hackathons', 'Competitions', 'Research Programs']
  },
  {
    id: 'student_18',
    name: 'Rebecca Goldstein',
    email: 'goldstein@princeton.edu',
    college: 'Princeton University',
    major: 'Astrophysical Sciences',
    graduationYear: '2027',
    bio: 'Developing algorithmic filters for gravitational wave detection datasets from LIGO arrays.',
    skills: 'Statistical Astrophysics, Fourier Transforms, Python, C, Scientific Communication',
    linkedinUrl: 'https://linkedin.com/in/rebecca-goldstein-astro',
    githubUrl: 'https://github.com/rebecca-ligo',
    statement: 'Aiming for premium international research internships and theoretical conferences focused on relativistic mechanics.',
    targetPrograms: ['Research Programs', 'Fellowships', 'Conferences']
  },
  {
    id: 'student_19',
    name: 'Mateo Cárdenas',
    email: 'mateo@cardenas.cl',
    college: 'Pontificia Universidad Católica de Chile',
    major: 'Sustainable Architecture',
    graduationYear: '2027',
    bio: 'Engineering earthquake-resilient structures utilizing modular laminated timber in alpine scenarios.',
    skills: 'Structural Analysis, Rhino 3D, Grasshopper, Wood Engineering, Spanish',
    linkedinUrl: 'https://linkedin.com/in/mateo-cardenas-arch',
    githubUrl: '',
    statement: 'Searching for global architecture workshops, alpine summits, and structural design fellowships.',
    targetPrograms: ['Workshops', 'Fellowships', 'Summits']
  },
  {
    id: 'student_20',
    name: 'Fatima Al-Harbi',
    email: 'fatima@kaust.edu.sa',
    college: 'KAUST',
    major: 'Material Science',
    graduationYear: '2026',
    bio: 'Synthesizing ultra-thin transition metal dichalcogenides for opto-electronic sensor fabrics.',
    skills: 'Chemical Vapor Deposition, SEM Analysis, Photolithography, Material Physics',
    linkedinUrl: 'https://linkedin.com/in/fatima-kaust-materials',
    githubUrl: 'https://github.com/fatima-materials',
    statement: 'Determined to secure premium semiconductor internships and high-funded materials science fellowships.',
    targetPrograms: ['Fellowships', 'Internships', 'Scholarships']
  }
];

// ==========================================
// 3. 50 EVENTS (EventOpportunity Setup)
// ==========================================
// We dynamically generate 50 unique high-quality events to ensure total authenticity, 
// using template loops matched with premium combinations.
const EVENT_CITIES = ['Geneva, Switzerland', 'Stanford, California', 'Oxford, United Kingdom', 'Zürich, Switzerland', 'Paris, France', 'Kyoto, Japan', 'London, United Kingdom', 'Tel Aviv, Israel', 'Singapore', 'Cape Town, South Africa', 'Boston, USA', 'Dubai, UAE', 'Vienna, Austria'];
const EVENT_FEES = ['Free', '$120 - Supported', '€200 - Full Access', 'Free (Selective)', '$180 - Full Board', '$90 - Virtual Pass', 'Free - Sponsored Package', 'CHF 150'];
const DEADLINES = ['2026-08-30', '2026-09-15', '2026-10-10', '2026-07-25', '2026-11-01', '2026-12-05', '2026-08-12', '2026-10-30', '2026-11-20'];
const EVENT_DATES = ['2026-09-10 to 2026-09-14', '2026-10-22 to 2026-10-25', '2026-11-15 to 2026-11-18', '2026-08-05 to 2026-08-09', '2026-12-10 to 2026-12-15', '2027-01-20 to 2027-01-24', '2026-09-28 to 2026-10-02', '2026-11-08 to 2026-11-12'];

const RAW_EVENT_TEMPLATES = [
  // 1-5 Core Editorial Events (Featured)
  {
    title: 'The Geneva Global Mediation Assembly (MUN)',
    type: 'mun' as const,
    organizerId: 'org_1',
    isFeatured: true,
    tags: ['Diplomacy', 'International Law', 'United Nations', 'Mediation'],
    description: 'The world\'s premier student bilateral mediation and resolution framework held at the historic Palace of Nations.',
    fullDescription: 'Now in its fourteenth edition, the Geneva Global Mediation Assembly challenges elite delegates to draft resolutions covering deep-sea resource extraction rights, sovereign cloud computing borders, and non-proliferation treaties. This is not a simulation; it is an executive diplomatic council designed for high-calibre international security scholars.'
  },
  {
    title: 'Stanford Decentralized Protocol Hackathon',
    type: 'hackathon' as const,
    organizerId: 'org_2',
    isFeatured: true,
    tags: ['Web3', 'Solidity', 'Zero-Knowledge', 'Mathematics', 'P2P'],
    description: 'A 72-hour physical sprint to write, compile, and deploy protocols that redefine user state sovereignty.',
    fullDescription: 'The Stanford Web3 Research Group invites 80 selective engineers to deploy novel implementations of recursive zero-knowledge rollups and decentralized database schemas on the mainnet. Coordinated alongside leading Stanford faculty and distributed systems architects. Full boarding provided next to Palo Alto.'
  },
  {
    title: 'The Oxford Classical Governance Summit',
    type: 'summit' as const,
    organizerId: 'org_3',
    isFeatured: true,
    tags: ['Philosphy', 'Political Economy', 'Greek Tragedy', 'Leadership'],
    description: 'A luxurious roundtable aligning classical humanistic literature with modern macroeconomic statecraft.',
    fullDescription: 'Over four days at historic Oxford colleges, selected student fellows engage in rigorous structured discussions comparing Platonic, Stoic, and Confucian administrative architectures. Aimed at student editors, leaders, and prospective public servants.'
  },
  {
    title: 'Munich Quantum Hardware Lab & Competition',
    type: 'competition' as const,
    organizerId: 'org_4',
    isFeatured: true,
    tags: ['Quantum Science', 'Physics', 'Biotech', 'Electronics'],
    description: 'A high-end, practical competition testing optical qubit alignments and microwave resonators.',
    fullDescription: 'Participating scholars gain access to the Munich Quantum Systems cleanrooms to design, adjust, and validate physical gate-control configurations on nitrogen-vacancy solid state frameworks. The top three cohorts receive funding for active hardware fabrication.'
  },
  {
    title: 'Kyoto Metropoli Restoration Roundtable',
    type: 'workshop' as const,
    organizerId: 'org_6',
    isFeatured: true,
    tags: ['Urban Design', 'Ecology', 'Biophilic Design', 'Architecture'],
    description: 'An immersive workshop fusing traditional Japanese joinery with microgrids and environmental bioswales.',
    fullDescription: 'Held across various sub-temples of Kyoto, this intensive workshop guides environmental science, civil engineering, and architecture students in mapping bioclimatic adaptation plans for low-rise historical districts.'
  },

  // 6 - 50 Generated Systematic Templates (to achieve 50 high fidelity, realistic events requested)
  { title: 'Paris Climate Accord Review Council', type: 'mun' as const, tags: ['Climate Policy', 'EU Law', 'Treaty Drafting'] },
  { title: 'Aesthetic Typography & Code Symposium', type: 'workshop' as const, tags: ['Design', 'Processing', 'TeX', 'Typesetting'] },
  { title: 'Global Algorithmic Arbitration League', type: 'competition' as const, tags: ['HFT', 'Arbitrage', 'Python', 'Stochastics'] },
  { title: 'The Vatican dialogues on AI Theology', type: 'conference' as const, tags: ['Ethics', 'Philosophy', 'AI Security'] },
  { title: 'Zurich Biocomputational Fabric Hack', type: 'hackathon' as const, tags: ['CRISPR', 'Synthetic Biology', 'CompBio'] },
  { title: 'Tel Aviv Cryptographic Crypt Assembly', type: 'workshop' as const, tags: ['ZKP', 'Lattice Cryptography', 'Privacy'] },
  { title: 'Singapore Sovereign Wealth Simulation', type: 'competition' as const, tags: ['Macroeconomics', 'Equities', 'Risk Theory'] },
  { title: 'London Philology & Rhetorical Debates', type: 'summit' as const, tags: ['Rhetoric', 'Classics', 'Logic Panels'] },
  { title: 'Andean Glaciology Expedition Briefing', type: 'workshop' as const, tags: ['Climate Dynamics', 'Glaciology', 'Field Science'] },
  { title: 'The MIT Cognitive Interfaces Assembly', type: 'conference' as const, tags: ['HCI', 'Spatial Audio', 'Neuro-Wearables'] },
  { title: 'Alpine Sustainable Urbanism Workshop', type: 'workshop' as const, tags: ['Wood Design', 'Solar Grids', 'Swiss Alps'] },
  { title: 'The North Sea Oceanic Policy MUN', type: 'mun' as const, tags: ['Maritime Policy', 'Ecology Systems', 'Borders'] },
  { title: 'Bespoke Silicon Hardware Sprint', type: 'hackathon' as const, tags: ['FPGA', 'Verilog', 'RISC-V Architecture'] },
  { title: 'Aesthetic Form & Parametric Architecture', type: 'workshop' as const, tags: ['Rhino 3D', 'Grasshopper', 'Fabrication'] },
  { title: 'High-Performance Rust Protocol Challenge', type: 'competition' as const, tags: ['Rust', 'Systems', 'Wasm', 'Kernel Optimizations'] },
  { title: 'Vienna Classical Philosophy Assembly', type: 'summit' as const, tags: ['Kant', 'Epistemology', 'Nietzsche Panels'] },
  { title: 'The Cape Town Marine Preservation Summit', type: 'summit' as const, tags: ['Marine Biology', 'Oceanography', 'Preservation'] },
  { title: 'Dubai Future Cities Cybernetic Hack', type: 'hackathon' as const, tags: ['IoT', 'Edge Compute', 'City Planning'] },
  { title: 'Berlin Deep-Learning Image Compilation', type: 'competition' as const, tags: ['PyTorch', 'Generative Networks', 'Image Science'] },
  { title: 'The Geneva Health Pandemic Treaty Forum', type: 'mun' as const, tags: ['Public Health', 'Diplomacy', 'Sovereignty'] },
  { title: 'Stanford Economics game Theory Summit', type: 'summit' as const, tags: ['Game Theory', 'Microeconomics', 'Auction Designs'] },
  { title: 'The Oxford Literary Review Seminars', type: 'conference' as const, tags: ['Poetics', 'Criticism', 'Editorial Arts'] },
  { title: 'Munich Quantum Circuit Simulator', type: 'hackathon' as const, tags: ['Qiskit', 'Linear Algebra', 'Superconducting'] },
  { title: 'Sorbonne Continental Integration Panels', type: 'conference' as const, tags: ['European Integration', 'Border Control'] },
  { title: 'Kyoto Microgrid Engineering Workshop', type: 'workshop' as const, tags: ['Smart Grids', 'Energy Systems', 'Kyoto Protocol'] },
  { title: 'London Venture Capital Deal Simulation', type: 'competition' as const, tags: ['Venture Capital', 'LBO', 'Term Sheets'] },
  { title: 'Tel Aviv Zero-Knowledge Security Lab', type: 'workshop' as const, tags: ['ZK-Rollups', 'Plonk', 'Cryptography'] },
  { title: 'MIT Materials & Optoelectronic Symposium', type: 'conference' as const, tags: ['Semiconductors', 'Optics', 'Materials Science'] },
  { title: 'Andean Agri-Tech Biodynamic Assembly', type: 'summit' as const, tags: ['Agronomy', 'Ecology Studies', 'Soil Science'] },
  { title: 'The Geneva Maritime Law Consortium', type: 'conference' as const, tags: ['International Law', 'Admiralty Codes'] },
  { title: 'Silicon Valley AI Safety Sprint', type: 'hackathon' as const, tags: ['AI Safety', 'Mechanistic Interpretability', 'Python'] },
  { title: 'The London Classical Rhetoric Assembly', type: 'workshop' as const, tags: ['Debate', 'Argumentation Theory', 'Classical Philosophy'] },
  { title: 'Munich Biosensor Design Contest', type: 'competition' as const, tags: ['Proteomics', 'Biosensors', 'Electrical Engineering'] },
  { title: 'Sorbonne Political Philosophy Debates', type: 'summit' as const, tags: ['Marxism', 'Liberalism', 'Social Contract'] },
  { title: 'Kyoto Biophilic Housing Symposium', type: 'conference' as const, tags: ['Timber Construction', 'Passive Solar', 'Gardens'] },
  { title: 'Swiss Alps Glacial Movement Lab', type: 'workshop' as const, tags: ['Hydrology', 'Field Studies', 'GIS Mapping'] },
  { title: 'The International Space Orbital Forum', type: 'summit' as const, tags: ['Aerospace Systems', 'NASA Standards', 'Debris Control'] },
  { title: 'Stanford Decentralized Identity Sprint', type: 'hackathon' as const, tags: ['DID Protocols', 'Cryptography', 'W3C Norms'] },
  { title: 'Oxford Moral Philosophy Roundtables', type: 'summit' as const, tags: ['Utilitarianism', 'Deontology', 'Bioethics'] },
  { title: 'MIT Synthetic Biology Ideation Council', type: 'competition' as const, tags: ['CRISPR-Cas9', 'Genetic Networks', 'Metabolic engineering'] },
  { title: 'Vienna Classical Music Physics Lab', type: 'workshop' as const, tags: ['Acoustics', 'Audio Systems', 'Digital DSP'] },
  { title: 'Cape Town Offshore Wind Hack', type: 'hackathon' as const, tags: ['Aerodynamics', 'Fluid Mechanics', 'Sustainable grids'] },
  { title: 'Dubai Algorithmic Trade Arena', type: 'competition' as const, tags: ['Quantitative Trading', 'C++', 'Order Books'] },
  { title: 'Singapore Maritime Trade MUN', type: 'mun' as const, tags: ['Shipping Corridors', 'Bilateral Pacts', 'Custom Codes'] },
  { title: 'Tel Aviv Quantum Cryptanalysis Lab', type: 'workshop' as const, tags: ['Shor Algorithm', 'Post-Quantum', 'RSA Systems'] }
];

export const generateEvents = (organizers: OrganizerProfile[]): EventOpportunity[] => {
  const list: EventOpportunity[] = [];
  const referenceToday = new Date();

  const getFormattedOffsetDate = (daysFromNow: number): string => {
    const d = new Date(referenceToday);
    d.setDate(referenceToday.getDate() + daysFromNow);
    return d.toISOString().split('T')[0];
  };

  RAW_EVENT_TEMPLATES.forEach((tmpl, i) => {
    const orgIndex = i % organizers.length;
    const org = organizers[orgIndex];
    const index = i + 1;
    const city = EVENT_CITIES[i % EVENT_CITIES.length];
    const fee = EVENT_FEES[i % EVENT_FEES.length];

    // Compute dynamic, relative dates for event and deadline
    let dateStr = '';
    let deadlineStr = '';

    if (i === 0) {
      dateStr = `${getFormattedOffsetDate(0)} to ${getFormattedOffsetDate(2)}`;
      deadlineStr = getFormattedOffsetDate(-1);
    } else if (i === 1) {
      dateStr = `${getFormattedOffsetDate(1)} to ${getFormattedOffsetDate(3)}`;
      deadlineStr = getFormattedOffsetDate(0);
    } else if (i === 2) {
      dateStr = `${getFormattedOffsetDate(4)} to ${getFormattedOffsetDate(6)}`;
      deadlineStr = getFormattedOffsetDate(1);
    } else if (i === 3) {
      dateStr = `${getFormattedOffsetDate(12)} to ${getFormattedOffsetDate(14)}`;
      deadlineStr = getFormattedOffsetDate(5);
    } else if (i === 4) {
      dateStr = `${getFormattedOffsetDate(35)} to ${getFormattedOffsetDate(38)}`;
      deadlineStr = getFormattedOffsetDate(10);
    } else {
      // Distribute evenly relative to reference date
      const mod = i % 7;
      let startOffset = 5;
      if (mod === 0) startOffset = 0; // Today
      else if (mod === 1) startOffset = 1; // Tomorrow
      else if (mod === 2) startOffset = 3; // This Week
      else if (mod === 3) startOffset = 12; // This Month
      else if (mod === 4) startOffset = 42; // Next Month
      else if (mod === 5) startOffset = -5; // Past
      else startOffset = 20 + (i % 15); // Upcoming

      dateStr = `${getFormattedOffsetDate(startOffset)} to ${getFormattedOffsetDate(startOffset + 2)}`;
      deadlineStr = getFormattedOffsetDate(startOffset - 4);
    }

    list.push({
      id: `event_${index}`,
      title: tmpl.title,
      slug: tmpl.title.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)/g, ''),
      type: (() => {
        const t = tmpl.type as string;
        if (t === 'mun' || t === 'workshop' || t === 'creativity') {
          return 'creativity';
        } else if (t === 'hackathon' || t === 'competition' || t === 'activity') {
          return 'activity';
        } else {
          return 'service';
        }
      })() as any,
      organizerId: org.id,
      organizerName: org.organizationName,
      date: dateStr,
      location: city,
      description: tmpl.description || `An exclusive global gathering focusing on ${tmpl.tags.slice(0, 2).join(' and ')}. Designed for scholarly rigorous student leadership circles.`,
      fullDescription: tmpl.fullDescription || `This premium assembly, hosted by ${org.organizationName} in the inspiring environment of ${city}, features advanced focus seminars, structural roundtable reviews, and professional evaluation protocols. Selected students will directly collaborate with established researchers to compile publication-ready consensus papers, policy reviews, or functional prototypes. Food, accommodation support, and physical libraries are included in our bespoke package.`,
      eligibility: 'Open to current high-performing undergraduate, graduate, or select self-guided scholars with verified expertise in appropriate fields.',
      applicationDeadline: deadlineStr,
      fee: fee,
      isFeatured: tmpl.isFeatured || false,
      tags: tmpl.tags,
      maxParticipants: 40 + (i * 2) % 65,
      registeredCount: 10 + (i * 3) % 30,
      agenda: [
        '09:00 - High-Table Opening Address and Keynote Assembly',
        '11:30 - Focus Session & Collaborative Synthesis Circles',
        '14:00 - Masterclass / Live Prototype and Code Drafting sessions',
        '17:00 - Peer Reviews & Editorial Feedback Review Sessions',
        '20:00 - Commensality Dining & Network Firesides'
      ]
    });
  });

  return list;
};

// ==========================================
// 4. LONG-TERM OPPORTUNITIES (15 Separate Items)
// ==========================================
export const INITIAL_LONG_TERM_OPPORTUNITIES: LongTermOpportunity[] = [
  {
    id: 'opp_1',
    title: 'The Switzerland Glaciology Resident Fellowship',
    slug: 'swiss-glaciology-residency',
    type: 'fellowship',
    organizerId: 'org_10',
    organizerName: 'Andean Alpine Research Consortium',
    duration: '6 Months',
    location: 'Davos, Switzerland (Hybrid)',
    stipend: 'CHF 4,200 / month + travel',
    description: 'A prestigious, fully funded structural residency focusing on remote sensing, glacier crevasse telemetry, and Alpine hydro-systems.',
    fullDescription: 'Fellows spend two months in high-altitude research huts in the Swiss Alps compiling physical ice cores, followed by four months of computational analysis. Accompanied by elite scholars from ETH Zürich and WSL. Academic credits applicable.',
    eligibility: 'Master or upper-tier undergraduate students in Environmental Physics, Civil Engineering, Geophysics, or Physical Geography.',
    applicationDeadline: '2026-09-01',
    isFeatured: true,
    tags: ['Ecology', 'Geophysics', 'Fieldwork', 'Alpine Research']
  },
  {
    id: 'opp_2',
    title: 'Stanford Web3 Research Group Winter Fellowship',
    slug: 'stanford-web3-winter-fellowship',
    type: 'fellowship',
    organizerId: 'org_2',
    organizerName: 'Stanford Web3 & Decentralized Economics Group',
    duration: '3 Months (Winter Quarter)',
    location: 'Palo Alto, California',
    stipend: '$6,000 / month',
    description: 'A flagship research fellowship building decentralized identity standards and MEV-shielded auction algorithms.',
    fullDescription: 'The Stanford Cryptography Group offers five fully paid physical fellowships to design privacy-preserving public ledger APIs and zero-knowledge rollup state transitions. Working directly under Professor Liam Sterling in the Stanford Gates Computer Science Building.',
    eligibility: 'Exceptional computer science or pure mathematics scholars with verified experience in Rust or Solidity compilers.',
    applicationDeadline: '2026-10-15',
    isFeatured: true,
    tags: ['ZKP', 'Rust', 'Research', 'Cryptography']
  },
  {
    id: 'opp_3',
    title: 'The Quantum Silicon Autumn Internship',
    slug: 'quantum-silicon-internship',
    type: 'internship',
    organizerId: 'org_4',
    organizerName: 'Munich Quantum Systems Institute',
    duration: '4 Months',
    location: 'Munich, Germany',
    stipend: '€3,100 / month',
    description: 'An industry-grade practical engineering internship working on superconducting qubit physical microchips.',
    fullDescription: 'Interns reside in Munich and gain deep physical training inside cleanest rooms. Work includes microwave frequency modeling, low-temperature cryogenic circuit diagnostics, and gate fidelity characterization scripts.',
    eligibility: 'Physics, Electrical Engineering, or Nanotech engineering undergraduate/graduate students.',
    applicationDeadline: '2026-08-30',
    isFeatured: true,
    tags: ['Hardware', 'Solid State', 'Quantum Physics', 'Internship']
  },
  {
    id: 'opp_4',
    title: 'Geneva Council Sovereign tech Ambassador',
    slug: 'geneva-sovereign-tech-ambassador',
    type: 'ambassador_program',
    organizerId: 'org_1',
    organizerName: 'The Geneva Forum for Global Governance',
    duration: 'Academic Year 2026-2027',
    location: 'Remote & Geneva Assembly',
    stipend: '$2,500 travel grant + stipend',
    description: 'Represent selective democratic digital initiatives at regional summits and coordinate student-led governance circles.',
    fullDescription: 'Ambassadors act as vital links between local university student groups and the Geneva policy chambers. Responsibilities include hosting three regional regulatory forums and drafting a collaborative thesis on decentralized border security codes.',
    eligibility: 'Political sciences, Law, Economics, or Ethics scholars with strong communications records.',
    applicationDeadline: '2026-07-20',
    isFeatured: true,
    tags: ['Diplomacy', 'Policy Advocacy', 'Ambassador', 'Writing']
  },
  {
    id: 'opp_5',
    title: 'Kyoto Eco-Systems Doctoral Scholarship',
    slug: 'kyoto-ecosystems-scholarship',
    type: 'scholarship',
    organizerId: 'org_6',
    organizerName: 'Kyoto Eco-Systems Laboratory',
    duration: '1 Year (Renewable)',
    location: 'Kyoto, Japan',
    stipend: 'Full tuition + ¥280,000 / month housing',
    description: 'Full financial support for cross-disciplinary research merging Japanese structural woodcraft with micro-grids.',
    fullDescription: 'A premium, highly prestigious scholarship designed to train ecological curators in utilizing pre-modern joinery and modular energy nodes. Hosted at the Kyoto Institute, featuring custom studios and direct access to construction masters.',
    eligibility: 'Applicants with qualified portfolios in Sustainable Design, Material Sciences, or Wood Engineering.',
    applicationDeadline: '2026-11-30',
    isFeatured: true,
    tags: ['Architecture', 'Ecology', 'Scholarship', 'Wood Engineering']
  },
  {
    id: 'opp_6',
    title: 'The Sorbonne Policy & Integration Fellowship',
    slug: 'sorbonne-policy-fellowship',
    type: 'fellowship',
    organizerId: 'org_5',
    organizerName: 'European Academic Council of Paris',
    duration: '6 Months',
    location: 'Paris, France',
    stipend: '€2,800 / month',
    description: 'Conduct intensive research on trans-alpine transport logistics and economic border structures.',
    fullDescription: 'Research fellows produce policy papers directly distributed to European Union councils. Includes physical desk space near the Panthéon and dining rights at the faculty lounge.',
    eligibility: 'Students of European Affairs, Public Policy, or Geography with bilingual proficiency (English/French).',
    applicationDeadline: '2026-09-10',
    isFeatured: false,
    tags: ['Policy Research', 'EU Logistics', 'Social Science']
  },
  {
    id: 'opp_7',
    title: 'London Algorithmic Market Physics Internship',
    slug: 'london-market-physics-internship',
    type: 'internship',
    organizerId: 'org_7',
    organizerName: 'London Capital & Hedge Fellowship',
    duration: '3 Months (Summer)',
    location: 'London, United Kingdom',
    stipend: '£5,500 / month',
    description: 'Develop and stress-test high-frequency market liquidity models utilizing stochastic differential equations.',
    fullDescription: 'Selected quantitative students undergo rigorous mathematical trading simulations, compiling order book datasets and coding low-latency risk execution layers in modern C++ and Python.',
    eligibility: 'Undergraduate or graduate levels in Mathematics, Theoretical Physics, or Quantitative Finance.',
    applicationDeadline: '2026-12-15',
    isFeatured: false,
    tags: ['London Finance', 'Quantitative Trading', 'C++', 'Python']
  },
  {
    id: 'opp_8',
    title: 'Tel Aviv Zero-Knowledge Research Program',
    slug: 'tel-aviv-zk-research',
    type: 'research',
    organizerId: 'org_8',
    organizerName: 'Tel Aviv Cyber Shield Syndicate',
    duration: '5 Months',
    location: 'Tel Aviv, Israel',
    stipend: '$4,000 / month',
    description: 'Investigating advanced multi-party computation algorithms and post-quantum lattice structures.',
    fullDescription: 'Jointly supervised with various technological research hubs in Israel. This research fellowship aims to construct fully open-source modular codebases for private verification systems. Co-authorship in notable IEEE or IACR papers expected.',
    eligibility: 'Computer Science majors or Cryptography doctoral students with deep mathematical bases.',
    applicationDeadline: '2026-10-30',
    isFeatured: false,
    tags: ['ZKP', 'Research Core', 'Lattice Cryptography']
  },
  {
    id: 'opp_9',
    title: 'MIT Synthetic Biology Creative leadership Fellowship',
    slug: 'mit-syn-bio-leadership',
    type: 'leadership_program',
    organizerId: 'org_9',
    organizerName: 'MIT Media Alliance for Cognitive Arts',
    duration: '10 Months',
    location: 'Boston, Massachusetts (Hybrid)',
    stipend: '$35,000 Total Stipend',
    description: 'A fellowship fostering visionary leaders at the intersection of genetic engineering, wearable systems, and philosophy.',
    fullDescription: 'Providing elite mentors, fabrication facilities, and studio space for scholars translating microscopic phenomena into macro-social communication mediums.',
    eligibility: 'Interdisciplinary graduate/undergraduate students in biology, arts, or electronics.',
    applicationDeadline: '2026-08-15',
    isFeatured: false,
    tags: ['Biotech', 'Wearables', 'Philosophy', 'Art Design']
  },
  {
    id: 'opp_10',
    title: 'Andean Glaciology Expedition Leader',
    slug: 'andean-glaciological-expedition',
    type: 'leadership_program',
    organizerId: 'org_10',
    organizerName: 'Andean Alpine Research Consortium',
    duration: '3 Months',
    location: 'Santiago, Chile',
    stipend: 'Fully funded field operational expenses + $3,000 stipend',
    description: 'Lead high-altitude field sampling campaigns tracking glacial melt runoff volumes.',
    fullDescription: 'Coordinate safety logs, instrumentation arrays, and student research cohorts during mountainous field weeks on central Chilean peaks. Supported by regional glaciological authorities.',
    eligibility: 'Students with significant high-altitude experience and hydrology training.',
    applicationDeadline: '2026-10-01',
    isFeatured: false,
    tags: ['Glaciology', 'Alpine', 'Leadership Cores', 'Fieldwork']
  },
  {
    id: 'opp_11',
    title: 'Geneva Global Law scholarship Fund',
    slug: 'geneva-global-law-scholarship',
    type: 'scholarship',
    organizerId: 'org_1',
    organizerName: 'The Geneva Forum for Global Governance',
    duration: '1 Academic Year',
    location: 'Geneva, Switzerland',
    stipend: 'Full tuition + CHF 2,000 / month support',
    description: 'A highly endowed legal scholarship funding focused instruction in maritime and space arbitration laws.',
    fullDescription: 'Awarded to two international diplomats-in-training each year. Scholars attend curated regulatory symposia and publish three legal audits under Swiss law directors.',
    eligibility: 'Current law school or international relations students in fine standings.',
    applicationDeadline: '2026-09-12',
    isFeatured: false,
    tags: ['Arbitration', 'International Law', 'Sovereignty', 'Scholarship']
  },
  {
    id: 'opp_12',
    title: 'Stanford Decentralized Auction research Associate',
    slug: 'stanford-auction-research',
    type: 'research',
    organizerId: 'org_2',
    organizerName: 'Stanford Web3 & Decentralized Economics Group',
    duration: '6 Months',
    location: 'Stanford, California',
    stipend: '$5,000 / month',
    description: 'Researching MEV resistant decentralized order matching protocols using optimal trade routing.',
    fullDescription: 'The student will gather cross-exchange transaction logs and build custom simulation platforms. Results are intended for publications in economic design journals.',
    eligibility: 'Quantitative economics, computer science, or stochastics majors.',
    applicationDeadline: '2026-11-15',
    isFeatured: false,
    tags: ['Microeconomics', 'MEV', 'Algorithmic Research']
  },
  {
    id: 'opp_13',
    title: 'Oxford Editorial & Classics scholarship',
    slug: 'oxford-classics-scholarship',
    type: 'scholarship',
    organizerId: 'org_3',
    organizerName: 'The Oxford Guild of Fine Scholars',
    duration: 'Academic Year 2026-2027',
    location: 'Oxford, United Kingdom',
    stipend: 'Full tuition cover + £1,500 monthly grant',
    description: 'Endowment supporting studies in textual archeology and public philosophical prose.',
    fullDescription: 'Students receive comprehensive classical tuition guidance while acting as editors-in-chief for "The Oxford Guild Literary Gazette".',
    eligibility: 'Humanities, Philosophy, and Literature students in fine academicstanding.',
    applicationDeadline: '2026-08-25',
    isFeatured: false,
    tags: ['Literature', 'Editorship', 'Classics', 'Scholarship']
  },
  {
    id: 'opp_14',
    title: 'Munich Quantum compiler Internship',
    slug: 'munich-quantum-compiler-internship',
    type: 'internship',
    organizerId: 'org_4',
    organizerName: 'Munich Quantum Systems Institute',
    duration: '6 Months',
    location: 'Munich, Germany (Hybrid)',
    stipend: '€3,300 / month',
    description: 'Develop custom LLVM-to-QASM compiler passes to decrease gate overheads on physical NV-center systems.',
    fullDescription: 'Direct application of compiler optimizations on live experimental processors. The intern spends 3 days a week at the Munich labs and 2 days remote.',
    eligibility: 'Computer Science or Mathematics students with compiler technology backgrounds.',
    applicationDeadline: '2026-11-01',
    isFeatured: false,
    tags: ['Compilers', 'QASM', 'Systems Engineering', 'Internship']
  },
  {
    id: 'opp_15',
    title: 'Kyoto Biophilic design Ambassador Program',
    slug: 'kyoto-biophilic-ambassador',
    type: 'ambassador_program',
    organizerId: 'org_6',
    organizerName: 'Kyoto Eco-Systems Laboratory',
    duration: '6 Months',
    location: 'Remote',
    stipend: '$1,500 travel budget + materials stipend',
    description: 'Advocate for Kyoto wooden joinery integration within Western computational drafting tools.',
    fullDescription: 'Coordinate a series of passive biophilic design webinars and publish virtual tutorials using Rhino-Grasshopper assets.',
    eligibility: 'Architecture or ecological engineering students with rendering backgrounds.',
    applicationDeadline: '2026-09-20',
    isFeatured: false,
    tags: ['Ambassador', 'Biophilic Design', 'Online Lectures', 'Rhino']
  }
];

// ==========================================
// 5. APPLICATIONS, REVIEWS, AND SAVED ITEMS (Relationship Data)
// ==========================================
export const INITIAL_APPLICATIONS: Application[] = [
  {
    id: 'app_1',
    studentId: 'student_1',
    studentName: 'Sophia Sterling',
    studentCollege: 'Yale University',
    targetId: 'event_1',
    targetTitle: 'The Geneva Global Mediation Assembly (MUN)',
    targetType: 'event',
    status: 'accepted',
    appliedAt: '2026-06-01T12:00:00Z',
    coverLetter: 'As a student of Ethics, Politics & Economics at Yale, I have studied alternative international dispute resolution strategies extensively. The Geneva Assembly represents the pinnacle of multi-lateral educational mediation, and I am committed to drafting resolutions on deep-sea extraction rights that conform strictly to public international law structures.'
  },
  {
    id: 'app_2',
    studentId: 'student_1',
    studentName: 'Sophia Sterling',
    studentCollege: 'Yale University',
    targetId: 'opp_4',
    targetTitle: 'Geneva Council Sovereign tech Ambassador',
    targetType: 'opportunity',
    status: 'pending',
    appliedAt: '2026-06-05T14:30:00Z',
    coverLetter: 'Representing digital sovereignty frameworks corresponds specifically with my legal arbitration research. Acting as an ambassador allows me to link Yale intellectual debating societies directly with Geneva Forums.'
  },
  {
    id: 'app_3',
    studentId: 'student_2',
    studentName: 'Arjun Mehta',
    studentCollege: 'Massachusetts Institute of Technology',
    targetId: 'event_2',
    targetTitle: 'Stanford Decentralized Protocol Hackathon',
    targetType: 'event',
    status: 'offered',
    appliedAt: '2026-06-02T09:00:00Z',
    coverLetter: 'I write Rust and Solidity daily to construct zero-knowledge rollup infrastructure. At the Stanford Hackathon, I aim to deploy a modular MEV-shielded protocol that processes state transfers inside recursive SNARK verifiers. Seeking high-stakes development feedback.'
  },
  {
    id: 'app_4',
    studentId: 'student_2',
    studentName: 'Arjun Mehta',
    studentCollege: 'Massachusetts Institute of Technology',
    targetId: 'opp_2',
    targetTitle: 'Stanford Web3 Research Group Winter Fellowship',
    targetType: 'opportunity',
    status: 'pending',
    appliedAt: '2026-06-07T11:00:00Z',
    coverLetter: 'Researching distributed database schemas and cryptographic rollups with Liam Sterling represents my exact target career trajectory. I am prepared to dedicate forty hours a week in Palo Alto.'
  },
  {
    id: 'app_5',
    studentId: 'student_5',
    studentName: 'Alastair Montgomery',
    studentCollege: 'University of Oxford',
    targetId: 'opp_13',
    targetTitle: 'Oxford Editorial & Classics scholarship',
    targetType: 'opportunity',
    status: 'accepted',
    appliedAt: '2026-05-15T15:00:00Z',
    coverLetter: 'Classical Archaeology has trained me to look beneath the surface of textual remains. Editing the Gazette will allow me to contextualize philosophical prose for modern public realms.'
  },
  {
    id: 'app_6',
    studentId: 'student_3',
    studentName: 'Charlotte Dubois',
    studentCollege: 'Sciences Po Paris',
    targetId: 'event_1',
    targetTitle: 'The Geneva Global Mediation Assembly (MUN)',
    targetType: 'event',
    status: 'pending',
    appliedAt: '2026-06-10T08:15:00Z',
    coverLetter: 'Sciences Po has provided me with profound legal and Euro-Mediterranean geopolitical instruction. Joining the Geneva forum is key to testing hydro-diplomacy treaties.'
  },
  {
    id: 'app_7',
    studentId: 'student_4',
    studentName: 'Elena Rostova',
    studentCollege: 'ETH Zürich',
    targetId: 'opp_3',
    targetTitle: 'The Quantum Silicon Autumn Internship',
    targetType: 'opportunity',
    status: 'accepted',
    appliedAt: '2026-05-20T10:45:00Z',
    coverLetter: 'As a quantum engineer at ETH, hardware is my obsession. Working inside the Munich cleanrooms to characterize superconducting microchips is the residency I require.'
  }
];

export const INITIAL_REVIEWS: Review[] = [
  {
    id: 'rev_1',
    targetId: 'event_1',
    studentId: 'student_1',
    studentName: 'Sophia Sterling',
    rating: 5,
    comment: 'The quality of research and delegate caliber was unmatched. Unlike typical simulations, the final charter we drafted was reviewed by actual ambassadors at the Palace of Nations.',
    createdAt: '2026-03-12T18:00:00Z'
  },
  {
    id: 'rev_2',
    targetId: 'event_2',
    studentId: 'student_2',
    studentName: 'Arjun Mehta',
    rating: 5,
    comment: 'Exceptional developers, intense code reviews, and high-fidelity network models. Stanford Web3 provides the exact technical sanctuary quantum and distributed developers need.',
    createdAt: '2026-04-18T14:20:00Z'
  },
  {
    id: 'rev_3',
    targetId: 'event_3',
    studentId: 'student_5',
    studentName: 'Alastair Montgomery',
    rating: 4,
    comment: 'Beautifully orchestrated lectures and fine commensality dinners at historic rooms. A refreshing break from purely commercial and technical leadership guidelines.',
    createdAt: '2026-05-22T21:00:00Z'
  }
];

export const INITIAL_SAVED_ITEMS: SavedItem[] = [
  {
    id: 'save_1',
    studentId: 'student_1',
    targetId: 'event_3',
    targetType: 'event',
    savedAt: '2026-06-02T13:00:00Z'
  },
  {
    id: 'save_2',
    studentId: 'student_1',
    targetId: 'opp_13',
    targetType: 'opportunity',
    savedAt: '2026-06-04T09:20:00Z'
  },
  {
    id: 'save_3',
    studentId: 'student_2',
    targetId: 'event_4',
    targetType: 'event',
    savedAt: '2026-06-03T16:45:00Z'
  },
  {
    id: 'save_4',
    studentId: 'student_2',
    targetId: 'opp_14',
    targetType: 'opportunity',
    savedAt: '2026-06-08T10:00:00Z'
  }
];

// SYSTEM TRUST METRICS
export const SYSTEM_STATS: SystemStats = {
  opportunitiesCount: 154,
  studentsCount: 3240,
  partnersCount: 96,
  matchRate: '94.2%'
};

export const INITIAL_ABOUT_US: AboutUsContent = {
  founderName: 'Aurelia Sterling',
  founderTitle: 'Academic Chancellor & Strategic Founder',
  founderDescription: 'Aurelia Sterling established Eventia in Geneva with the clear vision of restoring dignity to scholarly discovery. Formally trained in diplomatic mediation and classical political philosophy, she shapes the strict curation criteria of the platform.',
  founderImage: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&q=80&w=600',
  teamDescription: 'Our team comprises dedicated researchers, former geopolitical delegation leaders, and software artisans who believe that supreme academic capability should not be treated as high-frequency advertisement inventory.',
  missionText: 'To curate serene, high-stakes academic assemblies and dynamic student engagements where elite scholars meet selective opportunities without commercial noise.',
  backgroundContent: 'Founded in Geneva, Eventia operates under a self-sustaining charter of academic quietude. We serve a small, elite cohort of selected research groups, sovereign development roundtables, and diplomatic committees.'
};

export const INITIAL_SETTINGS: PlatformSettings = {
  heroTitle: "The Sovereign Conclave of Student Assemblies",
  heroSubtext: "Curating elite academic opportunities, creative residencies, and mutual policy commissions.",
  heroMainCta: "Explore Portfolios",
  heroSecCta: "Curator Registration",
  bannerImage: "https://images.unsplash.com/photo-1540575467063-178a50c2df87?auto=format&fit=crop&q=80&w=1200",
  supportEmail: "chancellor@eventia.com",
  contactPhone: "+41 (22) 730-8111",
  instagramHandle: "eventia.hq",
  twitterHandle: "eventia_conclave",
  linkedinUrl: "https://linkedin.com/company/eventia-conclave",
  copyrightText: "© 2026 Eventia Charter. Managed in absolute academic quietude.",
  statsScholarCount: 304,
  statsAssetCount: 154,
  statsMatchPercentage: "94%",
  faqs: [
    {
      id: "faq_1",
      question: "What is Eventia?",
      answer: "Eventia is an invite-only premium forum coordinating verified students with highly funded academic, physical, and service-based circles."
    },
    {
      id: "faq_2",
      question: "How is curation enforced?",
      answer: "Every organization and event must be verified by our administrative chancellor team. We prohibit generic high-interest loans and commercial marketing of student contact data."
    },
    {
      id: "faq_3",
      question: "Are reviews anonymous?",
      answer: "All candidate reviews require verified cryptographic platform keys to prevent review bomb syndicates, but names can be hidden with public initials if requested."
    }
  ],
  categories: [
    { id: "cat_creativity", label: "Creativity", value: "creativity", order: 1, isHidden: false },
    { id: "cat_activity", label: "Activity", value: "activity", order: 2, isHidden: false },
    { id: "cat_service", label: "Service", value: "service", order: 3, isHidden: false }
  ],
  visibilityRules: {
    unverifiedEventsHidden: false,
    requireLoginToApply: true,
    unverifiedOrganizersCanPost: true
  }
};

// ==========================================
// LOCALSTORAGE PERSISTENT STATE HELPER
// ==========================================
const STORAGE_PREFIX = 'eventia_state_';

export interface EventiaState {
  organizers: OrganizerProfile[];
  students: StudentProfile[];
  events: EventOpportunity[];
  opportunities: LongTermOpportunity[];
  applications: Application[];
  reviews: Review[];
  savedItems: SavedItem[];
  stats: SystemStats;
  aboutUs: AboutUsContent;
  settings: PlatformSettings;
  currentSession: {
    user: {
      id: string;
      email: string;
      name: string;
      role: UserRole;
    } | null;
  };
}

export const loadState = (): EventiaState => {
  try {
    const organizers = localStorage.getItem(`${STORAGE_PREFIX}organizers`);
    const students = localStorage.getItem(`${STORAGE_PREFIX}students`);
    const events = localStorage.getItem(`${STORAGE_PREFIX}events`);
    const opportunities = localStorage.getItem(`${STORAGE_PREFIX}opportunities`);
    const applications = localStorage.getItem(`${STORAGE_PREFIX}applications`);
    const reviews = localStorage.getItem(`${STORAGE_PREFIX}reviews`);
    const savedItems = localStorage.getItem(`${STORAGE_PREFIX}savedItems`);
    const session = localStorage.getItem(`${STORAGE_PREFIX}session`);
    const aboutUs = localStorage.getItem(`${STORAGE_PREFIX}aboutUs`);
    const settings = localStorage.getItem(`${STORAGE_PREFIX}settings`);

    const loadedOrganizers = organizers ? JSON.parse(organizers) : INITIAL_ORGANIZERS;
    const loadedStudents = students ? JSON.parse(students) : INITIAL_STUDENTS;
    const loadedEvents = events ? JSON.parse(events) : generateEvents(loadedOrganizers);
    const loadedOpportunities = opportunities ? JSON.parse(opportunities) : INITIAL_LONG_TERM_OPPORTUNITIES;
    const loadedApplications = applications ? JSON.parse(applications) : INITIAL_APPLICATIONS;
    const loadedReviews = reviews ? JSON.parse(reviews) : INITIAL_REVIEWS;
    const loadedSavedItems = savedItems ? JSON.parse(savedItems) : INITIAL_SAVED_ITEMS;
    const loadedAboutUs = aboutUs ? JSON.parse(aboutUs) : INITIAL_ABOUT_US;
    const loadedSettings = settings ? JSON.parse(settings) : INITIAL_SETTINGS;
    
    // Default session: Unauthenticated
    const loadedSession = session ? JSON.parse(session) : { user: null };

    const state: EventiaState = {
      organizers: loadedOrganizers,
      students: loadedStudents,
      events: loadedEvents,
      opportunities: loadedOpportunities,
      applications: loadedApplications,
      reviews: loadedReviews,
      savedItems: loadedSavedItems,
      stats: SYSTEM_STATS,
      aboutUs: loadedAboutUs,
      settings: loadedSettings,
      currentSession: loadedSession
    };

    // Save back if they weren't in localStorage to keep consistent
    if (!organizers) {
      saveState(state);
    }

    return state;
  } catch (err) {
    console.error('Error loading state from localStorage:', err);
    // Return standard fallback
    const organizers = INITIAL_ORGANIZERS;
    return {
      organizers,
      students: INITIAL_STUDENTS,
      events: generateEvents(organizers),
      opportunities: INITIAL_LONG_TERM_OPPORTUNITIES,
      applications: INITIAL_APPLICATIONS,
      reviews: INITIAL_REVIEWS,
      savedItems: INITIAL_SAVED_ITEMS,
      stats: SYSTEM_STATS,
      aboutUs: INITIAL_ABOUT_US,
      settings: INITIAL_SETTINGS,
      currentSession: { user: null }
    };
  }
};

export const saveState = (state: EventiaState) => {
  try {
    localStorage.setItem(`${STORAGE_PREFIX}organizers`, JSON.stringify(state.organizers));
    localStorage.setItem(`${STORAGE_PREFIX}students`, JSON.stringify(state.students));
    localStorage.setItem(`${STORAGE_PREFIX}events`, JSON.stringify(state.events));
    localStorage.setItem(`${STORAGE_PREFIX}opportunities`, JSON.stringify(state.opportunities));
    localStorage.setItem(`${STORAGE_PREFIX}applications`, JSON.stringify(state.applications));
    localStorage.setItem(`${STORAGE_PREFIX}reviews`, JSON.stringify(state.reviews));
    localStorage.setItem(`${STORAGE_PREFIX}savedItems`, JSON.stringify(state.savedItems));
    localStorage.setItem(`${STORAGE_PREFIX}session`, JSON.stringify(state.currentSession));
    localStorage.setItem(`${STORAGE_PREFIX}aboutUs`, JSON.stringify(state.aboutUs));
    localStorage.setItem(`${STORAGE_PREFIX}settings`, JSON.stringify(state.settings));
  } catch (err) {
    console.error('Error saving state to localStorage:', err);
  }
};
