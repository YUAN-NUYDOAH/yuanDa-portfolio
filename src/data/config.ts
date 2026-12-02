const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000";

const config = {
  title: "笪媛媛｜全栈开发",
  description: {
    long: "笪媛媛的个人主页。全栈开发，参与创作者 Agent 开发，并主导产品数据后台。浙江传媒学院虚拟现实技术专业大三。Full-stack development: contributing to the creator agent, and owning the product data dashboard.",
    short:
      "全栈开发，参与创作者 Agent 开发，并主导产品数据后台。Contributing to the creator agent, and owning the product data dashboard.",
  },
  keywords: [
    "笪媛媛",
    "全栈开发",
    "个人主页",
    "创作者 Agent",
    "Creator Agent",
    "交互叙事",
    "数据后台",
    "数据工具",
    "浙江传媒学院",
    "虚拟现实技术",
    "Walala",
    "portfolio",
    "full-stack",
  ],
  author: "笪媛媛",
  // Intentionally unset: do not invent a public email.
  email: "",
  site: siteUrl,

  githubUsername: "YUAN-NUYDOAH",
  githubRepo: "yuanDa-portfolio",

  get ogImg() {
    return this.site + "/assets/seo/og-image.png";
  },
  social: {
    twitter: "",
    linkedin: "",
    instagram: "",
    facebook: "",
    github: "https://github.com/YUAN-NUYDOAH",
  },
};
export { config };
