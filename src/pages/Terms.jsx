import { Link } from "react-router-dom";
import { LegalLayout, H2 } from "@/components/LegalLayout";
import { BUSINESS } from "@/lib/business";
import { useSeo } from "@/lib/seo";

export default function Terms() {
  useSeo({
    title: "Terms of Use | Trinetra Engineering",
    description: "Terms of use for the Trinetra Engineering website.",
    path: "/terms",
  });

  return (
    <LegalLayout title="Terms of Use" updated="30 November 2026">
      <p>
        These Terms govern your use of www.trinetraengineering.in (the “Website”), operated by {BUSINESS.name},{" "}
        {BUSINESS.address}. By using the Website you agree to these Terms. If you do not agree, please do not use it.
      </p>

      <H2>1. Product information and quotations</H2>
      <p>
        Product descriptions, images, dimensions and lead times on the Website are for general information. Actual products
        are made to order and may vary in finish, colour and specification. Submitting an enquiry does not create a
        contract. A binding order exists only when we issue a written quotation or invoice and you accept it. Prices, taxes
        (including GST), delivery and warranty terms are as stated in that quotation or invoice.
      </p>

      <H2>2. Your enquiries</H2>
      <p>
        You agree to give accurate information in enquiries and not to submit spam, malicious code or anyone else’s
        personal data without their permission. We handle your personal data as described in our{" "}
        <Link to="/privacy-policy" className="text-accent-blue underline">Privacy Policy</Link>.
      </p>

      <H2>3. Acceptable use</H2>
      <p>
        You must not misuse the Website, including by attempting unauthorised access, interfering with its operation,
        scraping it in bulk, or using it for any unlawful purpose under the Information Technology Act, 2000 or any other
        law.
      </p>

      <H2>4. Intellectual property</H2>
      <p>
        The content of the Website, including text, photographs, product designs, logos and layout, belongs to{" "}
        {BUSINESS.name} or its licensors. You may not copy or reuse it for commercial purposes without our written
        permission. Client names and logos shown belong to their respective owners.
      </p>

      <H2>5. Third-party links</H2>
      <p>
        The Website links to third-party services such as WhatsApp. We are not responsible for their
        content or privacy practices.
      </p>

      <H2>6. Limitation of liability</H2>
      <p>
        The Website is provided “as is”. To the extent permitted by law, we are not liable for any indirect or
        consequential loss arising from your use of the Website or reliance on its content. Nothing in these Terms limits
        your rights under the Consumer Protection Act, 2019.
      </p>

      <H2>7. Governing law</H2>
      <p>
        These Terms are governed by the laws of India. Courts at Palghar, Maharashtra have jurisdiction over any dispute
        arising from them.
      </p>

      <H2>8. Contact</H2>
      <p>
        Questions or complaints about the Website: {BUSINESS.email} or {BUSINESS.phone}. For personal data matters, see the
        Grievance Officer section of our Privacy Policy.
      </p>
    </LegalLayout>
  );
}
