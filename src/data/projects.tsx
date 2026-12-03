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
      { file: "generate-script.webp", caption: { zh: "生成互动剧本", en: "Generate an interactive script" } },
      { file: "character-settings.webp", caption: { zh: "角色设置", en: "Character settings" } },
      { file: "story-tree.webp", caption: { zh: "互动故事树", en: "Interactive story tree" } },
      { file: "review-publish.webp", caption: { zh: "检查并发布", en: "Review and publish" } },
      { file: "enter-story.webp", caption: { zh: "进入故事", en: "Enter the story" } },
      { file: "recommended-feed.webp", caption: { zh: "推荐信息流", en: "Recommended feed" } },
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
          <TypographyH3 className="my-4 mt-8">具体工作</TypographyH3>
          <ul className="font-mono mb-2 list-disc list-outside ml-4 space-y-2">
            <li>工作流界面。</li>
            <li>故事结局模式的前后端衔接。</li>
            <li>creator-agent 的 Google SDK / provider 对齐。</li>
            <li>Gems 额度申请（管理端发放、24 小时冷却）。</li>
            <li>双语言错误提示。</li>
            <li>后来完成翻拍改写入口、侧栏，以及首次进入故事树引导。</li>
          </ul>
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
          <TypographyH3 className="my-4 mt-8">What I worked on</TypographyH3>
          <ul className="font-mono mb-2 list-disc list-outside ml-4 space-y-2">
            <li>Workflow UI.</li>
            <li>Story ending-mode plumbing.</li>
            <li>Creator-agent Google SDK and provider alignment.</li>
            <li>Gems quota requests (admin issuance, 24-hour cooldown).</li>
            <li>Dual-language error toasts.</li>
            <li>
              Later completed the remake/rewrite entry, sidebar, and first-time
              story-tree guidance.
            </li>
          </ul>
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
          <TypographyH3 className="my-4 mt-8">范围</TypographyH3>
          <p className="font-mono mb-2">
            覆盖从客户端埋点、服务端入库、日粒度预聚合与快照到可视化看板的链路，支撑使用时长、转化与留存等运营指标。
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
          <TypographyH3 className="my-4 mt-8">Scope</TypographyH3>
          <p className="font-mono mb-2">
            Covers the pipeline from event tracking and ingestion to daily
            rollups, snapshots, and visualization, supporting engagement,
            conversion, and retention metrics.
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
            202511647032。作为项目成员参与医患交流中的信息保护，并非项目负责人。
          </TypographyP>
          <TypographyH3 className="my-4 mt-8">结题</TypographyH3>
          <p className="font-mono mb-2">2026 年 5 月校结题评审优秀。</p>
        </div>
      ),
      en: (
        <div>
          <TypographyP className="font-mono">
            2025 National College Student Innovation and Entrepreneurship
            Training Program: Xin&apos;an Nuanyi, a doctor-patient communication
            platform with a focus on information protection. Project number
            202511647032. Team member, not the project lead; worked on
            information protection in doctor-patient communication.
          </TypographyP>
          <TypographyH3 className="my-4 mt-8">Completion</TypographyH3>
          <p className="font-mono mb-2">
            Received an Excellent rating at the May 2026 school completion
            review.
          </p>
        </div>
      ),
    },
  },
];

export default projects;
