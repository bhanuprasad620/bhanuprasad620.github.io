export interface ProjectScreenshot {
  src: string;
  alt: string;
  caption: string;
}

export interface ProjectCaseStudy {
  id: string;
  title: string;
  subtitle: string;
  platform: string;
  engine: string;
  genre: string;
  summary: string;
  videoSrc: string;
  posterSrc: string;
  durationLabel: string;
  githubUrl: string;
  itchUrl: string;
  itchCtaLabel: string;
  techStack: string[];
  mechanics: string[];
  engineeringHighlights: {
    system: string;
    detail: string;
  }[];
  screenshots: ProjectScreenshot[];
}

export const PROFILE = {
  name: 'Bhanu Prasad',
  title: 'Junior Unity Game Developer',
  heroHeading: "Hi, I'm Bhanu Prasad.",
  heroIntro:
    'I build interactive gameplay experiences using Unity and C#. I enjoy developing game mechanics, player systems, and engaging gameplay experiences while continuously improving my technical skills.',
  degree: 'B.Tech — Game Design Technologies',
  college: 'Dr. YSR Architecture and Fine Arts University',
  graduationYear: '2027',
  objective: 'Seeking a Junior Unity Game Developer Internship',
  resumePdfUrl: './resume/Bhanu_Prasad_Resume.pdf',
  githubUrl: 'https://github.com/bhanuprasad620',
  itchUrl: 'https://bhanuprasad620.itch.io',
  linkedinUrl: 'https://www.linkedin.com/in/bhanuprasad-golla-5807ba2ab',

  // ===== CONTACT DETAILS =====
  email: 'gollabhanuprasad620@gmail.com',
  phone: '+91 7207348195',
  location: 'Anantapur, Andhra Pradesh, India',
} as const;

export const SHOWREEL = {
  title: 'Gameplay Showreel',
  subtitle:
    'Authentic runtime footage captured directly from my Unity 6.3 LTS projects — featuring 3D mobile squad combat and 2D procedural endless runner gameplay.',
  videoSrc: './videos/gameplay-showreel.mp4',
  posterSrc: './images/thumbnails/gameplay-showreel.jpg',
  durationLabel: '0:42',
  chapters: [
    { time: 2.4, label: 'Squad Runner — 3D Arcade & Boss Combat' },
    { time: 20.4, label: 'HyperRun — 2D Endless Runner' },
  ],
};

export const PROJECTS: ProjectCaseStudy[] = [
  {
    id: 'squad-runner',
    title: 'Squad Runner',
    subtitle: '3D Squad Runner & Boss Battle Game',
    platform: 'Android (ARM64 APK)',
    engine: 'Unity 6.3 LTS · URP · C#',
    genre: '3D Mobile Arcade Runner',
    summary:
      'An 8-level 3D mobile squad runner where players steer a dynamically growing formation through math multiplier gates, dodge moving lane barriers and explosive TNT barrels, collect coins for persistent stat upgrades, and battle enemy waves and castle bosses.',
    videoSrc: './videos/second-game-gameplay.mp4',
    posterSrc: './images/thumbnails/second-game-gameplay.jpg',
    durationLabel: '0:30',
    githubUrl: 'https://github.com/bhanuprasad620/Squad-Runner',
    itchUrl: 'https://bhanuprasad620.itch.io/squad-runner',
    itchCtaLabel: 'View on itch.io (APK)',
    techStack: [
      'Unity 6.3 LTS',
      'C# (37 Scripts)',
      'URP Mobile',
      'Unity Input System',
      'ScriptableObjects',
      'Object Pooling',
      'uGUI & TextMeshPro',
      'JSON + PlayerPrefs',
    ],
    mechanics: [
      '8 progressive levels (Level 1 hand-crafted + Levels 2–8 procedurally generated via LevelData)',
      'Paired math multiplier gates (+5, −3, −5, ×2, ×5) that disable sibling gates on activation',
      'Explosive AoE TNT barrels, patrolling barriers, enemy waves, mini-bosses, and castle final bosses',
      'Persistent 4-stat upgrade shop (Starting Squad, Health, Damage, Attack Speed) & 1–3 star level ratings',
    ],
    engineeringHighlights: [
      {
        system: 'Squad Formation & Object Pooling (SquadManager)',
        detail:
          'Queue-based follower pool supporting up to 48 active squad members in an 8-column formation, with reusable member buffers to eliminate per-frame allocations and leader damage redirection during combat.',
      },
      {
        system: 'Data-Driven Procedural Generation (LevelGenerator)',
        detail:
          'Spawns pooled track segments, gate pairs, coin clusters, hazards, enemy waves, and end-of-track castle encounters strictly from LevelData ScriptableObject configurations.',
      },
      {
        system: 'Mobile Controls & Performance (MobileDragController)',
        detail:
          'Screen-width-normalized touch and mouse drag steering (IDragHandler), display cutout support via SafeAreaFitter, 60 FPS Android target setup, and ARM64 IL2CPP deployment.',
      },
    ],
    screenshots: [
      {
        src: './images/squad-runner/gameplay_level5.png',
        alt: 'Squad Runner Level 5 formation running toward math gates and TNT hazards',
        caption: 'Multi-column squad formation & paired math gates',
      },
      {
        src: './images/squad-runner/gameplay_level8.png',
        alt: 'Squad Runner Level 8 track leading toward the castle boss arena',
        caption: 'Procedural Level 8 layout & castle boss approach',
      },
      {
        src: './images/squad-runner/main_menu.png',
        alt: 'Squad Runner main menu with level select and upgrade shop',
        caption: 'Portrait mobile menu, level progression & upgrades',
      },
      {
        src: './images/squad-runner/victory_screen.png',
        alt: 'Squad Runner victory modal showing 3-star evaluation and coin bonuses',
        caption: 'Star evaluation & persistent coin reward breakdown',
      },
    ],
  },
  {
    id: 'hyperrun',
    title: 'HyperRun',
    subtitle: '2D Egyptian Endless Runner',
    platform: 'HTML5 WebGL & Windows PC',
    engine: 'Unity 6.3 LTS · 2D URP · C#',
    genre: '2D Endless Runner',
    summary:
      'A 2D Egyptian-themed endless runner built and published for both HTML5 WebGL and Windows PC. Players time jumps over hazards, collect coins and double-coin power-ups, and chase persistent high scores across endlessly streaming randomized track segments.',
    videoSrc: './videos/hyperrun-gameplay.mp4',
    posterSrc: './images/thumbnails/hyperrun-gameplay.jpg',
    durationLabel: '0:30',
    githubUrl: 'https://github.com/bhanuprasad620/HyperRun',
    itchUrl: 'https://bhanuprasad620.itch.io/hyperrun',
    itchCtaLabel: 'Play in Browser (itch.io)',
    techStack: [
      'Unity 6.3 LTS',
      'C#',
      '2D URP',
      'Rigidbody2D',
      'Animator State Machine',
      'ParticleSystem Pool',
      'TextMeshPro HUD',
      'HTML5 WebGL',
    ],
    mechanics: [
      'Responsive velocity-based 2D jumping via Spacebar or Left Mouse Button with grounded checks',
      'Continuous non-repeating randomized track segment streaming with automatic off-screen cleanup',
      'Collectible coins, double-coin power-up bonuses, and escalating score multipliers at score milestones',
      'Live HUD with score, coin count, PlayerPrefs high-score persistence, pause/resume, and quick restart',
    ],
    engineeringHighlights: [
      {
        system: 'Procedural Track Streaming (spwanback & positions)',
        detail:
          'Dynamically instantiates randomized track prefabs without immediate repeats, snaps each segment start anchor seamlessly to the previous endpoint, and destroys passed segments past the cleanup boundary.',
      },
      {
        system: 'Pooled Coin VFX & Audio Feedback (particleeffect & audiomanager)',
        detail:
          'Coroutine-managed ParticleSystem object pool spawns burst effects on coin collection without runtime GC churn, paired with dedicated SFX hooks for jump, landing, coins, power-ups, and game over.',
      },
      {
        system: 'Physics, Animation & State Flow (playerCharacter & CoinManager)',
        detail:
          'Rigidbody2D velocity impulse jumping, OnCollisionEnter2D tag routing for ground/coins/power-ups/enemies, Animator jump/land state transitions, and SceneManager restart lifecycle.',
      },
    ],
    screenshots: [
      {
        src: './images/hyperrun/gameplay_01.png',
        alt: 'HyperRun gameplay running across Egyptian desert platforms',
        caption: 'Egyptian 2D endless runner track & live HUD',
      },
      {
        src: './images/hyperrun/gameplay_02.png',
        alt: 'HyperRun player jumping to collect coins over hazards',
        caption: 'Velocity-based jumping & coin collection',
      },
      {
        src: './images/hyperrun/gameplay_03.png',
        alt: 'HyperRun mid-run gameplay with randomized platform segments',
        caption: 'Procedural non-repeating segment streaming',
      },
    ],
  },
];

export const SKILL_GROUPS = [
  {
    category: 'Unity & Rendering',
    items: [
      'Unity 6.3 LTS (2D & 3D)',
      'Universal Render Pipeline (URP)',
      'Prefabs & Nested Workflows',
      'ScriptableObjects',
      'Animator State Machines & Events',
      'Particle Systems (VFX)',
      'Unity UI (uGUI / Canvas) & TextMeshPro',
      'Scene Management',
    ],
  },
  {
    category: 'C# & Gameplay Programming',
    items: [
      'C# (.NET Standard 2.0)',
      'Object-Oriented Programming (OOP)',
      'Object Pooling (Queue & Coroutine)',
      'Procedural Level Generation',
      'Physics (Rigidbody2D, 2D/3D Colliders)',
      'Touch/Mouse Drag & Keyboard Input',
      'Game State & Combat Systems',
      'JSON & PlayerPrefs Persistence',
    ],
  },
  {
    category: 'Platforms & Development Tools',
    items: [
      'Android Builds (ARM64, IL2CPP, APK)',
      'HTML5 WebGL Deployment',
      'Windows Standalone Builds',
      'Mobile Safe-Area UI & 60 FPS Tuning',
      'Git & GitHub',
      'Visual Studio / VS Code',
      'Debugging & Performance Optimization',
      'itch.io Publishing',
    ],
  },
];
