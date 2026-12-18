import type { Metadata } from "next";
import {
  LegalPageLayout,
  type LegalSection,
} from "@/components/legal/LegalPageLayout";
import { getPageSeoMetadata } from "@/lib/seo";

export async function generateMetadata(): Promise<Metadata> {
  return getPageSeoMetadata("privacy-policy", {
    canonical: "/privacy",
    fallbackTitle: "Privacy Policy | PulsePlay Digital",
    fallbackDescription:
      "Privacy Statement of PulsePlay Digital Private Limited detailing how we collect, use, disclose, and protect your personal information.",
  });
}

const PRIVACY_SECTIONS: LegalSection[] = [
  {
    id: "section-1",
    num: "01",
    title: "What Do We Do With Your Information?",
    paragraphs: [
      "When registering on our site, as appropriate, you may be asked to enter your or other details to help you with your experience. We collect information from you when you enter information on our site. We may use the information we collect from you when you register/sign up for our newsletter, respond to a survey or marketing communication, surf the website, or use certain other site features.",
    ],
  },
  {
    id: "section-2",
    num: "02",
    title: "Consent",
    paragraphs: [
      "How do we get your consent? We may use the information we collect from you when you register/sign up for our newsletter, respond to a survey or marketing communication, surf the website, or use certain other site features. If we ask for your personal information for a secondary reason, like marketing, we will either ask you directly for your expressed consent, or provide you with an opportunity to say no.",
      "How can you withdraw consent? If after you subscribe to our newsletter / opt-in, you change your mind, you may withdraw your consent for us to contact you, for the continued collection, use or disclosure of your information, at any time, by contacting us at info@pulseplaydigital.com.",
    ],
  },
  {
    id: "section-3",
    num: "03",
    title: "Disclosure",
    paragraphs: [
      "We may disclose your personal information if we are required by law to do so or if you violate our Terms of Service.",
    ],
  },
  {
    id: "section-4",
    num: "04",
    title: "Third-Party Services",
    paragraphs: [
      "In general, the third-party providers used by us will only collect, use and disclose your information to the extent necessary to allow them to perform the services they provide to us. However, certain third-party service providers, such as payment gateways and other payment transaction processors, have their own privacy policies in respect to the information we are required to provide to them for your purchase-related transactions.",
      "For these providers, we recommend that you read their privacy policies so you can understand the manner in which your personal information will be handled by these providers. In particular, remember that certain providers may be located in or have facilities that are located in a different jurisdiction than either you or us. So if you elect to proceed with a transaction that involves the services of a third-party service provider, then your information may become subject to the laws of the jurisdiction(s) in which that service provider or its facilities are located.",
      "Once you leave our website or are redirected to a third-party website or application, you are no longer governed by this Privacy Policy or our website's Terms of Service.",
      "Links: When you click on links on our website, they may direct you away from our site. We are not responsible for the privacy practices of other sites and encourage you to read their privacy statements.",
    ],
  },
  {
    id: "section-5",
    num: "05",
    title: "Security",
    paragraphs: [
      "To protect your personal information, we take reasonable precautions and follow industry best practices to make sure it is not inappropriately lost, misused, accessed, disclosed, altered or destroyed.",
    ],
  },
  {
    id: "section-6",
    num: "06",
    title: "Cookies",
    paragraphs: [
      "You can choose to have your computer warn you each time a cookie is being sent, or you can choose to turn off all cookies. You do this through your browser settings. Since every browser is a little different, look at your browser's Help Menu to learn the correct way to modify your cookies.",
      "If you turn cookies off, some features will be disabled that make your site experience more efficient and may not function properly. However, you will still be able to place orders, in case order-taking features are enabled on this website.",
    ],
  },
  {
    id: "section-7",
    num: "07",
    title: "Google",
    paragraphs: [
      "Google's advertising requirements can be summed up by Google's Advertising Principles. They are put in place to provide a positive experience for users (https://support.google.com/adwordspolicy/answer/1316548?hl=en).",
      "Google, as a third-party vendor, uses cookies to serve ads on our site. Google's use of the DART cookie enables it to serve ads to our users based on previous visits to our site and other sites on the Internet. Users may opt-out of the use of the DART cookie by visiting the Google Ad and Content Network privacy policy.",
    ],
  },
  {
    id: "section-8",
    num: "08",
    title: "Age of Consent",
    paragraphs: [
      "By using this site, you represent that you are at least the age of majority in your state or province of residence, or that you are the age of majority in your state or province of residence and you have given us your consent to allow any of your minor dependents to use this site.",
    ],
  },
  {
    id: "section-9",
    num: "09",
    title: "CAN-SPAM Act",
    paragraphs: [
      "The CAN-SPAM Act is a law that sets the rules for commercial email, establishes requirements for commercial messages, gives recipients the right to have emails stopped from being sent to them, and spells out tough penalties for violations.",
      "We collect your contact information like mobile number and/or email address in order to send information, respond to inquiries, and/or other requests or questions, and market to our mailing list or continue to send emails to our clients after the original transaction has occurred.",
      "To be in accordance with CAN-SPAM, we agree to the following:",
    ],
    bullets: [
      "Not use false or misleading subjects or email addresses.",
      "Identify the message as an advertisement in some reasonable way.",
      "Include the physical address of our business or site headquarters.",
      "Monitor third-party email marketing services for compliance, if one is used, and honor opt-out/unsubscribe requests quickly.",
      "Allow users to unsubscribe by using the link at the bottom of each email.",
      "If at any time you would like to unsubscribe from receiving future emails, you can email us at info@pulseplaydigital.com and we will promptly remove you from ALL correspondence.",
    ],
  },
  {
    id: "section-10",
    num: "10",
    title: "Changes to This Privacy Policy",
    paragraphs: [
      "We reserve the right to modify this privacy policy at any time, so please review it frequently. Changes and clarifications will take effect immediately upon their posting on the website. If we make material changes to this policy, we will notify you here that it has been updated, so that you are aware of what information we collect, how we use it, and under what circumstances, if any, we use and/or disclose it.",
    ],
  },
  {
    id: "questions-contact",
    num: "11",
    title: "Questions and Contact Information",
    paragraphs: [
      "If you would like to access, correct, amend or delete any personal information we have about you, register a complaint, or simply want more information, contact our Privacy Compliance Office at info@pulseplaydigital.com.",
      "PulsePlay Digital Private Limited, Sushma Cottage, Ram Nagar, Dharamshala 176215, Himachal Pradesh, India.",
    ],
  },
];

export default function PrivacyPage() {
  return (
    <LegalPageLayout
      titlePrimary="Privacy"
      titleItalic="Policy"
      subtitle="Official Privacy Statement of PulsePlay Digital Private Limited."
      lastUpdated="2026"
      sections={PRIVACY_SECTIONS}
    />
  );
}
