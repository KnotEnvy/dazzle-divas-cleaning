import LegalDocument, { Clause, Contact, List } from './shell/LegalDocument';

const EFFECTIVE = 'August 11, 2025';

// The ids are link targets and must not change.
const sections = [
  {
    id: 'collect',
    title: 'Information we collect',
    content: (
      <>
        <Clause title="Contact & booking details">
          <p>Name, email, phone, service address, access instructions, scheduling preferences.</p>
        </Clause>
        <Clause title="Service & property notes">
          <p>Unit specifics, inventory (linens, supplies), photos for before/after, lost-and-found logs.</p>
        </Clause>
        <Clause title="Payments">
          <p>We process payments via third-party providers; we don’t store full card details on our servers.</p>
        </Clause>
        <Clause title="Usage & device data">
          <p>IP address, browser type, pages visited, and similar analytics collected via cookies.</p>
        </Clause>
        <Clause title="Communications">
          <p>Messages, emails, call notes related to scheduling, support, and service quality.</p>
        </Clause>
      </>
    ),
  },
  {
    id: 'use',
    title: 'How we use information',
    content: (
      <List
        items={[
          'Provide and schedule cleaning services; manage work orders and inventory.',
          'Process payments and send invoices/receipts.',
          'Respond to inquiries and provide customer support.',
          'Improve our website, services, and training quality (analytics, feedback).',
          'Protect our staff and clients; detect, prevent, or address fraud/security issues.',
          'Comply with legal obligations and enforce our Terms.',
        ]}
      />
    ),
  },
  {
    id: 'legal',
    title: 'Legal bases & sharing',
    content: (
      <>
        <p>
          <strong className="font-semibold text-slate-900">Legal bases</strong> (where applicable): contract performance, consent, legitimate interests,
          and legal obligations.
        </p>
        <Clause title="We share with:">
          <List
            items={[
              'Payment processors and invoicing tools',
              'Scheduling, messaging, and analytics providers',
              'Contractors performing services under NDA/policies',
              'Authorities if required by law or to protect rights',
            ]}
          />
        </Clause>
        <Clause title="We do not:">
          <List
            items={[
              'Sell personal information',
              'Share for targeted advertising',
              'Collect sensitive data without a clear need',
            ]}
          />
        </Clause>
      </>
    ),
  },
  {
    id: 'cookies',
    title: 'Cookies & analytics',
    content: (
      <>
        <p>We use essential, functional, and analytics cookies to make the site work and to understand usage.</p>
        <List
          items={[
            'You can control cookies via your browser settings.',
            'Blocking some cookies may impact site functionality.',
          ]}
        />
      </>
    ),
  },
  {
    id: 'retention',
    title: 'Data retention & security',
    content: (
      <List
        items={[
          'Service records retained for the life of the account and up to 24 months after closure.',
          'Invoices and financial records retained as required by law (e.g., 7 years).',
          'We use reasonable administrative, technical, and physical safeguards to protect data.',
        ]}
      />
    ),
  },
  {
    id: 'rights',
    title: 'Your rights & choices',
    content: (
      <>
        <List
          items={[
            'Request access, correction, deletion, or a copy of your information.',
            'Opt out of marketing emails at any time (links in emails or contact us).',
            'California/EEA/UK residents may have additional rights under local laws.',
          ]}
        />
        <p>To exercise rights, contact us using the details below.</p>
      </>
    ),
  },
  {
    id: 'international',
    title: 'International users',
    content: (
      <p>
        We are based in the United States. If you access our services from outside the U.S., you understand your
        information may be processed in the U.S. and other countries with different data protection laws.
      </p>
    ),
  },
  {
    id: 'contact',
    title: 'Questions or privacy requests?',
    content: <Contact label="Contact us" />,
  },
  {
    id: 'changes',
    title: 'Changes to this policy',
    content: <p>We may update this Policy as needed. We’ll revise the “Last Updated” date above when we do.</p>,
  },
];

export default function PrivacyPolicy() {
  return (
    <LegalDocument
      title="Privacy policy"
      effectiveDate={EFFECTIVE}
      lastUpdated={EFFECTIVE}
      intro={(
        <p>
          This Privacy Policy explains how Dazzle Divas Cleaning LLC (“we,” “our,” or “us”) collects, uses,
          and protects your information when you visit our website, contact us, or use our services.
          By using our services, you consent to this Policy.
        </p>
      )}
      sections={sections}
    />
  );
}
