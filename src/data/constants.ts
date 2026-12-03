import type { Localized } from "@/lib/i18n";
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
  shortDescription: Localized;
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
    shortDescription: {
      zh: "页面与接口里都会用到的基础语言。",
      en: "The base language for both the page and the API.",
    },
    color: "#f0db4f",
    icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/javascript/javascript-original.svg",
    keyboardIcon: "/assets/keyboard/logos/js.png",
    keyboardColor: "#ff9408",
  },
  [SkillNames.TS]: {
    id: 2,
    name: "ts",
    label: "TypeScript",
    shortDescription: {
      zh: "日常开发的主力语言。",
      en: "The language I write in most days.",
    },
    color: "#007acc",
    icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/typescript/typescript-original.svg",
    keyboardIcon: "/assets/keyboard/logos/ts.png",
    keyboardColor: "#008fd5",
  },
  [SkillNames.VUE]: {
    id: 3,
    name: "vue",
    label: "Vue",
    shortDescription: {
      zh: "数据后台与埋点 SDK 的前端。",
      en: "Frontend for the product dashboard and analytics SDK.",
    },
    color: "#41b883",
    icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/vuejs/vuejs-original.svg",
    keyboardIcon: "/assets/keyboard/logos/vue.png",
    keyboardColor: "#00b880",
  },
  [SkillNames.NODEJS]: {
    id: 4,
    name: "nodejs",
    label: "Node.js",
    shortDescription: {
      zh: "后台服务与数据任务跑在这里。",
      en: "Where the dashboard services and data jobs run.",
    },
    color: "#6cc04a",
    icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/nodejs/nodejs-original.svg",
    keyboardIcon: "/assets/keyboard/logos/nodejs.png",
    keyboardColor: "#5aa63a",
  },
  [SkillNames.EXPRESS]: {
    id: 5,
    name: "express",
    label: "Express",
    shortDescription: {
      zh: "数据后台的接口层。",
      en: "The API layer for the product dashboard.",
    },
    color: "#444",
    icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/express/express-original.svg",
    keyboardIcon: "/assets/keyboard/logos/express.png",
    keyboardColor: "#2b2b2b",
  },
  [SkillNames.POSTGRES]: {
    id: 6,
    name: "postgres",
    label: "PostgreSQL",
    shortDescription: {
      zh: "事实表、预聚合与留存指标。",
      en: "Fact tables, pre-aggregation, and retention metrics.",
    },
    color: "#336791",
    icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/postgresql/postgresql-original.svg",
    keyboardIcon: "/assets/keyboard/logos/postgres.png",
    keyboardColor: "#336791",
  },
  [SkillNames.PRISMA]: {
    id: 7,
    name: "prisma",
    label: "Prisma",
    shortDescription: {
      zh: "数据建模与迁移。",
      en: "Data modeling and migrations.",
    },
    color: "#2d3748",
    icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/prisma/prisma-original.svg",
    keyboardIcon: "/assets/keyboard/logos/prisma.png",
    keyboardColor: "#0c344b",
  },
  [SkillNames.DOCKER]: {
    id: 8,
    name: "docker",
    label: "Docker",
    shortDescription: {
      zh: "服务与定时任务的交付方式。",
      en: "How services and scheduled jobs are shipped.",
    },
    color: "#2496ed",
    icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/docker/docker-original.svg",
    keyboardIcon: "/assets/keyboard/logos/docker.png",
    keyboardColor: "#2496ed",
  },
  [SkillNames.GIT]: {
    id: 9,
    name: "git",
    label: "Git",
    shortDescription: {
      zh: "日常协作与版本管理。",
      en: "Everyday version control and collaboration.",
    },
    color: "#f1502f",
    icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/git/git-original.svg",
    keyboardIcon: "/assets/keyboard/logos/git.png",
    keyboardColor: "#f1502f",
  },
  [SkillNames.PYTHON]: {
    id: 10,
    name: "python",
    label: "Python",
    shortDescription: {
      zh: "竞赛与数据处理时使用。",
      en: "Used in programming contests and data work.",
    },
    color: "#3776ab",
    icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/python/python-original.svg",
    keyboardIcon: "/assets/keyboard/logos/python.png",
    keyboardColor: "#3776ab",
  },
  [SkillNames.VITE]: {
    id: 11,
    name: "vite",
    label: "Vite",
    shortDescription: {
      zh: "前端工程的构建工具。",
      en: "The frontend build tool I work with.",
    },
    color: "#646cff",
    icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/vitejs/vitejs-original.svg",
    keyboardIcon: "/assets/keyboard/logos/vite.png",
    keyboardColor: "#646cff",
  },
  [SkillNames.KUBERNETES]: {
    id: 12,
    name: "kubernetes",
    label: "Kubernetes",
    shortDescription: {
      zh: "用 CronJob 做每日预聚合。",
      en: "CronJobs for daily rollups.",
    },
    color: "#326ce5",
    icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/kubernetes/kubernetes-plain.svg",
    keyboardIcon: "/assets/keyboard/logos/kubernetes.png",
    keyboardColor: "#326ce5",
  },
};

export const PRESENT = "present";

export type Experience = {
  id: number;
  // multiple periods = returning stint, avoids a duplicate card
  periods: { start: string; end: string }[];
  title: Localized;
  company: string;
  description: Localized[];
  skills: SkillNames[];
  photos?: SitePhoto[];
};

export const EXPERIENCE: Experience[] = [
  {
    id: 1,
    periods: [{ start: "2026.04", end: PRESENT }],
    title: {
      zh: "全栈开发实习生",
      en: "Fullstack Intern",
    },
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
  title: Localized;
  detail?: Localized;
  meta?: Localized;
  photos?: SitePhoto[];
};

export const AWARDS: Award[] = [
  {
    id: 1,
    year: "2026",
    title: {
      zh: "2026 年中国大学生程序设计竞赛-女生专场",
      en: "2026 CCPC Girls' Session",
    },
    detail: { zh: "铜奖", en: "Bronze" },
    meta: {
      zh: "队员 笪媛媛、陈唯一、梁笑。证书编号 CCPCNS2026CDT113AU093B2。2026年11月1日，成都信息工程大学。",
      en: "Team: Evelyn, 陈唯一, 梁笑. Certificate CCPCNS2026CDT113AU093B2. Chengdu University of Information Technology, November 1, 2026.",
    },
    photos: CCPC_2026_BRONZE_PHOTOS,
  },
  {
    id: 2,
    year: "2026",
    title: {
      zh: "第十七届蓝桥杯 Python 大学 B 组",
      en: "17th Lanqiao Cup, Python University Group B",
    },
    detail: {
      zh: "省赛一等奖、国赛二等奖",
      en: "Provincial first prize, national second prize",
    },
    photos: LANQIAO_2026_PHOTOS,
  },
  {
    id: 3,
    year: "2025",
    title: {
      zh: "2025 年中国大学生程序设计竞赛-女生专场",
      en: "2025 CCPC Girls' Session",
    },
    detail: { zh: "优胜奖", en: "Honorable Mention" },
    meta: {
      zh: "队员 笪媛媛、梁笑、赵启琪。证书编号 CCPCNS2025CDT174AU125H2。2025年10月26日，成都信息工程大学。",
      en: "Team: Evelyn, 梁笑, 赵启琪. Certificate CCPCNS2025CDT174AU125H2. Chengdu University of Information Technology, October 26, 2025.",
    },
    photos: CCPC_2025_PHOTOS,
  },
];

export const OTHER_AWARDS: Award[] = [
  {
    id: 4,
    year: "2026",
    title: {
      zh: "2026 天梯赛个人三等奖",
      en: "2026 Programming Ladder Tournament, individual third prize",
    },
  },
  {
    id: 5,
    year: "2026",
    title: {
      zh: "2026 中国大学生计算机设计大赛浙江省级赛三等奖",
      en: "2026 China Collegiate Computing Design Contest, Zhejiang provincial third prize",
    },
    detail: {
      zh: "作品《古韵词心——〈鹧鸪天〉诗词意象与情感赏析微课》，第二作者。证书团队顺序：徐锦添、笪媛媛、张馨予、黄丹旖。第一指导教师黄河。",
      en: "Work: “Ancient Rhyme, Poetic Heart — a micro-lecture on imagery and emotion in the ci poem Zhegu Tian,” second author. Team order on the certificate: 徐锦添, Evelyn, 张馨予, 黄丹旖. First advisor: 黄河.",
    },
  },
  {
    id: 6,
    year: "2025",
    title: {
      zh: "2025 校程序设计竞赛一等奖",
      en: "2025 University Programming Contest, first prize",
    },
  },
  {
    id: 7,
    year: "2025",
    title: {
      zh: "2025 国家级大学生创新创业训练计划「信安暖驿」",
      en: "2025 National College Student Innovation and Entrepreneurship Training Program, Xin'an Nuanyi",
    },
    detail: {
      zh: "2026年5月校结题评审优秀。项目成员，非负责人。",
      en: "Excellent rating at the May 2026 school completion review. Team member, not the project lead.",
    },
  },
  {
    id: 8,
    year: "2024",
    title: {
      zh: "2024 校级军训标兵",
      en: "2024 University Military Training Model Student",
    },
  },
];

export const themeDisclaimers = {
  light: {
    zh: "切换到浅色模式。",
    en: "Switch to light mode.",
  },
  dark: {
    zh: "已切换到深色模式。",
    en: "Switched to dark mode.",
  },
};
