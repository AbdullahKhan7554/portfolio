'use client';

import { useRef } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { STREET_ADDRESS, HAS_STREET_ADDRESS } from '@/config/localBusiness';
import {
  motion,
  useMotionValue,
  useSpring,
  useScroll,
  useTransform,
  useReducedMotion,
} from 'framer-motion';
import {
  Briefcase,
  Github,
  Linkedin,
  Instagram,
  Facebook,
  Mail,
  MapPin,
  Phone,
} from 'lucide-react';
import { siteConfig, DISPLAY_EMAIL } from '@/config/site';
import { getServiceSummaries } from '@/data/servicePages';
import { founderProfiles } from '@/content/founder';

const EASE_OUT = [0.16, 1, 0.3, 1];

const NAV_LINKS = [
  { label: 'Home', href: '/' },
  { label: 'About', href: '/about' },
  { label: 'Founder', href: '/founder' },
  { label: 'Services', href: '/services' },
  { label: 'Projects', href: '/work' },
  { label: 'Blog', href: '/blog' },
  { label: 'Contact', href: '/contact' },
];

/**
 * Every entry now points at a page that exists.
 *
 * Previously this column was six plain strings all linking to /services — six
 * identical destinations wearing six different anchor texts, which tells a
 * crawler nothing and a visitor less. The four dedicated routes are the real
 * targets; the hub keeps its own link at the end.
 *
 * Derived from src/data/servicePages.js rather than retyped, so this column
 * cannot drift out of sync with the routes that actually exist. `eyebrow` is
 * used as the label because it is the short form ("Mobile Apps") where `h1` is
 * the full keyword phrase, which would wrap badly in a footer column.
 */
const SERVICE_LINKS = [
  ...getServiceSummaries().map((s) => ({ label: s.eyebrow, href: s.href })),
  { label: 'All services', href: '/services' },
];

// GitHub and Upwork are the founder's personal profiles, so they come from
// content/founder.js rather than siteConfig.social (which is company-only).
const founderHref = (label) => founderProfiles.find((p) => p.label === label)?.href;

const CONNECT_LINKS = [
  { label: 'LinkedIn', href: siteConfig.social.linkedin, Icon: Linkedin },
  { label: 'GitHub', href: founderHref('GitHub'), Icon: Github },
  { label: 'Upwork', href: founderHref('Upwork'), Icon: Briefcase },
  { label: 'Instagram', href: siteConfig.social.instagram, Icon: Instagram },
  { label: 'Facebook', href: siteConfig.social.facebook, Icon: Facebook },
].filter((l) => l.href);

const containerV = {
  hidden: {},
  show: { transition: { staggerChildren: 0.08, delayChildren: 0.05 } },
};
const itemV = {
  hidden: { opacity: 0, y: 40 },
  show: { opacity: 1, y: 0, transition: { duration: 0.9, ease: EASE_OUT } },
};

/** Magnetic footer link with a gold underline that grows from the left. */
function FooterLink({ href, children, external = false, icon: Icon }) {
  const ref = useRef(null);
  const reduced = useReducedMotion();
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const sx = useSpring(x, { stiffness: 250, damping: 18, mass: 0.3 });
  const sy = useSpring(y, { stiffness: 250, damping: 18, mass: 0.3 });

  function move(e) {
    if (reduced) return;
    const el = ref.current;
    if (!el) return;
    const r = el.getBoundingClientRect();
    x.set((e.clientX - (r.left + r.width / 2)) * 0.35);
    y.set((e.clientY - (r.top + r.height / 2)) * 0.35);
  }
  function leave() {
    x.set(0);
    y.set(0);
  }

  const cls =
    'group relative inline-flex w-fit items-center gap-2 text-body-sm text-muted transition-colors duration-300 hover:text-text-strong';
  const underline = (
    <span
      aria-hidden="true"
      className="absolute -bottom-1 left-0 h-px w-full origin-left scale-x-0 bg-[var(--accent-secondary)] transition-transform duration-300 ease-out group-hover:scale-x-100"
    />
  );
  const content = (
    <>
      {Icon && <Icon className="h-4 w-4 shrink-0" aria-hidden="true" />}
      <span>{children}</span>
      {underline}
    </>
  );

  if (external) {
    const isHttp = href.startsWith('http');
    return (
      <motion.a
        ref={ref}
        href={href}
        target={isHttp ? '_blank' : undefined}
        rel={isHttp ? 'noopener noreferrer' : undefined}
        onMouseMove={move}
        onMouseLeave={leave}
        style={{ x: sx, y: sy }}
        className={cls}
      >
        {content}
      </motion.a>
    );
  }
  return (
    <motion.div
      ref={ref}
      onMouseMove={move}
      onMouseLeave={leave}
      style={{ x: sx, y: sy }}
      className="w-fit"
    >
      <Link href={href} className={cls}>
        {content}
      </Link>
    </motion.div>
  );
}

function FooterHeading({ children }) {
  return (
    <span className="mb-2 font-mono text-caption uppercase tracking-[0.18em] text-faint">
      {children}
    </span>
  );
}

export function FooterPremium() {
  const sectionRef = useRef(null);
  const reduced = useReducedMotion();
  const year = new Date().getFullYear();

  // Giant wordmark: subtle upward parallax on scroll.
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start end', 'end start'],
  });
  const wordY = useTransform(scrollYProgress, [0, 1], [10, -10]);

  // Gold glow that trails the cursor across the AVENIX typography.
  const glowX = useMotionValue(-9999);
  const glowY = useMotionValue(-9999);
  const sgx = useSpring(glowX, { stiffness: 120, damping: 20, mass: 0.5 });
  const sgy = useSpring(glowY, { stiffness: 120, damping: 20, mass: 0.5 });
  function onWordMove(e) {
    if (reduced) return;
    const r = e.currentTarget.getBoundingClientRect();
    glowX.set(e.clientX - r.left);
    glowY.set(e.clientY - r.top);
  }
  function onWordLeave() {
    glowX.set(-9999);
    glowY.set(-9999);
  }

  const columnHover =
    'flex flex-col items-center gap-3 text-center transition duration-300 hover:brightness-125 sm:col-span-4 sm:items-start sm:text-left lg:col-span-2';

  return (
    /* `theme-dark`: the footer is an intentional dark contrast block (§2). The
       class supplies both the dark semantic tokens AND the ground colour, so the
       former hardcoded #090909 is no longer needed. */
    <div ref={sectionRef} className="theme-dark relative overflow-hidden">
      {/* Glass divider with a faint gold radial highlight at center */}
      <div aria-hidden="true" className="relative h-px w-full bg-border">
        <div
          className="absolute left-1/2 top-1/2 h-[3px] w-1/2 -translate-x-1/2 -translate-y-1/2"
          style={{
            background:
              'radial-gradient(ellipse at center, hsl(var(--accent-secondary-hsl) / 0.4), transparent 70%)',
          }}
        />
      </div>

      <motion.div
        variants={containerV}
        initial="hidden"
        whileInView="show"
        viewport={{ once: true, amount: 0.2 }}
        className="relative z-10 mx-auto grid w-full max-w-[1440px] grid-cols-1 gap-x-8 gap-y-12 px-[clamp(1.5rem,8vw,120px)] pb-[clamp(10rem,26vw,19rem)] pt-[clamp(3.5rem,9vw,100px)] sm:grid-cols-12"
      >
        {/* LEFT */}
        <motion.div
          variants={itemV}
          className="flex flex-col items-center text-center sm:col-span-12 sm:items-start sm:text-left lg:col-span-6"
        >
          <Link
            href="/"
            aria-label={`${siteConfig.brand.name} — home`}
            className="inline-flex items-center gap-3 transition-transform duration-[400ms] ease-out hover:rotate-[1deg] hover:scale-[1.02]"
          >
            <span className="grid h-12 w-12 place-items-center overflow-hidden rounded-xl border border-border-strong bg-black">
              <Image
                src="/logo.png"
                alt="Avenix Studio logo"
                width={48}
                height={48}
                className="h-full w-full scale-[1.18] object-cover object-[center_30%]"
              />
            </span>
            <span className="font-display text-h3 font-semibold text-text-strong">
              {siteConfig.brand.name}
            </span>
          </Link>

          <p className="measure mt-6 text-body text-muted">
            Building world-class websites, AI automations, and digital experiences
            for ambitious brands.
          </p>

          {/*
            NAP — Name, Address, Phone. The three facts a local search index
            cross-references between a website, a Google Business Profile and
            every directory listing; they have to be byte-identical everywhere
            they appear, which is why all three are read from client.config.js
            rather than typed here.

            <address> is the correct element and is NOT italic here because
            globals.css does not restyle it — the utility classes govern.

            Locality-level only: there is no street address in config, and
            inventing one to look more established is exactly the inconsistency
            that breaks a local listing later. `country` is stored as the ISO
            code 'PK' for schema.org, so it is spelled out for humans here.

            The phone is guarded: NEXT_PUBLIC_CONTACT_PHONE can be absent in a
            deploy, and an empty `tel:` link is worse than no link.
          */}
          <address className="mt-6 flex flex-col gap-2 not-italic text-body-sm text-muted">
            <span className="font-mono text-caption uppercase tracking-[0.16em] text-faint">
              {siteConfig.brand.legalName}
            </span>
            <span className="inline-flex items-center gap-2">
              <MapPin className="h-4 w-4 shrink-0" aria-hidden="true" />
              {HAS_STREET_ADDRESS && `${STREET_ADDRESS}, `}
              {siteConfig.contact.address.locality}, {siteConfig.contact.address.region},
              Pakistan
            </span>
            {siteConfig.contact.phone && (
              <a
                href={`tel:${siteConfig.contact.phone.replace(/\s+/g, '')}`}
                className="inline-flex w-fit items-center gap-2 transition-colors hover:text-text-strong"
              >
                <Phone className="h-4 w-4 shrink-0" aria-hidden="true" />
                {siteConfig.contact.phone}
              </a>
            )}
          </address>

          <ul className="mt-6 flex flex-col gap-2 font-mono text-caption uppercase tracking-[0.16em] text-faint">
            <li>Available Worldwide</li>
            <li>Remote First</li>
            <li>Response within 24 Hours</li>
          </ul>

          <div className="mt-8 text-caption text-faint">
            <p>
              © {year} {siteConfig.brand.name}
            </p>
            <p className="mt-1">Crafted with precision.</p>
          </div>
        </motion.div>

        {/* NAVIGATION */}
        <motion.nav variants={itemV} aria-label="Footer navigation" className={columnHover}>
          <FooterHeading>Navigation</FooterHeading>
          {NAV_LINKS.map((l) => (
            <FooterLink key={l.href} href={l.href}>
              {l.label}
            </FooterLink>
          ))}
        </motion.nav>

        {/* SERVICES */}
        <motion.div variants={itemV} className={columnHover}>
          <FooterHeading>Services</FooterHeading>
          {SERVICE_LINKS.map((s) => (
            <FooterLink key={s.href} href={s.href}>
              {s.label}
            </FooterLink>
          ))}
        </motion.div>

        {/* CONNECT */}
        <motion.div variants={itemV} className={columnHover}>
          <FooterHeading>Connect</FooterHeading>
          {CONNECT_LINKS.map((l) => (
            <FooterLink key={l.label} href={l.href} external icon={l.Icon}>
              {l.label}
            </FooterLink>
          ))}
          <FooterLink
            href={`mailto:${DISPLAY_EMAIL}`}
            external
            icon={Mail}
          >
            {DISPLAY_EMAIL}
          </FooterLink>
        </motion.div>
      </motion.div>

      {/* GIANT AVENIX WORDMARK */}
      <div
        aria-hidden="true"
        onMouseMove={onWordMove}
        onMouseLeave={onWordLeave}
        className="absolute inset-x-0 bottom-0 z-0 flex translate-y-[10%] items-end justify-center overflow-hidden"
      >
        <motion.span
          style={{
            y: reduced ? 0 : wordY,
            opacity: 0.12,
            letterSpacing: '-0.04em',
            willChange: 'transform',
          }}
          className="avenix-word block select-none font-display text-[clamp(5rem,22vw,20rem)] font-black leading-none"
        >
          {siteConfig.brand.wordmark}
        </motion.span>

        {/* cursor-trailing gold glow over the typography */}
        <motion.span
          aria-hidden="true"
          className="pointer-events-none absolute left-0 top-0 h-[42vw] max-h-[460px] w-[42vw] max-w-[460px] rounded-full"
          style={{
            x: sgx,
            y: sgy,
            marginLeft: 'max(-21vw, -230px)',
            marginTop: 'max(-21vw, -230px)',
            background:
              'radial-gradient(circle, hsl(var(--accent-secondary-hsl) / 0.25), transparent 60%)',
            mixBlendMode: 'screen',
            opacity: reduced ? 0 : 1,
          }}
        />
      </div>
    </div>
  );
}
