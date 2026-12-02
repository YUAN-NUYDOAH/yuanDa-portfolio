import { TypographyH3, TypographyP } from "@/components/ui/typography";
import { ReactNode } from "react";
import { PHOTOS, XINAN_NUANYI_PHOTOS, type SitePhoto } from "@/data/photos";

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

export type Project = {
  id: string;
  category: string;
  title: string;
  src: string;
  screenshots: string[];
  skills: { frontend: Skill[]; backend: Skill[] };
  content: React.ReactNode | any;
  github?: string;
  live?: string;
  photos?: SitePhoto[];
};

const projects: Project[] = [
  {
    id: "walala-dashboard",
    category: "数据产品",
    title: "Walala 产品数据大盘",
    src: `${BASE_PATH}/walala-dashboard/cover.png`,
    screenshots: ["cover.png"],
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
    get content() {
      return (
        <div>
          <TypographyP className="font-mono">
            面向女性用户的 AI 交互叙事产品 Walala 的产品数据大盘。由我独立负责。
          </TypographyP>
          <TypographyP className="font-mono text-muted-foreground">
            The product data dashboard for Walala, an AI interactive narrative
            product for female users. Independently owned.
          </TypographyP>
          <TypographyH3 className="my-4 mt-8">范围</TypographyH3>
          <p className="font-mono mb-2">
            覆盖从客户端埋点、服务端入库、日粒度预聚合到可视化看板的链路，支撑使用时长、转化与留存等运营指标。
          </p>
          <p className="font-mono mb-2 text-muted-foreground">
            Covers the pipeline from event tracking and ingestion to daily
            rollups and visualization, supporting engagement, conversion, and
            retention metrics.
          </p>
        </div>
      );
    },
  },
  {
    id: "creator-agent-flow",
    category: "产品功能",
    title: "Creator Agent Flow",
    src: `${BASE_PATH}/creator-agent-flow/cover.png`,
    screenshots: ["cover.png"],
    skills: {
      frontend: [PROJECT_SKILLS.ts],
      backend: [PROJECT_SKILLS.ts],
    },
    get content() {
      return (
        <div>
          <TypographyP className="font-mono">
            在 Creator Agent Flow 中参与具体功能，而不是独立完成整条产品。
          </TypographyP>
          <TypographyP className="font-mono text-muted-foreground">
            Contributions to Creator Agent Flow, not a claim of owning the
            entire product.
          </TypographyP>
          <TypographyH3 className="my-4 mt-8">具体工作</TypographyH3>
          <ul className="font-mono mb-2 list-disc list-outside ml-4 space-y-2">
            <li>工作流界面。Workflow UI.</li>
            <li>故事结局模式的前后端衔接。Story ending-mode plumbing.</li>
            <li>
              创作者 Agent 的 Google SDK / provider 对齐。Creator-agent Google
              SDK and provider alignment.
            </li>
            <li>Gems 额度申请流程。Gems quota request flow.</li>
            <li>双语言错误提示。Dual-language error toasts.</li>
          </ul>
        </div>
      );
    },
  },
  {
    id: "xinan-nuanyi",
    category: "创新训练",
    title: "信安暖驿",
    src: PHOTOS.xinanNuanyiTeam.src,
    screenshots: [PHOTOS.xinanNuanyiTeam.src],
    photos: XINAN_NUANYI_PHOTOS,
    skills: {
      frontend: [],
      backend: [],
    },
    get content() {
      return (
        <div>
          <TypographyP className="font-mono">
            2025 国家级大学生创新创业训练计划「信安暖驿——基于信息保护的医患交流分享平台」。项目编号
            202511647032。
          </TypographyP>
          <TypographyP className="font-mono text-muted-foreground">
            2025 National College Student Innovation and Entrepreneurship
            Training Program: a doctor-patient communication platform with a
            focus on information protection.
          </TypographyP>
          <TypographyH3 className="my-4 mt-8">结题</TypographyH3>
          <p className="font-mono mb-2">2026 年 5 月校结题评审优秀。</p>
          <p className="font-mono mb-2 text-muted-foreground">
            Received an Excellent rating at the May 2026 school completion
            review.
          </p>
        </div>
      );
    },
  },
];

export default projects;
