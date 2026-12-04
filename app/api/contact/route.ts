import { NextResponse } from "next/server";
import { Resend } from "resend";

const allowedTopics = [
    "Work & Collaboration",
    "Ideas & Suggestions",
    "Feedback & Support",
    "Privacy & Legal",
    "Other"
];

export async function POST(request: Request) {
    try {
        const body = await request.json();

        if (!body || typeof body !== "object") {
            return NextResponse.json(
                { error: "Invalid request." },
                { status: 400 }
            );
        }

        const { name, email, subject, message, privacy, website } = body;

        // Basic bot protection (honeypot)
        if (website) {
            return NextResponse.json(
                { error: "Invalid submission." },
                { status: 400 }
            );
        }

        // Server-side validation
        if (
            typeof name !== "string" ||
            typeof email !== "string" ||
            typeof subject !== "string" ||
            typeof message !== "string" ||
            privacy !== true
        ) {
            return NextResponse.json(
                { error: "Please complete all required fields." },
                { status: 400 }
            );
        }

        const cleanName = name.trim();
        const cleanEmail = email.trim();
        const cleanMessage = message.trim();

        if (
            cleanName.length < 1 ||
            cleanName.length > 100 ||
            cleanEmail.length > 254 ||
            cleanMessage.length < 10 ||
            cleanMessage.length > 3000 ||
            !allowedTopics.includes(subject)
        ) {
            return NextResponse.json(
                { error: "Invalid form data." },
                { status: 400 }
            );
        }

        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

        if (!emailRegex.test(cleanEmail)) {
            return NextResponse.json(
                { error: "Invalid email address." },
                { status: 400 }
            );
        }

        // Environment variables
        const apiKey = process.env.RESEND_API_KEY;
        const fromEmail = process.env.CONTACT_FROM_EMAIL;
        const toEmail = process.env.CONTACT_TO_EMAIL;

        if (!apiKey || !fromEmail || !toEmail) {
            console.error("Missing contact environment variables.");

            return NextResponse.json(
                { error: "Message delivery is temporarily unavailable." },
                { status: 503 }
            );
        }

        const resend = new Resend(apiKey);

        // Send email
        const { error } = await resend.emails.send({
            from: `LetzLab404 <${fromEmail}>`,
            to: [toEmail],
            replyTo: cleanEmail,
            subject: `[LetzLab404] ${subject}`,
            text: `
New contact form submission

Name: ${cleanName}
Email: ${cleanEmail}
Subject: ${subject}

Message:
${cleanMessage}

---
Sent through the LetzLab404 contact form.
            `.trim()
        });

        if (error) {
            console.error("Resend delivery failed!");

            return NextResponse.json(
                { error: "Unable to send your message. Please try again." },
                { status: 502 }
            );
        }

        return NextResponse.json(
            { success: true },
            { status: 200 }
        );

    } catch (err) {
        console.error("Contact form request failed:");

        return NextResponse.json(
            { error: "Something went wrong. Please try again." },
            { status: 500 }
        );
    }
}