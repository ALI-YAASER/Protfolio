// import React, { useEffect } from "react";
// import { assets } from "../assets/assets.js";
// import AOS from "aos";
// import "aos/dist/aos.css";

// const services = [
//     {
//         title: "Frontend Development",
//         desc: "Build modern, fast and responsive UIs using React.js, Next.js, HTML, Tailwind CSS.",
//         icon: assets.webDev,
//         color: "from-blue-500 to-indigo-500",
//     },
//     {
//         title: "Backend Development",
//         desc: "Build robust backend systems using Node.js, Express, MongoDB or Spring Boot.",
//         icon: assets.code_icon_dark,
//         color: "from-green-500 to-emerald-500",
//     },
//     {
//         title: "Fullstack Projects",
//         desc: "Create full working web apps from scratch with authentication, payments, and admin panel.",
//         icon: assets.web_icon,
//         color: "from-yellow-500 to-orange-500",
//     },
//     {
//         title: "API Integration",
//         desc: "Integrate services like Stripe, Razorpay, Paymob, Firebase, etc.",
//         icon: assets.api,
//         color: "from-pink-500 to-rose-500",
//     },
//     {
//         title: "UI/UX Improvements",
//         desc: "Redesign and improve layout, animations, and visual hierarchy for better experience.",
//         icon: assets.design,
//         color: "from-purple-500 to-fuchsia-500",
//     },
//     {
//         title: "Admin Dashboard",
//         desc: "Build dashboards to manage orders, users, and analytics.",
//         icon: assets.admin,
//         color: "from-cyan-500 to-sky-500",
//     },
//     {
//         title: "Authentication System",
//         desc: "Login/Register system using JWT, cookies, Google OAuth or Firebase Auth.",
//         icon: assets.jwt,
//         color: "from-red-500 to-rose-400",
//     },
//     {
//         title: "Website Optimization",
//         desc: "Improve speed, SEO and accessibility for better user experience and rankings.",
//         icon: assets.support,
//         color: "from-gray-700 to-gray-900",
//     },
// ];

// const Skills = () => {
//     useEffect(() => {
//         AOS.init({ duration: 800, once: true });
//     }, []);

//     return (
//         <section
//             id="services"
//             className="py-20 px-6 md:px-12 lg:px-20 bg-[#0f172a] text-white"
//         >
//             {/* Title */}
//             <div className="text-center mb-14">
//                 <h2 className="text-4xl sm:text-5xl font-bold">
//                     My <span className="text-blue-400">Services</span>
//                 </h2>
//                 <div className="mt-3 mx-auto w-24 h-1 bg-blue-500 rounded-full"></div>
//                 <p className="mt-4 text-gray-400 text-sm sm:text-base">
//                     I provide both frontend and backend solutions with modern tech.
//                 </p>
//             </div>

//             {/* Services Grid */}
//             <div className="grid grid-cols-1 sm:grid-cols-2  gap-8">
//                 {services.map((service, idx) => (
//                     <div
//                         key={idx}
//                         data-aos="fade-up"
//                         data-aos-delay={idx * 100}
//                         className={`relative bg-gradient-to-br ${service.color} p-6 rounded-2xl shadow-md  transition-all duration-500 transform hover:scale-105 hover:shadow-xl hover:bg-white/10 backdrop-blur-md border border-white/10
// `}
//                     >
//                         {/* Icon */}
//                         <div className="flex justify-center mb-4">
//                             <img
//                                 src={service.icon}
//                                 alt={service.title}
//                                 className="w-14 h-14 drop-shadow-lg"
//                             />
//                         </div>

//                         {/* Title */}
//                         <h3 className="text-xl font-semibold text-white text-center mb-2 tracking-wide">
//                             {service.title}
//                         </h3>

//                         {/* Description */}
//                         <p className="text-center text-sm text-white/80 leading-relaxed">
//                             {service.desc}
//                         </p>
//                     </div>
//                 ))}
//             </div>


//             {/* CTA Button */}
//             <div className="mt-16 text-center">
//                 <a
//                     href="https://wa.me/201123434175?text=Hi%20Ali%2C%20I%20am%20interested%20in%20your%20services"
//                     target="_blank"
//                     rel="noopener noreferrer"
//                     className="inline-block px-8 py-3 bg-blue-500 hover:bg-blue-600 text-white font-semibold rounded-full shadow-lg transition-all duration-300"
//                 >
//                     💬 Request a Service
//                 </a>
//             </div>
//         </section>
//     );
// };

// export default Skills;

import React, { useRef } from "react";
import {
    motion,
    MotionConfig,
    useMotionValue,
    useReducedMotion,
    useSpring,
    useTransform,
} from "framer-motion";
import { assets } from "../assets/assets.js";
import { FaWhatsapp, FaArrowRight } from "react-icons/fa";
import useTheme from "../hooks/useTheme";

/* ------------------------------ Data ------------------------------ */

const services = [
    {
        title: "Frontend Development",
        desc: "Build modern, fast and responsive UIs using React.js, Next.js, HTML, and Tailwind CSS.",
        icon: assets.webDev,
    },
    {
        title: "Backend Development",
        desc: "Build robust backend systems using Node.js, Express, MongoDB, ASP.NET Core, or Spring Boot.",
        icon: assets.code_icon,
        iconDark: assets.code_icon_dark,
    },
    {
        title: "Fullstack Projects",
        desc: "Create full working web apps from scratch with authentication, payments, and an admin panel.",
        icon: assets.web_icon,
    },
    {
        title: "API Integration",
        desc: "Seamlessly integrate third-party services like Stripe, Razorpay, Paymob, and Firebase.",
        icon: assets.api,
    },
    {
        title: "UI/UX Improvements",
        desc: "Redesign and refine layout, animations, and visual hierarchy for a smoother user experience.",
        icon: assets.design,
    },
    {
        title: "Admin Dashboard",
        desc: "Build intuitive dashboards to manage orders, users, permissions, and real-time analytics.",
        icon: assets.admin,
        invertOnDark: true,
    },
    {
        title: "Authentication System",
        desc: "Secure login and registration flows using JWT, HTTP-only cookies, Google OAuth, or Firebase Auth.",
        icon: assets.jwt,
        invertOnDark: true,
    },
    {
        title: "Website Optimization",
        desc: "Improve load speed, Core Web Vitals, SEO, and accessibility for higher search rankings.",
        icon: assets.support,
        invertOnDark: true,
    },
];

// Alternating blue and yellow accents matching About.jsx
const themes = [
    {
        bar: "bg-blue-600",
        tile: "bg-blue-100 ring-1 ring-blue-200/70",
        badge: "bg-blue-50 text-blue-700",
        link: "text-blue-600 hover:text-blue-700",
    },
    {
        bar: "bg-yellow-400",
        tile: "bg-yellow-100 ring-1 ring-yellow-300/70",
        badge: "bg-yellow-50 text-amber-800",
        link: "text-amber-700 hover:text-amber-800",
    },
];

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

// Card that tilts toward the mouse (desktop only)
const TiltCard = ({ children, className = "", max = 6 }) => {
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
            style={{ rotateX, rotateY, transformPerspective: 900 }}
            className={className}
        >
            {children}
        </motion.div>
    );
};

/* ------------------------------- Component ------------------------------- */

const Services = () => {
    const { isDark } = useTheme();

    return (
        <MotionConfig reducedMotion="user">
            <section id="services" className="relative overflow-hidden bg-white px-6 py-24 sm:px-12">
                {/* Same background language as Hero & About */}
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

                <div className="relative mx-auto max-w-7xl">
                    {/* Section Title */}
                    <Reveal className="mb-16 text-center">
                        <p className="text-sm font-semibold uppercase tracking-widest text-blue-600">
                            What I Offer
                        </p>
                        <h2 className="mt-2 text-4xl font-extrabold tracking-tight text-gray-900 sm:text-5xl">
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
                                My Services
                            </motion.span>
                        </h2>
                        <p className="mx-auto mt-4 max-w-2xl text-sm text-gray-600 sm:text-base">
                            End-to-end frontend and backend engineering tailored to ship fast, scalable, and user-friendly web products.
                        </p>
                    </Reveal>

                    {/* Services Grid */}
                    <motion.div
                        variants={stagger(0.08)}
                        initial="hidden"
                        whileInView="show"
                        viewport={inView}
                        className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4"
                    >
                        {services.map((service, idx) => {
                            const theme = themes[idx % 2];
                            const whatsappUrl = `https://wa.me/201123434175?text=${encodeURIComponent(
                                `Hi Ali, I am interested in your ${service.title} service.`
                            )}`;

                            return (
                                <motion.div key={service.title} variants={fadeUp}>
                                    <TiltCard className="h-full">
                                        <div className="group flex h-full flex-col overflow-hidden rounded-2xl border border-blue-100 bg-white shadow-sm shadow-blue-900/5 transition-shadow duration-300 hover:shadow-xl hover:shadow-blue-900/10">
                                            {/* Top Accent Bar */}
                                            <div className={`h-1.5 ${theme.bar}`} />

                                            <div className="flex flex-1 flex-col p-6">
                                                {/* Icon & Index */}
                                                <div className="mb-5 flex items-center justify-between">
                                                    <div
                                                        className={`flex h-14 w-14 items-center justify-center rounded-2xl p-2.5 transition-transform duration-300 group-hover:scale-105 ${theme.tile}`}
                                                    >
                                                        <img
                                                            src={isDark && service.iconDark ? service.iconDark : service.icon}
                                                            alt={service.title}
                                                            width="36"
                                                            height="36"
                                                            className={`h-9 w-9 object-contain ${service.invertOnDark ? "dark:invert" : ""}`}
                                                        />
                                                    </div>
                                                    <span
                                                        className={`rounded-full px-2.5 py-1 text-xs font-bold tracking-wider ${theme.badge}`}
                                                    >
                                                        {String(idx + 1).padStart(2, "0")}
                                                    </span>
                                                </div>

                                                {/* Title & Description */}
                                                <h3 className="text-lg font-bold text-gray-900">
                                                    {service.title}
                                                </h3>
                                                <p className="mt-2.5 flex-1 text-sm leading-relaxed text-gray-600">
                                                    {service.desc}
                                                </p>

                                                {/* Subtle Service Inquiry Link */}
                                                <div className="mt-5 border-t border-gray-100 pt-4">
                                                    <a
                                                        href={whatsappUrl}
                                                        target="_blank"
                                                        rel="noopener noreferrer"
                                                        className={`inline-flex items-center gap-1.5 text-xs font-semibold transition-colors ${theme.link}`}
                                                    >
                                                        <span>Inquire about this</span>
                                                        <FaArrowRight
                                                            className="h-3 w-3 transition-transform duration-200 group-hover:translate-x-1"
                                                            aria-hidden="true"
                                                        />
                                                    </a>
                                                </div>
                                            </div>
                                        </div>
                                    </TiltCard>
                                </motion.div>
                            );
                        })}
                    </motion.div>

                    {/* CTA Banner (Matches Stats Banner in About.jsx) */}
                    <Reveal className="mt-16">
                        <div className="relative overflow-hidden rounded-[2rem] bg-blue-600 p-8 shadow-xl shadow-blue-600/25 sm:p-10">
                            <div aria-hidden="true" className="pointer-events-none absolute -right-16 -top-16 h-64 w-64 rounded-full bg-yellow-300/30 blur-2xl" />
                            <div aria-hidden="true" className="pointer-events-none absolute -bottom-24 -left-10 h-64 w-64 rounded-full border-[28px] border-yellow-300/20" />

                            <div className="relative flex flex-col items-center justify-between gap-6 text-center lg:flex-row lg:text-left">
                                <div>
                                    <h3 className="text-2xl font-extrabold text-white sm:text-3xl">
                                        Have a project in mind?
                                    </h3>
                                    <p className="mt-2 max-w-xl text-sm text-blue-100 sm:text-base">
                                        Let’s discuss your requirements and turn your idea into a fast, production-ready web application.
                                    </p>
                                </div>

                                <a
                                    href="https://wa.me/201123434175?text=Hi%20Ali%2C%20I%20am%20interested%20in%20your%20services"
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="inline-flex shrink-0 items-center gap-2.5 rounded-full border-2 border-yellow-400 bg-yellow-300 px-7 py-3.5 font-semibold text-gray-900 shadow-lg transition duration-300 hover:-translate-y-0.5 hover:bg-yellow-400 focus:outline-none focus-visible:ring-2 focus-visible:ring-yellow-400 focus-visible:ring-offset-2 focus-visible:ring-offset-blue-600"
                                >
                                    <FaWhatsapp className="h-5 w-5" aria-hidden="true" />
                                    <span>Request a Service</span>
                                </a>
                            </div>
                        </div>
                    </Reveal>
                </div>
            </section>
        </MotionConfig>
    );
};

export default Services;