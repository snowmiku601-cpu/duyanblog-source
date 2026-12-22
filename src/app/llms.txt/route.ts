import { db } from "@/lib/db";
import { demoExcludedWhere, liveDateGuard } from "@/lib/queries";
import { articlePath, site } from "@/lib/site";

export const revalidate = 3600;

/**
 * Machine-readable Markdown directory for AI assistants and answer engines
 * (https://llmstxt.org/ convention). Published, non-demo articles only.
 * Mirrors the exact URL rules of sitemap.xml and feed.json.
 */
export async function GET() {
  const [articles, categories] = await Promise.all([
    db.article.findMany({
      where: { status: "published", ...liveDateGuard(), ...demoExcludedWhere },
      orderBy: [{ type: "asc" }, { publishedAt: "desc" }],
      select: {
        slug: true,
        type: true,
        title: true,
        deck: true,
        publishedAt: true,
        category: { select: { name: true, slug: true } },
      },
    }),
    db.category.findMany({
      orderBy: { order: "asc" },
      select: { slug: true, name: true, tagline: true },
    }),
  ]);

  const byType = (type: string) => articles.filter((a) => a.type === type);
  const sectionBlock = (heading: string, rows: typeof articles) => {
    if (rows.length === 0) return "";
    const lines = rows.map((a) => {
      const date = a.publishedAt ? a.publishedAt.toISOString().slice(0, 10) : "undated";
      const cleanDeck = a.deck.replace(/\s+/g, " ").trim();
      return `- [${a.title}](${site.url}${articlePath(a.type, a.slug)}) (${a.category.name}, ${date}): ${cleanDeck}`;
    });
    return `\n## ${heading}\n\n${lines.join("\n")}\n`;
  };

  const body = [
    `# ${site.name}`,
    "",
    `> ${site.description}`,
    "",
    `${site.name} publishes independent, evidence-cited product reviews, buying guides, roundups, and head-to-head comparisons built from verified specifications, manufacturer policies, and dated checks. Editorial ratings are weighted judgments of documented specifications and purchase terms, not fabricated hands-on lab claims. When an article includes affiliate links, referrals are marked \`rel="sponsored noopener"\` with adjacent disclosure.`,
    "",
    "## Core Hubs & Transparency",
    "",
    `- [Home](${site.url}/): Latest editorial coverage across reviews, guides, roundups, and comparisons`,
    `- [Reviews](${site.url}/reviews): Single-product evaluations with weighted editorial score breakdowns`,
    `- [Best Picks](${site.url}/best): Ranked roundups organized by use case`,
    `- [Comparisons](${site.url}/compare): Side-by-side head-to-head comparisons`,
    `- [Guides](${site.url}/guides): Decision checklists and buying guides`,
    `- [Methodology](${site.url}/methodology): Evidence standard and weighted scoring formula`,
    `- [Affiliate Disclosure](${site.url}/affiliate-disclosure): How referral links are marked and disclosed`,
    `- [How We Make Money](${site.url}/how-we-make-money): Editorial independence and monetization rules`,
    `- [Advertising Disclosure](${site.url}/advertising-disclosure): Sponsorship and advertising policy`,
    `- [Editorial Policy](${site.url}/editorial-policy): Corrections, sourcing, and authorship standards`,
    `- [About](${site.url}/about): Ownership and operator details`,
    "",
    "## Sections",
    "",
    ...categories.map(
      (c) => `- [${c.name}](${site.url}/${c.slug})${c.tagline ? `: ${c.tagline}` : ""}`,
    ),
    "",
    "## Machine-Readable Feeds",
    "",
    `- [XML Sitemap](${site.url}/sitemap.xml)`,
    `- [RSS 2.0 Feed](${site.url}/feed.xml)`,
    `- [JSON Feed 1.1](${site.url}/feed.json)`,
    sectionBlock("Reviews", byType("review")),
    sectionBlock("Comparisons", byType("versus")),
    sectionBlock("Buying Guides", byType("guide")),
    sectionBlock("Best Picks Roundups", byType("roundup")),
    sectionBlock("Articles", byType("editorial")),
  ]
    .join("\n")
    .trimEnd()
    .concat("\n");

  return new Response(body, {
    headers: {
      "Content-Type": "text/plain; charset=utf-8",
      "Cache-Control": "public, max-age=3600, stale-while-revalidate=86400",
    },
  });
}
