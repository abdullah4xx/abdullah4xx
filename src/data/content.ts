/**
 * One typed content model, two rendered locales.
 * Every string that reaches the page lives here; components stay presentational.
 */

import { age, ageArticle, ageArticleCap } from './age';

export type Locale = 'en' | 'ar';
export type Direction = 'ltr' | 'rtl';
export type Accent = 'lime' | 'blue' | 'orange' | 'chalk';
export type DoodleName = 'terminal' | 'checklist' | 'beads' | 'stack' | 'monitor' | 'network';
export type ProjectId = 'computer-use-mcp' | 'glasstodo' | 'wird' | 'gitdesk' | 'cloudlink' | 'lab';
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

export interface Fact {
  label: string;
  value: string;
}

export interface About {
  head: SectionHead;
  lead: string;
  paragraphs: string[];
  cardKicker: string;
  facts: Fact[];
}

export interface Playground {
  head: SectionHead;
  intro: string;
  scene: { label: string; hint: string; fallback: string };
  memory: {
    title: string;
    note: string;
    moves: string;
    best: string;
    win: string;
    restart: string;
    cardLabel: string;
  };
  loop: {
    title: string;
    note: string;
    solved: string;
    reset: string;
    mistakes: string;
  };
}

export interface ReposCopy {
  kicker: string;
  title: string;
  note: string;
  countNoun: string;
  updated: string;
  all: string;
  /** Arabic one-liners for the repositories pulled from GitHub at build time.
   *  GitHub descriptions are English; this map keeps the Arabic page in Arabic. */
  descriptions: Record<string, string>;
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
    id: 'gitdesk',
    index: '04',
    title: 'GitDesk',
    accent: 'blue',
    doodle: 'monitor',
    tags: ['Android', 'Linux', 'Streaming'],
    links: [{ key: 'repo', href: 'https://github.com/abdullah4xx/Gitdesk' }],
  },
  {
    id: 'cloudlink',
    index: '05',
    title: 'CloudLink',
    accent: 'lime',
    doodle: 'network',
    tags: ['Python', 'Kotlin', 'Protocol'],
    links: [{ key: 'repo', href: 'https://github.com/abdullah4xx/cloudlink' }],
  },
  {
    id: 'lab',
    index: '06',
    title: 'lab',
    accent: 'orange',
    doodle: 'stack',
    tags: ['Kotlin', 'Compose', 'AGSL'],
    links: [{ key: 'repo', href: 'https://github.com/abdullah4xx/lab' }],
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
    gitdesk: {
      summary: 'A phone that works as a second screen.',
      body: 'A USB second monitor for Linux: a .deb on the computer, an APK on the phone, and H.264 video over the cable with live frame rate, latency and bitrate. It was tuned on a mid-range tablet, so it holds up on hardware that is not new.',
    },
    cloudlink: {
      summary: 'Files between phone and PC, without the cloud.',
      body: 'Moves files between an Android phone and a Linux computer over the local network: no internet, no account, no relay server. The two devices pair once with a six-digit code, then every connection is authenticated both ways and end-to-end encrypted, against one protocol spec that the Python and Kotlin sides both test.',
    },
    lab: {
      summary: 'A bench for liquid glass on Android.',
      body: 'A native Kotlin and Compose harness for glass effects: the backdrop is captured once per frame, a shader bends it at the rim using the shape\'s distance field, and a second shader lights the edge. Four tabs of experiments, each with its own log and inspector, all on real shaders rather than pictures.',
    },
  },
  ar: {
    'computer-use-mcp': {
      summary: 'سطح مكتب يستطيع الوكيل تشغيله فعلًا',
      body: 'خادم MCP محلي يمنح الوكيل تحكّمًا كاملًا في سطح مكتب Hyprland/Wayland: 102 أداة للإدخال والنوافذ والحافظة والوسائط والملفات والتسجيلات، مع سجل تدقيق متجدّد لكل ما فعله. ومسارات المؤشر والكتابة تبدو بشرية بدل أن تقفز.',
    },
    glasstodo: {
      summary: 'قائمة مهام هادئة، والبنية التي تقف خلفها',
      body: 'قائمة مهام لأندرويد بـ Kotlin و Compose: قائمة واحدة، وودجت على الشاشة الرئيسية، ولا حساب في أي مكان. وخلفها عامل Cloudflare وقاعدة بيانات D1 يقدّمان المهام نفسها لتطبيق ويب، وكل إصدار يبني نفسه ويوقّعه وينشره.',
    },
    wird: {
      summary: 'عدّاد تسبيح على الشاشة الرئيسية',
      body: 'عدّاد على الشاشة الرئيسية: خمسة أذكار وأذكارك الخاصة، نقرة واحدة لكل عدّة من الودجت مباشرة. وكل نقرة تُكتب مع لحظتها، فيعدّ الودجت والتطبيق من السجل نفسه.',
    },
    gitdesk: {
      summary: 'هاتفك يعمل شاشةً ثانية',
      body: 'شاشة ثانية لنظام لينكس عبر USB: حزمة .deb على الحاسوب، وAPK على الهاتف، وفيديو H.264 يمرّ في الكابل مع عرض حيّ لمعدل الإطارات والاستجابة ومعدل البت. جُرّب على جهاز لوحي من الفئة المتوسطة، فيصمد على عتاد ليس بجديد.',
    },
    cloudlink: {
      summary: 'ملفات بين الهاتف والحاسوب، بلا سحابة',
      body: 'ينقل الملفات بين هاتف أندرويد وحاسوب لينكس عبر الشبكة المحلية: بلا إنترنت، وبلا حساب، وبلا خادم وسيط. تُقرن الأجهزة مرة واحدة برمز من ستة أرقام، ثم يصبح كل اتصال موثّقًا من الطرفين ومشفّرًا تمامًا، وفق مواصفة بروتوكول واحدة يختبر كلٌّ من جانبي Python وKotlin نفسه عليها.',
    },
    lab: {
      summary: 'مختبر للزجاج السائل على أندرويد',
      body: 'أداة تجارب بـ Kotlin وCompose الأصليتين لتأثيرات الزجاج: تُلتقط الخلفية مرة كل إطار، ويُزيحها مظلّل عند الحافة بحقل المسافة الخاص بالشكل، ثم يضيء مظلّل ثانٍ الحرف. أربعة تبويبات للتجارب، لكل منها سجلّها وفاحصها، وكلها بمظلّلات حقيقية لا بصور.',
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
  about: About;
  work: SectionHead;
  projects: Project[];
  repos: ReposCopy;
  play: Playground;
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
        `Abdullah — ${ageArticle} ${age}-year-old full-stack developer from Egypt. I use agentic coding to build practical apps and tools, and I work from Arch Linux.`,
      ogDescription: `${age}-year-old full-stack developer from Egypt. Agentic coding, Arch Linux, Android.`,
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
      { label: 'About', href: '#about' },
      { label: 'Work', href: '#work' },
      { label: 'Method', href: '#method' },
      { label: 'Toolbox', href: '#toolbox' },
      { label: 'Play', href: '#play' },
      { label: 'Contact', href: '#contact' },
    ],
    hero: {
      eyebrow: 'full-stack developer · agentic coding · android',
      titleLine1: 'I build',
      titleLine2: 'apps and tools.',
      lead: `${ageArticleCap} ${age}-year-old full-stack developer from Egypt. I build practical apps and tools with agentic coding, and I run everything from Arch Linux.`,
      method:
        'Ship it, use it, fix what breaks, then ship it again. I improve software by using it, not by rewriting it.',
      primaryCta: { label: "See what I'm building", href: '#work' },
      secondaryCta: { label: 'Email me', href: 'mailto:abdullah684u@gmail.com' },
      portraitAlt:
        'A chalk drawing of Abdullah in a hoodie, surrounded by handwritten equations on a blackboard',
      scrollHint: 'scroll',
    },
    ticker: ['ship it', 'use it', 'fix what breaks', 'ship again'],
    tickerA11y: 'Ship it. Use it. Fix what breaks. Ship again.',
    about: {
      head: { number: '00', kicker: 'about', title: 'The person behind the chalk' },
      lead: `I'm Abdullah, ${ageArticle} ${age}-year-old software developer. I was born in Egypt, where I still live today.`,
      paragraphs: [
        "I'm a full-stack developer and an active user of agentic coding. I build practical tools and software solutions to simplify my daily life, solve problems I encounter, and make everyday tasks easier.",
        "I believe that a solution shouldn't remain personal when it could benefit others. That's why I share my projects, hoping they can help someone facing the same challenges I once faced.",
      ],
      cardKicker: 'at a glance',
      facts: [
        { label: 'now', value: 'Building agent tooling and Android apps' },
        { label: 'age', value: `${age}` },
        { label: 'from', value: 'Egypt' },
        { label: 'system', value: 'Arch Linux · Hyprland' },
        { label: 'workflow', value: 'Agentic coding, reviewed by hand' },
        { label: 'learning', value: 'Everything about programming' },
      ],
    },
    work: { number: '01', kicker: 'work', title: "What I'm building" },
    projects: buildProjects('en'),
    repos: {
      kicker: 'live from github',
      title: 'More from the workshop',
      note: 'This list is generated from my public repositories at build time, so it stays current without manual edits.',
      countNoun: 'public repositories',
      updated: 'updated',
      all: 'All repositories',
      descriptions: {},
    },
    play: {
      head: { number: '05', kicker: 'playground', title: 'Take a break' },
      intro:
        'Three small things to pass the time: a solid you can turn, a memory game, and the loop put back together.',
      scene: {
        label: 'A dashed chalk solid turning in space',
        hint: 'drag to rotate',
        fallback: 'This browser cannot draw the 3D scene.',
      },
      memory: {
        title: 'Code memory',
        note: 'Six pairs of symbols. Find them all.',
        moves: 'moves',
        best: 'best',
        win: 'Solved in {n} moves.',
        restart: 'Play again',
        cardLabel: 'Symbol card',
      },
      loop: {
        title: 'Rebuild the loop',
        note: 'Tap the five steps in the order they happen.',
        solved: 'That is the whole loop. Well done.',
        reset: 'Shuffle again',
        mistakes: 'mistakes',
      },
    },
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
      'This is not a screenshot. A workflow in this repository reads my contribution calendar every night and redraws the card in the same colors as the page.',
    contact: {
      head: { number: '06', kicker: 'contact', title: 'Contact' },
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
        `عبدالله — مطور متكامل من مصر، أبلغ من العمر ${age} عامًا. أبني تطبيقات وأدوات عملية باستخدام Agentic Coding، وأعمل من Arch Linux.`,
      ogDescription: `مطور متكامل من مصر، ${age} عامًا. Agentic Coding وArch Linux وأندرويد.`,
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
      { label: 'نبذة', href: '#about' },
      { label: 'أعمالي', href: '#work' },
      { label: 'المنهج', href: '#method' },
      { label: 'الأدوات', href: '#toolbox' },
      { label: 'العب', href: '#play' },
      { label: 'تواصل', href: '#contact' },
    ],
    hero: {
      eyebrow: 'مطوّر متكامل · Agentic Coding · أندرويد',
      titleLine1: 'أبني',
      titleLine2: 'التطبيقات والأدوات.',
      lead: `مطور متكامل من مصر، أبلغ من العمر ${age} عامًا. أبني تطبيقات وأدوات عملية باستخدام Agentic Coding، وأعمل من Arch Linux.`,
      method:
        'أُطلق العمل، ثم أستخدمه، فأُصلح ما ينكسر، ثم أُطلقه من جديد. أُحسّن البرمجيات بالاستخدام لا بإعادة الكتابة.',
      primaryCta: { label: 'شاهد ما أبنيه', href: '#work' },
      secondaryCta: { label: 'راسلني', href: 'mailto:abdullah684u@gmail.com' },
      portraitAlt: 'رسم بالطباشير لعبدالله بسترة، تحيط به معادلات مكتوبة بخط اليد على سبورة',
      scrollHint: 'مرّر',
    },
    ticker: ['أطلقه', 'استخدمه', 'أصلح ما ينكسر', 'أطلقه ثانية'],
    tickerA11y: 'أطلقه. استخدمه. أصلح ما ينكسر. أطلقه من جديد.',
    about: {
      head: { number: '00', kicker: 'نبذة', title: 'الشخص الذي خلف الطباشير' },
      lead: `أنا عبدالله، مطور برمجيات أبلغ من العمر ${age} عامًا. وُلدت في مصر، ولا أزال أقيم فيها حتى اليوم.`,
      paragraphs: [
        'أعمل كمطور متكامل (Full-Stack Developer)، وأستخدم تقنيات البرمجة المعتمدة على الوكلاء الذكيين (Agentic Coding). أعمل على بناء أدوات وحلول برمجية عملية بهدف تبسيط حياتي اليومية، وحل المشكلات التي أواجهها، وجعل المهام اليومية أكثر سهولة.',
        'أؤمن بأن الحلول لا ينبغي أن تظل حكرًا على أصحابها ما دامت قادرة على إفادة الآخرين. لذلك أشارك مشاريعي، آملًا أن تساعد شخصًا آخر يواجه التحديات نفسها التي واجهتها.',
      ],
      cardKicker: 'لمحة سريعة',
      facts: [
        { label: 'الآن', value: 'أبني أدوات الوكلاء وتطبيقات أندرويد' },
        { label: 'العمر', value: `${age} عامًا` },
        { label: 'من', value: 'مصر' },
        { label: 'النظام', value: 'Arch Linux · Hyprland' },
        { label: 'الأسلوب', value: 'Agentic Coding بمراجعة يدوية' },
        { label: 'أتعلّم', value: 'كل ما يخص البرمجة' },
      ],
    },
    work: { number: '01', kicker: 'أعمالي', title: 'ما أبنيه الآن' },
    projects: buildProjects('ar'),
    repos: {
      kicker: 'مباشرة من github',
      title: 'بقية الأعمال',
      note: 'تُولَّد هذه القائمة من مستودعاتي العامة وقت البناء، فتبقى محدّثة من دون تعديل يدوي.',
      countNoun: 'مستودعًا عامًا',
      updated: 'آخر تحديث',
      all: 'كل المستودعات',
      descriptions: {
        "abdullah4xx.github.io": "موقع البورتفوليو، ويُبنى من مستودع abdullah4xx/abdullah4xx.",
        "Audix": "مشغّل موسيقى خاص لأندرويد: مكتبة محلية، ومعرفة بالأجهزة عبر البلوتوث، وحماية لتلاوة القرآن، وأربعة أشكال.",
        "live-app": "صفحة تعرض هاتفًا أو جهازًا لوحيًا حقيقيًا داخل إطار، يُشغَّل عند الطلب وتصلها نقراتك.",
        "futurity": "اختم رسالة أو مقطعًا صوتيًا اليوم، ويُفتح في اليوم الذي تختاره.",
        "Sawt": "مشغّل موسيقى خاص لأندرويد: مكتبة محلية، ومعرفة بالأجهزة عبر البلوتوث، وحماية لتلاوة القرآن، وخمسة أشكال.",
        "chalk": "مساحة عمل خاصة مرسومة بالطباشير، تتحدّث فيها إلى الوكيل الذي يجيب عنك.",
        "widget-lab": "استوديو ودجات لأندرويد من JSON: استيراد وتحقق وتخصيص وتثبيت ودجات متحركة من ملف واحد.",
        "svgv": "عارض SVG لأندرويد بثيم داكن دائم، يعمل دون إنترنت: Kotlin وCompose وMaterial 3 وتخزين عبر SAF بلا أذونات.",
        "openMD": "مساحة عمل للمستندات لأندرويد بالعربية والإنجليزية: قراءة Markdown وتحريره، والشيفرة، وPDF وEPUB.",
        "profile2": "البورتفوليو الطباشيري: HTML وCSS وJavaScript مكتوبة يدويًا، مع three.js وGSAP.",
        "cloudlink": "نقل الملفات بين لينكس وأندرويد على الشبكة المحلية: بلا إنترنت، ومشفّر من الطرفين.",
        "Redget": "برنامج تنزيل للفيديو والصوت: واجهة PyQt6 لـ yt-dlp، مع تطبيق أندرويد.",
        "Hirz": "خزنة مشفّرة للصور والفيديو والصوت والملفات على أندرويد.",
        "Kinly": "دردشة عائلية خاصة على الشبكة المحلية، مشفّرة من الطرفين بلا إنترنت ولا خادم.",
        "computer-use-mcp": "خادم MCP محلي يمنح الوكيل تحكّمًا كاملًا في سطح مكتب Hyprland/Wayland.",
        "ember": "رفيق سطح مكتب متحرّك للينكس، بنافذة محادثة Gemini.",
        "orbit": "متصفح بواجهة HTML/CSS، يعرضه Chromium.",
        "Lumi": "متصفح خلفيات بواجهة ويب محلية وأدوات سطر أوامر.",
        "theme-switch": "تبديل آمن لملفات Hyprland الكاملة.",
        "Gitdesk": "تحويل أي جهاز أندرويد إلى شاشة ثانية للينكس عبر وصلة سلكية.",
        "shulker-barrel": "مود لماينكرافت على Fabric: برميل يخزّن مثل صندوق الشلكر.",
        "codxXNG": "محرّك بحث مبنيّ على SearXNG.",
        "widget": "صفحة تقدّم مشروع DarkGlass Widgets.",
      },
    },
    play: {
      head: { number: '05', kicker: 'الملعب', title: 'استراحة قصيرة' },
      intro: 'ثلاثة أشياء صغيرة تقضي بها الوقت: مجسّم يمكنك تدويره، ولعبة ذاكرة، والحلقة تعود إلى ترتيبها.',
      scene: {
        label: 'مجسّم بالطباشير المتقطّع يدور في الفضاء',
        hint: 'اسحب لتدوير',
        fallback: 'هذا المتصفح لا يستطيع رسم المشهد ثلاثي الأبعاد.',
      },
      memory: {
        title: 'ذاكرة الرموز',
        note: 'ستة أزواج من الرموز. اعثر عليها كلها.',
        moves: 'حركة',
        best: 'أفضل نتيجة',
        win: 'حُلّت في {n} حركة.',
        restart: 'العب مرة أخرى',
        cardLabel: 'بطاقة رمز',
      },
      loop: {
        title: 'رتّب الحلقة',
        note: 'اضغط الخطوات الخمس بترتيب حدوثها.',
        solved: 'هذه هي الحلقة كاملة. أحسنت.',
        reset: 'اخلطها من جديد',
        mistakes: 'أخطاء',
      },
    },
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
      'هذه ليست صورة. سير عمل في هذا المستودع يقرأ تقويم مساهماتي كل ليلة، ويعيد رسم البطاقة بألوان الصفحة نفسها.',
    contact: {
      head: { number: '06', kicker: 'تواصل', title: 'تواصل' },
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
