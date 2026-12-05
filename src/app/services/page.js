import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import { PageHeader } from '@/components/ui/PageHeader';
import { Services } from '@/components/sections/Services';
import { FAQ } from '@/components/sections/FAQ';
import { Section } from '@/components/ui/Section';
import { RevealGroup, RevealItem } from '@/components/ui/Reveal';
import { Button } from '@/components/ui/Button';
import { WhatsAppButton } from '@/components/ui/WhatsAppButton';
import { engagementSteps } from '@/content/process';
import { getServiceSummaries } from '@/data/servicePages';
import { DISPLAY_EMAIL } from '@/config/site';
import { buildMetadata } from '@/lib/seo';
import { breadcrumbSchema, servicesSchema, jsonLd } from '@/lib/schema';
import { getPageHero } from '@/content/pageHeroes';

/**
 * The hub title names the four things people actually search for, because
 * "Services — Avenix Studio" told a searcher nothing about what is sold here.
 * `absoluteTitle` for the same reason the four detail routes use it: the
 * services have to come before the brand, not after it.
 */
export const metadata = buildMetadata({
  absoluteTitle: 'Web, App, SEO & Meta Ads Services in Lahore | Avenix Studio',
  /*
   * GSC 90d: /services took 157 impressions at position 7.50 and ZERO clicks,
   * while / converted 11.44% at a near-identical position 6.44. The snippet was
   * the difference: this description restated the homepage's ("the same four
   * services + Lahore, Pakistan"), so a searcher seeing both got no reason to
   * pick this one. It now leads with the scoping promise the page already makes
   * in its own PageHeader intro — a fixed quote before work begins — which is
   * the one thing the homepage snippet does not say. Title is untouched on
   * purpose: position 7.50 is working, and only CTR is broken.
   */
  description:
    'Custom software, AI automation, mobile app and SEO services from Avenix Studio, Lahore. Every engagement is scoped to an outcome, with a fixed quote up front.',
  path: '/services',
});

const INTRO_LINK =
  'text-accent underline decoration-accent/40 underline-offset-4 transition-colors hover:decoration-accent';

/** Dark image hero — see the note in app/about/page.js. #0A0A0B = --obsidian-950. */
export const viewport = { themeColor: '#0A0A0B' };

export default function ServicesPage() {
  return (
    <main id="main">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={jsonLd(
          breadcrumbSchema([
            { name: 'Home', path: '/' },
            { name: 'Services', path: '/services' },
          ]),
        )}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={jsonLd(servicesSchema())}
      />
      <PageHeader
        hero={getPageHero('/services')}
        eyebrow="Services"
        title="Software, Web & AI Services in Lahore"
        intro="Every engagement is scoped around a real business outcome. You see the process and a fixed quote before any work begins."
        breadcrumbs={[
          { name: 'Home', path: '/' },
          { name: 'Services', path: '/services' },
        ]}
      />

      {/*
        KEYWORD INTRO. One short paragraph under the hero naming every service
        with the city/country phrase its own page targets, each linked to that
        page. Sits outside the dark photo hero so the links keep AA contrast.
      */}
      <div className="container-page pt-12">
        <p className="measure text-body text-text">
          Avenix Studio is a digital agency based in Lahore, Pakistan, and each of our services
          has its own page. As a{' '}
          <Link href="/services/web-development" className={INTRO_LINK}>
            web development company in Lahore
          </Link>
          , we build fast, custom websites and web apps on Next.js. As a{' '}
          <Link href="/services/software-development" className={INTRO_LINK}>
            software development company in Lahore
          </Link>
          , we build the portals, dashboards and internal tools a business runs on. Our{' '}
          <Link href="/services/mobile-app-development" className={INTRO_LINK}>
            mobile app development company in Lahore
          </Link>{' '}
          team ships Android and iOS apps from one codebase. As an{' '}
          <Link href="/services/seo" className={INTRO_LINK}>
            SEO agency in Lahore
          </Link>
          , we fix technical issues and build the pages that win local searches. As a{' '}
          <Link href="/services/meta-ads" className={INTRO_LINK}>
            Meta ads agency in Lahore
          </Link>
          , we run Facebook and Instagram campaigns aimed at enquiries, not just reach. And as an{' '}
          <Link href="/services/ai-automation" className={INTRO_LINK}>
            AI automation agency in Pakistan
          </Link>
          , we automate repetitive work like sorting enquiries, chasing follow-ups and entering
          data. Every engagement starts with a clear scope and a fixed quote.
        </p>
      </div>

      <Services />

      {/*
        THE HUB LINK GRID. /services previously described the catalogue and then
        dead-ended — every "service" on it was a card with nowhere to go, so the
        page had to rank for eight different intents by itself and ranked for
        none of them. These links are the routes that each own one intent.

        Anchor text is the page's own H1, not "learn more": the anchor is the
        strongest internal signal about what the target page is for, and a row of
        identical "learn more" links describes nothing.

        Rendered from getServiceSummaries() rather than a literal list, so a new
        entry in src/data/servicePages.js appears here, in the sitemap and in
        the footer without three separate edits.
      */}
      <Section
        alt
        eyebrow="Explore in detail"
        title="Five services, five dedicated pages."
        intro="Each one covers what we do, how we work, the stack we build on, and the questions clients ask before they start."
      >
        <RevealGroup className="grid gap-5 sm:grid-cols-2" stagger={0.08}>
          {getServiceSummaries().map((s) => (
            <RevealItem key={s.slug}>
              <Link
                href={s.href}
                className="card-premium group flex h-full flex-col p-6 transition-transform duration-base ease-out-quad hover:-translate-y-1"
              >
                <span className="font-mono text-eyebrow uppercase tracking-[0.14em] text-accent">
                  {s.eyebrow}
                </span>
                <h3 className="mt-3 font-display text-h3 text-text-strong">{s.title}</h3>
                <p className="mt-2 text-body-sm text-muted">{s.intro}</p>
                <span className="mt-4 inline-flex items-center gap-2 text-body-sm text-text-strong">
                  Explore {s.eyebrow.toLowerCase()}
                  <ArrowRight
                    className="h-4 w-4 transition-transform duration-base ease-out-quad group-hover:translate-x-1"
                    aria-hidden="true"
                  />
                </span>
              </Link>
            </RevealItem>
          ))}
        </RevealGroup>
      </Section>

      <Section
        eyebrow="How we'll work together"
        title="A simple, predictable journey."
        alt
      >
        <RevealGroup className="grid gap-5 md:grid-cols-5" stagger={0.08}>
          {engagementSteps.map((step, i) => (
            <RevealItem
              key={step.id}
              className="card-premium p-5"
            >
              <span className="font-mono text-eyebrow text-accent">
                {String(i + 1).padStart(2, '0')}
              </span>
              <h3 className="mt-3 font-display text-h4 text-text-strong">{step.title}</h3>
              <p className="mt-1 text-body-sm text-muted">{step.description}</p>
            </RevealItem>
          ))}
        </RevealGroup>
      </Section>

      <FAQ />

      <Section className="pt-0">
        <div className="flex flex-col items-center gap-6 rounded-xl border border-border-strong bg-surface p-10 text-center">
          <h2 className="text-h2">Not sure which package fits?</h2>
          <p className="measure text-lead text-muted">
            Tell us about your project and we&rsquo;ll recommend the right scope — no
            pressure, no jargon.
          </p>
          <div className="flex flex-wrap justify-center gap-3">
            <Button
              href={`mailto:${DISPLAY_EMAIL}?subject=Book%20a%20call`}
              size="lg"
              magnetic
            >
              Book a call
            </Button>
            <WhatsAppButton source="services-cta" size="lg" />
          </div>
        </div>
      </Section>
    </main>
  );
}
