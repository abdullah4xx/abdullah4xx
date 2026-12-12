/**
 * One typed content model, two rendered locales.
 * Every string that reaches the page lives here; components stay presentational.
 */

export type Locale = 'en' | 'ar';
export type Direction = 'ltr' | 'rtl';
export type Accent = 'lime' | 'blue' | 'orange' | 'chalk';
export type DoodleName = 'terminal' | 'checklist' | 'beads' | 'stack';
export type ProjectId = 'computer-use-mcp' | 'glasstodo' | 'wird' | 'glass-ui';
export type LinkKey = 'repo' | 'release' | 'page';

export interface Action {
  label: string;
  href: string;
}

export interface Project {
  id: string;
  index: string;
  title: string;
  accent: Accent;
  doodle: DoodleName;
  summary: string;
  body: string;
  tags: string[];
  links: Action[];
}

export interface Step {
  title: string;
  note: string;
}

export interface Tool {
  name: string;
  accent: Accent;
  x: number;
  y: number;
  delay: number;
}

export interface Social {
  name: string;
  href: string;
  icon: string;
}

interface ProjectCopy {
  summary: string;
  body: string;
}

interface ProjectStructure {
  id: ProjectId;
  index: string;
  title: string;
  accent: Accent;
  doodle: DoodleName;
  tags: string[];
  links: { key: LinkKey; href: string }[];
}

const projectStructure: ProjectStructure[] = [
  {
    id: 'computer-use-mcp',
    index: '01',
    title: 'computer-use-mcp',
    accent: 'lime',
    doodle: 'terminal',
    tags: ['MCP', 'TypeScript', 'Linux'],
    links: [{ key: 'repo', href: 'https://github.com/abdullah4xx/computer-use-mcp' }],
  },
  {
    id: 'glasstodo',
    index: '02',
    title: 'GlassTodo',
    accent: 'blue',
    doodle: 'checklist',
    tags: ['Kotlin', 'Compose', 'Cloudflare'],
    links: [
      { key: 'repo', href: 'https://github.com/abdullah4xx/GlassTodo' },
      { key: 'release', href: 'https://github.com/abdullah4xx/GlassTodo/releases/latest' },
      { key: 'page', href: 'https://abdullah4xx.github.io/GlassTodo/' },
    ],
  },
  {
    id: 'wird',
    index: '03',
    title: 'Wird',
    accent: 'orange',
    doodle: 'beads',
    tags: ['Android', 'Widget', 'Kotlin'],
    links: [{ key: 'repo', href: 'https://github.com/abdullah4xx/Wird' }],
  },
  {
    id: 'glass-ui',
    index: '04',
    title: 'glass-ui',
    accent: 'chalk',
    doodle: 'stack',
    tags: ['Android', 'UI', 'Reference'],
    links: [{ key: 'repo', href: 'https://github.com/abdullah4xx/glass-ui' }],
  },
];

const projectCopy = {
  en: {
    'computer-use-mcp': {
      summary: 'A desktop an agent can actually drive.',
      body: 'A local MCP server that gives an agent full control of a Hyprland/Wayland desktop: 102 tools for input, windows, clipboard, media, files and recordings, with a rotating audit log of everything it did. The mouse paths and typing look human instead of teleporting.',
    },
    glasstodo: {
      summary: 'A quiet task list, and the stack behind it.',
      body: 'A task list for Android in Kotlin and Compose: one list, a home-screen widget, no account anywhere. Behind it a Cloudflare Worker and D1 database serve the same tasks to a web app, and each release builds, signs and publishes itself.',
    },
    wird: {
      summary: 'A tasbih counter for the home screen.',
      body: 'A counter for the home screen: five dhikr and your own, one tap per count straight from the widget. Every tap is written down with its moment, so the widget and the app count from the same record.',
    },
    'glass-ui': {
      summary: 'An index of Android glass libraries.',
      body: "Eight liquid-glass and blur libraries, forked under my account and compared in one table: what each one is, the API level where it stops being full quality, release, stars, last commit. I didn't write them; I forked them, built with them and wrote down where they differ.",
    },
  },
  ar: {
    'computer-use-mcp': {
      summary: 'سطح مكتب يستطيع الوكيل تشغيله فعلًا',
      body: 'خادم MCP محلي يمنح الوكيل تحكّمًا كاملًا في سطح مكتب Hyprland/Wayland: ١٠٢ أداة للإدخال والنوافذ والحافظة والوسائط والملفات والتسجيلات، مع سجل تدقيق متجدّد لكل ما فعله. ومسارات المؤشر والكتابة تبدو بشرية بدل أن تقفز.',
    },
    glasstodo: {
      summary: 'قائمة مهام هادئة، والبنية التي تقف خلفها',
      body: 'قائمة مهام لأندرويد بـ Kotlin و Compose: قائمة واحدة، وودجت على الشاشة الرئيسية، ولا حساب في أي مكان. وخلفها عامل Cloudflare وقاعدة بيانات D1 يقدّمان المهام نفسها لتطبيق ويب، وكل إصدار يبني نفسه ويوقّعه وينشره.',
    },
    wird: {
      summary: 'عدّاد تسبيح على الشاشة الرئيسية',
      body: 'عدّاد على الشاشة الرئيسية: خمسة أذكار وأذكارك الخاصة، نقرة واحدة لكل عدّة من الودجت مباشرة. وكل نقرة تُكتب مع لحظتها، فيعدّ الودجت والتطبيق من السجل نفسه.',
    },
    'glass-ui': {
      summary: 'فهرس مكتبات الزجاج في أندرويد',
      body: 'ثماني مكتبات للزجاج السائل والتمويه، متفرّعة تحت حسابي ومقارَنة في جدول واحد: ما هي كل واحدة، ومستوى الـAPI الذي تتوقف عنده عن الجودة الكاملة، وأحدث إصدار، والنجوم، وآخر تعديل. لم أكتبها؛ تفرّعت عنها وبنيت بها وكتبت أين تختلف.',
    },
  },
} satisfies Record<Locale, Record<ProjectId, ProjectCopy>>;

const linkLabels: Record<Locale, Record<LinkKey, string>> = {
  en: { repo: 'Repo', release: 'Release', page: 'Page' },
  ar: { repo: 'المستودع', release: 'أحدث إصدار', page: 'الصفحة' },
};

function buildProjects(locale: Locale): Project[] {
  return projectStructure.map((project) => ({
    id: project.id,
    index: project.index,
    title: project.title,
    accent: project.accent,
    doodle: project.doodle,
    tags: project.tags,
    summary: projectCopy[locale][project.id].summary,
    body: projectCopy[locale][project.id].body,
    links: project.links.map((link) => ({
      label: linkLabels[locale][link.key],
      href: link.href,
    })),
  }));
}

const socialLinks = {
  instagram: { href: 'https://instagram.com/abdullah_4_s', icon: 'social-instagram' },
  reddit: { href: 'https://reddit.com/user/abdullah4xx', icon: 'social-reddit' },
  email: { href: 'mailto:abdullah684u@gmail.com', icon: 'social-email' },
  facebook: { href: 'https://facebook.com/abdullah4sx', icon: 'social-facebook' },
  pinterest: { href: 'https://pinterest.com/abdullah4xx', icon: 'social-pinterest' },
  mastodon: { href: 'https://mastodon.social/@abdullah684u', icon: 'social-mastodon' },
} as const;

const socialNames = ['instagram', 'reddit', 'email', 'facebook', 'pinterest', 'mastodon'] as const;

export interface SectionHead {
  number: string;
  kicker: string;
  title: string;
}

export interface Content {
  locale: Locale;
  dir: Direction;
  meta: {
    title: string;
    description: string;
    ogDescription: string;
    ogImageAlt: string;
  };
  a11y: {
    skip: string;
    primaryNav: string;
    language: string;
    backToTop: string;
    tools: string;
    english: string;
    arabic: string;
  };
  nav: Action[];
  hero: {
    eyebrow: string;
    titleLine1: string;
    titleLine2: string;
    lead: string;
    method: string;
    primaryCta: Action;
    secondaryCta: Action;
    portraitAlt: string;
    scrollHint: string;
  };
  ticker: string[];
  tickerA11y: string;
  work: SectionHead;
  projects: Project[];
  method: SectionHead;
  steps: Step[];
  toolbox: SectionHead;
  toolboxCopy: string;
  tools: Tool[];
  continuity: SectionHead;
  streakAlt: string;
  streakNote: string;
  contact: {
    head: SectionHead;
    titleLead: string;
    titleAccent: string;
    email: string;
  };
  socials: Social[];
  footer: {
    note: string;
    sourceLabel: string;
    copyright: string;
    sourceHref: string;
  };
}

const tools: Tool[] = [
  { name: 'Kotlin', accent: 'orange', x: 50, y: 8, delay: -1.2 },
  { name: 'Compose', accent: 'lime', x: 79, y: 21, delay: -3.6 },
  { name: 'TypeScript', accent: 'blue', x: 91, y: 50, delay: -2.1 },
  { name: 'JavaScript', accent: 'chalk', x: 79, y: 79, delay: -4.8 },
  { name: 'Python', accent: 'blue', x: 50, y: 92, delay: -0.6 },
  { name: 'Java', accent: 'orange', x: 21, y: 79, delay: -3.0 },
  { name: 'Dart', accent: 'lime', x: 9, y: 50, delay: -5.4 },
  { name: 'Linux', accent: 'chalk', x: 21, y: 21, delay: -1.8 },
];

const socialsFor = (locale: Locale): Social[] =>
  socialNames.map((name) => ({
    name: name.charAt(0).toUpperCase() + name.slice(1),
    href: socialLinks[name].href,
    icon: `${socialLinks[name].icon}-${locale}.svg`,
  }));

export const content: Record<Locale, Content> = {
  en: {
    locale: 'en',
    dir: 'ltr',
    meta: {
      title: 'Abdullah — I build apps and tools',
      description:
        'Abdullah, software engineer. Agentic coding and full-stack: software built through agents, the tooling that lets them drive a real machine, and the services behind it. Android apps where the product meets the device.',
      ogDescription: 'Software engineer. Agentic coding and full-stack. Chalkboard portfolio.',
      ogImageAlt: 'A chalk drawing of Abdullah in a hoodie on a blackboard.',
    },
    a11y: {
      skip: 'Skip to content',
      primaryNav: 'Primary',
      language: 'Language',
      backToTop: 'Abdullah, back to top',
      tools: 'Tools',
      english: 'English',
      arabic: 'Arabic',
    },
    nav: [
      { label: 'Work', href: '#work' },
      { label: 'Method', href: '#method' },
      { label: 'Toolbox', href: '#toolbox' },
      { label: 'Contact', href: '#contact' },
    ],
    hero: {
      eyebrow: 'software engineer · agentic coding · android',
      titleLine1: 'I build',
      titleLine2: 'apps and tools.',
      lead: 'Software engineer. Agentic coding and full-stack: I build software through agents, the tooling that lets those agents act on a real machine, and the services behind everything I ship. Android apps are where the product meets the device.',
      method:
        "One method: ship it, use it until it shows me what's wrong, fix that. Improvement by use, not by rewrite.",
      primaryCta: { label: "See what I'm building", href: '#work' },
      secondaryCta: { label: 'Email me', href: 'mailto:abdullah684u@gmail.com' },
      portraitAlt:
        'A chalk drawing of Abdullah in a hoodie, surrounded by handwritten equations on a blackboard',
      scrollHint: 'scroll',
    },
    ticker: ['ship it', 'use it', 'fix what breaks', 'ship again'],
    tickerA11y: 'Ship it. Use it. Fix what breaks. Ship again.',
    work: { number: '01', kicker: 'work', title: "What I'm building" },
    projects: buildProjects('en'),
    method: { number: '02', kicker: 'method', title: 'The loop, drawn' },
    steps: [
      { title: 'idea', note: 'something worth using' },
      { title: 'code', note: 'the smallest thing that runs' },
      { title: 'bug', note: 'use it until it shows itself' },
      { title: 'fix', note: 'change the cause, not the symptom' },
      { title: 'ship', note: 'then use it again' },
    ],
    toolbox: { number: '03', kicker: 'toolbox', title: 'Toolbox' },
    toolboxCopy:
      'Kotlin and Compose for Android. TypeScript and JavaScript for agent tooling, MCP servers and anything that has to run in a browser. Python for the small things and whatever needs automating. Java and Dart when a project asks for them. Linux is where the work happens.',
    tools,
    continuity: { number: '04', kicker: 'continuity', title: 'Continuity' },
    streakAlt:
      'Contribution card: abdullah, current streak, longest streak and the last twelve months, with a snake running through the grid',
    streakNote:
      'Not a screenshot. A workflow in this repo reads my contribution calendar every night and redraws this card, snake and all, in the same palette as the page.',
    contact: {
      head: { number: '05', kicker: 'contact', title: 'Contact' },
      titleLead: "Let's build",
      titleAccent: 'something.',
      email: 'abdullah684u@gmail.com',
    },
    socials: socialsFor('en'),
    footer: {
      note: 'Built on a chalkboard. Shipped from Linux.',
      sourceLabel: 'source',
      copyright: '© 2026',
      sourceHref: 'https://github.com/abdullah4xx/abdullah4xx',
    },
  },
  ar: {
    locale: 'ar',
    dir: 'rtl',
    meta: {
      title: 'عبدالله — أبني التطبيقات والأدوات',
      description:
        'عبدالله، مطوّر برمجيات. Agentic Coding وتطوير متكامل: برمجيات تُبنى عبر الوكلاء، وأدوات تتيح لهم التعامل مع بيئة تشغيل حقيقية، والخدمات التي تسند كل ما يُطلق. وتطبيقات أندرويد حيث يلتقي المنتج بالجهاز.',
      ogDescription: 'مهندس برمجيات. Agentic Coding وتطوير متكامل. بورتفوليو على سبورة.',
      ogImageAlt: 'رسم بالطباشير لعبدالله بسترة على سبورة.',
    },
    a11y: {
      skip: 'تخطَّ إلى المحتوى',
      primaryNav: 'التنقل الرئيسي',
      language: 'اللغة',
      backToTop: 'عبدالله، العودة إلى الأعلى',
      tools: 'الأدوات',
      english: 'الإنجليزية',
      arabic: 'العربية',
    },
    nav: [
      { label: 'أعمالي', href: '#work' },
      { label: 'المنهج', href: '#method' },
      { label: 'الأدوات', href: '#toolbox' },
      { label: 'تواصل', href: '#contact' },
    ],
    hero: {
      eyebrow: 'مهندس برمجيات · Agentic Coding · أندرويد',
      titleLine1: 'أبني',
      titleLine2: 'التطبيقات والأدوات.',
      lead: 'عبدالله، مطوّر برمجيات. أعمل في Agentic Coding والتطوير المتكامل: أبني البرمجيات عبر الوكلاء، وأطوّر الأدوات التي تتيح لهم التعامل مع بيئة تشغيل حقيقية، وأتولى الخدمات التي تسند كل ما أُطلقه. وتطبيقات أندرويد هي حيث يلتقي المنتج بالجهاز.',
      method:
        'أعمل بمنهج واحد: أُطلق المنتج، ثم أستخدمه حتى تكشف التجربة عيوبه، فأُصلحها. التحسين بالتجربة الفعلية، لا بإعادة الكتابة.',
      primaryCta: { label: 'شاهد ما أبنيه', href: '#work' },
      secondaryCta: { label: 'راسلني', href: 'mailto:abdullah684u@gmail.com' },
      portraitAlt: 'رسم بالطباشير لعبدالله بسترة، تحيط به معادلات مكتوبة بخط اليد على سبورة',
      scrollHint: 'مرّر',
    },
    ticker: ['أطلقه', 'استخدمه', 'أصلح ما ينكسر', 'أطلقه ثانية'],
    tickerA11y: 'أطلقه. استخدمه. أصلح ما ينكسر. أطلقه من جديد.',
    work: { number: '01', kicker: 'أعمالي', title: 'ما أبنيه الآن' },
    projects: buildProjects('ar'),
    method: { number: '02', kicker: 'المنهج', title: 'الحلقة مرسومة' },
    steps: [
      { title: 'فكرة', note: 'شيء يستحق الاستخدام' },
      { title: 'كود', note: 'أصغر نسخة تعمل' },
      { title: 'خطأ', note: 'استخدمه حتى يظهر العيب' },
      { title: 'إصلاح', note: 'أصلح السبب لا العَرَض' },
      { title: 'إصدار', note: 'ثم استخدمه من جديد' },
    ],
    toolbox: { number: '03', kicker: 'الأدوات', title: 'الأدوات' },
    toolboxCopy:
      'Kotlin و Compose لأندرويد. TypeScript و JavaScript لأدوات الوكلاء وخوادم MCP وكل ما يعمل في المتصفح. Python للأشياء الصغيرة وكل ما يحتاج أتمتة. Java و Dart حين يطلبها المشروع. ولينكس هي مكان العمل.',
    tools,
    continuity: { number: '04', kicker: 'الاستمرارية', title: 'الاستمرارية' },
    streakAlt:
      'بطاقة المساهمات: اسمي، والستريك الحالي، والأطول، وآخر اثنا عشر شهرًا، والثعبان يجري في الشبكة',
    streakNote:
      'ليست صورة. سير عمل في هذا المستودع يقرأ تقويم مساهماتي كل ليلة ويعيد رسم هذه البطاقة، بما فيها الثعبان، بنفس ألوان الصفحة.',
    contact: {
      head: { number: '05', kicker: 'تواصل', title: 'تواصل' },
      titleLead: 'لنبنِ',
      titleAccent: 'شيئًا.',
      email: 'abdullah684u@gmail.com',
    },
    socials: socialsFor('ar'),
    footer: {
      note: 'مبنيّ على سبورة، ويُشحن من لينكس.',
      sourceLabel: 'المصدر',
      copyright: '© 2026',
      sourceHref: 'https://github.com/abdullah4xx/abdullah4xx',
    },
  },
};

export const getContent = (locale: Locale): Content => content[locale];
