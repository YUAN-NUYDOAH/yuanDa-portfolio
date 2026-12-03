const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000";

const config = {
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
