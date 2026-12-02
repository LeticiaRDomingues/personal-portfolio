import type { Metadata } from "next";
import Link from "next/link";
import LegalLayout from "@/components/legal/LegalLayout";
import { legalInfo } from "@/data/legal";

export const metadata: Metadata = {
    title: "Privacy Policy | LetzLab404",
    description:
        "Learn how LetzLab404 collects, processes and protects personal information."
};

const sections = [
    {
        id: "introduction",
        title: "Introduction",
        content: (
            <>
                <p>
                    This Privacy Policy explains how LetzLab404
                    processes personal information when you access
                    our website, interact with our content or use
                    our digital resources.
                </p>

                <p>
                    LetzLab404 is operated by {legalInfo.companyName},
                    a company registered in Brazil under CNPJ
                    {` ${legalInfo.companyRegistration}`}.
                </p>

                <p>
                    Registered business address:
                    {" "}{legalInfo.companyAddress}.
                </p>

                <p>
                    We are committed to respecting your privacy
                    and processing personal information in accordance
                    with applicable data protection legislation.
                </p>
            </>
        )
    },
    {
        id: "information-collected",
        title: "Information We Collect",
        content: (
            <>
                <p>
                    Depending on how you interact with our website,
                    the following information may be processed:
                </p>

                <ul className="list-disc space-y-2 pl-5">
                    <li>
                        Contact information voluntarily submitted
                        through our contact form.
                    </li>

                    <li>
                        Messages and other information you choose
                        to provide when contacting us.
                    </li>

                    <li>
                        Technical information, including IP addresses,
                        browser information, request logs and
                        device-related information.
                    </li>

                    <li>
                        Information processed by third-party
                        services associated with embedded content.
                    </li>
                </ul>

                <p>
                    Please avoid submitting sensitive personal
                    information unless strictly necessary.
                </p>
            </>
        )
    },
    {
        id: "use-of-information",
        title: "How We Use Information",
        content: (
            <>
                <p>
                    Personal information may be processed for
                    the following purposes:
                </p>

                <ul className="list-disc space-y-2 pl-5">
                    <li>Responding to inquiries and messages.</li>
                    <li>Operating and maintaining the website.</li>
                    <li>Resolving technical issues.</li>
                    <li>Protecting website security.</li>
                    <li>Preventing abuse and unauthorized access.</li>
                    <li>Complying with applicable legal obligations.</li>
                </ul>
            </>
        )
    },
    {
        id: "legal-basis",
        title: "Legal Basis for Processing",
        content: (
            <>
                <p>
                    Where required by applicable legislation,
                    personal information is processed on an
                    appropriate legal basis.
                </p>

                <p>
                    Depending on the purpose and circumstances,
                    this may include consent, legitimate interests,
                    contractual necessity, steps requested before
                    entering into a contract or compliance with
                    legal obligations.
                </p>

                <p>
                    Where processing relies on consent, you may
                    withdraw that consent without affecting the
                    lawfulness of previous processing.
                </p>
            </>
        )
    },
    {
        id: "cookies",
        title: "Cookies and Tracking Technologies",
        content: (
            <>
                <p>
                    Our website and its third-party integrations
                    may use cookies or similar technologies
                    to support functionality, security and
                    embedded content.
                </p>

                <p>
                    Embedded YouTube videos may involve cookies
                    or other technologies operated by Google.
                </p>

                <p>
                    Where required by applicable legislation,
                    non-essential cookies and tracking technologies
                    will be subject to appropriate consent mechanisms.
                </p>

                <p>
                    You may also manage cookie preferences
                    through your browser settings.
                </p>
            </>
        )
    },
    {
        id: "third-party-services",
        title: "Third-Party Services",
        content: (
            <>
                <p>
                    LetzLab404 uses third-party infrastructure
                    and content services to operate its website.
                </p>

                <h3 className="font-medium text-zinc-200">
                    Vercel
                </h3>

                <p>
                    Vercel provides website hosting and delivery
                    infrastructure. Technical information may be
                    processed as part of these services.
                </p>

                <a
                    href="https://vercel.com/legal/privacy-policy"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-cyan-400 hover:underline"
                >
                    Vercel Privacy Policy ↗
                </a>

                <h3 className="font-medium text-zinc-200">
                    YouTube and Google
                </h3>

                <p>
                    Our website may contain embedded YouTube videos.
                    Loading or interacting with embedded content
                    may result in information being processed
                    by Google.
                </p>

                <a
                    href="https://policies.google.com/privacy"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-cyan-400 hover:underline"
                >
                    Google Privacy Policy ↗
                </a>
            </>
        )
    },
    {
        id: "data-sharing",
        title: "Information Sharing",
        content: (
            <>
                <p>
                    Personal information may be shared with
                    service providers when necessary to operate,
                    maintain or protect the website.
                </p>

                <p>
                    Information may also be disclosed when required
                    by applicable law or a valid legal request.
                </p>

                <p>
                    Such disclosures are subject to applicable
                    data protection requirements.
                </p>
            </>
        )
    },
    {
        id: "data-retention",
        title: "Data Retention",
        content: (
            <>
                <p>
                    Personal information is retained only for
                    as long as reasonably necessary to fulfill
                    the purposes for which it was collected,
                    resolve disputes or comply with applicable
                    legal obligations.
                </p>

                <p>
                    Retention periods may vary depending on the
                    nature of the information and the relevant
                    legal requirements.
                </p>
            </>
        )
    },
    {
        id: "data-security",
        title: "Data Security",
        content: (
            <>
                <p>
                    We aim to implement appropriate technical
                    and organizational measures to protect
                    personal information against unauthorized
                    access, disclosure, alteration or loss.
                </p>

                <p>
                    However, no method of electronic transmission
                    or storage can guarantee absolute security.
                </p>
            </>
        )
    },
    {
        id: "international-transfers",
        title: "International Data Transfers",
        content: (
            <>
                <p>
                    LetzLab404 operates from Brazil and may use
                    service providers with infrastructure located
                    in other countries.
                </p>

                <p>
                    Where personal information is transferred
                    internationally, applicable legal requirements
                    and appropriate transfer safeguards must
                    be observed.
                </p>
            </>
        )
    },
    {
        id: "privacy-rights",
        title: "Your Privacy Rights",
        content: (
            <>
                <p>
                    Depending on your jurisdiction and applicable
                    legislation, you may have the right to:
                </p>

                <ul className="list-disc space-y-2 pl-5">
                    <li>
                        Obtain confirmation of whether your
                        personal information is being processed.
                    </li>

                    <li>Access your personal information.</li>
                    <li>Request correction of inaccurate information.</li>
                    <li>Request deletion or anonymization.</li>
                    <li>Request restriction of processing.</li>
                    <li>Object to certain processing activities.</li>
                    <li>Request data portability.</li>
                    <li>Withdraw consent where applicable.</li>
                    <li>
                        Obtain information about relevant
                        data-sharing practices.
                    </li>
                    <li>
                        Submit a complaint to the competent
                        data protection authority.
                    </li>
                </ul>

                <p>
                    These rights may be subject to conditions
                    and exceptions established by applicable law.
                </p>

                <p>
                    For individuals in Brazil, relevant rights
                    are established by the Brazilian General
                    Data Protection Law (LGPD).
                </p>

                <p>
                    For individuals protected by the European
                    General Data Protection Regulation (GDPR),
                    additional requirements and rights may apply.
                </p>
            </>
        )
    },
    {
        id: "children",
        title: "Children's Privacy",
        content: (
            <>
                <p>
                    LetzLab404 is not specifically directed
                    toward children.
                </p>

                <p>
                    If you believe a child has submitted personal
                    information in circumstances that do not
                    comply with applicable law, please contact
                    us so that we can review the situation.
                </p>
            </>
        )
    },
    {
        id: "external-links",
        title: "External Links",
        content: (
            <>
                <p>
                    Our website may contain links to external
                    websites and services.
                </p>

                <p>
                    This Privacy Policy does not govern the
                    independent privacy practices of those
                    external services. We encourage users to
                    review their respective privacy policies.
                </p>
            </>
        )
    },
    {
        id: "policy-changes",
        title: "Changes to This Policy",
        content: (
            <>
                <p>
                    This Privacy Policy may be updated to reflect
                    changes in our services, data processing
                    activities or applicable legal requirements.
                </p>

                <p>
                    The date displayed at the top of this page
                    identifies the latest revision.
                </p>
            </>
        )
    },
    {
        id: "contact",
        title: "Contact",
        content: (
            <>
                <p>
                    For questions regarding this Privacy Policy
                    or to exercise your privacy rights, please
                    contact us through our contact page.
                </p>

                <Link
                    href={legalInfo.contactPath}
                    className="text-cyan-400 hover:underline"
                >
                    Contact LetzLab404 →
                </Link>

                {legalInfo.privacyEmail && (
                    <a
                        href={`mailto:${legalInfo.privacyEmail}`}
                        className="text-cyan-400 hover:underline"
                    >
                        {legalInfo.privacyEmail}
                    </a>
                )}
            </>
        )
    }
];

export default function PrivacyPolicyPage() {
    return (
        <LegalLayout
            title="Privacy Policy."
            category="Privacy"
            description="Transparency about how information is collected, processed and protected within LetzLab404."
            lastUpdated={legalInfo.lastUpdated}
            sections={sections}
        />
    );
}