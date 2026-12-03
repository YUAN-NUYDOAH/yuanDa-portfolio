import { TypographyH3, TypographyP } from "@/components/ui/typography";
import { ReactNode } from "react";
import { PHOTOS, XINAN_NUANYI_PHOTOS, type SitePhoto } from "@/data/photos";
import type { Locale, Localized } from "@/lib/i18n";
import { pick } from "@/lib/i18n";

const BASE_PATH = "/assets/projects-screenshots";

// Renders a brand SVG from /public as a monochrome glyph that inherits the
// surrounding text color (the skill dock styles every icon via currentColor),
// so full-color marks like Mistral flatten to match the rest of the set.
const MaskIcon = ({ src, title }: { src: string; title?: string }) => (
  <span
    role="img"
    aria-label={title}
    className="block bg-current"
    style={{
      width: "1em",
      height: "1em",
      WebkitMaskImage: `url(${src})`,
      maskImage: `url(${src})`,
      WebkitMaskRepeat: "no-repeat",
      maskRepeat: "no-repeat",
      WebkitMaskPosition: "center",
      maskPosition: "center",
      WebkitMaskSize: "contain",
      maskSize: "contain",
    }}
  />
);

export type Skill = {
  title: string;
  bg: string;
  fg: string;
  icon: ReactNode;
};

const brand = (title: string, file: string): Skill => ({
  title,
  bg: "black",
  fg: "white",
  icon: <MaskIcon src={`/assets/logos/${file}`} title={title} />,
});

const PROJECT_SKILLS = {
  vue: brand("Vue.js", "vuedotjs-mono.svg"),
  ts: brand("TypeScript", "typescript-mono.svg"),
  node: brand("Node.js", "nodedotjs-mono.svg"),
  express: brand("Express", "express-mono.svg"),
  postgres: brand("PostgreSQL", "postgresql-mono.svg"),
  prisma: brand("Prisma", "prisma-mono.svg"),
  docker: brand("Docker", "docker-mono.svg"),
};

export type ProjectScreenshot = {
  file: string;
  caption: Localized;
};

export type Project = {
  id: string;
  category: Localized;
  title: Localized;
  src: string;
  screenshots: ProjectScreenshot[];
  skills: { frontend: Skill[]; backend: Skill[] };
  content: Localized<React.ReactNode>;
  github?: string;
  live?: string;
  photos?: SitePhoto[];
};

export const projectScreenshots = (
  project: Pick<Project, "id" | "screenshots">,
  locale: Locale
): { src: string; caption: string }[] =>
  project.screenshots.map(({ file, caption }) => ({
    src:
      file.startsWith("/") || file.startsWith("http")
        ? file
        : `${BASE_PATH}/${project.id}/${file}`,
    caption: pick(caption, locale),
  }));

const projects: Project[] = [
  {
    id: "creator-agent-flow",
    category: { zh: "创作者 Agent", en: "Creator Agent" },
    title: {
      zh: "Walala 创作者 Agent Flow",
      en: "Walala Creator Agent Flow",
    },
    src: `${BASE_PATH}/creator-agent-flow/cover.webp`,
    screenshots: [
      { file: "create-story.webp", caption: { zh: "创作你的故事", en: "Create your story" } },
      { file: "story-tree.webp", caption: { zh: "互动故事树", en: "Interactive story tree" } },
      { file: "review-publish.webp", caption: { zh: "检查并发布", en: "Review and publish" } },
      { file: "character-chat.webp", caption: { zh: "角色对话", en: "Character chat" } },
    ],
    skills: {
      frontend: [PROJECT_SKILLS.ts],
      backend: [PROJECT_SKILLS.ts],
    },
    content: {
      zh: (
        <div>
          <TypographyP className="font-mono">
            流程以 creator-agent 为中心，通过工具循环（ToolLoopAgent）调用模型，起草故事与角色、编辑并生成故事树，并支持线性、单结局与多结局（storyTreeMode）。产品提示词按层组织，覆盖角色聊天、故事树写作、角色素材，以及图片、视频与分镜生成。
          </TypographyP>
          <TypographyH3 className="my-4 mt-8">我的边界</TypographyH3>
          <p className="font-mono mb-2">
            参与产品内创作者 Agent 的工程落地（工作流、前后端衔接、额度与引导），不独立负责模型与提示词体系的设计。
          </p>
          <TypographyH3 className="my-4 mt-8">交付</TypographyH3>
          <ul className="font-mono mb-2 list-disc list-outside ml-4 space-y-2">
            <li>工作流界面与故事结局模式的前后端衔接。</li>
            <li>Google SDK / provider 对齐、Gems 额度（管理端发放、24 小时冷却）。</li>
            <li>双语言错误提示；翻拍改写入口、侧栏与首次进入故事树引导。</li>
          </ul>
          <TypographyH3 className="my-4 mt-8">结果</TypographyH3>
          <p className="font-mono mb-2">
            创作者可从生成故事走到检查发布，并在产品内完成额度申请与故事树引导，相关能力已接入 Walala 线上流程。
          </p>
        </div>
      ),
      en: (
        <div>
          <TypographyP className="font-mono">
            The flow is centered on the creator agent. A tool loop
            (ToolLoopAgent) calls the model to draft stories and characters,
            edit and generate a story tree, and supports linear, single-ending,
            and multi-ending modes (storyTreeMode). Product prompts are
            organized by layer across character chat, story-tree writing,
            character assets, and image, video, and storyboard generation.
          </TypographyP>
          <TypographyH3 className="my-4 mt-8">My scope</TypographyH3>
          <p className="font-mono mb-2">
            Engineering on the in-product creator agent (workflow, plumbing, quotas, onboarding) — not owning the core model or prompt system design.
          </p>
          <TypographyH3 className="my-4 mt-8">What shipped</TypographyH3>
          <ul className="font-mono mb-2 list-disc list-outside ml-4 space-y-2">
            <li>Workflow UI and story ending-mode plumbing.</li>
            <li>Google SDK / provider alignment; Gems quota (admin issuance, 24h cooldown).</li>
            <li>Dual-language toasts; remake/rewrite entry, sidebar, first-time story-tree guidance.</li>
          </ul>
          <TypographyH3 className="my-4 mt-8">Outcome</TypographyH3>
          <p className="font-mono mb-2">
            Creators can move from generation to review and publish with quota requests and story-tree onboarding wired into the live Walala flow.
          </p>
        </div>
      ),
    },
  },
  {
    id: "walala-dashboard",
    category: { zh: "数据产品", en: "Data product" },
    title: {
      zh: "Walala 产品数据大盘",
      en: "Walala Product Data Dashboard",
    },
    src: `${BASE_PATH}/walala-dashboard/cover.webp`,
    screenshots: [
      { file: "overview.webp", caption: { zh: "全局看板", en: "Overview" } },
      { file: "guest-conversion.webp", caption: { zh: "游客转化", en: "Guest conversion" } },
      { file: "user-tracking.webp", caption: { zh: "用户跟踪", en: "User tracking" } },
      { file: "creator-analytics.webp", caption: { zh: "创作者分析", en: "Creator analytics" } },
    ],
    skills: {
      frontend: [PROJECT_SKILLS.vue, PROJECT_SKILLS.ts],
      backend: [
        PROJECT_SKILLS.node,
        PROJECT_SKILLS.express,
        PROJECT_SKILLS.postgres,
        PROJECT_SKILLS.prisma,
        PROJECT_SKILLS.docker,
      ],
    },
    content: {
      zh: (
        <div>
          <TypographyP className="font-mono">
            面向女性用户的 AI 交互叙事产品 Walala 的产品数据大盘。由我独立负责。
          </TypographyP>
          <TypographyH3 className="my-4 mt-8">我的边界</TypographyH3>
          <p className="font-mono mb-2">
            从埋点 SDK、服务端入库、日粒度预聚合到 Vue 看板，全链路由我独立负责，并与运营对齐指标口径。
          </p>
          <TypographyH3 className="my-4 mt-8">结果</TypographyH3>
          <p className="font-mono mb-2">
            产品/运营可每日查看使用时长、游客转化与留存；统计规则（专注时段、3 秒观看、游客归并）已文档化并用于决策。
          </p>
          <TypographyH3 className="my-4 mt-8">统计口径</TypographyH3>
          <p className="font-mono mb-2">
            使用时长按前台可见的专注时段统计：切走标签页，或闲置 5 分钟，即停止计时。「看满 3 秒」按视频进度统计，而不是按页面是否聚焦。登录后，将游客数据归并到账号。
          </p>
        </div>
      ),
      en: (
        <div>
          <TypographyP className="font-mono">
            The product data dashboard for Walala, an AI interactive narrative
            product for female users. Independently owned.
          </TypographyP>
          <TypographyH3 className="my-4 mt-8">My scope</TypographyH3>
          <p className="font-mono mb-2">
            End to end: tracking SDK, ingestion, daily rollups, and the Vue dashboard — independently owned, with metrics aligned with ops.
          </p>
          <TypographyH3 className="my-4 mt-8">Outcome</TypographyH3>
          <p className="font-mono mb-2">
            Product and ops review engagement, guest conversion, and retention daily; counting rules (focus time, 3s watch, guest merge) are documented and used in decisions.
          </p>
          <TypographyH3 className="my-4 mt-8">How metrics are counted</TypographyH3>
          <p className="font-mono mb-2">
            Duration is counted as foreground-visible focused spans: the clock
            stops if the tab is hidden, or after 5 minutes of idle. “Watched 3
            seconds” follows video progress, not page focus. Guest data is
            merged onto the account after login.
          </p>
        </div>
      ),
    },
  },
  {
    id: "xinan-nuanyi",
    category: { zh: "创新训练", en: "Innovation program" },
    title: { zh: "信安暖驿", en: "Xin'an Nuanyi" },
    src: PHOTOS.xinanNuanyiTeam.src,
    screenshots: [],
    photos: XINAN_NUANYI_PHOTOS,
    skills: {
      frontend: [],
      backend: [],
    },
    content: {
      zh: (
        <div>
          <TypographyP className="font-mono">
            2025 国家级大学生创新创业训练计划「信安暖驿——基于信息保护的医患交流分享平台」。项目编号
            202511647032。
          </TypographyP>
          <TypographyH3 className="my-4 mt-8">我的边界</TypographyH3>
          <p className="font-mono mb-2">
            项目成员，非负责人；参与医患交流场景下的信息保护与相关功能，不负责整体产品定义与路演主导。
          </p>
          <TypographyH3 className="my-4 mt-8">结果</TypographyH3>
          <p className="font-mono mb-2">2026 年 5 月校结题评审优秀。</p>
        </div>
      ),
      en: (
        <div>
          <TypographyP className="font-mono">
            2025 National College Student Innovation and Entrepreneurship
            Training Program: Xin&apos;an Nuanyi, a doctor-patient communication
            platform focused on information protection. Project number
            202511647032.
          </TypographyP>
          <TypographyH3 className="my-4 mt-8">My scope</TypographyH3>
          <p className="font-mono mb-2">
            Team member, not the lead — contributed to information-protection features in doctor-patient communication, not overall product ownership or pitching.
          </p>
          <TypographyH3 className="my-4 mt-8">Outcome</TypographyH3>
          <p className="font-mono mb-2">
            Received an Excellent rating at the May 2026 school completion review.
          </p>
        </div>
      ),
    },
  },
];

const PROJECT_ORDER = ["walala-dashboard", "creator-agent-flow", "xinan-nuanyi"] as const;

const projectsOrdered = PROJECT_ORDER.map(
  (id) => projects.find((project) => project.id === id),
).filter((project): project is Project => project !== undefined);

export default projectsOrdered;
