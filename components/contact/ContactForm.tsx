"use client";

import { useState } from "react";
import type { FormEvent } from "react";
import Link from "next/link";
import { LuSend } from "react-icons/lu";

const topics = [
    "Work & Collaboration",
    "Ideas & Suggestions",
    "Feedback & Support",
    "Privacy & Legal",
    "Other"
];

const fieldClassName =
    "w-full rounded-lg border border-zinc-800 bg-zinc-900 px-4 py-3 text-sm text-zinc-100 outline-none transition-colors placeholder:text-zinc-500 focus:border-cyan-500";

export default function ContactForm() {

    const [status, setStatus] = useState<
        "idle" | "unavailable"
    >("idle");

    function handleSubmit(event: FormEvent<HTMLFormElement>) {
        event.preventDefault();

        // Email delivery will be implemented later.
        setStatus("unavailable");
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
            >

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
                            <option
                                key={topic}
                                value={topic}
                            >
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

                {/* Submit button */}
                <button
                    type="submit"
                    className="flex items-center justify-center gap-3 rounded-xl bg-cyan-600 px-6 py-3 font-medium text-white transition-colors hover:bg-cyan-500"
                >
                    Send message
                    <LuSend size={18} />
                </button>

                {/* Form feedback */}
                {status === "unavailable" && (
                    <p
                        role="status"
                        className="rounded-lg border border-zinc-800 bg-zinc-900 p-4 text-sm text-zinc-400"
                    >
                        Message delivery is not available yet.
                        Your message has not been sent.
                    </p>
                )}

            </form>

        </section>
    );
}