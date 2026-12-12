import React from 'react';
import { LegalPageLayout, LegalSection } from './LegalPageLayout';

interface TermsAndConditionsPageProps {
  onNavigateHome: (sectionId?: string) => void;
  onOpenPrivacyPolicy: () => void;
  onOpenContact: (service?: string) => void;
}

export const TermsAndConditionsPage: React.FC<TermsAndConditionsPageProps> = ({
  onNavigateHome,
  onOpenPrivacyPolicy,
  onOpenContact,
}) => {
  const sections: LegalSection[] = [
    {
      id: 'acceptance',
      number: '01',
      title: 'Acceptance of Terms',
      content: (
        <>
          <p>
            By accessing or using the Bloody Developer website (
            <span className="text-white font-mono text-[13px]">https://bloodydevelopers.vercel.app</span>), evaluating our software demos, or engaging Bloody Developer (&ldquo;we,&rdquo; &ldquo;our,&rdquo; or &ldquo;us&rdquo;) for software licensing, custom engineering, or digital marketing services, you agree to be bound by these Terms &amp; Conditions.
          </p>
          <p>
            If you are entering into these terms on behalf of a company, educational institution, or other legal entity, you represent that you have authority to bind that entity. If you do not agree with any part of these terms, please discontinue use of our website and services.
          </p>
        </>
      ),
    },
    {
      id: 'services-scope',
      number: '02',
      title: 'Scope of Software Products & Services',
      content: (
        <>
          <p>Bloody Developer provides:</p>
          <ul className="list-disc pl-5 space-y-1.5 text-[#c4ccd7]">
            <li>
              <strong className="text-white">Ready-to-Deploy Software Suites:</strong> Including Employee Attendance Management, Café Management POS, Task &amp; Project Management, School Management ERP, Single-Vendor E-Commerce, Multi-Vendor Marketplace, and Integrated CRM &amp; ERP systems.
            </li>
            <li>
              <strong className="text-white">Custom Software Engineering:</strong> Bespoke web applications, Android/iOS mobile applications, custom CRM/ERP architectures, API integrations, and cloud infrastructure setup.
            </li>
            <li>
              <strong className="text-white">Digital Marketing &amp; Growth Services:</strong> Performance advertising (Meta Ads, Google Ads, LinkedIn B2B), Search Engine Optimization (SEO), Social Media Marketing (SMM), and Conversion Rate Optimization (CRO).
            </li>
          </ul>
          <p>
            Specific deliverables, timelines, technical specifications, and pricing for any paid engagement are governed by an executed Statement of Work (SOW), formal quotation, or Master Service Agreement (MSA). In the event of conflict, the signed SOW or MSA supersedes these general website terms.
          </p>
        </>
      ),
    },
    {
      id: 'proposals-payments',
      number: '03',
      title: 'Proposals, Milestone Billing & Payments',
      content: (
        <>
          <p>
            Website pricing references, timelines, and budget selectors in our inquiry form are indicative estimates. Final project fees are confirmed in writing following technical discovery.
          </p>
          <ul className="list-disc pl-5 space-y-1.5 text-[#c4ccd7]">
            <li>
              <strong className="text-white">Milestone Structure:</strong> Custom engineering engagements are typically billed in milestones—an initial Discovery &amp; Architecture deposit (typically 25%–30%), intermediate build milestones (40%–50%), and final staging, deployment, and handover (20%–25%).
            </li>
            <li>
              <strong className="text-white">Retainers &amp; Subscriptions:</strong> Ongoing SLA maintenance, cloud hosting management, and digital marketing retainers are billed on an agreed monthly or annual cycle. Ad spend budgets paid directly to platforms (Meta, Google, LinkedIn) remain the client&rsquo;s responsibility unless explicitly stated otherwise.
            </li>
            <li>
              <strong className="text-white">Delayed Payments:</strong> Overdue milestone invoices may pause active sprint delivery, staging access, or deployment handovers until accounts are settled.
            </li>
          </ul>
        </>
      ),
    },
    {
      id: 'ip-ownership',
      number: '04',
      title: 'Intellectual Property & Source Code Ownership',
      content: (
        <>
          <p>Intellectual property rights depend on the nature of your engagement:</p>
          <ul className="list-disc pl-5 space-y-1.5 text-[#c4ccd7]">
            <li>
              <strong className="text-white">Custom Software Development:</strong> Upon full settlement of all applicable milestone invoices, 100% of the intellectual property rights and bespoke source code created specifically for your project transfer to you, with zero vendor lock-in.
            </li>
            <li>
              <strong className="text-white">Ready-Made Software Suites &amp; Core Frameworks:</strong> Pre-built product platforms, modular libraries, UI templates, and proprietary boilerplates remain the intellectual property of Bloody Developer (or respective open-source licensors) and are licensed to you under the agreed commercial deployment or white-label license.
            </li>
            <li>
              <strong className="text-white">Website Content:</strong> All branding, copy, graphics, product mockups, and code published on{' '}
              <span className="text-white font-mono text-[13px]">bloodydevelopers.vercel.app</span> are owned by Bloody Developer and may not be scraped, redistributed, or resold without prior written consent.
            </li>
          </ul>
        </>
      ),
    },
    {
      id: 'client-responsibilities',
      number: '05',
      title: 'Client Responsibilities & Third-Party Dependencies',
      content: (
        <>
          <p>Timely project delivery depends on active collaboration. Clients agree to:</p>
          <ul className="list-disc pl-5 space-y-1.5 text-[#c4ccd7]">
            <li>Provide accurate business workflows, brand assets, domain/cloud access, and timely feedback during weekly sprint reviews.</li>
            <li>Ensure that any content, datasets, biometric hardware records, or customer lists supplied to us comply with applicable privacy and copyright laws.</li>
            <li>Maintain active third-party accounts (such as cloud providers, SMS/email gateways, or payment processors) required for production operation. Bloody Developer is not liable for outages or policy changes introduced by external third-party APIs or ad platforms.</li>
          </ul>
        </>
      ),
    },
    {
      id: 'warranty-support',
      number: '06',
      title: 'Warranties, Support & SLA Maintenance',
      content: (
        <>
          <p>
            Custom software deployments generally include a post-launch warranty period (30 to 60 days as specified in your proposal) covering reproducible defects against the agreed scope. Feature additions, third-party API changes, or client-side code modifications outside the original specification are handled as separate change requests or under an SLA maintenance retainer.
          </p>
          <p>
            Except as expressly provided in a signed agreement, our website and informational previews are provided on an &ldquo;as is&rdquo; and &ldquo;as available&rdquo; basis without implied warranties of uninterrupted availability or fitness for an undisclosed purpose.
          </p>
        </>
      ),
    },
    {
      id: 'acceptable-use',
      number: '07',
      title: 'Acceptable Use & Prohibited Conduct',
      content: (
        <>
          <p>When using our website, demo environments, or software products, you agree not to:</p>
          <ul className="list-disc pl-5 space-y-1.5 text-[#c4ccd7]">
            <li>Attempt unauthorized access, vulnerability scanning, DDoS attacks, or reverse engineering against our hosted infrastructure or demo instances.</li>
            <li>Use our software platforms for unlawful, fraudulent, defamatory, or spam activities.</li>
            <li>Misrepresent affiliation with Bloody Developer or resell licensed software modules outside the scope of your commercial license.</li>
          </ul>
        </>
      ),
    },
    {
      id: 'liability-termination',
      number: '08',
      title: 'Limitation of Liability & Termination',
      content: (
        <>
          <p>
            To the maximum extent permitted by applicable law, Bloody Developer shall not be liable for any indirect, incidental, consequential, or punitive damages—including loss of revenue, profits, goodwill, or data—arising out of your use of our website or services. In any paid engagement, our aggregate liability shall not exceed the total fees actually paid by you to Bloody Developer for the specific service giving rise to the claim during the preceding three (3) months.
          </p>
          <p>
            Either party may terminate an active engagement in accordance with the notice and milestone settlement provisions in the governing SOW or MSA. Upon termination, completed work paid for up to the termination date will be delivered in accordance with those terms, and confidentiality obligations survive termination.
          </p>
        </>
      ),
    },
    {
      id: 'governing-law',
      number: '09',
      title: 'Governing Law, Jurisdiction & Updates',
      content: (
        <>
          <p>
            These Terms &amp; Conditions are governed by and construed in accordance with the laws of India. Any disputes arising from these terms or use of our website shall be subject to the exclusive jurisdiction of the competent courts in Rourkela, Odisha, India, after good-faith efforts to resolve the matter amicably.
          </p>
          <p>
            We reserve the right to update these Terms &amp; Conditions at any time. Continued use of our website after revisions are published constitutes acceptance of the updated terms.
          </p>
        </>
      ),
    },
    {
      id: 'contact',
      number: '10',
      title: 'Contact Information',
      content: (
        <>
          <p>For questions regarding these Terms &amp; Conditions, licensing, or master agreements, please contact:</p>
          <div className="p-4 rounded-xl bg-white/4 border border-white/10 space-y-1.5 text-[13.5px]">
            <p className="text-white font-bold">Bloody Developer</p>
            <p>Headquarters: Rourkela, Odisha, India</p>
            <p>
              Email:{' '}
              <a href="mailto:bloodydevelopers@gmail.com" className="text-[#ff2638] hover:underline">
                bloodydevelopers@gmail.com
              </a>
            </p>
            <p>WhatsApp / Phone: +91 8917323361 | +91 7684047069</p>
          </div>
        </>
      ),
    },
  ];

  return (
    <LegalPageLayout
      badgeLabel="TERMS OF ENGAGEMENT & USE"
      title="Terms &"
      highlightedTitle="Conditions"
      subtitle="Governing terms for accessing the Bloody Developer platform, licensing our software products, and engaging our team for custom engineering or digital growth."
      lastUpdated="December 12, 2026"
      canonicalPath="/terms-and-conditions"
      documentTitle="Terms & Conditions — Bloody Developer"
      metaDescription="Review Bloody Developer's Terms & Conditions covering software licensing, custom development IP ownership, milestone billing, warranties, liability, and governing law."
      sections={sections}
      siblingPage={{
        label: 'Privacy Policy',
        href: '/privacy-policy',
        description:
          'Learn how Bloody Developer collects, processes, protects, and retains inquiry and project data.',
        onNavigate: onOpenPrivacyPolicy,
      }}
      onNavigateHome={onNavigateHome}
      onOpenContact={onOpenContact}
      icon="terms"
    />
  );
};
