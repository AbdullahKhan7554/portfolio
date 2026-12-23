import Link from 'next/link';
import { Check } from 'lucide-react';
import { PageHeader } from '@/components/ui/PageHeader';
import { Reveal } from '@/components/ui/Reveal';
import { Section } from '@/components/ui/Section';
import { LeadMagnetForm } from '@/components/forms/LeadMagnetForm';
import { buildMetadata } from '@/lib/seo';
import { breadcrumbSchema, jsonLd } from '@/lib/schema';

export const metadata = buildMetadata({
  title: 'Free Website Audit',
  description:
    'Get a free 5-point audit of your website from Avenix Studio in Lahore: speed, SEO, mobile experience and conversion potential, with specific fixes.',
  path: '/free-audit',
});

const checks = [
  'Performance & Core Web Vitals',
  'Technical & on-page SEO',
  'Mobile experience',
  'Conversion & lead capture',
  'Trust & credibility signals',
];

/**
 * What each of the five checks looks at. Descriptive only: no turnaround time,
 * score, price or result is promised here because none has been supplied.
 * TODO(owner): add the real delivery time (e.g. "within N working days") and a
 * sample audit once one can be shared.
 */
const checkDetails = [
  {
    title: 'Performance & Core Web Vitals',
    body: 'How fast the page loads and responds on a mid-range phone: Largest Contentful Paint, Interaction to Next Paint and Cumulative Layout Shift, plus the images, scripts and fonts that hold them back.',
  },
  {
    title: 'Technical & on-page SEO',
    body: 'Whether search engines can crawl and index the site, and whether titles, meta descriptions, headings, internal links and structured data tell them what each page is about.',
  },
  {
    title: 'Mobile experience',
    body: 'Layout, tap targets, readable text and navigation on a small screen, since most visitors in Pakistan arrive on a phone.',
  },
  {
    title: 'Conversion & lead capture',
    body: 'Whether a visitor can see what you offer and act on it in a few seconds: clear calls to action, a short form, and a WhatsApp or call option where it suits the business.',
  },
  {
    title: 'Trust & credibility signals',
    body: 'Real contact details, proof of past work, a clear about page and the small cues that make a stranger comfortable enquiring.',
  },
];

export default function FreeAuditPage() {
  return (
    <main id="main">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={jsonLd(
          breadcrumbSchema([
            { name: 'Home', path: '/' },
            { name: 'Free Audit', path: '/free-audit' },
          ]),
        )}
      />
      <PageHeader
        eyebrow="Free Audit"
        title="A free 5-point review of your website."
        intro="No obligation. A straight look at what's working, what's costing you customers, and how to fix it."
        breadcrumbs={[
          { name: 'Home', path: '/' },
          { name: 'Free Audit', path: '/free-audit' },
        ]}
      />

      <section className="container-page pb-[clamp(var(--space-12),10vw,var(--space-24))]">
        <div className="grid gap-12 lg:grid-cols-2 lg:gap-16">
          <Reveal>
            <h2 className="font-display text-h3 text-text-strong">What you&rsquo;ll get</h2>
            <ul className="mt-6 flex flex-col gap-3">
              {checks.map((c) => (
                <li key={c} className="flex items-center gap-3 text-body text-muted">
                  <span className="grid h-7 w-7 shrink-0 place-items-center rounded-pill border border-border-strong text-accent">
                    <Check className="h-3.5 w-3.5" aria-hidden="true" />
                  </span>
                  {c}
                </li>
              ))}
            </ul>
          </Reveal>

          <Reveal
            className="rounded-xl border border-border-strong p-8"
            style={{
              background:
                'radial-gradient(80% 120% at 50% -10%, hsl(var(--accent-soft-hsl) / 0.12), transparent 60%), var(--surface)',
            }}
          >
            <h2 className="font-display text-h3 text-text-strong">Request your audit</h2>
            <p className="mt-2 text-body-sm text-muted">
              Drop your email and website — we&rsquo;ll send your audit shortly.
            </p>
            <div className="mt-6">
              <LeadMagnetForm />
            </div>
            <p className="mt-3 text-caption text-faint">
              No spam. Unsubscribe anytime.
            </p>
          </Reveal>
        </div>
      </section>

      <Section
        alt
        eyebrow="What we look at"
        title="Five checks, in plain language."
        intro="The audit covers five areas and comes back with specific fixes, not a generic score."
      >
        <ol className="grid gap-8 md:grid-cols-2">
          {checkDetails.map((c, i) => (
            <li key={c.title} className="flex flex-col gap-2 border-t border-border-strong pt-4">
              <span className="font-mono text-caption uppercase tracking-[0.14em] text-accent">
                {String(i + 1).padStart(2, '0')}
              </span>
              <h3 className="font-display text-h4 text-text-strong">{c.title}</h3>
              <p className="text-body text-muted">{c.body}</p>
            </li>
          ))}
        </ol>
      </Section>

      <Section
        eyebrow="How it works"
        title="Send your site, get a straight review."
      >
        <div className="max-w-3xl space-y-4 text-body text-muted">
          <p>
            Enter your email and website address in the form. We review the site against the five
            checks above and send the audit to the email you give. It is free and there is no
            obligation to hire us afterwards.
          </p>
          <p>
            If the audit shows work worth doing, we can quote it as a fixed-scope project. If you
            would rather fix it yourself, the review is yours to use. Want to understand the
            reasoning first? Read why{' '}
            <Link
              href="/blog/why-your-business-website-needs-to-be-fast"
              className="text-text-strong underline underline-offset-4 transition-colors hover:text-accent"
            >
              website speed matters for a business
            </Link>
            , or what to do about{' '}
            <Link
              href="/blog/impressions-but-no-clicks"
              className="text-text-strong underline underline-offset-4 transition-colors hover:text-accent"
            >
              high impressions but no clicks in Search Console
            </Link>
            .
          </p>
          <p>
            Looking for ongoing help instead? See our{' '}
            <Link
              href="/services/seo"
              className="text-text-strong underline underline-offset-4 transition-colors hover:text-accent"
            >
              SEO services in Lahore
            </Link>{' '}
            and{' '}
            <Link
              href="/services/web-development"
              className="text-text-strong underline underline-offset-4 transition-colors hover:text-accent"
            >
              web development
            </Link>
            , or{' '}
            <Link
              href="/contact"
              className="text-text-strong underline underline-offset-4 transition-colors hover:text-accent"
            >
              contact us directly
            </Link>
            .
          </p>
        </div>
      </Section>
    </main>
  );
}
