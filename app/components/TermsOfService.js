import LegalDocument, { Clause, Contact, List } from './shell/LegalDocument';

const EFFECTIVE = 'September 28, 2026';

// The ids are linked from other pages (#guarantee) and must not change.
const sections = [
  {
    id: 'payment',
    title: 'Payment terms',
    content: (
      <>
        <Clause title="Payment due on delivery (COD)">
          <p>
            Payment is required at the time of service unless otherwise agreed upon in writing. Monthly
            clients will be billed at the end of each month with payment due within 15 days of invoice date.
          </p>
        </Clause>
        <Clause title="Accepted payment methods">
          <p>
            Zelle is our preferred payment method. We also accept cash, check, Venmo, and major credit
            cards. A 3% convenience fee applies to credit card payments.
          </p>
        </Clause>
        <Clause title="Late payments">
          <p>
            Unpaid balances over 30 days may incur a late fee of $25 or 1.5% per month (whichever is greater)
            and may impact future scheduling priority.
          </p>
        </Clause>
      </>
    ),
  },
  {
    id: 'scheduling',
    title: 'Scheduling & cancellations',
    content: (
      <>
        <Clause title="48-hour notice requested">
          <p>
            Please provide at least 48 hours’ notice for rescheduling or cancellations so we can offer the
            time to another client. There is no cancellation fee.
          </p>
        </Clause>
        <Clause title="Emergency cleaning">
          <p>
            There is no same-day surcharge. Emergency requests may carry an emergency fee based on the time
            of day and our current workload, and we quote it before we dispatch. Emergency service is
            subject to availability.
          </p>
        </Clause>
        <Clause title="Weather cancellations">
          <p>
            Services may be delayed due to severe weather conditions. No cancellation fees apply for
            weather-related delays.
          </p>
        </Clause>
        <Clause title="No-show policy">
          <p>If our team cannot access the property due to incorrect access information, a $75 trip charge applies.</p>
        </Clause>
      </>
    ),
  },
  {
    id: 'scope',
    title: 'Service scope & standards',
    content: (
      <>
        <Clause title="Standard cleaning includes:">
          <List
            items={[
              'All surfaces dusted and wiped',
              'Bathrooms sanitized completely',
              'Kitchen cleaned and sanitized',
              'Floors vacuumed and mopped',
              'Beds made with fresh linens',
              'Trash emptied and replaced',
              'Towels restocked',
              'Guest-ready inspection',
            ]}
          />
        </Clause>
        <Clause title="Additional services (extra charges apply):">
          <p>
            Interior oven cleaning, refrigerator deep clean, window washing, garage cleaning,
            excessive pet hair removal, post-construction cleanup, organizing services.
          </p>
        </Clause>
      </>
    ),
  },
  {
    id: 'vacation',
    title: 'Vacation rental specific terms',
    content: (
      <>
        <Clause title="Checkout times">
          <p>
            Standard cleaning begins after 10:00 AM checkout. Earlier access requires advance notice and may
            incur additional charges.
          </p>
        </Clause>
        <Clause title="Access requirements">
          <p>
            Client must provide reliable access method (codes, keys, lockbox). Changes must be communicated
            24 hours in advance.
          </p>
        </Clause>
        <Clause title="Guest damage assessment">
          <p>
            We will report any damage beyond normal wear and tear discovered during cleaning. Photos will be
            provided for insurance/guest damage claims. We are not responsible for assessing or determining
            guest liability.
          </p>
        </Clause>
        <Clause title="Linen & supply management">
          <p>
            Fresh linens and towels will be provided if available on-site. Client is responsible for maintaining
            adequate inventory. Missing or damaged linens will be reported but replacement costs are client’s
            responsibility.
          </p>
        </Clause>
      </>
    ),
  },
  {
    id: 'liability',
    title: 'Liability & insurance',
    content: (
      <>
        <Clause title="Our coverage">
          <p>
            Dazzle Divas Cleaning LLC is fully licensed and insured with general liability and bonding coverage
            for our employees.
          </p>
        </Clause>
        <Clause title="Pre-existing Damage">
          <p>
            We are not responsible for pre-existing damage, wear, or fragile items left unsecured. Initial
            walkthrough documentation is recommended.
          </p>
        </Clause>
        <Clause title="Valuable Items">
          <p>Please secure jewelry, cash, important documents, and fragile collectibles before our arrival.</p>
        </Clause>
        <Clause title="Pet Safety">
          <p>Pets must be secured during cleaning. We are not responsible for pets that escape during service.</p>
        </Clause>
        <Clause title="Key/Access Liability">
          <p>
            Client assumes responsibility for providing secure access methods. Lost or damaged keys/access
            devices are client’s responsibility.
          </p>
        </Clause>
      </>
    ),
  },
  {
    id: 'confidentiality',
    title: 'Privacy & confidentiality',
    content: (
      <>
        <p>
          We respect your privacy and maintain strict confidentiality regarding your property, personal
          belongings, and business operations.
        </p>
        <Clause title="We promise:">
          <List
            items={[
              'Discretion with personal information',
              'No photography without permission',
              'Confidentiality of access codes',
              'Professional conduct at all times',
            ]}
          />
        </Clause>
        <Clause title="Required disclosures:">
          <List
            items={[
              'Safety hazards or violations',
              'Property damage discovered',
              'Health code violations',
              'Illegal activities observed',
            ]}
          />
        </Clause>
      </>
    ),
  },
  {
    id: 'guarantee',
    title: 'Quality guarantee',
    content: (
      <>
        <Clause title="24-hour satisfaction guarantee">
          <p>
            If you&apos;re not completely satisfied with our service, contact us within 24 hours and we&apos;ll return to
            address any concerns at no additional charge.
          </p>
        </Clause>
        <Clause title="Note">
          <p>
            Guarantee applies to reported issues within our standard service scope. Additional service requests
            are subject to extra charges.
          </p>
        </Clause>
      </>
    ),
  },
  {
    id: 'dispute',
    title: 'Termination & dispute resolution',
    content: (
      <>
        <Clause title="Service termination">
          <p>
            Either party may terminate ongoing services with 48 hours written notice. Outstanding balances
            remain due upon termination.
          </p>
        </Clause>
        <Clause title="Dispute resolution">
          <p>
            We encourage direct communication to resolve any concerns. If needed, disputes will be resolved
            through mediation in Volusia County, Florida.
          </p>
        </Clause>
      </>
    ),
  },
  {
    id: 'contact',
    title: 'Questions or concerns?',
    content: (
      <>
        <Contact label="Contact Jay for service questions:" />
        <p className="pt-4">
          <strong className="font-semibold text-slate-900">Dazzle Divas Cleaning LLC</strong> — Licensed &amp; Insured Cleaning Services
        </p>
        <p>These terms are subject to change with 30 days’ notice. Current version effective {EFFECTIVE}.</p>
      </>
    ),
  },
];

export default function TermsOfService() {
  return (
    <LegalDocument
      title="Terms of service"
      effectiveDate={EFFECTIVE}
      lastUpdated={EFFECTIVE}
      intro={(
        <p>
          Welcome to Dazzle Divas Cleaning LLC. These Terms of Service (“Terms”) govern your use of our
          vacation rental and residential cleaning services. By engaging our services, you agree to be
          bound by these Terms.
        </p>
      )}
      sections={sections}
    />
  );
}
