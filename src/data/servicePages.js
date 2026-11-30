/**
 * ============================================================================
 * Service detail pages — content source of truth for the four dedicated
 * service routes under /services/<slug>.
 * ----------------------------------------------------------------------------
 * The four page.js files are thin: they read an entry from here and hand it to
 * <ServiceDetail />. Editing copy is therefore a change to THIS file only, and
 * the four routes can never drift apart structurally.
 *
 * INTEGRITY RULES THIS FILE IS HELD TO
 *  - No prices. `policy.quotePricesAllowed` is false and pricing is a reserved
 *    slot site-wide, so cost questions answer with the process (scope → fixed
 *    quote), never a figure.
 *  - No metrics, no client counts, no "X% faster", no ranking promises. Nothing
 *    here states a number that is not already documented in caseStudies.js.
 *  - `caseStudies.slugs` are REAL slugs from src/content/caseStudies.js. Two of
 *    the four services have no published case study of their own; those pages
 *    carry a `note` saying so plainly and link the closest real platform work,
 *    rather than implying work that does not exist.
 *  - Stack items come from src/content/techStack.js and the `chips` in
 *    src/data/services.js — no tool is claimed that the studio has not listed.
 *  - `reading` are REAL post slugs from src/content/blog.js, rendered as the
 *    "Further reading" block. Only posts written about THIS service — each one
 *    already links back here, so the pair is reciprocal. Unknown slugs drop out.
 *
 * `metaTitle` is consumed as `absoluteTitle` (verbatim, bypassing the
 * `%s — Avenix Studio` template) because these titles must lead with the
 * service and the market, not the brand.
 * ============================================================================
 */

/** Shared closing CTA copy — identical intent on all four pages, one definition. */
export const SERVICE_CTA = {
  title: 'Tell us what you are building.',
  body: 'Send us the problem in a sentence or two. What comes back is a scoped proposal with a fixed quote and a timeline, before any work starts. Not a sales sequence.',
};

export const servicePages = [
  // ==========================================================================
  {
    slug: 'web-development',
    metaTitle: 'Web Development Company in Lahore & Pakistan | Avenix Studio',
    metaDescription:
      'Web development company in Lahore, Pakistan. Custom websites and web apps built on Next.js and React, engineered for speed, search visibility and conversion.',
    keywords: [
      'web development company Lahore',
      'web development company Pakistan',
      'website development company Lahore',
      'custom website development',
      'Next.js web development Pakistan',
    ],
    serviceType: [
      'Web Development',
      'Website Development',
      'Custom Website Design and Development',
      'Web Application Development',
    ],
    eyebrow: 'Web Development',
    h1: 'Web Development Company in Lahore & Pakistan',
    intro:
      'We build custom websites and web apps on Next.js and React. Not templates, and not page builders. Every build is engineered for speed, for search, and for the one action the page exists to produce.',
    /**
     * ANSWER-FIRST PARAGRAPH (AEO). Self-contained: what this is, who provides
     * it, where, and what the engagement covers.
     */
    lede: 'Avenix Studio is a web development company based in Lahore, Pakistan, building custom websites and web applications for businesses in Pakistan and internationally. We handle design, front-end and back-end development, performance, technical SEO and launch, and hand over a codebase the client owns outright.',
    offerings: [
      {
        title: 'Business and marketing websites',
        description:
          'The site your customers judge you by. Designed around how people actually decide, built on Next.js so it loads fast and search engines can read every page.',
      },
      {
        title: 'Custom web applications',
        description:
          'Booking flows, client portals, dashboards and internal tools that live in the browser, backed by a real API and database.',
      },
      {
        title: 'E-commerce and ordering',
        description:
          'Catalogue, checkout and order routing built as code, so the logic follows your business instead of whatever a plugin allows.',
      },
      {
        title: 'Performance engineering',
        description:
          'Core Web Vitals treated as a build requirement. Image handling, font loading, bundle size and layout stability get decided during development, not patched afterwards.',
      },
      {
        title: 'SEO-ready front ends',
        description:
          'Server-rendered pages, per-route metadata, clean heading structure and valid structured data, so both search engines and AI assistants can read the page.',
      },
      {
        title: 'Redesigns and rebuilds',
        description:
          'Taking over a slow or dated site. We audit what is there, keep what works, and rebuild the rest without taking the business offline.',
      },
    ],
    process: [
      {
        title: 'Scope',
        description:
          'We agree what the site has to do and for whom, then fix the page inventory. The quote is written against that, so it does not move unless the scope does.',
      },
      {
        title: 'Design',
        description:
          'Mobile-first layouts you approve before anything is built. Every page gets one clear next step instead of four competing ones.',
      },
      {
        title: 'Build',
        description:
          'Component-driven development on Next.js and React, with milestone builds you can open on your own phone as the work progresses.',
      },
      {
        title: 'Performance and SEO',
        description:
          'Speed tuning, metadata, structured data and analytics configured before launch. Part of the build, never an upsell afterwards.',
      },
      {
        title: 'Launch and handover',
        description:
          'Deployed with SSL and search fundamentals live. You receive the repository, the accounts and the documentation.',
      },
    ],
    stack: [
      { label: 'Framework', items: ['Next.js', 'React', 'JavaScript', 'Tailwind'] },
      { label: 'Backend', items: ['Node.js', 'REST APIs', 'Supabase'] },
      { label: 'Data', items: ['PostgreSQL', 'MongoDB'] },
      { label: 'Delivery', items: ['Vercel', 'Cloudflare', 'GitHub', 'CI/CD'] },
    ],
    caseStudies: {
      note: 'Live client websites, running on their own domains.',
      slugs: ['builtu-gym', 'scissors-vip-salon', 'forward-solution'],
    },
    faqs: [
      {
        question: 'What does a web development company do?',
        answer:
          'A web development company designs, builds, tests and launches websites and web applications. At Avenix Studio that means agreeing the scope and page inventory, designing mobile-first layouts, building them on Next.js and React, tuning performance and technical SEO, deploying, then handing over the code and accounts.',
      },
      {
        question: 'Do you build websites for clients in Lahore specifically?',
        answer:
          'Yes. The studio is based in Lahore and works with businesses across the city and the rest of Pakistan, as well as clients abroad. Projects run remotely over email and WhatsApp with a single point of contact, and meetings in Lahore can be arranged when a project warrants one.',
      },
      {
        question: 'WordPress or custom development?',
        answer:
          'WordPress is a reasonable choice for a content-heavy site a non-technical team updates daily. Custom development on Next.js is the better choice when the website drives revenue, because you get faster pages, fewer moving parts to break, and no plugin stack to maintain. We say plainly which one your project needs during scoping.',
      },
      {
        question: 'How long does a website take to build?',
        answer:
          'A focused landing page is usually about a week. A full business website typically runs two to three weeks. Anything with accounts, bookings or payments depends on scope and is broken into milestones, with the timeline committed to in the proposal before work begins.',
      },
      {
        question: 'How much does web development cost in Pakistan?',
        answer:
          'We quote per project instead of from a price list, because a landing page, a business website and a custom web application are very different builds. You receive a fixed written quote and a timeline before any work starts.',
      },
      {
        question: 'Will my website work properly on mobile?',
        answer:
          'Every build is designed mobile-first and tested on real devices, not only in a browser simulator. Most traffic in Pakistan arrives on a mid-range phone over mobile data, so that is the case we design for and the one we measure against.',
      },
      {
        question: 'Do I own the website and the code?',
        answer:
          'Yes. You own the code, the content, the domain and the hosting accounts. Everything is handed over at the end of the project and nothing is locked to a proprietary platform or to us.',
      },
    ],
    related: ['software-development', 'seo', 'mobile-app-development'],
    reading: [
      'website-development-pakistan',
      'why-your-business-website-needs-to-be-fast',
      'whatsapp-first-lead-capture-for-local-business',
    ],
  },

  // ==========================================================================
  {
    slug: 'software-development',
    metaTitle: 'Software Development Company in Lahore | Avenix Studio',
    metaDescription:
      'Custom software development in Lahore: web apps, internal tools and platforms on Next.js and Node.js, with code you own. Send us your brief for a fixed quote.',
    keywords: [
      'custom software development in Lahore',
      'software development company Lahore',
      'software development company Pakistan',
      'custom software development',
      'software house in Lahore',
      'web application development',
      'Next.js development company',
    ],
    serviceType: [
      'Software Development',
      'Custom Software Development',
      'Web Application Development',
    ],
    eyebrow: 'Software Development',
    h1: 'Software Development Company in Lahore',
    intro:
      'We build custom software for businesses that have outgrown off-the-shelf tools: web applications, commerce platforms, internal systems. Built to be maintained, not rewritten.',
    /**
     * ANSWER-FIRST PARAGRAPH (AEO). Leads with the direct answer to "what is
     * this and who is it for", in one self-contained block that can be quoted
     * without the surrounding page.
     */
    lede: 'Avenix Studio is a software development company based in Lahore, Pakistan, building custom web applications and platforms for clients in Pakistan and internationally. We take a product from scope through architecture, build, testing and launch, and hand over code the client fully owns.',
    offerings: [
      {
        title: 'Custom web applications',
        description:
          'Dashboards, booking systems, portals and internal tools, built around how your business actually runs instead of bent to fit a template.',
      },
      {
        title: 'Commerce and ordering platforms',
        description:
          'Storefronts, checkout and order-routing flows on a real API and database. Catalogue and fulfilment logic your own code handles, not a stack of plugins.',
      },
      {
        title: 'Business websites on a real framework',
        description:
          'Marketing sites engineered on Next.js and React. They load fast, they meet accessibility standards, and they are structured so search engines and AI assistants can read them properly.',
      },
      {
        title: 'APIs and integrations',
        description:
          'REST APIs and third-party integrations that connect the software to the tools your team already runs, with the data model documented.',
      },
      {
        title: 'Rebuilds and rescues',
        description:
          'Taking over a slow, fragile or abandoned codebase. We audit what exists, then rebuild what has to change without stopping the business.',
      },
    ],
    process: [
      {
        title: 'Scope',
        description:
          'We map the workflow the software has to support and agree what is in and out of version one. That is what makes the quote fixed instead of open-ended.',
      },
      {
        title: 'Architecture',
        description:
          'Data model, integrations and hosting decided up front and written down. The decisions that are expensive to reverse get made before any code is.',
      },
      {
        title: 'Build',
        description:
          'Component-driven development on Next.js and React with milestone reviews, so you see working software as it comes together, not at the end.',
      },
      {
        title: 'Test and launch',
        description:
          'Cross-device and accessibility checks, then deployment with SSL, analytics and search fundamentals live from day one.',
      },
      {
        title: 'Handover',
        description:
          'You receive the repository, the accounts and the documentation. Nothing is locked to us.',
      },
    ],
    stack: [
      { label: 'Application', items: ['Next.js', 'React', 'JavaScript', 'Tailwind'] },
      { label: 'Backend', items: ['Node.js', 'Express.js', 'REST APIs'] },
      { label: 'Data', items: ['Supabase', 'PostgreSQL', 'MongoDB', 'Redis'] },
      { label: 'Delivery', items: ['Vercel', 'Docker', 'GitHub', 'CI/CD'] },
    ],
    sections: [
      {
        heading: 'Custom software development, built around how you work',
        blocks: [
          {
            type: 'p',
            text: 'Custom software development means building an application around your business, rather than reshaping your business around an application. Most of the projects we take on start the same way: a team has been running a core process across spreadsheets, WhatsApp groups and two or three subscriptions that do not talk to each other, and the gaps between them are costing hours every week.',
          },
          {
            type: 'p',
            text: 'We replace that with one system designed for the workflow you actually run. That might be an order management platform, a booking and scheduling tool, a client portal, or an internal dashboard that pulls data from the tools you already use. Each one is built on a modern, widely supported stack, so any competent developer can pick it up later, not just us.',
          },
        ],
      },
      {
        heading: 'Custom software or an off-the-shelf tool?',
        blocks: [
          {
            type: 'p',
            text: 'Not every problem needs a custom build, and we would rather tell you that before you spend anything. If an existing tool covers your workflow with minor adjustments, buying it is usually cheaper and faster. Custom software earns its cost when the process is how your business competes, when your team is spending real hours on workarounds, or when the tools you need simply will not connect.',
          },
          {
            type: 'p-link',
            before: 'Our guide to ',
            href: '/blog/custom-software-vs-off-the-shelf',
            anchor: 'custom software vs off-the-shelf software',
            after: ' sets out the signals that justify building, and when buying an existing tool is the better call.',
          },
        ],
      },
      // TODO(pricing): no approved PKR price range exists. If one is signed off,
      // add it to this section. Do not estimate it.
      {
        heading: 'What custom software costs',
        blocks: [
          {
            type: 'p',
            text: 'The cost of a custom build is driven by a handful of things: how many types of user the system has, how many other tools it has to integrate with, how complex the business rules are, and whether existing data has to be migrated. Two projects that sound alike in a sentence can be very different once those are written down. That is why we scope first and then quote a fixed figure, which only changes if the scope does.',
          },
          {
            type: 'p-link',
            before: 'For a fuller breakdown, read our guide to ',
            href: '/blog/custom-software-cost-pakistan',
            anchor: 'custom software development cost in Pakistan',
            after: ', including how to compare two proposals fairly.',
          },
        ],
      },
      {
        heading: 'Choosing a software house in Lahore',
        blocks: [
          {
            type: 'p',
            text: 'There are many software houses in Lahore, and the difference between them rarely shows on a website. What matters is whether you can see who will actually build your project, whether the proposal states the scope and deliverables in writing, whether the code and accounts will be yours at the end, and how the team communicates when something goes wrong.',
          },
          {
            type: 'p',
            text: 'We hold ourselves to those same tests. You get one point of contact, a written proposal with a fixed quote and timeline, working builds at each milestone, and a full handover of the repository, accounts and documentation when the project ends.',
          },
          {
            type: 'p-link',
            before: 'If you are comparing studios, our guide on ',
            href: '/blog/how-to-hire-a-software-house-in-lahore',
            anchor: 'how to hire a software house in Lahore',
            after: ' lists the questions to ask in the first call and the warning signs to look out for.',
          },
        ],
      },
      {
        heading: 'Working with us from Lahore or abroad',
        blocks: [
          {
            type: 'p',
            text: 'Clients in Lahore work with a team in their own city and time zone. Clients elsewhere in Pakistan and abroad work with us remotely, with calls scheduled around their time zone and written updates between them. The process, the proposal and the handover are the same either way.',
          },
        ],
      },
    ],
    caseStudies: {
      note: 'Recent builds where the engineering, not the page count, was the work.',
      slugs: ['electronics-store', 'seven-guys'],
    },
    faqs: [
      {
        question: 'What does a software development company actually do?',
        answer:
          'A software development company designs, builds, tests and maintains custom software for a client. At Avenix Studio that means scoping the workflow, choosing the architecture, building and testing the application, deploying it, then handing the code and accounts to the client.',
      },
      // TODO(pricing): no approved PKR range exists. If one is signed off, add
      // it to this answer. Do not estimate it.
      {
        question: 'How much does custom software cost in Pakistan?',
        answer:
          'Cost depends on scope, so we quote per project instead of working from a price list. A focused internal tool, a commerce platform and a multi-role web application are very different builds. You get a fixed written quote and a timeline before any work begins, and the figure does not move unless the scope does.',
      },
      {
        question: 'How long does a custom software project take?',
        answer:
          'A focused application typically runs in weeks, not months. Larger platforms get broken into milestones so something usable ships early, and we commit to that timeline in the proposal before the project starts.',
      },
      {
        question: 'Do we own the source code?',
        answer:
          'Yes. You own one hundred per cent of the code, the content and the accounts. Everything is handed over at the end of the project and nothing is locked to a proprietary platform or to us as a vendor.',
      },
      {
        question: 'Do you work with clients outside Lahore and outside Pakistan?',
        answer:
          'Yes. The studio is based in Lahore and works with local clients as well as clients elsewhere in Pakistan and internationally, remotely. Communication is over email and WhatsApp with a single point of contact, and calls are scheduled around the client time zone.',
      },
      {
        question: 'Do you provide support after launch?',
        answer:
          'Yes. Every project includes a support window after go-live for anything that surfaces in real use. After that, ongoing maintenance, updates and new features are available on request, so the software keeps pace with your business and with the platforms it runs on.',
      },
      {
        question: 'Can you take over an existing codebase?',
        answer:
          'Yes. We start with an audit of what already exists, report what is worth keeping and what has to be rebuilt, then work in stages so the business keeps running while the software is repaired or replaced.',
      },
    ],
    related: ['web-development', 'ai-automation', 'seo'],
    reading: [
      'custom-software-vs-off-the-shelf',
      'custom-software-cost-pakistan',
      'how-to-hire-a-software-house-in-lahore',
    ],
  },

  // ==========================================================================
  {
    slug: 'ai-automation',
    metaTitle: 'AI Automation Agency in Pakistan | Avenix Studio',
    metaDescription:
      'AI automation for businesses in Pakistan: workflows, AI agents and WhatsApp chatbots built on the tools you already use. Send us a workflow for a fixed quote.',
    keywords: [
      'AI automation agency Pakistan',
      'AI automation for businesses in Pakistan',
      'AI business automation',
      'AI automation for small business',
      'AI automation services Pakistan',
      'AI automation agency Lahore',
      'AI agent development Pakistan',
      'AI agents for business',
      'workflow automation',
      'AI chatbot development',
    ],
    serviceType: [
      'AI Automation',
      'AI Agents',
      'Workflow Automation',
      'AI Chatbot Development',
    ],
    eyebrow: 'AI Automation',
    h1: 'AI Automation Agency in Pakistan',
    intro:
      'We automate the repetitive work that quietly eats your team’s week: lead routing, follow-up, data entry, hand-offs. We build AI agents that plug into the tools you already run.',
    lede: 'AI automation is the use of AI models and workflow tools to carry out repeatable business tasks without a person doing them by hand. Avenix Studio builds these systems for businesses in Pakistan and internationally: we map the workflow, connect the tools, build and test the automation, then hand over a system the client controls.',
    offerings: [
      {
        title: 'Workflow automation',
        description:
          'The repeatable steps between your tools, connected so nobody retypes anything. A form becomes a CRM record. A message becomes a task.',
      },
      {
        title: 'AI agents',
        description:
          'Multi-step agents that read, decide and act across your systems, with the decision points and fallbacks defined so behaviour stays predictable.',
      },
      {
        title: 'AI chatbots',
        description:
          'Assistants for your website and WhatsApp that answer real questions, qualify the enquiry, and pass it on with the full conversation attached.',
      },
      {
        title: 'Lead routing and follow-up',
        description:
          'Enquiries captured, qualified and routed to the right person, with follow-up that runs on its own instead of depending on somebody remembering.',
      },
      {
        title: 'Integrations',
        description:
          'Connecting the tools you already pay for: CRM, inbox, sheets, WhatsApp Business API. No extra system for your team to learn.',
      },
    ],
    process: [
      {
        title: 'Map the workflow',
        description:
          'We watch how the task is done manually today and write down every step, including the exceptions. Automating a process nobody has mapped is how automation fails.',
      },
      {
        title: 'Pick the smallest useful win',
        description:
          'We start with the step that costs the most hours and is the least ambiguous, so the first automation proves itself before scope grows.',
      },
      {
        title: 'Build and connect',
        description:
          'The automation is built and wired into your existing tools, with credentials held in your accounts, not ours.',
      },
      {
        title: 'Test against real cases',
        description:
          'Run against real historical inputs, including the awkward ones, with a human checkpoint anywhere a wrong decision would be expensive.',
      },
      {
        title: 'Hand over and monitor',
        description:
          'You get the documented workflow and the access. We stay on to watch the first live cycles and fix whatever the real inputs break.',
      },
    ],
    stack: [
      { label: 'Models', items: ['OpenAI', 'Gemini', 'Claude'] },
      { label: 'Automation', items: ['n8n', 'Make'] },
      { label: 'Patterns', items: ['AI Agents', 'RAG'] },
      { label: 'Channels', items: ['WhatsApp Business API', 'REST APIs', 'Supabase'] },
    ],
    sections: [
      {
        heading: 'AI business automation: what it actually covers',
        blocks: [
          {
            type: 'p',
            text: 'AI business automation is not one product you switch on. It is a set of small systems, each one taking a task your team repeats every day and running it without someone sitting at a keyboard. Some of those systems need an AI model because the input is messy: a customer message, a scanned invoice, a voice note. Others need no AI at all, just a reliable connection between two tools that do not talk to each other today.',
          },
          {
            type: 'p',
            text: 'Most of the work we are asked to do falls into a handful of patterns:',
          },
          {
            type: 'ul',
            items: [
              'Enquiry handling. Messages from your website, WhatsApp or Instagram are read, sorted by what the person wants, and routed to the right person with the context attached.',
              'Data entry between tools. A form submission becomes a CRM record, an order becomes a row in the sheet your accounts team uses, and nobody copies anything by hand.',
              'Document extraction. Invoices, receipts, CVs and order forms are read and the fields that matter are pulled into a structured record for a person to check.',
              'Follow-up and reminders. Quotes, appointments and unpaid invoices get chased on a schedule instead of depending on someone remembering.',
              'Reporting. The weekly numbers someone currently assembles from three tabs are compiled and sent automatically.',
            ],
          },
        ],
      },
      {
        heading: 'AI automation for small business: where to start',
        blocks: [
          {
            type: 'p',
            text: 'AI automation for small business works best when it starts small. The mistake we see most often is a business trying to automate everything at once, ending up with a fragile system nobody understands, and switching it off a month later. The better approach is to pick one task that happens often, follows a clear rule and costs real hours each week, automate that properly, and only then move to the next.',
          },
          {
            type: 'p',
            text: 'A small business usually has fewer tools and fewer people than a large one, which makes this easier, not harder. There are fewer systems to connect, the person who does the task by hand is easy to find and ask, and the effect of saving a few hours a week is felt immediately by the owner.',
          },
          {
            type: 'p-link',
            before: 'If you are still working out what is realistic, our guide to ',
            href: '/blog/what-is-ai-automation-small-business-examples',
            anchor: 'AI automation for small businesses, with examples',
            after: ' walks through concrete workflows and what each one takes to set up.',
          },
        ],
      },
      {
        heading: 'Choosing the tools behind the automation',
        blocks: [
          {
            type: 'p',
            text: 'Under the hood, most automations combine a workflow platform with an AI model. The workflow platform handles the triggers, the steps and the connections to your apps; the model handles the parts that need reading or judgement. We mainly build on n8n and Make, and choose between them per project based on how complex the logic is, how much volume it will run, and who on your side will maintain it.',
          },
          {
            type: 'p-link',
            before: 'For a plain comparison of the three most common platforms, read ',
            href: '/blog/n8n-vs-make-vs-zapier',
            anchor: 'n8n vs Make vs Zapier',
            after: '. It covers pricing models, hosting and where each one tends to break.',
          },
        ],
      },
      {
        heading: 'AI automation for businesses in Pakistan',
        blocks: [
          {
            type: 'p',
            text: 'A few things change when the business is in Pakistan. WhatsApp is where most customers start a conversation, so the WhatsApp Business API is often the first channel we connect. Customers write in a mix of English, Urdu and Roman Urdu, so we test any AI step against real messages from your own inbox before it goes live, not against tidy examples. And most automation tools and AI models bill in US dollars, so we plan the running costs with you up front and set the system up in accounts you own and pay for directly.',
          },
        ],
      },
      {
        heading: 'What stays with a person',
        blocks: [
          {
            type: 'p',
            text: 'Good automation is clear about where it stops. Refunds, pricing exceptions, complaints and anything with legal or financial weight are routed to a person, with the automation preparing the work instead of making the decision. Every run is logged, so when something unexpected comes through you can see exactly what happened and why. That is what makes an automated system something a business can trust, rather than something it has to keep checking on.',
          },
        ],
      },
    ],
    caseStudies: {
      /**
       * HONEST DISCLOSURE, NOT A HEDGE. There is no AI-automation case study in
       * caseStudies.js, so none is implied. The linked builds are real platform
       * work by the same team, labelled as exactly that.
       */
      note: 'We have not published an AI automation case study yet. These are recent platform builds by the same team, and the kind of systems these automations get wired into.',
      slugs: ['seven-guys', 'electronics-store'],
    },
    faqs: [
      {
        question: 'What is AI automation?',
        answer:
          'AI automation is using AI models together with workflow tools to complete repeatable business tasks without a person doing them manually. Typical examples are routing and replying to enquiries, extracting information from documents or messages, updating records across systems, and triggering follow-up at the right moment.',
      },
      {
        question: 'What can AI automate in a small business?',
        answer:
          'The best candidates are tasks that happen often, follow a rule, and do not need judgement: enquiry routing, data entry between tools, first-line question answering, appointment and follow-up reminders, report assembly. Anything that does need judgement is better designed as an agent that prepares the work and a person who approves it.',
      },
      {
        question: 'Will AI automation replace my staff?',
        answer:
          'That is not how we scope it. We automate the repetitive portion of a role: the retyping, the chasing, the copying between tabs. The people doing it get that time back for the parts that need a person, and we set the hand-off points deliberately, including where a human has to approve.',
      },
      {
        question: 'Do you use our existing tools or replace them?',
        answer:
          'We build on the tools you already pay for wherever possible. Automations connect to your CRM, inbox, spreadsheets and WhatsApp instead of asking your team to adopt another system, and credentials stay in your accounts.',
      },
      // TODO(pricing): no approved PKR range exists. If one is signed off, add it
      // to this answer. Do not estimate it.
      {
        question: 'How much does AI automation cost in Pakistan?',
        answer:
          'There are two costs: building the automation, and running it. We quote the build per project, as a fixed figure agreed before work starts, because a single enquiry-routing workflow and a multi-step AI agent are very different jobs. Running costs are the subscriptions for the workflow platform and the AI model, usually billed in US dollars to your own accounts, and we estimate them with you during scoping so there are no surprises.',
      },
      {
        question: 'Which tools do you use for AI automation?',
        answer:
          'For workflows we mainly use n8n and Make. For the AI steps we work with models from OpenAI, Google (Gemini) and Anthropic (Claude), chosen per task. Channels and data usually include the WhatsApp Business API, REST APIs to your existing software, and Supabase where a database is needed.',
      },
      {
        question: 'Is AI automation worth it for a small business?',
        answer:
          'It is worth it when the task is frequent, rule-based and currently costs real hours every week. It is not worth it for a task that happens a few times a month, or one where every case is different. During scoping we look at how often the task runs and how long it takes by hand, and if the numbers do not justify a build we say so.',
      },
      {
        question: 'How long does an automation take to build?',
        answer:
          'A single well-defined workflow is usually a short engagement, not a long project, because the mapping is most of the work. Larger agent systems are staged, so the first automation is live and earning time back while the next one is being built.',
      },
      {
        question: 'What happens when the automation gets something wrong?',
        answer:
          'We design for it up front. Anywhere a wrong decision would be expensive there is a human checkpoint, and every run is logged, so a failure can be traced instead of guessed at. After launch we watch the first live cycles and adjust the rules against what actually comes through.',
      },
    ],
    related: ['software-development', 'web-development', 'mobile-app-development'],
    reading: [
      'ai-automation-services-pakistan',
      'what-is-ai-automation-small-business-examples',
      'n8n-vs-make-vs-zapier',
      'do-you-need-an-ai-chatbot',
    ],
  },

  // ==========================================================================
  {
    slug: 'mobile-app-development',
    metaTitle: 'Mobile App Development Company in Lahore | Avenix Studio',
    metaDescription:
      'App developers in Lahore building Android and iOS apps in React Native and Flutter, from scope to App Store and Google Play. Ask us for a fixed quote today.',
    keywords: [
      'mobile app development company in Lahore',
      'app developers in Lahore',
      'Android app development Lahore',
      'iOS app development Lahore',
      'mobile app development Lahore',
      'mobile app development company in Pakistan',
      'React Native app development',
      'Flutter app development',
      'cross-platform app development',
    ],
    serviceType: [
      'Mobile App Development',
      'Cross-Platform App Development',
      'iOS App Development',
      'Android App Development',
    ],
    eyebrow: 'Mobile Apps',
    h1: 'Mobile App Development Company in Lahore',
    intro:
      'Cross-platform apps taken from concept through to store listing. One codebase that feels native on both iOS and Android, built by the team that will still be there after launch.',
    lede: 'Avenix Studio builds cross-platform mobile applications from its base in Lahore, Pakistan, for clients locally and internationally. We use React Native and Flutter so a single codebase serves both iOS and Android, and we handle the work through to submission on the App Store and Google Play.',
    offerings: [
      {
        title: 'Cross-platform apps',
        description:
          'One codebase running on both iOS and Android. We pick between React Native and Flutter per project, not in advance.',
      },
      {
        title: 'App and API together',
        description:
          'The app and the backend it depends on built by the same team, so the data model and the interface are designed against each other.',
      },
      {
        title: 'Store submission',
        description:
          'Listing assets, store metadata and the submission process handled through to approval on the App Store and Google Play.',
      },
      {
        title: 'Companion apps for existing platforms',
        description:
          'A mobile front end for a business that already runs on the web, sharing the same API instead of forking the logic.',
      },
      {
        title: 'Post-launch iteration',
        description:
          'Releases after version one: the fixes and additions that only become obvious once real users are in the app.',
      },
    ],
    process: [
      {
        title: 'Define version one',
        description:
          'We agree the smallest app worth shipping and what deliberately waits for version two, because a first release that tries to do everything ships late and learns nothing.',
      },
      {
        title: 'Choose the framework',
        description:
          'React Native or Flutter, decided against your requirements: any existing codebase, the device features you need, and who will maintain it afterwards. Not by habit.',
      },
      {
        title: 'Design for the device',
        description:
          'Screens designed mobile-first against real platform conventions, so the app reads as native on each platform and not as a website in a frame.',
      },
      {
        title: 'Build and test on hardware',
        description:
          'Development with milestone builds you can install and use, tested on real devices on both platforms. Not just in a simulator.',
      },
      {
        title: 'Submit and support',
        description:
          'We prepare the listing, submit to both stores, and stay on through review and the first release window.',
      },
    ],
    stack: [
      { label: 'Cross-platform', items: ['React Native', 'Expo', 'Flutter'] },
      { label: 'Backend services', items: ['Firebase', 'Supabase', 'Node.js'] },
      { label: 'Data', items: ['PostgreSQL', 'MongoDB', 'REST APIs'] },
      { label: 'Design', items: ['Figma', 'Lottie'] },
    ],
    sections: [
      {
        heading: 'Android and iOS app development in Lahore',
        blocks: [
          {
            type: 'p',
            text: 'Most businesses need their app on both Android and iOS. In Pakistan, Android carries most of the market, but a meaningful share of customers are on iPhone. Building two separate apps doubles the work and means every feature has to be designed, built and tested twice. That is why our Android and iOS app development in Lahore is built cross-platform by default: one codebase, released to both stores together, with the same features on each.',
          },
          {
            type: 'p',
            text: 'Cross-platform does not mean an app that feels generic. Navigation, gestures, permissions and system dialogs follow each platform’s own conventions, and we test on real Android and iOS devices throughout the build rather than only in a simulator. Where an app genuinely needs native code for a specific device feature, we write that part natively and keep the rest shared.',
          },
        ],
      },
      {
        heading: 'Working with app developers in Lahore',
        blocks: [
          {
            type: 'p',
            text: 'Hiring app developers in Lahore gives you a team in your own time zone who understand how your customers pay, message and use their phones. For clients abroad, it means a team that schedules calls around your working day and keeps you updated in writing between them.',
          },
          {
            type: 'p',
            text: 'Whichever applies to you, the engagement is set up the same way:',
          },
          {
            type: 'ul',
            items: [
              'One point of contact for the whole project, not a different person every week.',
              'Milestone builds you can install on your own phone and use, so progress is something you can test rather than a status report.',
              'Developer accounts on the App Store and Google Play registered in your name, so you own the listings.',
              'The source code, backend and documentation handed over at the end, with nothing locked to us.',
            ],
          },
        ],
      },
      {
        heading: 'React Native or Flutter?',
        blocks: [
          {
            type: 'p',
            text: 'We build in both, and the right choice depends on the project rather than on preference. If you already have a React or Next.js web platform, React Native usually lets the app share logic and developers with it. If the design is highly custom and needs to look identical on every device, Flutter is often the cleaner fit. We make the recommendation during scoping and explain the trade-off in plain terms.',
          },
          {
            type: 'p-link',
            before: 'For the full comparison, read our guide to ',
            href: '/blog/react-native-vs-flutter',
            anchor: 'React Native vs Flutter',
            after: ', which covers performance, ecosystem and long-term maintenance.',
          },
        ],
      },
      // TODO(pricing): no approved PKR app price range exists. If one is signed
      // off, add it to this section. Do not estimate it.
      {
        heading: 'What decides the cost of an app',
        blocks: [
          {
            type: 'p',
            text: 'App cost is driven by a short list of things: how many screens and user roles there are, whether the app needs payments, maps, chat or offline support, whether a backend has to be built or one already exists, and how custom the design is. Two apps that sound similar in a sentence can be very different builds once those are written down, which is why we quote per project, as a fixed figure, after scoping.',
          },
          {
            type: 'p-link',
            before: 'Our guide to ',
            href: '/blog/mobile-app-development-cost-pakistan',
            anchor: 'mobile app development cost in Pakistan',
            after: ' explains each of these factors and how to compare quotes from different developers fairly.',
          },
        ],
      },
      {
        heading: 'What to prepare before you contact us',
        blocks: [
          {
            type: 'p',
            text: 'You do not need a full specification to start a conversation. A short note covering the points below is enough for us to come back with useful questions and, after scoping, a fixed quote and timeline:',
          },
          {
            type: 'ul',
            items: [
              'Who the app is for, and the one job it has to do for them.',
              'Whether you already have a website, a backend or an existing app it needs to work with.',
              'Any features you know are essential, such as payments, bookings, notifications or a login.',
              'Apps you like, and what specifically you like about them.',
              'When you need the first version live, and why that date matters.',
            ],
          },
        ],
      },
    ],
    caseStudies: {
      /** Same disclosure rule as AI automation — see the note there. */
      note: 'Our published case studies are web platforms. We have not published a mobile app case study yet, so these are the closest recent builds: same team, same product engineering behind the interface.',
      slugs: ['seven-guys', 'electronics-store'],
    },
    faqs: [
      {
        question: 'Should I build one cross-platform app or two native apps?',
        answer:
          'For most businesses a single cross-platform codebase is the better call: one team, one set of features to keep in sync, and both platforms released together. Separate native apps are worth the extra cost when the product depends heavily on platform-specific hardware or on the very latest operating-system features.',
      },
      {
        question: 'React Native or Flutter — which do you use?',
        answer:
          'We work in both and choose per project. React Native tends to win when there is already a React or Next.js codebase and shared logic, and when the team maintaining it knows JavaScript. Flutter tends to win when the interface is highly custom and needs to look identical on both platforms. We make the recommendation during scoping and explain the trade-off.',
      },
      {
        question: 'How much does it cost to build an app in Pakistan?',
        answer:
          'We quote per project instead of from a price list, because the range is wide. A focused single-purpose app and a multi-role app with payments and a custom backend are different builds. You receive a fixed written quote and a milestone timeline before any work starts.',
      },
      {
        question: 'Do you handle publishing to the App Store and Google Play?',
        answer:
          'Yes. Store listing assets, metadata and the submission itself are part of the engagement, and we stay on through the review process. Developer accounts are registered in your name so you own the listings.',
      },
      {
        question: 'Can you build the backend as well as the app?',
        answer:
          'Yes, and we prefer to. When the same team builds the API and the app, the data model is designed against the screens that consume it, which removes a whole category of integration problems later.',
      },
      {
        question: 'Do you build both Android and iOS apps in Lahore?',
        answer:
          'Yes. Our team in Lahore builds for both platforms from one cross-platform codebase, so Android and iOS ship together with the same features. Clients outside Lahore and outside Pakistan work with us remotely in the same way.',
      },
      {
        question: 'How long does it take to build a mobile app?',
        answer:
          'It depends on the scope of version one, so we commit to a timeline in the proposal rather than quoting a general figure. Projects are split into milestones, each ending in a build you can install and use, and store review time is planned into the schedule.',
      },
      {
        question: 'What happens after the app is launched?',
        answer:
          'There is a support window after go-live for anything that surfaces in real usage. Beyond that, ongoing releases and feature work are available on request. Apps need maintenance as the platforms themselves keep updating.',
      },
    ],
    related: ['web-development', 'software-development', 'ai-automation'],
    reading: ['mobile-app-development-cost-pakistan', 'react-native-vs-flutter'],
  },

  // ==========================================================================
  {
    slug: 'seo',
    metaTitle: 'SEO Services in Lahore, Pakistan | Avenix Studio',
    metaDescription:
      'SEO services from Avenix Studio, Lahore — technical SEO, on-page structure, local search and AEO, so your business is found by people already searching for it.',
    keywords: [
      'SEO services Lahore',
      'SEO services in Pakistan',
      'SEO agency Lahore',
      'technical SEO services',
      'local SEO Pakistan',
      'AEO and GEO optimisation',
    ],
    serviceType: [
      'Search Engine Optimization',
      'Technical SEO',
      'Local SEO',
      'Answer Engine Optimization',
    ],
    eyebrow: 'SEO',
    h1: 'SEO Services in Lahore & Pakistan',
    intro:
      'Get found by the people already searching for what you do. That means technical foundations, on-page structure, local search, and the answer-engine work that decides whether AI assistants can quote you.',
    lede: 'SEO is the work of making a website findable and understandable to search engines and, increasingly, to AI assistants. Avenix Studio provides technical SEO, on-page optimisation, local SEO and answer-engine optimisation from Lahore, Pakistan. We are engineers first, so technical fixes are implemented in the codebase rather than handed over as a list.',
    offerings: [
      {
        title: 'Technical SEO',
        description:
          'Crawlability, indexing, site architecture, canonicals, structured data and Core Web Vitals. These are the foundations everything else depends on.',
      },
      {
        title: 'On-page optimisation',
        description:
          'Titles, descriptions, heading structure and internal linking mapped to real search intent, page by page, with no duplicate or placeholder metadata left behind.',
      },
      {
        title: 'Local SEO',
        description:
          'The work that makes a business findable in its own city: consistent name, address and phone details, local business structured data, and pages tied to real locations.',
      },
      {
        title: 'AEO and GEO',
        description:
          'Structuring content so answer engines and AI assistants can quote it. Direct question-and-answer formatting, clean entity information, valid schema.',
      },
      {
        title: 'Content and keyword mapping',
        description:
          'Deciding which page targets which intent, so your pages compete with the market instead of with each other.',
      },
      {
        title: 'Measurement',
        description:
          'Search Console and analytics configured and read properly, so decisions come from your own data and not a generic dashboard.',
      },
    ],
    process: [
      {
        title: 'Audit',
        description:
          'A full technical and on-page audit against your live site and your own Search Console data. What is indexed, what is not, and what is ranking for nothing.',
      },
      {
        title: 'Map intent to pages',
        description:
          'Every target query is assigned to one page. Where no page deserves to rank for a query, that is a page to build, not a keyword to insert.',
      },
      {
        title: 'Fix the foundations',
        description:
          'Technical issues fixed in the codebase: metadata, structured data, internal links, performance. Not delivered as recommendations for someone else to action.',
      },
      {
        title: 'Build and structure content',
        description:
          'Pages written to answer the query directly, formatted so both a reader and an answer engine can extract the answer.',
      },
      {
        title: 'Measure and iterate',
        description:
          'We track impressions, positions and clicks in Search Console and adjust against what the data shows. Search work compounds; it is reviewed on a cycle, not declared finished.',
      },
    ],
    stack: [
      { label: 'Technical', items: ['Next.js', 'Structured Data', 'Core Web Vitals'] },
      { label: 'Measurement', items: ['Google Search Console', 'GA4', 'Microsoft Clarity'] },
      { label: 'Scope', items: ['Technical SEO', 'On-Page', 'Off-Page', 'AEO / GEO'] },
    ],
    caseStudies: {
      note: 'Builds where search visibility was part of the brief, not an afterthought.',
      slugs: ['smile-heaven-dental', 'voila-luxury-skincare'],
    },
    faqs: [
      {
        question: 'How long does SEO take to show results?',
        answer:
          'Technical fixes can be reflected within weeks, because they change how a site is crawled and indexed. Competitive rankings take longer and depend on the market, the site’s existing authority and how much content work is needed. Nobody can honestly guarantee a position or a date, and we do not.',
      },
      {
        question: 'What is the difference between SEO, AEO and GEO?',
        answer:
          'SEO optimises for ranking in a list of search results. AEO, answer engine optimisation, structures content so an engine can lift a direct answer out of it, for featured snippets and voice results. GEO, generative engine optimisation, aims at being cited by AI assistants such as ChatGPT and Google AI Overviews. They overlap heavily: clean structure, valid schema and directly answered questions serve all three.',
      },
      {
        question: 'Can you guarantee a number one ranking?',
        answer:
          'No, and any agency that does is describing something it cannot control. Rankings are decided by search engines against competitors who are also working. What we commit to is the work itself: the technical foundations, the page structure, the content and the measurement, reported honestly against your own Search Console data.',
      },
      {
        question: 'What is local SEO and does my business need it?',
        answer:
          'Local SEO is the work that makes a business findable in searches tied to a place: "near me" queries, city-name queries and map results. It matters if you serve customers in a specific city or region. The core of it is a verified Google Business Profile, consistent name, address and phone details everywhere they appear, and local business structured data on your site.',
      },
      {
        question: 'Do I need to rebuild my website to do SEO properly?',
        answer:
          'Usually not. Most sites can be fixed in place, and we start with an audit that says plainly what can be repaired and what cannot. A rebuild is only worth recommending when the platform itself blocks the fundamentals, for example if pages cannot be server-rendered or metadata cannot be set per page.',
      },
      {
        question: 'Do you do the technical work or only advise?',
        answer:
          'We implement. The studio builds software, so technical SEO findings are fixed in the codebase as part of the engagement, not written into a report and handed to someone else. Where a site is on a platform we do not control, we supply exact, actionable changes.',
      },
    ],
    related: ['web-development', 'software-development', 'ai-automation'],
    reading: [
      'local-seo-for-pakistani-businesses',
      'impressions-but-no-clicks',
      'why-your-business-website-needs-to-be-fast',
    ],
  },

  // ==========================================================================
  // Meta Ads. No published case study and no blog post on this service yet, so
  // `caseStudies.slugs` and `reading` are empty — ServiceDetail hides both
  // blocks rather than borrowing unrelated work. No spend figures, ROAS or
  // lead counts are stated anywhere below.
  // `sections` is optional long-form copy rendered by ServiceDetail only for
  // entries that define it; this is currently the only one that does.
  {
    slug: 'meta-ads',
    metaTitle: 'Meta Ads Agency in Lahore | Avenix Studio',
    metaDescription:
      'Facebook and Instagram ad campaigns from Avenix Studio, Lahore. Targeting, creative testing and conversion tracking set up to bring in leads and sales.',
    keywords: [
      'Meta ads agency Lahore',
      'Facebook ads agency Pakistan',
      'Instagram ads services',
      'Facebook advertising Lahore',
      'social media advertising Pakistan',
      'lead generation ads',
    ],
    serviceType: [
      'Meta Ads Management',
      'Facebook Advertising',
      'Instagram Advertising',
      'Social Media Advertising',
    ],
    eyebrow: 'Meta Ads',
    h1: 'Meta Ads Agency in Lahore',
    intro:
      'Facebook and Instagram campaigns built to bring in leads and sales, not just reach. Targeting, creative, landing pages and tracking handled by one team.',
    lede: 'Meta ads are paid campaigns run on Facebook and Instagram through Meta Ads Manager. Avenix Studio plans, builds and manages these campaigns for businesses in Pakistan and internationally from Lahore. Because we also build websites, the tracking and the landing pages are set up properly, so every campaign is judged on the leads and sales it brings in.',
    offerings: [
      {
        title: 'Campaign strategy',
        description:
          'Objective, audience, budget split and offer decided before anything is launched, based on what the business actually needs: leads, sales or messages.',
      },
      {
        title: 'Audience targeting',
        description:
          'Interest, location and lookalike audiences, plus retargeting of people who already visited your site or engaged with your pages.',
      },
      {
        title: 'Ad creative and testing',
        description:
          'Image, video and carousel ads written and tested against each other, so budget moves towards what performs rather than what was guessed.',
      },
      {
        title: 'Lead generation campaigns',
        description:
          'Instant forms, WhatsApp and Messenger click-to-chat, or traffic to a landing page, chosen by how your team actually follows up on enquiries.',
      },
      {
        title: 'Tracking and conversions',
        description:
          'Meta Pixel and Conversions API set up correctly, so the platform optimises for real leads and sales instead of clicks.',
      },
      {
        title: 'Landing pages',
        description:
          'Fast, focused pages built for the campaign when your existing site is not the right destination for paid traffic.',
      },
    ],
    process: [
      {
        title: 'Audit and goals',
        description:
          'We review any existing ad account, pixel and landing pages, then agree what a result means for your business and what it is worth.',
      },
      {
        title: 'Tracking first',
        description:
          'Pixel, conversion events and analytics are fixed before spend starts. Without them there is no honest way to judge a campaign.',
      },
      {
        title: 'Build and launch',
        description:
          'Campaigns, audiences and creative built in Ads Manager and launched with a defined testing plan, not a single ad left to run.',
      },
      {
        title: 'Optimise',
        description:
          'Weak ads and audiences are cut, budget shifts to what is working, and new creative is tested on a regular cycle.',
      },
      {
        title: 'Report',
        description:
          'Plain reporting on spend, leads, cost per lead and sales where they can be tracked, read from your own ad account.',
      },
    ],
    stack: [
      { label: 'Platforms', items: ['Facebook Ads', 'Instagram Ads', 'Meta Ads Manager'] },
      { label: 'Tracking', items: ['Meta Pixel', 'Conversions API', 'GA4'] },
      { label: 'Scope', items: ['Lead Campaigns', 'Retargeting', 'Landing Pages', 'Analytics'] },
    ],
    sections: [
      {
        heading: 'What a Meta ads campaign includes',
        blocks: [
          {
            type: 'p',
            text: 'A Meta ads campaign is more than an ad and a budget. Each one we run is built from the same parts, and leaving any of them out is usually why a campaign that looked fine in Ads Manager brought in nothing useful.',
          },
          {
            type: 'ul',
            items: [
              'A single objective. Meta asks you to choose what the campaign is for, such as leads, sales, traffic or engagement, and it optimises delivery towards exactly that. We choose it based on what your business needs, not on what produces the cheapest clicks.',
              'An offer worth responding to. A free consultation, a seasonal package, a clear price you already publish, or a reason to message today. Targeting cannot rescue an offer nobody wants.',
              'Audiences. A mix of broad targeting, interest and location audiences, lookalikes based on your existing customers, and retargeting of people who already visited your site or engaged with your pages.',
              'Placements. Facebook and Instagram feeds, Stories and Reels each need creative shaped for them. We decide which to use rather than leaving every placement on by default.',
              'A destination. An instant form, a WhatsApp or Messenger chat, or a landing page, chosen by how your team actually follows up.',
              'Tracking, so the platform learns from real results instead of clicks.',
              'A testing plan, so budget moves towards what works on a schedule rather than on a hunch.',
            ],
          },
        ],
      },
      // TODO(pricing): `policy.quotePricesAllowed` is false, so this section
      // states no PKR figures for ad spend or management fees. If an indicative
      // starting test budget or fee is approved, add it here. Do not estimate it.
      {
        heading: 'How Meta ads budgets work for Pakistani businesses',
        blocks: [
          {
            type: 'p',
            text: 'There are two separate costs. Ad spend is paid directly to Meta from your own ad account, using a payment method attached to it. Our management fee is quoted separately and fixed in writing before work starts. Keeping the two apart means you always see exactly what Meta charged and what you paid us.',
          },
          {
            type: 'ul',
            items: [
              'Daily or lifetime budgets. A daily budget spends roughly the same amount each day. A lifetime budget spreads a fixed total across a set period, which suits a sale, an event or a Ramadan or Eid campaign with a clear end date.',
              'A test budget first. We start with a modest budget across a few audiences and ads, read the results, and only then scale what is working. Spending heavily before you know what works is how budgets disappear.',
              'Payment and currency. Ad spend is usually paid by debit or credit card enabled for international payments. The ad account’s currency is set when the account is created and is hard to change later, so it should be chosen deliberately.',
              'Seasonality. Competition for attention rises around Ramadan, Eid, 11.11, Black Friday sales and wedding season, and costs can rise with it. We plan budgets around the dates that matter to your business.',
              'What a result is worth. The right budget depends on what a lead or a sale is worth to you, not on a standard figure. We agree that value before anything launches, so every report can be judged against it.',
            ],
          },
        ],
      },
      {
        heading: 'Ad creative that earns attention',
        blocks: [
          {
            type: 'p',
            text: 'On Facebook and Instagram, the creative does most of the targeting. People scroll past anything that looks like an advert, so the first second of a video or the first glance at an image decides whether the rest of the ad is seen at all.',
          },
          {
            type: 'ul',
            items: [
              'Real photos and short videos of your premises, team, products and work, which usually outperform polished stock imagery.',
              'Vertical formats for Stories and Reels, and square or portrait formats for feeds.',
              'Copy in the language your customers use, whether that is English, Urdu or Roman Urdu, tested rather than assumed.',
              'Several versions tested against each other, changing one thing at a time, so we learn what made the difference.',
              'Regular refreshes. Even a strong ad wears out once the same people have seen it many times.',
            ],
          },
        ],
      },
      {
        heading: 'Tracking with the Meta Pixel and Conversions API',
        blocks: [
          {
            type: 'p',
            text: 'Tracking is what lets Meta find more people like the ones who actually became customers. Without it, the platform optimises for whoever clicks most easily, which is rarely who you want.',
          },
          {
            type: 'ul',
            items: [
              'Meta Pixel. A piece of code on your website that reports actions such as a form submission, a WhatsApp tap or a purchase back to your ad account.',
              'Conversions API. Sends the same events from your server rather than the browser, so results are still recorded when browsers or ad blockers stop the Pixel.',
              'Events Manager checks. We confirm every event fires once, with the right details, and that the Pixel and Conversions API are not double-counting the same action.',
              'Domain verification and event setup in Business Manager, so your website is properly connected to your ad account.',
              'GA4 alongside Meta, so you can compare what Meta reports with what your own analytics records.',
            ],
          },
          {
            type: 'p-link',
            before: 'Meta documents how the Pixel, the Conversions API and Events Manager work in its official ',
            href: 'https://www.facebook.com/business/help',
            anchor: 'Meta Business Help Center',
            after: ', which is worth bookmarking if you manage any part of your account yourself.',
          },
        ],
      },
      {
        heading: 'Where your ads should send people',
        blocks: [
          {
            type: 'p',
            text: 'The best ad in the world fails if the next step is confusing or slow. For many Pakistani businesses, the most effective destination is a WhatsApp chat, because that is where customers already prefer to talk. For others, a focused landing page gives better tracking and a clearer offer.',
          },
          {
            type: 'p-link',
            before: 'If your enquiries already arrive on WhatsApp, read our guide to ',
            href: '/blog/whatsapp-first-lead-capture-for-local-business',
            anchor: 'WhatsApp lead generation for small business',
            after: ' before launching click-to-WhatsApp campaigns. Replying quickly matters as much as the ad itself.',
          },
          {
            type: 'p-link',
            before: 'If the ad sends people to your website, page speed decides how much of the click you keep. Our post on ',
            href: '/blog/why-your-business-website-needs-to-be-fast',
            anchor: 'why website speed is important for business',
            after: ' explains why a slow landing page wastes ad spend before anyone sees your offer.',
          },
        ],
      },
      {
        heading: 'Reporting you can actually read',
        blocks: [
          {
            type: 'p',
            text: 'Reports should answer one question: is this campaign making the business money? We report on the numbers that answer it and leave out the ones that only look impressive.',
          },
          {
            type: 'ul',
            items: [
              'Spend, leads or messages, and cost per result, read directly from your own ad account.',
              'Sales, where they can be tracked through your website, your CRM or a simple shared sheet your team updates.',
              'Which audiences and ads are working, which were cut, and why.',
              'What we will test next, so every report ends with a plan rather than a summary.',
              'Lead quality notes from your team, because a cheap lead that never answers the phone is not cheap.',
            ],
          },
        ],
      },
      {
        heading: 'Why work with a Meta ads agency in Lahore',
        blocks: [
          {
            type: 'p',
            text: 'We run campaigns from Lahore for businesses across Pakistan and abroad. Being local means we understand how customers here search, message and decide, which festivals and holidays shift demand, and how a WhatsApp-first sales process actually runs. Because we also build websites, the landing pages, tracking and ads are set up by one team, so nothing is lost between the agency and the developer.',
          },
        ],
      },
    ],
    caseStudies: {
      note: '',
      slugs: [],
    },
    faqs: [
      {
        question: 'How much should I spend on Facebook and Instagram ads?',
        answer:
          'It depends on your market, your offer and what a lead or sale is worth to you. We agree a test budget first, read the results from your own ad account, and scale only what is working. Ad spend is paid to Meta directly from your account; our management is quoted separately and fixed before work starts.',
      },
      {
        question: 'How soon will Meta ads bring results?',
        answer:
          'Campaigns start delivering as soon as they are approved, but the first weeks are a learning and testing period while Meta finds the right audience and weak ads are cut. Nobody can honestly guarantee a number of leads or sales, and we do not.',
      },
      {
        question: 'Do I need a website to run Meta ads?',
        answer:
          'Not always. Lead forms and WhatsApp or Messenger campaigns work without one. A fast landing page usually gives better control and better tracking, and we can build one if you need it.',
      },
      {
        question: 'Who owns the ad account?',
        answer:
          'You do. Campaigns run in your own Business Manager and ad account, with us added as a partner, so the data, audiences and pixel history stay with your business.',
      },
      {
        question: 'What is the difference between Meta ads and boosting a post?',
        answer:
          'Boosting is a simplified option inside Facebook or Instagram with limited targeting and objectives. Campaigns built in Ads Manager give full control over audiences, placements, objectives, testing and conversion tracking, which is what lead and sales campaigns need.',
      },
    ],
    related: ['seo', 'web-development', 'ai-automation'],
    reading: [],
  },
];

/** Safe lookup by slug. */
export function getServicePage(slug) {
  return servicePages.find((s) => s.slug === slug);
}

/** All service route paths — consumed by app/sitemap.js so the two cannot drift. */
export function getServicePagePaths() {
  return servicePages.map((s) => `/services/${s.slug}`);
}

/** Hub-card shape for /services and the homepage link row. */
export function getServiceSummaries() {
  return servicePages.map((s) => ({
    slug: s.slug,
    href: `/services/${s.slug}`,
    title: s.h1,
    eyebrow: s.eyebrow,
    intro: s.intro,
  }));
}
