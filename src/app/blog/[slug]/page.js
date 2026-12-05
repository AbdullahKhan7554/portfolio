import { notFound } from 'next/navigation';
import Link from 'next/link';
import { posts, getPost, formatDate } from '@/content/blog';
import { PageHeader } from '@/components/ui/PageHeader';
import { PostCover } from '@/components/ui/PostCover';
import { Reveal } from '@/components/ui/Reveal';
import { Button } from '@/components/ui/Button';
import { buildMetadata } from '@/lib/seo';
import { breadcrumbSchema, faqSchema, jsonLd } from '@/lib/schema';
import { siteConfig, DISPLAY_EMAIL } from '@/config/site';

export function generateStaticParams() {
  return posts.filter((p) => !p.href).map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const post = getPost(slug);
  if (!post) return buildMetadata({ title: 'Post not found', noIndex: true });
  return buildMetadata({
    title: post.title,
    absoluteTitle: post.seoTitle,
    description: post.excerpt,
    path: `/blog/${post.slug}`,
  });
}

function articleSchema(post) {
  const url = `${siteConfig.url}/blog/${post.slug}`;
  return {
    '@context': 'https://schema.org',
    '@type': 'BlogPosting',
    headline: post.title,
    description: post.excerpt,
    datePublished: post.date,
    dateModified: post.updatedAt ?? post.date,
    articleSection: post.category,
    url,
    mainEntityOfPage: { '@type': 'WebPage', '@id': url },
    // The post's own cover when it has one — this field is meant to be the
    // article's image, and falling back to the site-wide OG card was only ever
    // a stand-in for not having one. Absolute URL: schema.org consumers do not
    // resolve site-relative paths.
    image: post.cover
      ? `${siteConfig.url}${post.cover.src}`
      : siteConfig.seo.ogImage.url,
    inLanguage: 'en',
    author: {
      '@type': 'Person',
      name: siteConfig.brand.founder,
      url: siteConfig.url,
    },
    publisher: {
      '@type': 'Organization',
      '@id': `${siteConfig.url}/#organization`,
      name: siteConfig.brand.name,
      logo: { '@type': 'ImageObject', url: `${siteConfig.url}/logo.png` },
    },
  };
}

function Block({ block, id }) {
  /*
   * 'p-link' — a paragraph carrying exactly one internal link.
   *
   * WHY A BLOCK TYPE AND NOT MARKDOWN-IN-TEXT. The other three block types hold
   * plain strings that are rendered as text, which is what keeps this content
   * source safe: nothing here is ever passed to dangerouslySetInnerHTML. Adding
   * inline markup would mean either parsing a mini-syntax or opening that door.
   * Splitting the sentence into before / anchor / after keeps every value a
   * plain string and still produces a real <Link>, so client-side navigation
   * and prefetching work exactly as they do everywhere else on the site.
   *
   * Deliberately ONE link per block and one such block per post — the anchor
   * text is the signal, and a post that links its service page five times is
   * doing something other than helping the reader.
   */
  if (block.type === 'p-link') {
    return (
      <p className="mt-4 text-body text-muted">
        {block.before}
        <Link
          href={block.href}
          className="text-accent underline decoration-accent/40 underline-offset-4 transition-colors hover:decoration-accent"
        >
          {block.anchor}
        </Link>
        {block.after}
      </p>
    );
  }
  if (block.type === 'h2') {
    return (
      <h2 id={id} className="mt-10 scroll-mt-32 font-display text-h3 text-text-strong">
        {block.text}
      </h2>
    );
  }
  if (block.type === 'h3') {
    return <h3 className="mt-8 font-display text-h4 text-text-strong">{block.text}</h3>;
  }
  if (block.type === 'table') {
    return (
      <div className="mt-6 overflow-x-auto">
        <table className="w-full border-collapse text-left text-body-sm text-muted">
          {block.caption && (
            <caption className="mb-2 text-left font-display text-h4 text-text-strong">
              {block.caption}
            </caption>
          )}
          <thead>
            <tr>
              {block.head.map((h, i) => (
                <th key={i} scope="col" className="border-b border-border px-3 py-2 font-semibold text-text-strong">
                  {h}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {block.rows.map((row) => (
              <tr key={row[0]}>
                {row.map((cell, i) =>
                  i === 0 ? (
                    <th key={i} scope="row" className="border-b border-border px-3 py-2 font-semibold text-text-strong">
                      {cell}
                    </th>
                  ) : (
                    <td key={i} className="border-b border-border px-3 py-2">
                      {cell}
                    </td>
                  ),
                )}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    );
  }
  if (block.type === 'ul') {
    return (
      <ul className="mt-4 flex list-disc flex-col gap-2 pl-5 text-body text-muted marker:text-accent">
        {block.items.map((item) => (
          <li key={item}>{item}</li>
        ))}
      </ul>
    );
  }
  return <p className="mt-4 text-body text-muted">{block.text}</p>;
}

/**
 * Topic clusters for "Related articles", keyed by post `category`:
 * AI/automation together; software, cost and app posts together; SEO, website
 * and local posts together. A category missing here falls into 'web'.
 */
const CLUSTER = {
  'AI Automation': 'ai',
  'Software Development': 'software',
  'Mobile Apps': 'software',
  SEO: 'web',
  'Web Development': 'web',
  Performance: 'web',
  Conversion: 'web',
};
const clusterOf = (p) => CLUSTER[p.category] ?? 'web';

/**
 * "Related articles": exactly three unique posts. The post's hand-picked
 * `related` post slugs come first (work/ and free-audit refs are not posts and
 * are skipped), then same-cluster posts newest first, then any other post
 * newest first if the cluster runs short. A Set keeps the list duplicate-free.
 */
function relatedArticles(post) {
  const byDate = [...posts].sort((a, b) => b.date.localeCompare(a.date));
  const candidates = [
    ...(post.related ?? []).map(getPost).filter(Boolean),
    ...byDate.filter((p) => clusterOf(p) === clusterOf(post)),
    ...byDate,
  ];
  const seen = new Set([post.slug]);
  const out = [];
  for (const p of candidates) {
    if (seen.has(p.slug)) continue;
    seen.add(p.slug);
    out.push(p);
    if (out.length === 3) break;
  }
  return out;
}

/** URL-safe id for an H2, unique within the post. */
function headingIds(content) {
  const used = new Map();
  return content.map((block) => {
    if (block.type !== 'h2') return null;
    const base =
      block.text
        .toLowerCase()
        .replace(/[^a-z0-9]+/g, '-')
        .replace(/^-+|-+$/g, '') || 'section';
    const n = used.get(base) ?? 0;
    used.set(base, n + 1);
    return n ? `${base}-${n + 1}` : base;
  });
}

export default async function BlogPostPage({ params }) {
  const { slug } = await params;
  const post = getPost(slug);
  if (!post || post.href) notFound();

  const relatedPosts = relatedArticles(post);
  const ids = headingIds(post.content);
  // Auto table of contents — only on posts long enough to need one (4+ H2s).
  const toc = post.content
    .map((block, i) => block.type === 'h2' && { id: ids[i], text: block.text })
    .filter(Boolean);

  const crumbs = [
    { name: 'Home', path: '/' },
    { name: 'Blog', path: '/blog' },
    { name: post.title, path: `/blog/${post.slug}` },
  ];

  return (
    <main id="main">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={jsonLd(breadcrumbSchema(crumbs))}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={jsonLd(articleSchema(post))}
      />
      {/*
        FAQPage — emitted ONLY for posts that define `faqs`. The three posts
        that predate this field define none, so nothing is added to their markup
        and they render byte-identical to before.
      */}
      {post.faqs?.length > 0 && (
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={jsonLd(faqSchema(post.faqs))}
        />
      )}
      <PostCover cover={post.cover} />

      {/* With a cover above it the header is no longer the first thing in
          <main>, so it must not also reserve room for the navbar — PostCover
          already did that. `pt-8 md:pt-10` (3rem/4rem, both mapped keys)
          replaces its `pt-32 md:pt-40` via twMerge and becomes the gap between
          the art and the breadcrumbs. Posts without a cover pass no className
          and keep the original padding untouched. */}
      <PageHeader
        breadcrumbs={crumbs}
        title={post.title}
        className={post.cover ? 'pt-8 md:pt-10' : undefined}
      >
        <div className="flex flex-wrap items-center gap-3 font-mono text-caption uppercase tracking-[0.12em] text-faint">
          <span className="text-accent">{post.category}</span>
          <span>{formatDate(post.date)}</span>
          {post.updatedAt && (
            <span>
              Updated <time dateTime={post.updatedAt}>{formatDate(post.updatedAt)}</time>
            </span>
          )}
          <span>{post.readingTime}</span>
        </div>
      </PageHeader>

      <article className="container-page pb-[clamp(var(--space-12),10vw,var(--space-24))]">
        {toc.length >= 4 && (
          <nav
            aria-label="Table of contents"
            className="measure mb-8 border-y border-border py-6"
          >
            <p className="font-mono text-eyebrow uppercase tracking-[0.14em] text-accent">
              In this article
            </p>
            <ol className="mt-4 flex list-decimal flex-col gap-2 pl-5 text-body-sm marker:text-accent">
              {toc.map((h) => (
                <li key={h.id}>
                  <a
                    href={`#${h.id}`}
                    className="text-text-strong underline decoration-transparent underline-offset-4 transition-colors hover:decoration-accent"
                  >
                    {h.text}
                  </a>
                </li>
              ))}
            </ol>
          </nav>
        )}

        <Reveal className="measure">
          {post.content.map((block, i) => (
            <Block key={i} block={block} id={ids[i] ?? undefined} />
          ))}
        </Reveal>

        {/*
          FAQ — native <details>, not ui/Accordion.
          Accordion renders `{isOpen && <panel>}`, so only ONE answer is ever in
          the DOM and the rest never reach the server HTML. These FAQs exist to
          be quoted by answer engines, so every answer has to be in the served
          markup. Same decision, same reason, as the service pages.

          Collapsed by default so the post's own copy stays the focus; the
          content is present either way, which is the part that matters here.
        */}
        {post.faqs?.length > 0 && (
          <Reveal className="measure mt-14">
            <h2 className="font-display text-h3 text-text-strong">
              Frequently asked questions
            </h2>
            <div className="mt-6 divide-y divide-border border-y border-border">
              {post.faqs.map((faq) => (
                <details key={faq.question} className="group py-5">
                  <summary className="flex cursor-pointer list-none items-center justify-between gap-4 font-display text-h4 text-text transition-colors duration-fast hover:text-text-strong">
                    <h3 className="m-0 font-display text-h4">{faq.question}</h3>
                    <span
                      aria-hidden="true"
                      className="relative h-5 w-5 shrink-0 text-accent transition-transform duration-base ease-out-quad group-open:rotate-45"
                    >
                      <span className="absolute left-1/2 top-0 h-full w-px -translate-x-1/2 bg-current" />
                      <span className="absolute left-0 top-1/2 h-px w-full -translate-y-1/2 bg-current" />
                    </span>
                  </summary>
                  <p className="mt-3 text-body text-muted">{faq.answer}</p>
                </details>
              ))}
            </div>
          </Reveal>
        )}

        {relatedPosts.length > 0 && (
          <Reveal className="measure mt-12">
            <h2 className="font-display text-h3 text-text-strong">Related articles</h2>
            <ul className="mt-6 flex flex-col divide-y divide-border border-y border-border">
              {relatedPosts.map((p) => (
                <li key={p.slug}>
                  <Link href={p.href ?? `/blog/${p.slug}`} className="group flex flex-col gap-1 py-4">
                    <p className="font-mono text-eyebrow uppercase tracking-[0.14em] text-accent">
                      {p.category}
                    </p>{' '}
                    <p className="font-display text-h4 text-text-strong underline decoration-transparent underline-offset-4 transition-colors group-hover:decoration-accent">
                      {p.title}
                    </p>
                  </Link>
                </li>
              ))}
            </ul>
          </Reveal>
        )}

        <div className="mt-12 flex flex-col items-start gap-4 border-t border-border pt-8">
          <p className="font-display text-h4 text-text-strong">
            Want a site that puts this into practice?
          </p>
          <Button
            href={`mailto:${DISPLAY_EMAIL}?subject=Book%20a%20call`}
            magnetic
          >
            Book a call
          </Button>
        </div>
      </article>
    </main>
  );
}
