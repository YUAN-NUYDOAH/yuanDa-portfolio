const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000";

const config = {
  title: "笪媛媛｜全栈开发",
  description: {
    long: "笪媛媛的个人主页。全栈开发，关注交互叙事产品与数据工具。浙江传媒学院虚拟现实技术专业大三。Full-stack development for interactive narrative products and data tools.",
    short:
      "全栈开发，关注交互叙事产品与数据工具。Full-stack development for interactive narrative products and data tools.",
  },
  keywords: [
    "笪媛媛",
    "全栈开发",
    "个人主页",
    "交互叙事",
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
