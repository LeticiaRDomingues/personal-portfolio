import { NextResponse } from "next/server";
import { Resend } from "resend";

const allowedTopics = [
    "Work & Collaboration",
    "Ideas & Suggestions",
    "Feedback & Support",
    "Privacy & Legal",
    "Other"
];

const MAX_BODY_SIZE = 32 * 1024;

const TURNSTILE_VERIFY_URL =
    "https://challenges.cloudflare.com/turnstile/v0/siteverify";

const TEST_SECRET_KEYS = [
    "1x0000000000000000000000000000000AA",
    "2x0000000000000000000000000000000AA",
    "3x0000000000000000000000000000000AA"
];

type TurnstileResponse = {
    success: boolean;
    hostname?: string;
    action?: string;
    "error-codes"?: string[];
};

export async function POST(request: Request) {
    try {

        // Validate content type
        const contentType = request.headers.get("content-type");

        if (!contentType?.toLowerCase().startsWith("application/json")) {
            return NextResponse.json(
                { error: "Unsupported content type." },
                { status: 415 }
            );
        }

        // Limit request body size
        const reader = request.body?.getReader();

        if (!reader) {
            return NextResponse.json(
                { error: "Invalid request." },
                { status: 400 }
            );
        }

        const decoder = new TextDecoder();

        let totalBytes = 0;
        let rawBody = "";

        try {
            while (true) {
                const { done, value } = await reader.read();

                if (done) break;

                totalBytes += value.byteLength;

                if (totalBytes > MAX_BODY_SIZE) {
                    await reader.cancel();

                    return NextResponse.json(
                        { error: "Request is too large." },
                        { status: 413 }
                    );
                }

                rawBody += decoder.decode(value, { stream: true });
            }

            rawBody += decoder.decode();

        } finally {
            reader.releaseLock();
        }

        // Parse JSON
        let body;

        try {
            body = JSON.parse(rawBody);

        } catch {
            return NextResponse.json(
                { error: "Invalid request." },
                { status: 400 }
            );
        }

        if (
            !body ||
            typeof body !== "object" ||
            Array.isArray(body)
        ) {
            return NextResponse.json(
                { error: "Invalid request." },
                { status: 400 }
            );
        }

        const {
            name,
            email,
            subject,
            message,
            privacy,
            website,
            turnstileToken
        } = body;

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

        // Validate Turnstile token format
        if (
            typeof turnstileToken !== "string" ||
            turnstileToken.trim().length === 0 ||
            turnstileToken.length > 2048
        ) {
            return NextResponse.json(
                { error: "Security verification is required." },
                { status: 400 }
            );
        }

        // Environment variables
        const apiKey = process.env.RESEND_API_KEY;
        const fromEmail = process.env.CONTACT_FROM_EMAIL;
        const toEmail = process.env.CONTACT_TO_EMAIL;

        const turnstileSecret =
            process.env.TURNSTILE_SECRET_KEY;

        if (
            !apiKey ||
            !fromEmail ||
            !toEmail ||
            !turnstileSecret
        ) {
            console.error("Missing contact environment variables.");

            return NextResponse.json(
                { error: "Message delivery is temporarily unavailable." },
                { status: 503 }
            );
        }

        // Prevent testing keys from being used in deployments
        const isTestKey = TEST_SECRET_KEYS.includes(turnstileSecret);

        const isLocalDevelopment =
            process.env.NODE_ENV === "development" &&
            process.env.VERCEL_ENV !== "production" &&
            process.env.VERCEL_ENV !== "preview";

        if (isTestKey && !isLocalDevelopment) {
            console.error("Turnstile test key used outside development.");

            return NextResponse.json(
                { error: "Security verification is unavailable." },
                { status: 503 }
            );
        }

        // Verify token with Cloudflare
        let verification: TurnstileResponse;

        try {
            const verificationResponse = await fetch(
                TURNSTILE_VERIFY_URL,
                {
                    method: "POST",
                    headers: {
                        "Content-Type": "application/json"
                    },
                    body: JSON.stringify({
                        secret: turnstileSecret,
                        response: turnstileToken
                    }),
                    cache: "no-store",
                    signal: AbortSignal.timeout(10000)
                }
            );

            if (!verificationResponse.ok) {
                throw new Error("Turnstile service unavailable.");
            }

            verification = await verificationResponse.json();

            console.log("Turnstile verification:", {
    success: verification.success,
    hostname: verification.hostname,
    action: verification.action,
    errors: verification["error-codes"]
});

        } catch {
            console.error("Turnstile verification request failed.");

            return NextResponse.json(
                { error: "Security verification is temporarily unavailable." },
                { status: 503 }
            );
        }

        if (verification.success !== true) {
            return NextResponse.json(
                { error: "Security verification failed. Please try again." },
                { status: 403 }
            );
        }

        // Validate hostname and action when using real keys
        if (!isTestKey) {

            const additionalHostnames = (
                process.env.TURNSTILE_ALLOWED_HOSTNAMES || ""
            )
                .split(",")
                .map((hostname) => hostname.trim().toLowerCase())
                .filter(Boolean);

            const allowedHostnames = [
                "letzlab404.com",
                "www.letzlab404.com",
                ...additionalHostnames
            ];

            if (
                !verification.hostname ||
                !allowedHostnames.includes(
                    verification.hostname.toLowerCase()
                ) ||
                verification.action !== "contact_form"
            ) {
                return NextResponse.json(
                    { error: "Invalid security verification." },
                    { status: 403 }
                );
            }
        }

        // Initialize Resend only after verification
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
            console.error("Resend delivery failed.");

            return NextResponse.json(
                { error: "Unable to send your message. Please try again." },
                { status: 502 }
            );
        }

        return NextResponse.json(
            { success: true },
            { status: 200 }
        );

    } catch {
        console.error("Contact form request failed.");

        return NextResponse.json(
            { error: "Something went wrong. Please try again." },
            { status: 500 }
        );
    }
}