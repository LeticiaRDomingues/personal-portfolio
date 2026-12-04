"use client";

import { useRef, useState } from "react";
import type { FormEvent } from "react";
import Link from "next/link";

import {
    Turnstile,
    type TurnstileInstance
} from "@marsidev/react-turnstile";

import {
    LuSend,
    LuLoaderCircle,
    LuCircleCheck,
    LuCircleAlert
} from "react-icons/lu";

const topics = [
    "Work & Collaboration",
    "Ideas & Suggestions",
    "Feedback & Support",
    "Privacy & Legal",
    "Other"
];

const fieldClassName =
    "w-full rounded-lg border border-zinc-800 bg-zinc-900 px-4 py-3 text-sm text-zinc-100 outline-none transition-colors placeholder:text-zinc-500 focus:border-cyan-500";

type FormStatus = "idle" | "loading" | "success" | "error";

export default function ContactForm() {

    const [status, setStatus] = useState<FormStatus>("idle");
    const [errorMessage, setErrorMessage] = useState("");

    // Turnstile
    const [turnstileToken, setTurnstileToken] = useState("");
    const turnstileRef = useRef<TurnstileInstance>(null);

    const siteKey = process.env.NEXT_PUBLIC_TURNSTILE_SITE_KEY;

    async function handleSubmit(event: FormEvent<HTMLFormElement>) {
        event.preventDefault();

        if (status === "loading") return;

        if (!turnstileToken) {
            setStatus("error");
            setErrorMessage("Please complete the security verification.");
            return;
        }

        const form = event.currentTarget;
        const formData = new FormData(form);

        setStatus("loading");
        setErrorMessage("");

        try {
            const response = await fetch("/api/contact", {
                method: "POST",
                headers: {
                    "Content-Type": "application/json"
                },
                body: JSON.stringify({
                    name: formData.get("name"),
                    email: formData.get("email"),
                    subject: formData.get("subject"),
                    message: formData.get("message"),
                    privacy: formData.get("privacy") === "on",
                    website: formData.get("website"),
                    turnstileToken
                })
            });

            if (response.status === 429) {
                throw new Error(
                    "Too many requests. Please try again later."
                );
            }

            const result = await response.json().catch(() => null);

            if (!response.ok || result?.success !== true) {
                throw new Error(
                    result?.error || "Unable to send your message."
                );
            }

            setStatus("success");
            form.reset();

        } catch (error) {
            setStatus("error");

            setErrorMessage(
                error instanceof Error
                    ? error.message
                    : "Something went wrong. Please try again."
            );

        } finally {
            // Request a fresh security token
            setTurnstileToken("");
            turnstileRef.current?.reset();
        }
    }

    return (
        <section className="rounded-xl border border-zinc-800 bg-zinc-950 p-6 sm:p-8">

            <h2 className="mb-2 text-2xl text-zinc-100">
                Send a message.
            </h2>

            <p className="mb-6 text-sm text-zinc-400">
                Fill out the form below to get in touch.
            </p>

            <form
                onSubmit={handleSubmit}
                className="flex flex-col gap-4"
                aria-busy={status === "loading"}
            >

                <fieldset
                    disabled={status === "loading"}
                    className="flex min-w-0 flex-col gap-4 disabled:opacity-70"
                >

                    {/* Honeypot */}
                    <div className="hidden" aria-hidden="true">
                        <input
                            name="website"
                            type="text"
                            tabIndex={-1}
                            autoComplete="off"
                        />
                    </div>

                    {/* Name */}
                    <div className="flex flex-col gap-2">

                        <label
                            htmlFor="name"
                            className="text-sm font-medium text-zinc-200"
                        >
                            Name
                        </label>

                        <input
                            id="name"
                            name="name"
                            type="text"
                            placeholder="Your name"
                            autoComplete="name"
                            maxLength={100}
                            required
                            className={fieldClassName}
                        />

                    </div>

                    {/* Email */}
                    <div className="flex flex-col gap-2">

                        <label
                            htmlFor="email"
                            className="text-sm font-medium text-zinc-200"
                        >
                            Email
                        </label>

                        <input
                            id="email"
                            name="email"
                            type="email"
                            placeholder="you@example.com"
                            autoComplete="email"
                            maxLength={254}
                            required
                            className={fieldClassName}
                        />

                    </div>

                    {/* Subject */}
                    <div className="flex flex-col gap-2">

                        <label
                            htmlFor="subject"
                            className="text-sm font-medium text-zinc-200"
                        >
                            Subject
                        </label>

                        <select
                            id="subject"
                            name="subject"
                            defaultValue=""
                            required
                            className={fieldClassName}
                        >

                            <option value="" disabled>
                                Select a topic
                            </option>

                            {topics.map((topic) => (
                                <option key={topic} value={topic}>
                                    {topic}
                                </option>
                            ))}

                        </select>

                    </div>

                    {/* Message */}
                    <div className="flex flex-col gap-2">

                        <label
                            htmlFor="message"
                            className="text-sm font-medium text-zinc-200"
                        >
                            Message
                        </label>

                        <textarea
                            id="message"
                            name="message"
                            rows={5}
                            minLength={10}
                            maxLength={3000}
                            placeholder="Tell me what's on your mind..."
                            required
                            className={`${fieldClassName} resize-y`}
                        />

                        <p className="text-xs text-zinc-500">
                            Maximum 3,000 characters.
                        </p>

                    </div>

                    {/* Privacy acknowledgement */}
                    <div className="flex items-start gap-3">

                        <input
                            id="privacy"
                            name="privacy"
                            type="checkbox"
                            required
                            className="mt-1 h-4 w-4 shrink-0 accent-cyan-500"
                        />

                        <label
                            htmlFor="privacy"
                            className="text-xs leading-relaxed text-zinc-400"
                        >
                            I have read the{" "}
                            <Link
                                href="/privacy-policy"
                                target="_blank"
                                rel="noopener noreferrer"
                                className="text-cyan-400 hover:underline"
                            >
                                Privacy Policy
                            </Link>
                            {" "}and understand how my information
                            will be processed.
                        </label>

                    </div>

                    {/* Cloudflare Turnstile */}
                    <div className="flex flex-col gap-2">

                        <p className="text-xs font-medium text-zinc-400">
                            Security verification
                        </p>

                        {siteKey ? (
                            <Turnstile
                                ref={turnstileRef}
                                siteKey={siteKey}
                                options={{
                                    theme: "dark",
                                    size: "flexible",
                                    action: "contact_form",
                                    refreshExpired: "auto"
                                }}
                                onSuccess={setTurnstileToken}
                                onExpire={() => {
                                    setTurnstileToken("");
                                }}
                                onError={() => {
                                    setTurnstileToken("");
                                }}
                            />
                        ) : (
                            <p className="text-xs text-red-400">
                                Security verification is temporarily unavailable.
                            </p>
                        )}

                    </div>

                    {/* Submit button */}
                    <button
                        type="submit"
                        disabled={
                            status === "loading" ||
                            !turnstileToken
                        }
                        className="flex items-center justify-center gap-3 rounded-xl bg-cyan-600 px-6 py-3 font-medium text-white transition-colors hover:bg-cyan-500 disabled:cursor-not-allowed disabled:opacity-60"
                    >

                        {status === "loading" ? (
                            <>
                                Sending message...
                                <LuLoaderCircle
                                    size={18}
                                    className="animate-spin"
                                />
                            </>
                        ) : (
                            <>
                                Send message
                                <LuSend size={18} />
                            </>
                        )}

                    </button>

                </fieldset>

                {/* Success feedback */}
                {status === "success" && (
                    <div
                        role="status"
                        className="flex items-start gap-3 rounded-lg border border-emerald-500/20 bg-emerald-500/10 p-4 text-sm text-emerald-400"
                    >
                        <LuCircleCheck
                            size={20}
                            className="shrink-0"
                        />

                        <div>
                            <p className="font-medium">
                                Message sent successfully!
                            </p>

                            <p className="mt-1">
                                Thank you for reaching out.
                                I&apos;ll get back to you as soon as possible.
                            </p>
                        </div>

                    </div>
                )}

                {/* Error feedback */}
                {status === "error" && (
                    <div
                        role="alert"
                        className="flex items-start gap-3 rounded-lg border border-red-500/20 bg-red-500/10 p-4 text-sm text-red-400"
                    >
                        <LuCircleAlert
                            size={20}
                            className="shrink-0"
                        />

                        <div>
                            <p className="font-medium">
                                Message could not be sent.
                            </p>

                            <p className="mt-1">
                                {errorMessage}
                            </p>
                        </div>

                    </div>
                )}

            </form>

        </section>
    );
}