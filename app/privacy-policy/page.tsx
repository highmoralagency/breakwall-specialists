import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'Privacy Policy | Breakwall Specialist Inc.',
  description:
    'How Breakwall Specialist Inc. collects, uses, discloses and protects personal information under PIPEDA.',
}

const EMAIL = 'breakwallspecialist@hotmail.com'

type Block = string | { list: string[] }

const sections: { title: string; body: Block[] }[] = [
  {
    title: 'Introduction',
    body: [
      'Breakwall Specialist Inc. ("Breakwall Specialist", "we", "us" or "our") is an Ontario business providing waterfront construction, breakwall and shoreline protection services. We respect your privacy and are committed to protecting the personal information that our customers, prospective customers, website visitors, suppliers and other individuals share with us.',
      'This Privacy Policy explains how we collect, use, disclose, store and protect personal information in the course of our commercial activities, in accordance with the Personal Information Protection and Electronic Documents Act (PIPEDA) and any other privacy laws that apply to us, as amended or replaced from time to time. By contacting us, using our website, or engaging our services, you agree to the practices described in this policy.',
    ],
  },
  {
    title: 'Accountability',
    body: [
      'Breakwall Specialist is responsible for the personal information under its control. We have designated a Privacy Officer who is accountable for our compliance with this policy and with applicable privacy laws:',
      'Privacy Officer: Sean Vandelinder, Owner',
      `Email: ${EMAIL}`,
    ],
  },
  {
    title: 'What Personal Information We Collect',
    body: [
      '"Personal information" means information about an identifiable individual. Depending on how you interact with us, we may collect:',
      {
        list: [
          'Contact information, such as your name, mailing address, property or project address, email address and telephone number.',
          'Project and property information, such as site details, photographs, measurements, drawings, permits and other details needed to quote on and complete the work.',
          'Transaction and billing information, such as quotes, invoices, payment records and payment method details (we do not store full payment card numbers).',
          'Communications, such as emails, messages, inquiry form submissions and notes from phone calls or site visits.',
          'Website information, such as IP address, browser type, device information and pages visited, collected through cookies and similar technologies.',
          'Information about suppliers, subcontractors and job applicants, such as business contact details, qualifications and information needed to engage or pay them.',
        ],
      },
    ],
  },
  {
    title: 'How We Collect Personal Information',
    body: [
      'We collect personal information directly from you whenever possible, for example when you request a quote, fill out a form on our website, email or call us, sign a contract, or make a payment. We may also collect information from public sources (such as municipal or property records) or from third parties you have authorized, such as a contractor, property manager or referral source.',
    ],
  },
  {
    title: 'How We Use Personal Information',
    body: [
      'We use personal information only for purposes that a reasonable person would consider appropriate in the circumstances, including to:',
      {
        list: [
          'respond to inquiries and provide estimates and quotes;',
          'plan, schedule, perform and follow up on our services;',
          'obtain permits, approvals and inspections required for a project;',
          'invoice, process payments and maintain financial records;',
          'communicate with you about your project, our services and any warranty matters;',
          'manage our relationships with suppliers and subcontractors;',
          'operate, maintain and improve our website and services;',
          'meet our legal, regulatory, insurance, tax and accounting obligations; and',
          'protect our rights, property and safety, and those of our customers and others.',
        ],
      },
      'If we wish to use your personal information for a new purpose, we will identify that purpose and, where required, obtain your consent before doing so.',
    ],
  },
  {
    title: 'Consent',
    body: [
      'We collect, use and disclose personal information with your knowledge and consent, except where otherwise permitted or required by law. Consent may be express (for example, when you sign a contract or check a box on a form) or implied (for example, when you voluntarily provide your contact information so that we can respond to your inquiry).',
      `You may withdraw your consent at any time, subject to legal or contractual restrictions and reasonable notice, by contacting our Privacy Officer at ${EMAIL}. Withdrawing consent may limit our ability to provide some or all of our services, and we will explain the likely consequences to you.`,
    ],
  },
  {
    title: 'Disclosure of Personal Information',
    body: [
      'We do not sell, rent or trade your personal information. We may share personal information only in the following circumstances:',
      {
        list: [
          'With service providers who help us operate our business, such as accountants, payment processors, IT, email and website hosting providers, and insurers. These providers may use the information only to perform services on our behalf and must protect it.',
          'With subcontractors, suppliers, engineers or surveyors who require it to complete work on your project.',
          'With municipalities, conservation authorities and other government bodies, where needed to obtain permits, approvals or inspections for your project.',
          'Where required or permitted by law, such as in response to a court order, subpoena or lawful request from a government authority.',
          'In connection with the sale, merger or transfer of all or part of our business, provided the receiving party agrees to protect the information in accordance with this policy.',
          'With your consent, or at your direction.',
        ],
      },
    ],
  },
  {
    title: 'Website, Cookies and Analytics',
    body: [
      'Our website may use cookies and similar technologies to make the site work properly, remember your preferences and understand how visitors use the site. We may use third-party analytics tools that collect information such as pages visited and time spent on the site. This information is generally collected in aggregate form and is not used to identify you personally.',
      'You can set your browser to refuse or delete cookies. If you do, some parts of our website may not function as intended. Information you submit through a contact or quote form on our website is used only to respond to your request and for the purposes described in this policy.',
    ],
  },
  {
    title: 'Electronic Communications',
    body: [
      `We send commercial electronic messages only in accordance with Canada's Anti-Spam Legislation (CASL). Where we send promotional emails, you may unsubscribe at any time using the link provided or by emailing ${EMAIL}. We may still send you messages directly related to services you have requested, such as quotes, scheduling notices and invoices.`,
    ],
  },
  {
    title: 'Safeguarding Personal Information',
    body: [
      'We protect personal information with security safeguards appropriate to its sensitivity, including:',
      {
        list: [
          'physical measures, such as locked storage for paper records;',
          'organizational measures, such as limiting access to staff who need the information to do their jobs; and',
          'technological measures, such as password protection, secure devices and reputable service providers.',
        ],
      },
      'While we take reasonable steps to protect your information, no method of storage or transmission over the internet is completely secure. Some of our service providers (for example, email, cloud storage or website hosting providers) may store or process information outside of Ontario or Canada, including in the United States. In those cases, the information is subject to the laws of that jurisdiction and may be accessible to its courts, law enforcement and national security authorities.',
    ],
  },
  {
    title: 'Retention of Personal Information',
    body: [
      'We keep personal information only as long as necessary to fulfil the purposes for which it was collected. Records are kept for a minimum of three (3) years, or longer where required by law (for example, tax, accounting, warranty or insurance requirements) or where needed to resolve a dispute or legal claim. When personal information is no longer required, we securely destroy, erase or anonymize it.',
    ],
  },
  {
    title: 'Accuracy',
    body: [
      'We make reasonable efforts to keep personal information accurate, complete and up to date for the purposes for which it is used. Please let us know if any of your information changes or if you believe the information we hold about you is incorrect.',
    ],
  },
  {
    title: 'Your Rights: Access and Correction',
    body: [
      `You have the right to request access to the personal information we hold about you, to ask how it has been used and disclosed, and to request corrections. To make a request, contact our Privacy Officer in writing at ${EMAIL}. We may need to verify your identity before responding.`,
      'We will respond within thirty (30) days, or notify you if we need more time as permitted by law. Access is generally provided at no cost; if a fee applies, we will tell you in advance. In some cases we may be unable to provide access, for example where the information would reveal personal information about another person, is subject to legal privilege, or cannot be disclosed for legal reasons. If we refuse a request, we will explain why in writing.',
    ],
  },
  {
    title: 'Privacy Breaches',
    body: [
      'If a breach of security safeguards involving your personal information creates a real risk of significant harm to you, we will notify you and report the breach to the Office of the Privacy Commissioner of Canada as required by law, and we will keep a record of all such breaches.',
    ],
  },
  {
    title: 'Children',
    body: [
      'Our services are intended for adults. We do not knowingly collect personal information from children under the age of 18. If you believe a child has provided us with personal information, please contact us and we will delete it.',
    ],
  },
  {
    title: 'Third-Party Links',
    body: [
      'Our website or communications may contain links to third-party websites, such as social media platforms. We are not responsible for the privacy practices of those websites, and we encourage you to review their privacy policies.',
    ],
  },
  {
    title: 'Changes to This Policy',
    body: [
      'We may update this Privacy Policy from time to time to reflect changes in our practices or in the law. The updated policy will be posted on our website or made available on request, with a revised effective date. Your continued use of our website or services after an update means you accept the revised policy.',
    ],
  },
]

export default function PrivacyPolicyPage() {
  return (
    <main className="min-h-screen bg-background text-foreground">
      <header className="bg-navy-deep px-6 py-12 text-navy-foreground md:px-[6vw] md:py-16">
        <div className="mx-auto flex max-w-3xl flex-col gap-3">
          <p className="text-xs font-semibold uppercase tracking-[0.25em] text-accent">
            Breakwall Specialist Inc.
          </p>
          <h1 className="font-display text-5xl uppercase leading-none md:text-6xl">
            Privacy Policy
          </h1>
          <p className="text-sm text-navy-muted">Effective Date: December 1, 2026</p>
        </div>
      </header>

      <article className="mx-auto flex max-w-3xl flex-col gap-10 px-6 py-12 md:py-16">
        {sections.map((section, index) => (
          <section key={section.title} className="flex flex-col gap-4">
            <h2 className="font-display text-2xl uppercase tracking-wide text-pretty md:text-3xl">
              <span className="text-accent">{index + 1}.</span> {section.title}
            </h2>
            {section.body.map((block, i) =>
              typeof block === 'string' ? (
                <p key={i} className="leading-relaxed text-muted-foreground">
                  {block}
                </p>
              ) : (
                <ul key={i} className="flex list-disc flex-col gap-2 pl-5 leading-relaxed text-muted-foreground marker:text-accent">
                  {block.list.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              ),
            )}
          </section>
        ))}

        <section className="flex flex-col gap-4">
          <h2 className="font-display text-2xl uppercase tracking-wide md:text-3xl">
            <span className="text-accent">{sections.length + 1}.</span> Contact Us and Complaints
          </h2>
          <p className="leading-relaxed text-muted-foreground">
            If you have any questions, concerns or complaints about this Privacy Policy or how we
            handle your personal information, please contact our Privacy Officer:
          </p>
          <address className="flex flex-col gap-1 rounded-md border border-border bg-muted p-5 not-italic leading-relaxed">
            <strong>Breakwall Specialist Inc.</strong>
            <span className="text-muted-foreground">
              Attention: Sean Vandelinder, Owner and Privacy Officer
            </span>
            <a href={`mailto:${EMAIL}`} className="break-all text-accent underline underline-offset-4">
              {EMAIL}
            </a>
          </address>
          <p className="leading-relaxed text-muted-foreground">
            We will investigate all complaints and respond promptly. If you are not satisfied with
            our response, you may contact the Office of the Privacy Commissioner of Canada (or any
            successor federal privacy regulator):
          </p>
          <address className="flex flex-col gap-1 rounded-md border border-border bg-muted p-5 not-italic leading-relaxed">
            <strong>Office of the Privacy Commissioner of Canada</strong>
            <a
              href="https://www.priv.gc.ca"
              target="_blank"
              rel="noopener noreferrer"
              className="text-accent underline underline-offset-4"
            >
              www.priv.gc.ca
            </a>
            <a href="tel:+18002821376" className="text-muted-foreground">
              Toll-free: 1-800-282-1376
            </a>
          </address>
        </section>
      </article>

      <footer className="bg-navy-deep px-6 py-6 text-center text-xs text-navy-muted">
        {'\u00A9'} {new Date().getFullYear()} Breakwall Specialist Inc. All rights reserved.
      </footer>
    </main>
  )
}
