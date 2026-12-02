import {
  WALALA_ROADSHOW_PHOTOS,
  LANQIAO_2026_PHOTOS,
  CCPC_2026_BRONZE_PHOTOS,
  CCPC_2025_PHOTOS,
  type SitePhoto,
} from "./photos";

// order = keycap layout, 6 per row
export enum SkillNames {
  JS = "js",
  TS = "ts",
  VUE = "vue",
  NODEJS = "nodejs",
  EXPRESS = "express",
  POSTGRES = "postgres",
  PRISMA = "prisma",
  DOCKER = "docker",
  GIT = "git",
  PYTHON = "python",
  VITE = "vite",
  KUBERNETES = "kubernetes",
}
export type Skill = {
  id: number;
  name: string;
  label: string;
  shortDescription: string;
  color: string;
  icon: string;
  /** Optional local artwork for the 3D key; falls back to icon. */
  keyboardIcon?: string;
  /** Plastic color of the 3D keycap; independent of the HTML brand accent. */
  keyboardColor?: string;
  /** Browser KeyboardEvent.code, e.g. KeyJ. Defaults to the displayed key order. */
  shortcut?: string;
};
export const SKILLS: Record<SkillNames, Skill> = {
  [SkillNames.JS]: {
    id: 1,
    name: "js",
    label: "JavaScript",
    shortDescription: "页面与接口里都会用到的基础语言。The base language for both the page and the API.",
    color: "#f0db4f",
    icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/javascript/javascript-original.svg",
    keyboardIcon: "/assets/keyboard/logos/js.png",
    keyboardColor: "#ff9408",
  },
  [SkillNames.TS]: {
    id: 2,
    name: "ts",
    label: "TypeScript",
    shortDescription: "日常开发的主力语言。The language I write in most days.",
    color: "#007acc",
    icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/typescript/typescript-original.svg",
    keyboardIcon: "/assets/keyboard/logos/ts.png",
    keyboardColor: "#008fd5",
  },
  [SkillNames.VUE]: {
    id: 3,
    name: "vue",
    label: "Vue",
    shortDescription: "数据后台与埋点 SDK 的前端。Frontend for the product dashboard and analytics SDK.",
    color: "#41b883",
    icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/vuejs/vuejs-original.svg",
    keyboardIcon: "/assets/keyboard/logos/vue.png",
    keyboardColor: "#00b880",
  },
  [SkillNames.NODEJS]: {
    id: 4,
    name: "nodejs",
    label: "Node.js",
    shortDescription: "后台服务与数据任务跑在这里。Where the dashboard services and data jobs run.",
    color: "#6cc04a",
    icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/nodejs/nodejs-original.svg",
    keyboardIcon: "/assets/keyboard/logos/nodejs.png",
    keyboardColor: "#5aa63a",
  },
  [SkillNames.EXPRESS]: {
    id: 5,
    name: "express",
    label: "Express",
    shortDescription: "数据后台的接口层。The API layer for the product dashboard.",
    color: "#444",
    icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/express/express-original.svg",
    keyboardIcon: "/assets/keyboard/logos/express.png",
    keyboardColor: "#2b2b2b",
  },
  [SkillNames.POSTGRES]: {
    id: 6,
    name: "postgres",
    label: "PostgreSQL",
    shortDescription: "事实表、预聚合与留存指标。Fact tables, pre-aggregation, and retention metrics.",
    color: "#336791",
    icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/postgresql/postgresql-original.svg",
    keyboardIcon: "/assets/keyboard/logos/postgres.png",
    keyboardColor: "#336791",
  },
  [SkillNames.PRISMA]: {
    id: 7,
    name: "prisma",
    label: "Prisma",
    shortDescription: "数据建模与迁移。Data modeling and migrations.",
    color: "#2d3748",
    icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/prisma/prisma-original.svg",
    keyboardIcon: "/assets/keyboard/logos/prisma.png",
    keyboardColor: "#0c344b",
  },
  [SkillNames.DOCKER]: {
    id: 8,
    name: "docker",
    label: "Docker",
    shortDescription: "服务与定时任务的交付方式。How services and scheduled jobs are shipped.",
    color: "#2496ed",
    icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/docker/docker-original.svg",
    keyboardIcon: "/assets/keyboard/logos/docker.png",
    keyboardColor: "#2496ed",
  },
  [SkillNames.GIT]: {
    id: 9,
    name: "git",
    label: "Git",
    shortDescription: "日常协作与版本管理。Everyday version control and collaboration.",
    color: "#f1502f",
    icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/git/git-original.svg",
    keyboardIcon: "/assets/keyboard/logos/git.png",
    keyboardColor: "#f1502f",
  },
  [SkillNames.PYTHON]: {
    id: 10,
    name: "python",
    label: "Python",
    shortDescription: "竞赛与数据处理时使用。Used in programming contests and data work.",
    color: "#3776ab",
    icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/python/python-original.svg",
    keyboardIcon: "/assets/keyboard/logos/python.png",
    keyboardColor: "#3776ab",
  },
  [SkillNames.VITE]: {
    id: 11,
    name: "vite",
    label: "Vite",
    shortDescription: "前端工程的构建工具。The frontend build tool I work with.",
    color: "#646cff",
    icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/vitejs/vitejs-original.svg",
    keyboardIcon: "/assets/keyboard/logos/vite.png",
    keyboardColor: "#646cff",
  },
  [SkillNames.KUBERNETES]: {
    id: 12,
    name: "kubernetes",
    label: "Kubernetes",
    shortDescription: "用 CronJob 做每日预聚合。CronJobs for daily rollups.",
    color: "#326ce5",
    icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/kubernetes/kubernetes-plain.svg",
    keyboardIcon: "/assets/keyboard/logos/kubernetes.png",
    keyboardColor: "#326ce5",
  },
};

export type ExperienceBullet = {
  zh: string;
  en?: string;
};

export type Experience = {
  id: number;
  // multiple periods = returning stint, avoids a duplicate card
  periods: { start: string; end: string }[];
  title: string;
  company: string;
  description: ExperienceBullet[];
  skills: SkillNames[];
  photos?: SitePhoto[];
};

export const EXPERIENCE: Experience[] = [
  {
    id: 1,
    periods: [{ start: "2026.04", end: "至今" }],
    title: "全栈开发实习生",
    company: "Pixel Move Pte. Ltd.",
    description: [
      {
        zh: "参与面向女性用户的 AI 交互叙事产品 Walala。",
        en: "An AI interactive narrative product for female users.",
      },
      {
        zh: "参与创作者 Agent 开发：工作流界面、故事结局模式的前后端衔接、creator-agent 的 Google SDK / provider 对齐、Gems 额度申请（管理端发放、24 小时冷却），以及双语言错误提示；后来完成翻拍改写入口、侧栏和首次进入故事树引导。",
        en: "Contributed to the creator agent: workflow UI, story ending-mode plumbing, Google SDK / provider alignment, Gems quota requests (admin issuance, 24-hour cooldown), and dual-language error toasts; later completed the remake/rewrite entry, sidebar, and first-time story-tree guidance.",
      },
      {
        zh: "独立负责产品数据大盘（数据后台）：从埋点、入库、日粒度预聚合到可视化看板。",
        en: "Independently owns the product data dashboard, from event tracking and ingestion to daily rollups and visualization.",
      },
    ],
    skills: [
      SkillNames.TS,
      SkillNames.VUE,
      SkillNames.NODEJS,
      SkillNames.EXPRESS,
      SkillNames.POSTGRES,
      SkillNames.PRISMA,
      SkillNames.DOCKER,
      SkillNames.KUBERNETES,
    ],
    photos: WALALA_ROADSHOW_PHOTOS,
  },
];

export type Award = {
  id: number;
  year: string;
  title: string;
  detail?: string;
  meta?: string;
  metaEn?: string;
  photos?: SitePhoto[];
};

export const AWARDS: Award[] = [
  {
    id: 1,
    year: "2026",
    title: "第十七届蓝桥杯 Python 大学 B 组",
    detail: "省赛一等奖、国赛二等奖",
    photos: LANQIAO_2026_PHOTOS,
  },
  {
    id: 2,
    year: "2026",
    title: "2026 年中国大学生程序设计竞赛-女生专场",
    detail: "铜奖",
    meta: "队员 笪媛媛、陈唯一、梁笑。证书编号 CCPCNS2026CDT113AU093B2。2026年11月1日，成都信息工程大学。",
    metaEn: "Team: 笪媛媛, 陈唯一, 梁笑. Certificate CCPCNS2026CDT113AU093B2. Chengdu University of Information Technology, November 1, 2026.",
    photos: CCPC_2026_BRONZE_PHOTOS,
  },
  {
    id: 3,
    year: "2025",
    title: "2025 年中国大学生程序设计竞赛-女生专场",
    detail: "优胜奖",
    meta: "队员 笪媛媛、梁笑、赵启琪。证书编号 CCPCNS2025CDT174AU125H2。2025年10月26日，成都信息工程大学。",
    metaEn: "Team: 笪媛媛, 梁笑, 赵启琪. Certificate CCPCNS2025CDT174AU125H2. Chengdu University of Information Technology, October 26, 2025.",
    photos: CCPC_2025_PHOTOS,
  },
];

export const OTHER_AWARDS: Award[] = [
  {
    id: 4,
    year: "2026",
    title: "2026 天梯赛个人三等奖",
  },
  {
    id: 5,
    year: "2026",
    title: "2026 中国大学生计算机设计大赛浙江省级赛三等奖",
    detail:
      "作品《古韵词心——〈鹧鸪天〉诗词意象与情感赏析微课》，第二作者。证书团队顺序：徐锦添、笪媛媛、张馨予、黄丹旖。第一指导教师黄河。",
  },
  {
    id: 6,
    year: "2025",
    title: "2025 校程序设计竞赛一等奖",
  },
  {
    id: 7,
    year: "2025",
    title: "2025 国家级大学生创新创业训练计划「信安暖驿」",
    detail: "2026年5月校结题评审优秀。项目成员，非负责人。",
    metaEn: "Excellent rating at the May 2026 school completion review. Team member, not the project lead.",
  },
  {
    id: 8,
    year: "2024",
    title: "2024 校级军训标兵",
  },
];

export const themeDisclaimers = {
  light: ["切换到浅色模式。Switch to light mode."],
  dark: ["已切换到深色模式。Switched to dark mode."],
};
