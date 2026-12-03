import { Link } from "@/types";

export type NavLinkId =
  | "home"
  | "about"
  | "skills"
  | "experience"
  | "projects"
  | "awards"
  | "contact";

const links: (Link & { id: NavLinkId })[] = [
  {
    id: "home",
    title: "首页",
    href: "/",
    thumbnail: "/assets/nav-link-previews/landing.png"
  },
  {
    id: "about",
    title: "关于",
    href: "/#about",
    thumbnail: "/assets/nav-link-previews/about.png"
  },
  {
    id: "skills",
    title: "技能",
    href: "/#skills",
    thumbnail: "/assets/nav-link-previews/skills.png"
  },
  {
    id: "experience",
    title: "经历",
    href: "/#experience",
    thumbnail: "/assets/nav-link-previews/about.png"
  },
  {
    id: "projects",
    title: "作品",
    href: "/#projects",
    thumbnail: "/assets/nav-link-previews/projects.png"
  },
  {
    id: "awards",
    title: "奖项",
    href: "/#awards",
    thumbnail: "/assets/nav-link-previews/about.png"
  },
  {
    id: "contact",
    title: "联系",
    href: "/#contact",
    thumbnail: "/assets/nav-link-previews/contact.png"
  }
];

export { links };
