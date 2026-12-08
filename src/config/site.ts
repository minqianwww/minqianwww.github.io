import type { SiteConfig, ThemeConfig, SettingsConfig, AnalyticsConfig } from "../types";
export const SITE: SiteConfig = {
 website: "https://minqianwww.github.io/",
 author: "Minqian Wang", title: "Minqian Wang",
 desc: "Computer Engineering student at the University of Michigan, interested in CPU architecture, AI accelerators, and ASIC design. Seeking Summer 2027 internships.",
 ogImage: "/social.svg", postPerPage: 5, favicon: "/favicon.svg", lang: "en"
};
export const THEME_CONFIG: ThemeConfig = {lightAndDark:true,themeLight:"light_default",themeDark:"dark_notepad"};
export const SETTINGS: SettingsConfig = {showTagsInNavbar:false,showRSSInFooter:false,addDevToolsInProduction:false};
export const ANALYTICS: AnalyticsConfig = {ga4Id:"",umami:{websiteId:"",src:""}};
