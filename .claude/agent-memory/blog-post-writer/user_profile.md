---
name: User Profile
description: User's role, technical level, audience, and blog style preferences
type: user
---

The user runs a personal technical/portfolio blog (Next.js + MDX) that has grown well beyond its original RAG/LLM-pipeline focus. As of 2026-07-03 it spans: production AI/LLM engineering, AI industry news commentary (model releases, lab incidents, regulatory events — written same-day or next-day), Python/ML reference cheatsheets, career/reflection pieces, and cloud/infrastructure topics. See [[project_blog_inventory]] for the full current list.

**Audience:** Senior developers building production AI applications. Assume fluency with Python, LLMs, vector stores, and cloud infrastructure. No need to explain basic ML concepts.

**Technical level:** Advanced. Posts include working code snippets and decision checklists rather than introductory explanations. Note: despite this being an "advanced" blog, the site's CSS has no table styling — trade-off comparisons must be rendered as `- **Label** — detail` bullet lists, never markdown tables (confirmed hard rule, see [[project_site_conventions]]).

**Preferred tone:** Conversational but authoritative. No fluff. Direct, opinionated where appropriate. First-person ("I")/second-person ("you") used freely. News-driven posts extract a concrete lesson/angle rather than just reporting — the brief typically specifies the angle explicitly.

**Post structure observed:**
- YAML frontmatter IS present in every post (`title`, `date`, `excerpt`, `tags`, `published`) — full exact schema documented in [[project_site_conventions]]. (Earlier version of this memory said no frontmatter — that was wrong; corrected 2026-07-03.)
- Body opens with an `# H1` that repeats the frontmatter title exactly, then `##` sections separated by `---` rules.
- Inline code blocks with language tags; callout/tip blocks using `>` blockquote syntax with "Pro tip"/"Note" labels
- "Key Takeaways" and "Related Posts" sections at end, always
- Some posts also include a "Sources" section (real external links) before Related Posts when citing outside reporting
- 1-2 custom SVG diagrams per post is common, not just code blocks — see [[project_site_conventions]] for the exact visual system and a gradient-rendering bug to avoid

**Preferred Python libraries featured:** LangChain, LangGraph, OpenAI SDK, sentence-transformers, tiktoken, Qdrant, RAGAS, Pinecone, PyTorch, scikit-learn, pandas, NumPy.
