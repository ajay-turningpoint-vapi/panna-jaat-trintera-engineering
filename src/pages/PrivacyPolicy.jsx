import { LegalLayout, H2 } from "@/components/LegalLayout";
import { BUSINESS } from "@/lib/business";
import { useSeo } from "@/lib/seo";

export default function PrivacyPolicy() {
  useSeo({
    title: "Privacy Policy | Trinetra Engineering",
    description:
      "How Trinetra Engineering collects, uses and protects personal data under the Digital Personal Data Protection Act, 2023 and the IT Act, 2000.",
    path: "/privacy-policy",
  });

  return (
    <LegalLayout title="Privacy Policy" updated="30 November 2026">
      <p>
        This Privacy Policy explains how <strong>{BUSINESS.name}</strong> (“we”, “us”), the Data Fiduciary, collects
        and processes your personal data when you use www.trinetraengineering.in (the “Website”). It is published under
        the Digital Personal Data Protection Act, 2023 (“DPDP Act”), the Digital Personal Data Protection Rules, 2025, and
        the Information Technology Act, 2000 with the Information Technology (Reasonable Security Practices and Procedures
        and Sensitive Personal Data or Information) Rules, 2011.
      </p>

      <H2>1. Who we are</H2>
      <p>
        {BUSINESS.name}, {BUSINESS.address}. Email: {BUSINESS.email}. Phone: {BUSINESS.phone} / {BUSINESS.phone2}.
      </p>

      <H2>2. Personal data we collect and why</H2>
      <div className="overflow-x-auto">
        <table className="w-full min-w-[520px] border border-border text-sm">
          <thead className="bg-muted text-left text-ink">
            <tr>
              <th className="border border-border p-3">Data</th>
              <th className="border border-border p-3">Purpose</th>
              <th className="border border-border p-3">Basis</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td className="border border-border p-3">Name, company name, email, phone number, product interest, number of seats and the message you write in the enquiry form</td>
              <td className="border border-border p-3">To respond to your enquiry, prepare a quotation, arrange a site visit and deliver what you order</td>
              <td className="border border-border p-3">Your consent, given by ticking the consent box on the form</td>
            </tr>
            <tr>
              <td className="border border-border p-3">Details you share when you call, email or WhatsApp us</td>
              <td className="border border-border p-3">To respond to you and fulfil your request</td>
              <td className="border border-border p-3">Your consent / your voluntary request</td>
            </tr>
            <tr>
              <td className="border border-border p-3">Website usage data through Google Analytics: pages visited, device and browser type, approximate location, referring site, an online identifier stored in a cookie</td>
              <td className="border border-border p-3">To understand how the Website is used and improve it</td>
              <td className="border border-border p-3">Your consent through the cookie banner. Analytics stays off until you click “Accept analytics”.</td>
            </tr>
            <tr>
              <td className="border border-border p-3">Technical logs (IP address, time of request) kept by our hosting provider</td>
              <td className="border border-border p-3">Security, preventing misuse and meeting legal obligations</td>
              <td className="border border-border p-3">Legitimate uses permitted under Section 7 of the DPDP Act</td>
            </tr>
          </tbody>
        </table>
      </div>
      <p>
        We do not ask for, and you should not send us, passwords, financial information such as bank or card details,
        health information or government ID numbers through the Website. We do not use your data for advertising and we do
        not sell it.
      </p>

      <H2>3. Who we share it with</H2>
      <p>We share personal data only with these service providers (Data Processors), only for the purposes above:</p>
      <ul className="list-disc pl-6 space-y-1">
        <li><strong>FormSubmit (formsubmit.co)</strong> – forwards enquiry form submissions to our email inbox.</li>
        <li><strong>Google (Gmail and Google Analytics)</strong> – receives our email and, if you consent, website analytics.</li>
        <li><strong>Vercel Inc.</strong> – hosts the Website.</li>
      </ul>
      <p>
        These providers may process data on servers outside India. Such transfers are made as permitted under Section 16 of
        the DPDP Act. We may also disclose data when required by law, a court order or a government authority.
      </p>

      <H2>4. How long we keep it</H2>
      <p>
        Enquiry details are kept for as long as needed to respond to you and, if you become a customer, to complete the
        order, warranty and service, and to meet tax and legal record-keeping requirements. Enquiries that do not lead to an
        order are deleted within 3 years of our last contact with you. Google Analytics keeps usage data for 2 months. You can
        ask us to delete your data earlier (see section 6).
      </p>

      <H2>5. Withdrawing consent</H2>
      <p>
        You can withdraw your consent at any time, as easily as you gave it: email {BUSINESS.email} or call {BUSINESS.phone}
        to withdraw consent for your enquiry data, or use “Cookie settings” at the bottom of any page to turn analytics off.
        Withdrawal does not affect processing done before it. After withdrawal we stop processing and delete your data,
        unless the law requires us to keep it.
      </p>

      <H2>6. Your rights</H2>
      <p>Under the DPDP Act you have the right to:</p>
      <ul className="list-disc pl-6 space-y-1">
        <li>get a summary of the personal data we hold about you and how we process it, and the identities of those we have shared it with;</li>
        <li>have inaccurate or incomplete data corrected, completed or updated;</li>
        <li>have your data erased when it is no longer needed or when you withdraw consent;</li>
        <li>have your grievances redressed by us; and</li>
        <li>nominate another person to exercise these rights on your behalf in the event of your death or incapacity.</li>
      </ul>
      <p>
        To use any of these rights, contact our Grievance Officer below. We may ask you to verify your identity. We will
        respond within 30 days.
      </p>

      <H2>7. Grievance Officer</H2>
      <p>
        {BUSINESS.grievanceOfficer}
        <br />
        Address: {BUSINESS.address}
        <br />
        Email: <a className="text-accent-blue underline" href={`mailto:${BUSINESS.email}`}>{BUSINESS.email}</a>
        <br />
        Phone: {BUSINESS.phone}
        <br />
        Hours: Monday to Saturday, 10:00 AM – 6:00 PM IST
      </p>
      <p>
        If you are not satisfied with our response, you may complain to the Data Protection Board of India under the DPDP Act.
      </p>

      <H2>8. Security</H2>
      <p>
        We protect personal data with reasonable security safeguards, including encrypted HTTPS connections, security
        headers, access limited to staff who need the data, spam protection on the enquiry form, and keeping our software up
        to date. If a personal data breach occurs, we will inform affected people and the Data Protection Board of India,
        and report cyber incidents to CERT-In, as required by law.
      </p>

      <H2>9. Children</H2>
      <p>
        This Website is meant for businesses and adults. We do not knowingly collect personal data of anyone under 18. If you
        believe a child has sent us their data, contact us and we will delete it.
      </p>

      <H2>10. Changes to this policy</H2>
      <p>
        We may update this policy from time to time. The “Last updated” date above shows when it was last changed. Material
        changes will be shown on this page.
      </p>
    </LegalLayout>
  );
}
