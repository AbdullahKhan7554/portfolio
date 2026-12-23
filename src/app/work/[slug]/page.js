import { notFound } from 'next/navigation';
import Link from 'next/link';
import { ArrowUpRight, ArrowRight, Check } from 'lucide-react';
import { caseStudies, getCaseStudy, getIndexedCaseStudies } from '@/content/caseStudies';
import { getServicePage } from '@/data/servicePages';
import { processSteps } from '@/content/process';
import { BrowserMock } from '@/components/ui/BrowserMock';
import { Counter } from '@/components/ui/Counter';
import { Tag, StatusBadge } from '@/components/ui/Badge';
import { Button } from '@/components/ui/Button';
import { WhatsAppButton } from '@/components/ui/WhatsAppButton';
import { PageHeader } from '@/components/ui/PageHeader';
import { Reveal } from '@/components/ui/Reveal';
import { buildMetadata } from '@/lib/seo';
import { breadcrumbSchema, jsonLd } from '@/lib/schema';
import { siteConfig, DISPLAY_EMAIL } from '@/config/site';

export function generateStaticParams() {
  return caseStudies.map((c) => ({ slug: c.slug }));
}

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const study = getCaseStudy(slug);
  if (!study) return buildMetadata({ title: 'Case study not found', noIndex: true });
  /*
   * `seoTitle` / `seoDescription` are optional overrides that exist only for the
   * entries whose on-page `summary` is formulaic ("A modern website for a solar
   * energy company, built with Next.js") — unique as a string, interchangeable
   * as a search result. Where they are absent this is byte-identical to the
   * previous behaviour, so the twelve studies with real written summaries are
   * untouched.
   */
  return buildMetadata({
    ...(study.seoTitle
      ? { absoluteTitle: `${study.seoTitle} | ${siteConfig.brand.name}` }
      : { title: study.title }),
    description: study.seoDescription || study.summary,
    path: `/work/${study.slug}`,
    // Studies outside the indexed set (not on /work, not linked from a service
    // page, not in the sitemap) still resolve by direct URL but are kept out of
    // the index. Same source as sitemap.js, so the two cannot drift.
    noIndex: !getIndexedCaseStudies().some((c) => c.slug === study.slug),
  });
}

function articleSchema(study) {
  return {
    '@context': 'https://schema.org',
    '@type': 'Article',
    headline: `${study.title} — Case Study`,
    description: study.summary,
    author: { '@type': 'Person', name: siteConfig.brand.founder },
    publisher: { '@type': 'Organization', name: siteConfig.brand.name },
    // Absolute: schema.org consumers do not resolve site-relative paths.
    image: study.image
      ? `${siteConfig.url}${study.image.startsWith('/') ? '' : '/'}${study.image}`
      : siteConfig.seo.ogImage.url,
    about: study.niche,
    // Full ISO date: when the page went live. `year` is when the project was
    // built, which is not the article's publication date.
    datePublished: study.publishedAt,
  };
}

export default async function CaseStudyPage({ params }) {
  const { slug } = await params;
  const study = getCaseStudy(slug);
  if (!study) notFound();

  // "Next project" walks the indexed set in order and wraps, so every
  // advertised case study gets a crawlable link from its predecessor. (It used
  // to always point at the first featured build, which left most studies with
  // a single incoming link.) Unlisted studies point at the first indexed one.
  const indexed = getIndexedCaseStudies();
  const pos = indexed.findIndex((c) => c.slug === study.slug);
  const next = indexed.length > 1 ? indexed[(pos + 1) % indexed.length] : null;

  const crumbs = [
    { name: 'Home', path: '/' },
    { name: 'Work', path: '/work' },
    { name: study.title, path: `/work/${study.slug}` },
  ];

  // The service this build belongs under. Resolved rather than hardcoded, and
  // guarded: an entry whose `service` stopped matching a real route renders no
  // link instead of a 404.
  const service = getServicePage(study.service);

  return (
    <main id="main">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={jsonLd(breadcrumbSchema(crumbs))}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={jsonLd(articleSchema(study))}
      />

      <PageHeader breadcrumbs={crumbs} eyebrow={study.niche}>
        <div className="flex flex-wrap items-center gap-3">
          <h1 className="text-h1">{study.title}</h1>
          {study.isLive && <StatusBadge status="live" label="Live" />}
        </div>
        <p className="measure text-lead text-muted">{study.summary}</p>
        <div className="flex flex-wrap items-center gap-3">
          <Button href={study.liveUrl} variant="secondary">
            Visit live site <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
          </Button>
          <Button href="/contact" variant="ghost">
            Start a similar project
          </Button>
        </div>
      </PageHeader>

      <div className="container-page pb-[clamp(var(--space-12),10vw,var(--space-24))]">
        <Reveal>
          <BrowserMock
            title={study.title}
            url={study.liveUrl}
            niche={study.niche}
            image={study.image}
          />
        </Reveal>

        {/* Results */}
        <Reveal className="mt-12">
          <h2 className="eyebrow">Results</h2>
          <dl className="mt-5 grid gap-6 border-y border-border py-8 sm:grid-cols-3">
            {study.results.map((stat, i) => (
              <div key={i}>
                {/* A result is only run through the animated Counter when it
                    actually has a number. Feature-based outcomes ("Live order
                    tracking") carry a label alone and render as plain text, so
                    no numeral has to be invented to fit the layout. */}
                {stat.value === undefined ? (
                  <>
                    <dt className="font-display text-h4 text-accent">{stat.label}</dt>
                    {/* Keeps the dt/dd pairing the <dl> requires valid. */}
                    <dd aria-hidden="true" />
                  </>
                ) : (
                  <>
                    <dt className="font-display text-h2 text-accent">
                      <Counter
                        value={stat.value}
                        decimals={stat.decimals || 0}
                        prefix={stat.prefix || ''}
                        suffix={stat.suffix || ''}
                      />
                    </dt>
                    <dd className="mt-1 text-body-sm text-muted">{stat.label}</dd>
                  </>
                )}
              </div>
            ))}
          </dl>
        </Reveal>

        {/* Problem / Solution */}
        <div className="mt-12 grid gap-12 lg:grid-cols-2 lg:gap-16">
          <Reveal>
            <h2 className="font-display text-h3 text-text-strong">The problem</h2>
            <p className="measure mt-4 text-body text-muted">{study.problem}</p>
          </Reveal>
          <Reveal>
            <h2 className="font-display text-h3 text-text-strong">What we built</h2>
            <ul className="mt-4 flex flex-col gap-3">
              {study.solution.map((point) => (
                <li key={point} className="flex items-start gap-2 text-body text-muted">
                  <Check className="mt-1 h-4 w-4 shrink-0 text-accent" aria-hidden="true" />
                  {point}
                </li>
              ))}
            </ul>
          </Reveal>
        </div>

        {/* How the build was delivered. Reused from the studio-wide process
            (src/content/process.js), so it states nothing project-specific that
            is not already documented. TODO(owner): per-project facts (brief,
            screenshots, launch date, client quote) belong on the entry in
            src/content/caseStudies.js; none are invented here. */}
        <Reveal className="mt-12">
          <h2 className="font-display text-h3 text-text-strong">How we delivered it</h2>
          <p className="measure mt-4 text-body text-muted">
            Every Avenix Studio build, including {study.title}, runs through the same five steps,
            with a fixed quote agreed before work begins.
          </p>
          <ol className="mt-6 grid gap-6 sm:grid-cols-2 lg:grid-cols-5">
            {processSteps.map((step, i) => (
              <li key={step.id} className="flex flex-col gap-2 border-t border-border-strong pt-4">
                <span className="font-mono text-caption uppercase tracking-[0.14em] text-accent">
                  {String(i + 1).padStart(2, '0')}
                </span>
                <h3 className="font-display text-h4 text-text-strong">{step.title}</h3>
                <p className="text-body-sm text-muted">{step.description}</p>
              </li>
            ))}
          </ol>
        </Reveal>

        {/* Tech */}
        <Reveal className="mt-12">
          <h2 className="eyebrow">Built with</h2>
          <div className="mt-4 flex flex-wrap gap-2">
            {study.tech.map((t) => (
              <Tag key={t}>{t}</Tag>
            ))}
          </div>
        </Reveal>

        {/*
          CASE STUDY → SERVICE. The one link this page was missing: a visitor who
          likes this build had nowhere to go except a generic contact CTA, and a
          crawler had no path from the proof back to the page that sells the
          thing. Anchor text names the service, not "click here".
        */}
        {service && (
          <Reveal className="mt-16">
            <Link
              href={`/services/${service.slug}`}
              className="card-premium group flex flex-col items-start gap-4 p-6 md:flex-row md:items-center md:justify-between"
            >
              <span>
                <span className="font-mono text-caption uppercase tracking-[0.18em] text-faint">
                  The service behind this build
                </span>
                <span className="mt-1 block font-display text-h3 text-text-strong">
                  {service.h1}
                </span>
                <span className="measure mt-2 block text-body-sm text-muted">
                  {service.intro}
                </span>
              </span>
              <ArrowRight
                className="h-6 w-6 shrink-0 text-accent transition-transform group-hover:translate-x-1"
                aria-hidden="true"
              />
            </Link>
          </Reveal>
        )}

        {/* CTA + next */}
        <Reveal className="mt-16 flex flex-col items-start gap-6 rounded-xl border border-border-strong bg-surface p-8 md:flex-row md:items-center md:justify-between">
          <div>
            <h2 className="font-display text-h3 text-text-strong">
              Want results like this?
            </h2>
            <p className="mt-2 text-body text-muted">
              Let&rsquo;s talk about your project — fixed quote, clear timeline.
            </p>
          </div>
          <div className="flex flex-wrap gap-3">
            <Button
              href={`mailto:${DISPLAY_EMAIL}?subject=Book%20a%20call`}
              magnetic
            >
              Book a call
            </Button>
            <WhatsAppButton source={`case-study-${study.slug}`} />
          </div>
        </Reveal>

        {next && (
          <Reveal className="mt-12">
            <Link
              href={`/work/${next.slug}`}
              className="group flex items-center justify-between border-t border-border pt-8"
            >
              <span>
                <span className="font-mono text-caption uppercase tracking-[0.18em] text-faint">
                  Next project
                </span>
                <span className="mt-1 block font-display text-h3 text-text-strong">
                  {next.title}
                </span>
              </span>
              <ArrowRight className="h-6 w-6 text-accent transition-transform group-hover:translate-x-1" aria-hidden="true" />
            </Link>
          </Reveal>
        )}
      </div>
    </main>
  );
}
