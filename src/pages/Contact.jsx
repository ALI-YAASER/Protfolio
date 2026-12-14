"use client";

import React, { useRef, useState } from "react";
import emailjs from "@emailjs/browser";
import {
    motion,
    MotionConfig,
    useMotionValue,
    useReducedMotion,
    useSpring,
    useTransform,
} from "framer-motion";
import {
    FaWhatsapp,
    FaEnvelope,
    FaLinkedin,
    FaPaperPlane,
    FaCheck,
    FaCopy,
    FaComments,
    FaMapMarkerAlt,
    FaClock,
    FaExternalLinkAlt,
} from "react-icons/fa";

/* ------------------------------ Data ------------------------------ */

const contactMethods = [
    {
        label: "WhatsApp",
        value: "+20 1123434175",
        hint: "Fastest response",
        icon: FaWhatsapp,
        href: "https://wa.me/201123434175?text=Hi%20Ali%2C%20I%20would%20like%20to%20discuss%20a%20project.",
        external: true,
        accent: "blue",
    },
    {
        label: "Email",
        value: "aliyasserakila@gmail.com",
        hint: "For project briefs & proposals",
        icon: FaEnvelope,
        href: "mailto:aliyasserakila@gmail.com",
        external: false,
        accent: "yellow",
        copyable: true,
    },
    {
        label: "LinkedIn",
        value: "Ali Yasser Amer",
        hint: "Connect professionally",
        icon: FaLinkedin,
        href: "https://www.linkedin.com/in/ali-yasser-amer-aa06202a2/",
        external: true,
        accent: "blue",
    },
];

const topics = [
    "Full-Stack Web App",
    "Frontend UI/UX",
    "Backend & APIs",
    "E-Commerce Store",
    "Other",
];

const themes = {
    blue: {
        tile: "bg-blue-100 text-blue-700 ring-1 ring-blue-200/70",
        hover: "hover:border-blue-400 hover:bg-blue-50/50",
    },
    yellow: {
        tile: "bg-yellow-100 text-amber-700 ring-1 ring-yellow-300/70",
        hover: "hover:border-yellow-400 hover:bg-yellow-50/50",
    },
};

const inputClass =
    "w-full rounded-xl border border-blue-100 bg-gray-50/70 px-4 py-3 text-sm text-gray-900 placeholder-gray-400 " +
    "transition duration-200 hover:border-blue-200 focus:border-blue-600 focus:bg-white focus:outline-none focus:ring-2 focus:ring-blue-600/20";

/* --------------------------- Animation helpers --------------------------- */

const EASE = [0.22, 1, 0.36, 1];

const fadeUp = {
    hidden: { opacity: 0, y: 24 },
    show: { opacity: 1, y: 0, transition: { duration: 0.6, ease: EASE } },
};

const stagger = (gap = 0.08, delay = 0) => ({
    hidden: {},
    show: { transition: { staggerChildren: gap, delayChildren: delay } },
});

const inView = { once: true, amount: "some" };

const Reveal = ({ children, className, delay = 0, x = 0, y = 28 }) => (
    <motion.div
        className={className}
        initial={{ opacity: 0, x, y }}
        whileInView={{ opacity: 1, x: 0, y: 0 }}
        viewport={inView}
        transition={{ duration: 0.7, delay, ease: EASE }}
    >
        {children}
    </motion.div>
);

const TiltCard = ({ children, className = "", max = 4 }) => {
    const reduce = useReducedMotion();
    const ref = useRef(null);
    const px = useMotionValue(0.5);
    const py = useMotionValue(0.5);
    const sx = useSpring(px, { stiffness: 160, damping: 18 });
    const sy = useSpring(py, { stiffness: 160, damping: 18 });
    const rotateY = useTransform(sx, [0, 1], [-max, max]);
    const rotateX = useTransform(sy, [0, 1], [max, -max]);

    const move = (e) => {
        if (reduce || e.pointerType !== "mouse" || !ref.current) return;
        const r = ref.current.getBoundingClientRect();
        px.set((e.clientX - r.left) / r.width);
        py.set((e.clientY - r.top) / r.height);
    };
    const leave = () => {
        px.set(0.5);
        py.set(0.5);
    };

    return (
        <motion.div
            ref={ref}
            onPointerMove={move}
            onPointerLeave={leave}
            style={{ rotateX, rotateY, transformPerspective: 1000 }}
            className={className}
        >
            {children}
        </motion.div>
    );
};

/* ------------------------------- Component ------------------------------- */

export default function Contact() {
    const form = useRef(null);
    // "idle" | "sending" | "success" | "error"
    const [status, setStatus] = useState("idle");
    const [selectedTopic, setSelectedTopic] = useState(topics[0]);
    const [copied, setCopied] = useState(false);

    const copyEmail = async (e) => {
        e.preventDefault();
        e.stopPropagation();
        try {
            await navigator.clipboard.writeText("aliyasserakila@gmail.com");
            setCopied(true);
            setTimeout(() => setCopied(false), 2000);
        } catch {
            setCopied(false);
        }
    };

    const sendEmail = (e) => {
        e.preventDefault();
        setStatus("sending");

        emailjs
            .sendForm(
                "service_gk7qwec",
                "template_uhwjp0d",
                form.current,
                "B_fhg5eWsWMIy0eAR"
            )
            .then(
                () => {
                    setStatus("success");
                    form.current.reset();
                    setSelectedTopic(topics[0]);
                },
                (error) => {
                    console.error("Error sending message:", error?.text || error);
                    setStatus("error");
                }
            );
    };

    return (
        <MotionConfig reducedMotion="user">
            <section id="contact" className="relative overflow-hidden bg-white px-6 py-24 sm:px-12">
                {/* Consistent Light Background Pattern & Ambient Glows */}
                <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-0"
                    style={{
                        backgroundImage: "radial-gradient(var(--dot-grid, #dbeafe) 1.2px, transparent 1.2px)",
                        backgroundSize: "28px 28px",
                        maskImage: "linear-gradient(to bottom, black 0%, transparent 35%, transparent 65%, black 100%)",
                        WebkitMaskImage: "linear-gradient(to bottom, black 0%, transparent 35%, transparent 65%, black 100%)",
                    }}
                />
                <div aria-hidden="true" className="pointer-events-none absolute -top-40 -right-40 h-[28rem] w-[28rem] rounded-full bg-blue-500/15 blur-3xl" />
                <div aria-hidden="true" className="pointer-events-none absolute top-1/2 -left-40 h-[26rem] w-[26rem] rounded-full bg-yellow-300/30 blur-3xl" />
                <div aria-hidden="true" className="pointer-events-none absolute -bottom-40 -right-40 h-[26rem] w-[26rem] rounded-full bg-blue-500/10 blur-3xl" />

                <div className="relative mx-auto max-w-6xl">
                    {/* Header */}
                    <Reveal className="mb-14 text-center">
                        <p className="text-sm font-semibold uppercase tracking-widest text-blue-600">
                            Get In Touch
                        </p>
                        <h2 className="mt-2 inline-flex items-center justify-center gap-3 text-4xl font-extrabold tracking-tight text-gray-900 sm:text-5xl">
                            <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-blue-600 text-white shadow-lg shadow-blue-600/30">
                                <FaComments className="h-5 w-5" aria-hidden="true" />
                            </span>
                            <span>
                                <motion.span
                                    className="box-decoration-clone px-2"
                                    style={{
                                        backgroundImage: "linear-gradient(transparent 62%, var(--highlight, #FACC15) 62%, var(--highlight, #FACC15) 90%, transparent 90%)",
                                        backgroundRepeat: "no-repeat",
                                    }}
                                    initial={{ backgroundSize: "0% 100%" }}
                                    whileInView={{ backgroundSize: "100% 100%" }}
                                    viewport={inView}
                                    transition={{ duration: 0.9, delay: 0.3, ease: "easeOut" }}
                                >
                                    Connect with Me
                                </motion.span>
                            </span>
                        </h2>
                        <p className="mx-auto mt-4 max-w-2xl text-sm text-gray-600 sm:text-base">
                            Have an idea, freelance project, or role in mind? Reach out directly or drop a message below.
                        </p>
                    </Reveal>

                    {/* 2-Column Split Layout */}
                    <div className="grid grid-cols-1 items-stretch gap-8 lg:grid-cols-[1fr_1.4fr]">
                        {/* Left Column: Direct Channels & Info */}
                        <Reveal x={-20} y={0} className="flex min-w-0 flex-col gap-6">
                            {/* Blue Highlight Card */}
                            <div className="relative overflow-hidden rounded-2xl bg-blue-600 p-7 text-white shadow-xl shadow-blue-600/20">
                                <div aria-hidden="true" className="pointer-events-none absolute -right-12 -top-12 h-44 w-44 rounded-full bg-yellow-300/30 blur-2xl" />
                                <div className="relative">
                                    <span className="inline-flex items-center gap-2 rounded-full bg-white/15 px-3.5 py-1 text-xs font-semibold text-white backdrop-blur-sm">
                                        <span className="h-2 w-2 animate-pulse rounded-full bg-yellow-300" />
                                        Available for new projects
                                    </span>
                                    <h3 className="mt-4 text-2xl font-extrabold leading-snug">
                                        Let&apos;s build something great together.
                                    </h3>
                                    <p className="mt-2 text-sm leading-relaxed text-blue-100">
                                        Whether you need a full-stack web platform, a modern frontend, or custom API integrations, I&apos;m ready to help.
                                    </p>

                                    <div className="mt-6 flex flex-wrap gap-4 border-t border-white/15 pt-4 text-xs font-medium text-blue-100">
                                        <span className="inline-flex items-center gap-1.5">
                                            <FaMapMarkerAlt className="text-yellow-300" aria-hidden="true" />
                                            Cairo, Egypt (Remote Worldwide)
                                        </span>
                                        <span className="inline-flex items-center gap-1.5">
                                            <FaClock className="text-yellow-300" aria-hidden="true" />
                                            Replies within 24h
                                        </span>
                                    </div>
                                </div>
                            </div>

                            {/* Contact Method Cards */}
                            <motion.div
                                variants={stagger(0.08)}
                                initial="hidden"
                                whileInView="show"
                                viewport={inView}
                                className="flex flex-1 flex-col justify-between gap-4"
                            >
                                {contactMethods.map((item) => {
                                    const Icon = item.icon;
                                    const theme = themes[item.accent];

                                    return (
                                        <motion.div key={item.label} variants={fadeUp}>
                                            <TiltCard max={3}>
                                                <a
                                                    href={item.href}
                                                    {...(item.external && {
                                                        target: "_blank",
                                                        rel: "noopener noreferrer",
                                                    })}
                                                    className={`group flex items-center justify-between gap-4 rounded-2xl border border-blue-100 bg-white p-4 shadow-sm shadow-blue-900/5 transition duration-300 hover:-translate-y-0.5 hover:shadow-md ${theme.hover} focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-600`}
                                                >
                                                    <div className="flex min-w-0 items-center gap-3.5">
                                                        <span
                                                            className={`flex h-12 w-12 shrink-0 items-center justify-center rounded-xl transition-transform duration-300 group-hover:scale-105 ${theme.tile}`}
                                                        >
                                                            <Icon className="h-5 w-5" aria-hidden="true" />
                                                        </span>
                                                        <div className="min-w-0">
                                                            <div className="flex items-center gap-2">
                                                                <span className="text-sm font-bold text-gray-900">
                                                                    {item.label}
                                                                </span>
                                                                <span className="text-[11px] font-medium text-gray-400">
                                                                    · {item.hint}
                                                                </span>
                                                            </div>
                                                            <p className="mt-0.5 truncate text-sm font-medium text-gray-600 group-hover:text-blue-600">
                                                                {item.value}
                                                            </p>
                                                        </div>
                                                    </div>

                                                    {item.copyable ? (
                                                        <button
                                                            type="button"
                                                            onClick={copyEmail}
                                                            className="inline-flex shrink-0 items-center gap-1.5 rounded-lg border border-yellow-300 bg-yellow-100 px-2.5 py-1.5 text-xs font-semibold text-amber-800 transition hover:bg-yellow-200 focus:outline-none focus-visible:ring-2 focus-visible:ring-yellow-500"
                                                            aria-label="Copy email address"
                                                        >
                                                            {copied ? (
                                                                <>
                                                                    <FaCheck className="h-3 w-3" aria-hidden="true" />
                                                                    <span>Copied</span>
                                                                </>
                                                            ) : (
                                                                <>
                                                                    <FaCopy className="h-3 w-3" aria-hidden="true" />
                                                                    <span>Copy</span>
                                                                </>
                                                            )}
                                                        </button>
                                                    ) : (
                                                        <FaExternalLinkAlt
                                                            className="h-3.5 w-3.5 shrink-0 text-gray-400 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-blue-600"
                                                            aria-hidden="true"
                                                        />
                                                    )}
                                                </a>
                                            </TiltCard>
                                        </motion.div>
                                    );
                                })}
                            </motion.div>
                        </Reveal>

                        {/* Right Column: Interactive Message Form */}
                        <Reveal x={20} y={0} delay={0.1} className="min-w-0">
                            <div className="flex h-full flex-col overflow-hidden rounded-2xl border border-blue-100 bg-white shadow-sm shadow-blue-900/5">
                                <div className="h-1.5 bg-yellow-400" />
                                <form
                                    ref={form}
                                    onSubmit={sendEmail}
                                    className="flex flex-1 flex-col justify-between space-y-5 p-6 sm:p-8"
                                >
                                    <div className="space-y-5">
                                        <div>
                                            <h3 className="text-xl font-bold text-gray-900">
                                                Send a Message
                                            </h3>
                                            <p className="mt-1 text-xs text-gray-500 sm:text-sm">
                                                Select what you&apos;re looking for and fill in your details below.
                                            </p>
                                        </div>

                                        {/* Topic Selector Pills */}
                                        <div>
                                            <span className="mb-2 block text-xs font-semibold uppercase tracking-wider text-gray-500">
                                                Project Type
                                            </span>
                                            <input type="hidden" name="subject" value={selectedTopic} />
                                            <div className="flex flex-wrap gap-2" role="group" aria-label="Select project type">
                                                {topics.map((topic) => {
                                                    const active = selectedTopic === topic;
                                                    return (
                                                        <button
                                                            key={topic}
                                                            type="button"
                                                            onClick={() => setSelectedTopic(topic)}
                                                            className={`rounded-full px-3.5 py-1.5 text-xs font-semibold transition duration-200 focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 ${
                                                                active
                                                                    ? "bg-blue-600 text-white shadow-sm shadow-blue-600/25"
                                                                    : "border border-blue-100 bg-gray-50 text-gray-600 hover:border-blue-300 hover:bg-blue-50 hover:text-blue-700"
                                                            }`}
                                                        >
                                                            {topic}
                                                        </button>
                                                    );
                                                })}
                                            </div>
                                        </div>

                                        {/* Name & Email Inputs */}
                                        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                                            <div>
                                                <label htmlFor="from_name" className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-gray-500">
                                                    Your Name
                                                </label>
                                                <input
                                                    id="from_name"
                                                    type="text"
                                                    name="from_name"
                                                    placeholder="John Doe"
                                                    className={inputClass}
                                                    required
                                                />
                                            </div>
                                            <div>
                                                <label htmlFor="reply_to" className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-gray-500">
                                                    Your Email
                                                </label>
                                                <input
                                                    id="reply_to"
                                                    type="email"
                                                    name="reply_to"
                                                    placeholder="john@example.com"
                                                    className={inputClass}
                                                    required
                                                />
                                            </div>
                                        </div>

                                        {/* Message Textarea */}
                                        <div>
                                            <label htmlFor="message" className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-gray-500">
                                                Project Details
                                            </label>
                                            <textarea
                                                id="message"
                                                name="message"
                                                placeholder="Tell me about your project goals, features, and timeline..."
                                                rows="4"
                                                className={`${inputClass} resize-none`}
                                                required
                                            />
                                        </div>
                                    </div>

                                    {/* Submit Button & Live Status */}
                                    <div className="pt-2">
                                        <button
                                            type="submit"
                                            disabled={status === "sending"}
                                            className="inline-flex w-full items-center justify-center gap-2.5 rounded-full border-2 border-yellow-400 bg-yellow-300 px-8 py-3.5 text-sm font-bold text-gray-900 shadow-md shadow-yellow-400/20 transition duration-300 hover:-translate-y-0.5 hover:bg-yellow-400 disabled:cursor-not-allowed disabled:opacity-60 disabled:hover:translate-y-0 focus:outline-none focus-visible:ring-2 focus-visible:ring-yellow-500 focus-visible:ring-offset-2 sm:w-auto"
                                        >
                                            <FaPaperPlane className="h-4 w-4" aria-hidden="true" />
                                            <span>{status === "sending" ? "Sending Message..." : "Send Message"}</span>
                                        </button>

                                        <p
                                            role="status"
                                            aria-live="polite"
                                            className={`mt-3 min-h-[1.25rem] text-xs font-medium sm:text-sm ${
                                                status === "success"
                                                    ? "text-emerald-600"
                                                    : status === "error"
                                                    ? "text-rose-600"
                                                    : "text-transparent"
                                            }`}
                                        >
                                            {status === "success" && "Message sent successfully! I'll get back to you soon."}
                                            {status === "error" &&
                                                "Failed to send the message. Please try again or reach out via WhatsApp."}
                                        </p>
                                    </div>
                                </form>
                            </div>
                        </Reveal>
                    </div>
                </div>
            </section>
        </MotionConfig>
    );
}