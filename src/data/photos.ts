import type { Locale, Localized } from "@/lib/i18n";
import { pick } from "@/lib/i18n";

export type SitePhoto = {
  src: string;
  thumbSrc: string;
  alt: Localized;
  caption: Localized;
};

const photo = (
  file: string,
  alt: Localized,
  caption: Localized
): SitePhoto => ({
  src: `/assets/photos/web/${file}`,
  thumbSrc: `/assets/photos/thumbs/${file}`,
  alt,
  caption,
});

export const localizePhoto = (photo: SitePhoto, locale: Locale) => ({
  src: photo.src,
  thumbSrc: photo.thumbSrc,
  alt: pick(photo.alt, locale),
  caption: pick(photo.caption, locale),
});

export const PHOTOS = {
  walalaRoadshowVenue: photo(
    "walala-roadshow-future42.jpg",
    {
      zh: "Walala 路演现场，未来42超创中心展位前有多人围观交流",
      en: "Walala roadshow at Future 42 Super Innovation Center, with visitors gathered around the booth",
    },
    {
      zh: "Walala 路演，未来42超创中心",
      en: "Walala roadshow at Future 42 Super Innovation Center",
    }
  ),
  walalaRoadshowTablet: photo(
    "walala-roadshow-tablet.jpg",
    {
      zh: "路演现场，两人一起查看平板上的 Walala",
      en: "Two people reviewing Walala on a tablet at the roadshow",
    },
    {
      zh: "Walala 路演，现场查看产品",
      en: "Reviewing Walala on a tablet at the roadshow",
    }
  ),
  ccpc2026Jumbotron: photo(
    "ccpc-2026-bronze-jumbotron.jpg",
    {
      zh: "2026 年中国大学生程序设计竞赛女生专场铜奖颁奖大屏，浙江传媒学院队伍合影",
      en: "Bronze award jumbotron at the 2026 CCPC Girls' Session, team photo from Communication University of Zhejiang",
    },
    {
      zh: "2026 CCPC 女生专场铜奖颁奖大屏",
      en: "Bronze award jumbotron, 2026 CCPC Girls' Session",
    }
  ),
  ccpc2026Venue: photo(
    "ccpc-2026-bronze-venue.jpg",
    {
      zh: "2026 年 CCPC 女生专场赛场展位上的铜奖牌",
      en: "Bronze plaque on display at the 2026 CCPC Girls' Session",
    },
    {
      zh: "2026 CCPC 女生专场铜奖现场",
      en: "Bronze plaque at the 2026 CCPC Girls' Session",
    }
  ),
  ccpc2026Certificate: photo(
    "ccpc-2026-bronze-certificate.jpg",
    {
      zh: "2026 年中国大学生程序设计竞赛女生专场铜奖证书",
      en: "Bronze certificate, 2026 CCPC Girls' Session",
    },
    {
      zh: "2026 CCPC 女生专场铜奖证书",
      en: "Bronze certificate, 2026 CCPC Girls' Session",
    }
  ),
  ccpc2025Certificate: photo(
    "ccpc-2025-honorable-certificate.jpg",
    {
      zh: "2025 年中国大学生程序设计竞赛女生专场优胜奖证书",
      en: "Honorable Mention certificate, 2025 CCPC Girls' Session",
    },
    {
      zh: "2025 CCPC 女生专场优胜奖证书",
      en: "Honorable Mention certificate, 2025 CCPC Girls' Session",
    }
  ),
  ccpc2025Venue: photo(
    "ccpc-2025-venue.jpg",
    {
      zh: "2025 年中国大学生程序设计竞赛女生专场现场合影",
      en: "Team photo at the 2025 CCPC Girls' Session",
    },
    {
      zh: "2025 CCPC 女生专场现场",
      en: "At the 2025 CCPC Girls' Session",
    }
  ),
  lanqiao2026Provincial: photo(
    "lanqiao-2026-provincial-first.jpg",
    {
      zh: "第十七届蓝桥杯 Python 大学 B 组省赛一等奖证书",
      en: "17th Lanqiao Cup Python University Group B provincial first-prize certificate",
    },
    {
      zh: "第十七届蓝桥杯省赛一等奖证书",
      en: "17th Lanqiao Cup provincial first-prize certificate",
    }
  ),
  xinanNuanyiTeam: photo(
    "xinan-nuanyi-team.jpg",
    {
      zh: "国家级大创项目「信安暖驿」项目组合影",
      en: "Team photo of the national innovation program Xin'an Nuanyi",
    },
    {
      zh: "「信安暖驿」项目组",
      en: "Xin'an Nuanyi project team",
    }
  ),
} as const;

export const WALALA_ROADSHOW_PHOTOS: SitePhoto[] = [
  PHOTOS.walalaRoadshowVenue,
  PHOTOS.walalaRoadshowTablet,
];

export const LANQIAO_2026_PHOTOS: SitePhoto[] = [PHOTOS.lanqiao2026Provincial];

export const CCPC_2026_BRONZE_PHOTOS: SitePhoto[] = [
  PHOTOS.ccpc2026Jumbotron,
  PHOTOS.ccpc2026Venue,
  PHOTOS.ccpc2026Certificate,
];

export const CCPC_2025_PHOTOS: SitePhoto[] = [
  PHOTOS.ccpc2025Certificate,
  PHOTOS.ccpc2025Venue,
];

export const XINAN_NUANYI_PHOTOS: SitePhoto[] = [PHOTOS.xinanNuanyiTeam];
