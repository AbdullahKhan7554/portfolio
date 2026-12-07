import { siteConfig, organizationSchemaData, DISPLAY_EMAIL } from '@/config/site';
import {
  STREET_ADDRESS,
  POSTAL_CODE,
  GBP_MAPS_URL,
  HAS_STREET_ADDRESS,
  HAS_GBP_MAPS_URL,
} from '@/config/localBusiness';
import { services } from '@/data/services';
import {
  founderBio,
  founderEducation,
  founderKnowsAbout,
  founderProfiles,
} from '@/content/founder';

/**
 * Stable entity ids. The Organization and its founder reference each other by
 * these instead of restating each other inline, so every block on every page
 * resolves to ONE studio and ONE founder rather than near-duplicates with
 * drifting fields (the inline founder used to say "Founder & Lead Developer"
 * while the Person node said "Founder & Full-Stack Developer").
 */
export const ORGANIZATION_ID = `${siteConfig.url}/#organization`;
export const WEBSITE_ID = `${siteConfig.url}/#website`;

/**
 * Entity description for Organization + ProfessionalService. Schema-only on
 * purpose: `siteConfig.seo.description` is also the site-wide default META
 * description, so changing it there would rewrite every page that has none.
 */
const ORG_DESCRIPTION =
  'Avenix Studio is a web and app development, SEO, Meta ads and AI automation agency in Lahore, Pakistan, helping businesses build, rank and grow online.';
export const FOUNDER_ID = `${siteConfig.url}/founder#person`;
export const FOUNDER_ROLE = 'Founder & Full-Stack Developer';
export const FOUNDER_IMAGE = '/images/abdullah-khan.webp';

/**
 * Canonical telephone for structured data, in E.164. Schema-only: the visible
 * number keeps its spaced display format.
 */
const ORG_TELEPHONE = '+923026234429';

/**
 * The ONE area-served statement for the studio entity. Used by the org node and
 * its contactPoint so no two blocks disagree about where the business works.
 */
const ORG_AREA_SERVED = [
  { '@type': 'City', name: 'Lahore' },
  { '@type': 'Country', name: 'Pakistan' },
  'Worldwide',
];

/**
 * JSON-LD: the studio entity (#organization). Injected site-wide from
 * layout.js, and the ONLY node on any page that declares ORGANIZATION_ID in
 * full. Everything else references it by @id.
 *
 * Typed `ProfessionalService` (a LocalBusiness, and therefore an Organization)
 * so the one node carries both the brand and the local-business signals. It
 * replaces what used to be three separate declarations of the same @id (an
 * Organization block, a local-business @graph in layout.js and a homepage
 * @graph) that disagreed on telephone format and areaServed.
 *
 * NO `geo`: no verified coordinates exist, and a fabricated one on a
 * local-business entity is exactly what gets a listing distrusted.
 */
export function organizationSchema() {
  const sameAs = [
    ...organizationSchemaData.sameAs,
    founderProfiles.find((p) => p.label === 'GitHub')?.href,
    founderProfiles.find((p) => p.label === 'Upwork')?.href,
    ...(HAS_GBP_MAPS_URL ? [GBP_MAPS_URL] : []),
  ].filter(Boolean);
  return {
    '@context': 'https://schema.org',
    '@type': 'ProfessionalService',
    '@id': ORGANIZATION_ID,
    name: organizationSchemaData.name,
    // The domain is avenixstudios.com, so the plural is how the brand is
    // commonly typed. Declared as an alias, not used as the name.
    alternateName: 'Avenix Studios',
    legalName: organizationSchemaData.legalName,
    url: organizationSchemaData.url,
    logo: {
      '@type': 'ImageObject',
      url: organizationSchemaData.logo,
    },
    image: siteConfig.seo.ogImage.url,
    description: ORG_DESCRIPTION,
    email: DISPLAY_EMAIL,
    telephone: ORG_TELEPHONE,
    priceRange: '$$',
    foundingDate: organizationSchemaData.foundingDate,
    founder: { '@type': 'Person', '@id': FOUNDER_ID, name: siteConfig.brand.founder },
    sameAs: [...new Set(sameAs)],
    areaServed: ORG_AREA_SERVED,
    address: {
      '@type': 'PostalAddress',
      ...(HAS_STREET_ADDRESS && { streetAddress: STREET_ADDRESS }),
      addressLocality: organizationSchemaData.address.locality,
      postalCode: POSTAL_CODE,
      addressRegion: organizationSchemaData.address.region,
      addressCountry: organizationSchemaData.address.country,
    },
    contactPoint: {
      '@type': 'ContactPoint',
      contactType: 'sales',
      email: DISPLAY_EMAIL,
      telephone: ORG_TELEPHONE,
      areaServed: ORG_AREA_SERVED,
      availableLanguage: ['English'],
    },
    // Topics only — the brand and founder names are entities, not expertise.
    knowsAbout: siteConfig.seo.keywords.filter(
      (k) => k !== siteConfig.brand.name && k !== siteConfig.brand.founder,
    ),
    // Every entry maps to a real service in src/data/services.js. Expressed as
    // `makesOffer` → Service, not `serviceType` (defined on Service only).
    makesOffer: [
      'Web Development',
      'Mobile App Development',
      'Search Engine Optimization',
      'Meta Ads Management',
      'AI Automation',
      'Software Development',
      'Next.js Development',
      'AI Agents',
      'Technical SEO',
    ].map((name) => ({ '@type': 'Offer', itemOffered: { '@type': 'Service', name } })),
  };
}

/**
 * The founder Person node. Emitted in full exactly ONCE per page — site-wide,
 * via personSchema() in layout.js. Everything else (ProfilePage.mainEntity,
 * Organization.founder) points at it by @id rather than repeating its fields,
 * so /founder does not carry two copies of affiliation, sameAs, etc.
 *
 * Every value comes from src/content/founder.js and is visible on /founder.
 * `sameAs` is PERSONAL profiles only: the LinkedIn, Instagram and Facebook in
 * client.config.js are the studio's company profiles and belong on the
 * Organization, not the Person.
 *
 * `affiliation`, not `alumniOf`: the founder is a current student.
 */
function founderNode() {
  return {
    '@type': 'Person',
    '@id': FOUNDER_ID,
    name: siteConfig.brand.founder,
    jobTitle: FOUNDER_ROLE,
    description: founderBio,
    image: `${siteConfig.url}${FOUNDER_IMAGE}`,
    url: `${siteConfig.url}/founder`,
    worksFor: { '@type': 'Organization', '@id': ORGANIZATION_ID, name: siteConfig.brand.name },
    affiliation: {
      '@type': 'CollegeOrUniversity',
      name: founderEducation.institution,
      alternateName: founderEducation.institutionFullName,
    },
    knowsAbout: founderKnowsAbout,
    address: { '@type': 'PostalAddress', addressLocality: 'Lahore', addressCountry: 'PK' },
    sameAs: founderProfiles.map((p) => p.href),
  };
}

/** JSON-LD: Person (Abdullah Khan, the founder). Injected site-wide. */
export function personSchema() {
  return { '@context': 'https://schema.org', ...founderNode() };
}

/** JSON-LD: ProfilePage (for /founder), with the founder as its main entity. */
export function profilePageSchema() {
  return {
    '@context': 'https://schema.org',
    '@type': 'ProfilePage',
    url: `${siteConfig.url}/founder`,
    name: `${siteConfig.brand.founder} — ${FOUNDER_ROLE}, ${siteConfig.brand.name}`,
    // Reference only — the full Person is already on this page from layout.js.
    mainEntity: { '@type': 'Person', '@id': FOUNDER_ID },
  };
}

/**
 * JSON-LD: a single `Service` offering, for the dedicated service routes.
 *
 * The provider is stated as the Organization rather than repeated in full: the
 * Organization node is already injected site-wide from app/layout.js, so this
 * references that entity by name and url instead of describing it a second
 * time.
 *
 * `areaServed` defaults to Pakistan + Worldwide — the market the service pages
 * target, and the one the studio genuinely serves. Callers may override it.
 *
 * @param {Object} opts
 * @param {string} opts.name
 * @param {string} opts.description
 * @param {string} opts.path            route path, e.g. '/services/seo'
 * @param {string[]} [opts.serviceType] defaults to [name]
 * @param {any[]} [opts.areaServed]
 */
export function serviceSchema({ name, description, path, serviceType, areaServed }) {
  return {
    '@context': 'https://schema.org',
    '@type': 'Service',
    name,
    description,
    serviceType: serviceType?.length ? serviceType : [name],
    url: `${siteConfig.url}${path}`,
    provider: {
      '@type': 'Organization',
      '@id': ORGANIZATION_ID,
      name: siteConfig.brand.name,
      url: siteConfig.url,
      address: {
        '@type': 'PostalAddress',
        streetAddress: STREET_ADDRESS,
        addressLocality: siteConfig.contact.address.locality,
        postalCode: POSTAL_CODE,
        addressRegion: siteConfig.contact.address.region,
        addressCountry: siteConfig.contact.address.country,
      },
    },
    /*
     * City first, then country, then Worldwide. The city is NOT an invented
     * local signal: it is the same `contact.address.locality` that
     * professionalServiceSchema() already declares and that the PostalAddress
     * on `provider` above carries, so Service and ProfessionalService agree
     * instead of one claiming a narrower service area than the other.
     */
    areaServed: areaServed?.length
      ? areaServed
      : [
          { '@type': 'City', name: siteConfig.contact.address.locality },
          { '@type': 'Country', name: 'Pakistan' },
          'Worldwide',
        ],
  };
}

/** JSON-LD: OfferCatalog of the studio's services (for /services). */
export function servicesSchema() {
  return {
    '@context': 'https://schema.org',
    '@type': 'OfferCatalog',
    name: `${siteConfig.brand.name} Services`,
    url: `${siteConfig.url}/services`,
    // No `position`: it is not an Offer property (schema.org defines it on
    // ListItem/CreativeWork), and array order already carries the sequence.
    itemListElement: services.map((s) => ({
      '@type': 'Offer',
      itemOffered: {
        '@type': 'Service',
        name: s.name,
        description: s.tagline,
        provider: { '@type': 'Organization', name: siteConfig.brand.name },
        areaServed: 'Worldwide',
      },
    })),
  };
}

/** JSON-LD: ContactPage (for /contact). */
export function contactPageSchema() {
  return {
    '@context': 'https://schema.org',
    '@type': 'ContactPage',
    name: `Contact ${siteConfig.brand.name}`,
    url: `${siteConfig.url}/contact`,
    description: `Get in touch with ${siteConfig.brand.name} — ${siteConfig.brand.founder}.`,
    mainEntity: {
      '@type': 'Organization',
      name: siteConfig.brand.name,
      url: siteConfig.url,
      email: DISPLAY_EMAIL,
      telephone: siteConfig.contact.phone,
      contactPoint: {
        '@type': 'ContactPoint',
        contactType: 'sales',
        email: DISPLAY_EMAIL,
        telephone: siteConfig.contact.phone,
        areaServed: 'Worldwide',
        availableLanguage: ['English'],
      },
    },
  };
}

/** JSON-LD: WebSite (enables sitelinks search box potential). */
export function websiteSchema() {
  return {
    '@context': 'https://schema.org',
    '@type': 'WebSite',
    '@id': WEBSITE_ID,
    name: siteConfig.brand.name,
    url: siteConfig.url,
    inLanguage: 'en',
    publisher: { '@id': ORGANIZATION_ID },
  };
}

/** JSON-LD: BreadcrumbList from an array of { name, path }. */
export function breadcrumbSchema(items) {
  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: items.map((item, i) => ({
      '@type': 'ListItem',
      position: i + 1,
      name: item.name,
      item: `${siteConfig.url}${item.path === '/' ? '' : item.path}`,
    })),
  };
}

/** JSON-LD: FAQPage from an array of { question, answer }. */
export function faqSchema(faqs) {
  return {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: faqs.map((f) => ({
      '@type': 'Question',
      name: f.question,
      acceptedAnswer: { '@type': 'Answer', text: f.answer },
    })),
  };
}

/** Tiny helper component-friendly serializer. */
export function jsonLd(schema) {
  return { __html: JSON.stringify(schema) };
}
