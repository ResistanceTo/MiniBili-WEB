import react from "@astrojs/react";
import sitemap from "@astrojs/sitemap";
import tailwind from "@astrojs/tailwind";
import { execFileSync } from "node:child_process";
import { readFileSync } from "node:fs";
import { defineConfig } from "astro/config";
import { generateResponsiveImages } from "./scripts/images.mjs";
import { changelog } from "./src/config/changelog";

// 最新一次版本更新的日期，作为首页与更新日志页的 lastmod
const latestReleaseDate = changelog[0].date;

// 法律文档开头写明的日期，例如 “**最后更新日期：** 2025年10月12日” -> "2025-10-12"
const legalDocumentDate = (file) => {
  const match = readFileSync(new URL(file, import.meta.url), "utf8").match(/(\d{4})年(\d{1,2})月(\d{1,2})日/);
  return match ? `${match[1]}-${match[2].padStart(2, "0")}-${match[3].padStart(2, "0")}` : undefined;
};

// 内容文件最后一次提交的时间；浅克隆（例如 CI 的 depth=1）没有真实历史，这时不输出 lastmod
const lastCommitDate = (file) => {
  try {
    if (execFileSync("git", ["rev-parse", "--is-shallow-repository"], { encoding: "utf8" }).trim() !== "false") return undefined;
    return execFileSync("git", ["log", "-1", "--format=%cI", "--", file], { encoding: "utf8" }).trim() || undefined;
  } catch {
    return undefined;
  }
};

const pageLastmod = {
  "/install/": lastCommitDate("src/components/pages/InstallGuide.astro"),
  "/en/install/": lastCommitDate("src/components/pages/InstallGuide.astro"),
  "/apple-watch/": lastCommitDate("src/components/pages/AppleWatch.astro"),
  "/en/apple-watch/": lastCommitDate("src/components/pages/AppleWatch.astro"),
  "/roadmap/": lastCommitDate("src/config/roadmap.ts"),
  "/privacy/": legalDocumentDate("./src/data/legal/privacy_zh.md"),
  "/terms/": legalDocumentDate("./src/data/legal/terms_zh.md"),
};

export default defineConfig({
  site: 'https://minibili.zhaohe.org',
  prefetch: true,
  integrations: [
    {
      // dev / build 前为截图生成多尺寸 WebP（public/_img）
      name: "minibili-responsive-images",
      hooks: {
        "astro:config:setup": async ({ logger }) => {
          await generateResponsiveImages({ log: (message) => logger.info(message) });
        },
      },
    },
    tailwind(),
    react(),
    sitemap({
      changefreq: 'weekly',
      priority: 0.7,
      serialize(item) {
        if (item.url === 'https://minibili.zhaohe.org/') {
          return { ...item, priority: 1.0, changefreq: 'daily', lastmod: latestReleaseDate };
        }
        if (item.url === 'https://minibili.zhaohe.org/en/') {
          return { ...item, priority: 0.9, lastmod: latestReleaseDate };
        }
        if (item.url.includes('/changelog')) {
          return { ...item, priority: 0.8, lastmod: latestReleaseDate };
        }
        const pathname = new URL(item.url).pathname;
        const lastmod = pageLastmod[pathname];
        if (pathname === '/install/' || pathname === '/apple-watch/') {
          return { ...item, priority: 0.8, ...(lastmod && { lastmod }) };
        }
        if (pathname === '/en/install/' || pathname === '/en/apple-watch/') {
          return { ...item, priority: 0.7, ...(lastmod && { lastmod }) };
        }
        if (item.url.includes('/roadmap')) {
          return { ...item, priority: 0.6, ...(lastmod && { lastmod }) };
        }
        return { ...item, priority: 0.5, ...(lastmod && { lastmod }) };
      },
    }),
  ],
  build: {
    inlineStylesheets: 'auto',
  },
  compressHTML: true,
});
