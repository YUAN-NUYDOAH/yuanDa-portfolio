const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000";

const config = {
  // Intentionally unset: do not invent a public email.
  email: "",
  site: siteUrl,

  githubUsername: "YUAN-NUYDOAH",
  githubRepo: "yuanDa-portfolio",
  /** Header repo star badge — off by default for job hunting (avoids showing 0 stars). */
  showGithubRepoStars: false,
  /** Place `public/resume/resume-zh.pdf` for direct download; `/resume` works without it. */
  resumePdf: "/resume/resume-zh.pdf",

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
