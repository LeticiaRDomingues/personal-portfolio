import type { Metadata } from "next";
import Link from "next/link";
import LegalLayout from "@/components/legal/LegalLayout";
import { legalInfo } from "@/data/legal";

export const metadata: Metadata = {
    title: "Terms of Use | LetzLab404",
    description:
        "Read the terms governing access to LetzLab404 and its digital resources."
};

const sections = [
    {
        id: "acceptance",
        title: "Acceptance of Terms",
        content: (
            <>
                <p>
                    These Terms of Use govern access to and use
                    of the LetzLab404 website and its available
                    content, tools and digital resources.
                </p>

                <p>
                    By accessing or using the website, you agree
                    to comply with these Terms to the extent
                    permitted by applicable law.
                </p>

                <p>
                    Nothing in these Terms is intended to restrict
                    rights that cannot lawfully be waived.
                </p>
            </>
        )
    },
    {
        id: "about",
        title: "About LetzLab404",
        content: (
            <>
                <p>
                    LetzLab404 is an independent digital laboratory
                    exploring technology, research, creativity
                    and experimentation.
                </p>

                <p>
                    The website is operated by
                    {" "}{legalInfo.companyName}, registered
                    in Brazil under CNPJ
                    {" "}{legalInfo.companyRegistration}.
                </p>

                <p>
                    Its resources may include software projects,
                    experimental applications, educational content,
                    research articles and digital tools.
                </p>
            </>
        )
    },
    {
        id: "permitted-use",
        title: "Permitted Use",
        content: (
            <>
                <p>
                    You may access and use the website for
                    lawful purposes, subject to these Terms
                    and any applicable resource-specific licenses.
                </p>

                <p>
                    You must not:
                </p>

                <ul className="list-disc space-y-2 pl-5">
                    <li>
                        Use the website for unlawful or
                        fraudulent activities.
                    </li>

                    <li>
                        Attempt to gain unauthorized access
                        to systems or information.
                    </li>

                    <li>
                        Introduce malicious software or interfere
                        with website functionality.
                    </li>

                    <li>
                        Abuse automated systems in a manner
                        that disrupts website availability.
                    </li>

                    <li>
                        Violate applicable intellectual property
                        or privacy rights.
                    </li>
                </ul>
            </>
        )
    },
    {
        id: "intellectual-property",
        title: "Intellectual Property",
        content: (
            <>
                <p>
                    Unless otherwise indicated, original content
                    published by LetzLab404 is protected by
                    applicable intellectual property laws.
                </p>

                <p>
                    This may include original articles, visual
                    designs, branding, documentation, software
                    and digital resources.
                </p>

                <p>
                    Reproduction, redistribution or commercial
                    exploitation requires appropriate authorization
                    unless permitted by applicable law or an
                    explicit license.
                </p>

                <p>
                    Third-party trademarks, software and materials
                    remain subject to their respective ownership
                    and licensing conditions.
                </p>
            </>
        )
    },
    {
        id: "open-source",
        title: "Open-Source Software",
        content: (
            <>
                <p>
                    Certain software projects may be made
                    available through public repositories.
                </p>

                <p>
                    Where an open-source license is provided,
                    the use, modification and redistribution
                    of that software are governed by the
                    applicable license.
                </p>

                <p>
                    Public availability of source code does not,
                    by itself, grant unrestricted permission
                    to reuse or redistribute it.
                </p>
            </>
        )
    },
    {
        id: "digital-tools",
        title: "Digital Tools and Resources",
        content: (
            <>
                <p>
                    LetzLab404 may provide digital tools,
                    utilities, generators and experimental
                    applications.
                </p>

                <p>
                    Users are responsible for evaluating whether
                    a resource is suitable for their intended use.
                </p>

                <p>
                    Certain resources may be subject to additional
                    instructions, usage limitations or licensing
                    conditions.
                </p>

                <p>
                    Where applicable, resource-specific terms
                    will be made available alongside the
                    corresponding resource.
                </p>
            </>
        )
    },
    {
        id: "experimental-projects",
        title: "Experimental Projects",
        content: (
            <>
                <p>
                    Some projects published by LetzLab404 may
                    be prototypes, demonstrations or works
                    in progress.
                </p>

                <p>
                    Experimental resources may contain errors,
                    incomplete functionality or limitations
                    and may be modified or discontinued.
                </p>

                <p>
                    They should not be relied upon for critical
                    operations without appropriate independent
                    testing and validation.
                </p>
            </>
        )
    },
    {
        id: "editorial-content",
        title: "Research and Editorial Content",
        content: (
            <>
                <p>
                    Articles, research summaries and educational
                    materials are provided for informational
                    and educational purposes.
                </p>

                <p>
                    Although we aim to provide useful and accurate
                    information, content may become outdated
                    or contain errors and omissions.
                </p>

                <p>
                    Users are encouraged to consult original
                    sources and independently verify information
                    before relying on it.
                </p>

                <p>
                    Editorial content does not constitute
                    individualized medical, legal, financial
                    or other regulated professional advice.
                </p>
            </>
        )
    },
    {
        id: "external-services",
        title: "External Links and Services",
        content: (
            <>
                <p>
                    LetzLab404 may contain links to external
                    websites, repositories, applications
                    and embedded third-party content.
                </p>

                <p>
                    External services may be governed by
                    separate terms and privacy policies.
                </p>

                <p>
                    We do not control the independent operation
                    or availability of those services.
                </p>
            </>
        )
    },
    {
        id: "availability",
        title: "Website Availability",
        content: (
            <>
                <p>
                    We aim to maintain a functional and accessible
                    website but cannot guarantee uninterrupted
                    availability.
                </p>

                <p>
                    Features and resources may be updated,
                    modified or temporarily unavailable due
                    to maintenance, development or technical issues.
                </p>
            </>
        )
    },
    {
        id: "disclaimer",
        title: "Disclaimer",
        content: (
            <>
                <p>
                    To the extent permitted by applicable law,
                    freely available informational and experimental
                    resources are provided on an as-is and
                    as-available basis.
                </p>

                <p>
                    We do not guarantee that every resource
                    will be error-free or suitable for every
                    intended purpose.
                </p>

                <p>
                    Nothing in this section excludes mandatory
                    warranties, consumer protections or other
                    rights established by applicable law.
                </p>
            </>
        )
    },
    {
        id: "liability",
        title: "Limitation of Liability",
        content: (
            <>
                <p>
                    To the extent permitted by applicable law,
                    responsibility for losses arising from the
                    use of the website will be determined
                    according to the relevant legal requirements
                    and circumstances.
                </p>

                <p>
                    Nothing in these Terms excludes or limits
                    liability where such exclusion or limitation
                    is prohibited by law.
                </p>
            </>
        )
    },
    {
        id: "privacy",
        title: "Privacy",
        content: (
            <>
                <p>
                    Information regarding the processing of
                    personal information is available in
                    our Privacy Policy.
                </p>

                <Link
                    href="/privacy-policy"
                    className="text-cyan-400 hover:underline"
                >
                    Read our Privacy Policy →
                </Link>
            </>
        )
    },
    {
        id: "governing-law",
        title: "Governing Law",
        content: (
            <>
                <p>
                    These Terms are governed by the applicable
                    laws of Brazil.
                </p>

                <p>
                    This does not deprive users of mandatory
                    protections or jurisdictional rights available
                    under the laws of their country of residence,
                    where applicable.
                </p>
            </>
        )
    },
    {
        id: "changes",
        title: "Changes to These Terms",
        content: (
            <>
                <p>
                    These Terms may be updated to reflect changes
                    in our services, business activities or
                    applicable legal requirements.
                </p>

                <p>
                    Material changes will be communicated where
                    required by applicable law.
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
                    For questions regarding these Terms of Use,
                    please contact LetzLab404 through our
                    contact page.
                </p>

                <Link
                    href={legalInfo.contactPath}
                    className="text-cyan-400 hover:underline"
                >
                    Contact LetzLab404 →
                </Link>
            </>
        )
    }
];

export default function TermsOfUsePage() {
    return (
        <LegalLayout
            title="Terms of Use."
            category="Terms"
            description="The terms and conditions governing access to LetzLab404, its content and digital resources."
            lastUpdated={legalInfo.lastUpdated}
            sections={sections}
        />
    );
}