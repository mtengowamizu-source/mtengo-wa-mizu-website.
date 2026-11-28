import { eleventyImageTransformPlugin } from "@11ty/eleventy-img";

const MONTHS = ["January","February","March","April","May","June","July","August","September","October","November","December"];

export default function (eleventyConfig) {
  // ---- files copied as-is
  eleventyConfig.addPassthroughCopy({ "src/assets": "assets" });
  eleventyConfig.addPassthroughCopy({ "src/admin": "admin" });
  eleventyConfig.addPassthroughCopy({ "src/_headers": "_headers" });
  eleventyConfig.addPassthroughCopy({ "src/_redirects": "_redirects" });
  eleventyConfig.ignores.add("src/admin/**");

  // ---- smaller, faster photos (WebP + original format, several sizes)
  eleventyConfig.addPlugin(eleventyImageTransformPlugin, {
    formats: ["webp", "auto"],
    widths: [480, 960, 1600],
    failOnError: false,
    htmlOptions: {
      imgAttributes: { loading: "lazy", decoding: "async", sizes: "(max-width: 900px) 100vw, 50vw" },
    },
  });

  // ---- collections (drafts are hidden)
  const live = (item) => !item.data.draft;
  eleventyConfig.addCollection("news", (api) =>
    api.getFilteredByGlob("src/content/news/*.md").filter(live).sort((a, b) => b.date - a.date));
  eleventyConfig.addCollection("projects", (api) =>
    api.getFilteredByGlob("src/content/projects/*.md").filter(live)
      .sort((a, b) => (a.data.order ?? 99) - (b.data.order ?? 99) || b.date - a.date));
  eleventyConfig.addCollection("publications", (api) =>
    api.getFilteredByGlob("src/content/publications/*.md").filter(live).sort((a, b) => b.date - a.date));
  eleventyConfig.addCollection("team", (api) =>
    api.getFilteredByGlob("src/content/team/*.md").filter(live)
      .sort((a, b) => (a.data.order ?? 99) - (b.data.order ?? 99)));

  // ---- filters
  eleventyConfig.addFilter("showDate", (date, label) => {
    if (label) return label;
    const d = new Date(date);
    return `${d.getUTCDate()} ${MONTHS[d.getUTCMonth()]} ${d.getUTCFullYear()}`;
  });
  eleventyConfig.addFilter("isoDate", (date) => new Date(date).toISOString().slice(0, 10));
  eleventyConfig.addFilter("initials", (name = "") => {
    const w = name.split(/\s+/).filter((x) => /^[A-Za-z]/.test(x) && !/^(I|II|III|IV)$/.test(x));
    return w.length > 1 ? (w[0][0] + w[w.length - 1][0]).toUpperCase() : (w[0] || "").slice(0, 2).toUpperCase();
  });
  eleventyConfig.addFilter("slugify2", (s = "") => s.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/(^-|-$)/g, ""));
  eleventyConfig.addFilter("limit", (arr = [], n) => arr.slice(0, n));
  eleventyConfig.addFilter("exclude", (arr = [], url) => arr.filter((i) => i.url !== url));
  eleventyConfig.addFilter("year", () => new Date().getFullYear());
  eleventyConfig.addFilter("categories", (items = []) =>
    [...new Set(items.map((i) => i.data.category).filter(Boolean))]);

  return {
    dir: { input: "src", output: "_site", includes: "_includes", data: "_data" },
    markdownTemplateEngine: "njk",
    htmlTemplateEngine: "njk",
    templateFormats: ["njk", "md"],
  };
}
