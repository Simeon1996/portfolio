---
name: Site Conventions
description: Structural/technical conventions this portfolio blog enforces — frontmatter schema, no-tables CSS limitation, image/SVG rules, post structure
type: project
---

Hard-won conventions for `/home/ubuntu/Documents/personal/portfolio` blog posts, reverse-engineered from existing `.mdx` files and repeated task briefs. Follow exactly — deviating breaks rendering or accessibility.

**File locations**
- Posts: `/home/ubuntu/Documents/personal/portfolio/content/blog/<slug>.mdx`
- No index file to update — posts are auto-discovered from the filesystem via `lib/posts.ts`.

**Two competing image path conventions exist on disk — confirmed 2026-08-07:**
1. Older/flat: `/home/ubuntu/Documents/personal/portfolio/public/images/blog/<descriptive-name>.svg`, referenced as `![alt](/images/blog/name.svg)`. Used by most pre-mid-2026 posts (e.g. `gpt-5-6-tier-comparison.svg`, `repo-level-agent-loop.svg`).
2. Newer/per-post folder: `/home/ubuntu/Documents/personal/portfolio/public/blog/<post-slug>/<name>.svg`, referenced as `![alt](/blog/<post-slug>/name.svg)`. Confirmed in `ai-hype-reality-check.mdx` (folder `public/blog/ai-hype-reality-check/` with `productivity-reality.svg`, `capex-reckoning.svg`) and `agent-reliability-blueprint.mdx`. This is the convention an explicit task brief pointed to as "the style reference" on 2026-08-07 — prefer it for new posts unless told otherwise, since it's the more recent pattern and keeps a post's assets self-contained.
- In the per-post-folder convention, the actual published posts do **not** add an italicized caption line after the image — the image is followed directly by body prose. (Earlier version of this memory claimed an italic caption always follows; that was true for some other posts but not this convention — verify against the specific reference file each time rather than assuming one universal rule.)

**Frontmatter schema (exact)**
```
---
title: "..."
date: YYYY-MM-DD   (unquoted)
excerpt: "1-2 sentences, used in listing page + SEO meta description"
tags: ["Tag1", "Tag2", ...]   (array, reuse existing vocabulary — grep other posts first)
published: true
---
```
Body then opens with `# Title` repeating the frontmatter title exactly — this is the established site convention even though the page template also renders the title separately.

**No markdown tables — ever.** This site's CSS has no table styling; a table renders as an unreadable, borderless, unspaced run-together mess. Use `- **Label** — detail` bullet lists for anything table-shaped instead. This has been called out explicitly in multiple task briefs, so treat it as a hard rule, not a style preference.

**SVG diagram conventions**
- Visual system: dark navy background (`#0a1625` → `#1a2f45` gradient), cyan/pink/green glow accents, Space Grotesk for headings, Space Mono for body/labels. `viewBox="0 0 1400 820"`.
- **Known bug to always guard against:** the SVG spec makes a `linearGradient` using default `objectBoundingBox` units render completely invisible when applied to a shape with a zero-width or zero-height bounding box (any pure vertical/horizontal line or path). Fix: every single `linearGradient` must declare `gradientUnits="userSpaceOnUse"` with fixed coordinates spanning the canvas (e.g. `x1="0" y1="0" x2="1400" y2="0"`), even the background rect's gradient where it wouldn't technically be needed — consistency avoids re-triaging this each time. Always grep the finished SVG for `<linearGradient` and confirm every match has `gradientUnits` before finishing.
- Good reference files for layout density/style: `public/images/blog/gpt-5-6-tier-comparison.svg` (tiered comparison cards) and `public/images/blog/repo-level-agent-loop.svg` (pipeline/flow diagram with connecting lines).
- **Cross-check illustrative numbers between an SVG and body prose.** If a diagram uses a round illustrative figure (e.g. "a 60-line spec") and the post later shows a concrete worked example (a real code/spec block), a careful reader can literally count the example's lines against the diagram's claim. Confirmed 2026-08-19 on `vibe-coding-is-dead-spec-driven-development`: drafted "~60-line spec" in both the SVG and body text, then wrote a real example spec that only ran ~27-29 lines — caught it by actually counting the code block's lines with `wc -l`/`sed` before finalizing, and changed the figure to "~30 lines" everywhere (SVG `<desc>`, SVG label text, and two body mentions) to match reality. When a post pairs an illustrative number with a concrete example, either make the example match the number or round the claim to what the example actually shows — don't leave both in the file unreconciled.
- Markdown embedding convention: `![detailed alt text for screen readers](/images/blog/name.svg)` immediately followed by an *italicized one-line caption* on the next line (confirmed via `gpt-5-6-sol-terra-luna-tiers-explained.mdx` and `repo-level-ai-agents-whole-codebase-reasoning.mdx`).

**Post structure**
- Intro: 2-4 short paragraphs, no generic AI-blog throat-clearing.
- `##` for sections, `---` horizontal rule between major sections.
- End with `## Key Takeaways` (5-6 concrete bullets) then `## Related Posts` (3-5 links, format `- [Title](/blog/slug) — one-line description`).
- **Exception — the "library cheatsheet" post type** (`sklearn-cheatsheet`, `numpy-cheatsheet`, `pandas-cheatsheet`, `pytorch-cheatsheet`, and presumably `python-cheatsheet`/`langchain-cheatsheet`/`terraform-cheatsheet`): these do NOT open with an `# H1` repeating the title, and they skip `## Key Takeaways` entirely — straight from the last numbered `##` section into `## Related Posts`. They open with the exact line "This is a reference, not a tutorial. Find the section you need, grab the pattern, move on." followed by a `---`, then numbered `## 1. Section Name` headings each separated by `---`, with inline `> **Gotcha:**` callouts after the relevant section rather than a consolidated gotchas list. No images/SVGs in any cheatsheet post — pure text + code. Tag pattern: `[Library, Domain, "Python" if not the library itself, "Cheatsheet", "Reference"]`. Confirmed 2026-08-26 while writing `pytorch-cheatsheet.mdx`.
- Some posts (e.g. `claude-mythos-leak.mdx`, `ai-security-sovereignty.mdx`) also include a `## Sources` section with real external links before Related Posts, when the post cites specific outside reporting.
- Target length varies by brief (seen as low as 900-1400 words requested, but several published posts run 1800-2200+ words) — treat a stated word-count target as a ceiling to stay close to, not an absolute; prioritize not cutting substance over hitting the number exactly.

**--- rule inconsistency, confirmed 2026-08-19:** `the-vibe-coding-hangover.mdx` (explicitly named as a style reference in a 2026-08-19 brief) actually has *zero* `---` rules between its `##` sections — the site-convention rule ("`---` between major sections") is real and stated explicitly in task briefs, but not every existing post follows it. When a brief both names a reference post AND explicitly states the `---`-between-sections rule, follow the explicit rule over what the reference post happens to do — don't assume a named "style reference" post is a structural template for every convention, only for tone/voice/length unless told otherwise.

**Multi-agent parallelism note:** Multiple agents sometimes write sibling posts on the same publish date simultaneously (e.g. a batch of posts dated 2026-07-03 about cloud outages, Gemini delays, Fable 5, Sonnet 5 defaults, sovereign cloud). A brief may ask you to link to a sibling post "that will exist shortly" — link to it anyway per instructions, but if you're updating the shared [[project_blog_inventory]] memory afterward, verify the file actually landed on disk before citing its final slug/tags/date rather than trusting a placeholder.

**Why:** These rules came from an explicit, detailed task brief (frontmatter schema, no-tables CSS limitation, SVG gradient bug) that will very likely recur verbatim on future posts for this same site — worth keeping so it doesn't need to be re-explained each time.
**How to apply:** Read this before starting any new post or SVG for this blog; verify against current file state since the codebase can change (e.g. check `lib/posts.ts` still auto-discovers from filesystem, check the reference SVGs still exist) before relying on it for a change that will be committed.
