import React from 'react';
import { LegalPageLayout, LegalSection } from './LegalPageLayout';

interface PrivacyPolicyPageProps {
  onNavigateHome: (sectionId?: string) => void;
  onOpenTerms: () => void;
  onOpenContact: (service?: string) => void;
}

export const PrivacyPolicyPage: React.FC<PrivacyPolicyPageProps> = ({
  onNavigateHome,
  onOpenTerms,
  onOpenContact,
}) => {
  const sections: LegalSection[] = [
    {
      id: 'overview',
      number: '01',
      title: 'Overview & Commitment to Privacy',
      content: (
        <>
          <p>
            Bloody Developer (&ldquo;we,&rdquo; &ldquo;our,&rdquo; or &ldquo;us&rdquo;) respects your privacy and is committed to protecting the personal and business information you share when visiting{' '}
            <span className="text-white font-mono text-[13px]">https://bloodydevelopers.vercel.app</span>, evaluating our software products, or engaging us for custom software engineering and digital marketing services.
          </p>
          <p>
            This Privacy Policy explains what information we collect, how we use and safeguard it, when it may be shared with trusted infrastructure providers, and the choices available to you.
          </p>
        </>
      ),
    },
    {
      id: 'information-collected',
      number: '02',
      title: 'Information We Collect',
      content: (
        <>
          <p>We collect only the information necessary to respond to your inquiries, deliver software solutions, and maintain website security:</p>
          <ul className="list-disc pl-5 space-y-1.5 text-[#c4ccd7]">
            <li>
              <strong className="text-white">Inquiry &amp; Contact Form Details:</strong> When you submit our project inquiry modal, we collect your name, work email address, optional phone/WhatsApp number, company name, selected software solution or service, estimated budget range, and project description.
            </li>
            <li>
              <strong className="text-white">Direct Communications:</strong> Information you voluntarily share when emailing{' '}
              <a href="mailto:bloodydevelopers@gmail.com" className="text-[#ff2638] hover:underline">
                bloodydevelopers@gmail.com
              </a>{' '}
              or messaging our official WhatsApp support numbers (<span className="text-white">+91 8917323361</span> / <span className="text-white">+91 7684047069</span>).
            </li>
            <li>
              <strong className="text-white">Client Project &amp; Operational Data:</strong> Technical specifications, architecture notes, credentials, or staging environment details shared strictly under project agreements or Non-Disclosure Agreements (NDAs).
            </li>
            <li>
              <strong className="text-white">Basic Technical &amp; Server Logs:</strong> Standard HTTP request metadata (such as browser type, device viewport, referring URL, and IP address) processed automatically by our hosting infrastructure to serve pages reliably and prevent abuse.
            </li>
          </ul>
        </>
      ),
    },
    {
      id: 'how-we-use-data',
      number: '03',
      title: 'How We Use Your Information',
      content: (
        <>
          <p>We process collected information solely for legitimate business and service delivery purposes:</p>
          <ul className="list-disc pl-5 space-y-1.5 text-[#c4ccd7]">
            <li>Evaluating your requirements and preparing technical proposals, product demos, or architecture consultations.</li>
            <li>Configuring, deploying, customizing, and supporting our software products (including Attendance, Café POS, Task Management, School ERP, E-Commerce, and CRM/ERP systems).</li>
            <li>Communicating milestone updates, staging links, invoices, and SLA support responses.</li>
            <li>Protecting our web applications against spam, automated abuse, and unauthorized access.</li>
            <li>Complying with applicable Indian laws, tax regulations, and contractual obligations.</li>
          </ul>
          <p className="text-white/90 font-medium">
            We do not sell, rent, or trade your personal contact details or proprietary business information to third-party data brokers.
          </p>
        </>
      ),
    },
    {
      id: 'third-party-services',
      number: '04',
      title: 'Third-Party Infrastructure & Service Providers',
      content: (
        <>
          <p>
            To operate our website and handle inquiries reliably, we rely on select third-party service providers that process data on our behalf:
          </p>
          <ul className="list-disc pl-5 space-y-1.5 text-[#c4ccd7]">
            <li>
              <strong className="text-white">Web3Forms:</strong> Powers delivery of project inquiry submissions from our website contact modal to our engineering team.
            </li>
            <li>
              <strong className="text-white">Vercel:</strong> Hosts and delivers the website frontend, static assets, and edge routing.
            </li>
            <li>
              <strong className="text-white">WhatsApp (Meta Platforms):</strong> When you click a WhatsApp connect button, you transition to WhatsApp&rsquo;s platform, governed by WhatsApp&rsquo;s own privacy policy.
            </li>
            <li>
              <strong className="text-white">Google Fonts:</strong> Serves typography stylesheets (<span className="text-white">Plus Jakarta Sans</span> and <span className="text-white">JetBrains Mono</span>) requested by your browser.
            </li>
          </ul>
          <p>
            For dedicated client deployments, any third-party cloud, database, or payment gateway integrations (such as AWS, Cloudflare, PostgreSQL, or Stripe) are provisioned under your organization&rsquo;s approved architecture and credentials.
          </p>
        </>
      ),
    },
    {
      id: 'confidentiality-security',
      number: '05',
      title: 'Data Security & Client Confidentiality',
      content: (
        <>
          <p>
            We apply industry-standard administrative and technical safeguards—including encrypted HTTPS transport (TLS), role-based access controls, isolated staging environments, and principle-of-least-privilege credential handling—to protect data from unauthorized access, alteration, or disclosure.
          </p>
          <p>
            For custom engineering and enterprise deployments, we execute mutual Non-Disclosure Agreements (NDAs) prior to reviewing proprietary workflows, source repositories, or internal datasets. No method of electronic transmission or storage is 100% immune to risk, so please avoid transmitting sensitive production passwords or payment card details through general public contact forms.
          </p>
        </>
      ),
    },
    {
      id: 'cookies-tracking',
      number: '06',
      title: 'Cookies & Browser Storage',
      content: (
        <>
          <p>
            Our website uses minimal browser-level mechanisms strictly needed for interactive navigation, UI state, and responsive performance. We do not deploy intrusive third-party advertising trackers on this marketing site without appropriate consent. If you engage us for digital marketing services (such as Meta CAPI, Google Ads, or analytics implementations), tracking configurations are implemented on your own domains in accordance with your organization&rsquo;s compliance requirements.
          </p>
        </>
      ),
    },
    {
      id: 'retention-rights',
      number: '07',
      title: 'Data Retention & Your Rights',
      content: (
        <>
          <p>
            We retain inquiry records and project correspondence only for as long as needed to fulfill the purpose for which they were collected, maintain active client support, or meet legal and accounting obligations.
          </p>
          <p>Depending on applicable data protection laws, you may request to:</p>
          <ul className="list-disc pl-5 space-y-1.5 text-[#c4ccd7]">
            <li>Access a copy of the personal contact information we hold about you.</li>
            <li>Correct inaccurate or outdated contact details.</li>
            <li>Request deletion of your inquiry data where no ongoing contractual or legal retention obligation applies.</li>
            <li>Withdraw consent from non-essential project follow-up communications at any time.</li>
          </ul>
          <p>
            To exercise any of these rights, email{' '}
            <a href="mailto:bloodydevelopers@gmail.com" className="text-[#ff2638] hover:underline">
              bloodydevelopers@gmail.com
            </a>{' '}
            with the subject line &ldquo;Privacy Request.&rdquo;
          </p>
        </>
      ),
    },
    {
      id: 'children-updates',
      number: '08',
      title: 'Children’s Privacy & Policy Updates',
      content: (
        <>
          <p>
            Our website and commercial software services are intended for businesses, institutions, and adult professionals. We do not knowingly collect personal data directly from children under 18 through our public website. Where our School Management Software is deployed by an educational institution, student records remain under the sole control and legal responsibility of that institution.
          </p>
          <p>
            We may update this Privacy Policy periodically to reflect operational, technical, or regulatory changes. Any updates will be posted on this page with an updated revision date.
          </p>
        </>
      ),
    },
    {
      id: 'contact',
      number: '09',
      title: 'Contact Information',
      content: (
        <>
          <p>If you have questions or requests regarding this Privacy Policy or how Bloody Developer handles your data, contact us at:</p>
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
      badgeLabel="PRIVACY & DATA PROTECTION"
      title="Privacy"
      highlightedTitle="Policy"
      subtitle="How Bloody Developer collects, uses, secures, and respects your personal and enterprise information across our website, software products, and engineering engagements."
      lastUpdated="December 12, 2026"
      canonicalPath="/privacy-policy"
      documentTitle="Privacy Policy — Bloody Developer"
      metaDescription="Read the Privacy Policy of Bloody Developer covering inquiry data collection, confidentiality, third-party processors, security practices, and user data rights."
      sections={sections}
      siblingPage={{
        label: 'Terms & Conditions',
        href: '/terms-and-conditions',
        description:
          'Review our service engagement terms, software licensing, IP ownership, milestone payments, warranties, and governing law.',
        onNavigate: onOpenTerms,
      }}
      onNavigateHome={onNavigateHome}
      onOpenContact={onOpenContact}
      icon="privacy"
    />
  );
};
