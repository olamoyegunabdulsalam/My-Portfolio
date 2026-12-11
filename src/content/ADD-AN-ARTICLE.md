# Adding a new article

1. Copy any file in `src/content/articles/` and rename it, e.g. `05-my-new-article.md`.
2. Fill in the top block (between the two `---` lines):

   ---
   title: Exact article title
   slug: my-new-article            (the page address: /writing/my-new-article)
   order: 5                        (position on the Writing page)
   category: Short topic label
   readTime: 4 min read
   date: October 12, 2026
   isoDate: 2026-10-12             (same date, YYYY-MM-DD, used for Google)
   linkedin: https://www.linkedin.com/pulse/...   (original article URL)
   cover: /articles/my-new-article-cover.jpg      (optional)
   coverAlt: Describe the cover image             (optional)
   description: One or two sentences for Google   (optional; the opening is used if empty)
   ---

3. Paste the article text underneath, using these markers:

   ## Heading                 ### Subheading   (start with "1. " for a big numeral)
   blank line                 new paragraph
   - item                     bullet list      1. item  numbered list
   > statement                pull quote (consecutive lines stay together)
   ---                        divider
   **bold**  *italic*
   ![Caption](/articles/my-image.jpg)           image in the middle of the text
   :::callout ... :::         boxed statement(s)
   :::terms ... :::           "Term: definition" lines as a grid
   :::steps ... :::           "Step 1: Title" + lines, blank line between steps

4. Put the cover and any images in `public/articles/` (jpg/png/webp, ideally under ~300 KB each).
5. Deploy. `npm run build` also writes the search-engine pages and the sitemap automatically.

A file with no text under the top block is left out of Google's sitemap and links to LinkedIn instead.
