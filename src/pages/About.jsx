import React, { useEffect, useRef, useState } from "react";
import {
    motion,
    MotionConfig,
    animate,
    useInView,
    useMotionValue,
    useMotionTemplate,
    useReducedMotion,
    useSpring,
    useTransform,
} from "framer-motion";
import cvFile from "../assets/Ali Yasser Akila.pdf";
import { assets } from "../assets/assets.js";
import {
    FaLinkedin, FaEnvelope, FaWhatsapp, FaReact, FaJs, FaHtml5, FaCss3Alt, FaBootstrap,
    FaNodeJs, FaJava, FaGitAlt, FaGithub, FaUserFriends, FaLightbulb, FaClock, FaSyncAlt,
    FaSearch, FaComments, FaCertificate, FaCogs, FaDatabase, FaServer, FaGlobe, FaCode,
    FaDownload, FaGraduationCap, FaTrophy, FaLanguage, FaCheckCircle, FaPhoneAlt,
    FaBirthdayCake, FaMapMarkerAlt, FaUserTie, FaBullseye, FaBookOpen, FaLaptopCode,
    FaLayerGroup, FaTools, FaHandshake, FaLinux, FaTerminal,
} from "react-icons/fa";
import {
    SiTailwindcss, SiExpress, SiMongodb, SiMysql, SiSpringboot, SiRedux, SiPostman,
    SiJquery, SiNextdotjs, SiTypescript, SiDocker, SiFirebase, SiVercel, SiNetlify,
    SiDotnet, SiRedis, SiJest, SiRedhat, SiGnubash,
} from "react-icons/si";

/* ------------------------------ Data ------------------------------ */

const skillGroups = [
    {
        title: "Frontend",
        icon: FaLaptopCode,
        skills: [
            { name: "React.js", icon: FaReact },
            { name: "Next.js", icon: SiNextdotjs },
            { name: "TypeScript", icon: SiTypescript },
            { name: "Redux", icon: SiRedux },
            { name: "HTML5", icon: FaHtml5 },
            { name: "CSS3", icon: FaCss3Alt },
            { name: "Tailwind CSS", icon: SiTailwindcss },
            { name: "Bootstrap", icon: FaBootstrap },
            { name: "JavaScript", icon: FaJs },
            { name: "jQuery", icon: SiJquery },
        ],
    },
    {
        title: "Backend",
        icon: FaServer,
        skills: [
            { name: "Node.js", icon: FaNodeJs },
            { name: "Express.js", icon: SiExpress },
            { name: "Java", icon: FaJava },
            { name: "Spring Boot", icon: SiSpringboot },
            { name: "ASP.NET Core", icon: SiDotnet },
            { name: "C#", icon: FaCode },
            { name: "Entity Framework", icon: FaLayerGroup },
        ],
    },
    {
        title: "Databases",
        icon: FaDatabase,
        skills: [
            { name: "MongoDB", icon: SiMongodb },
            { name: "MySQL", icon: SiMysql },
            { name: "SQL Server", icon: FaDatabase },
            { name: "Firebase", icon: SiFirebase },
            { name: "Redis", icon: SiRedis },
        ],
    },
    {
        title: "Tools & DevOps",
        icon: FaTools,
        skills: [
            { name: "Git", icon: FaGitAlt },
            { name: "GitHub", icon: FaGithub },
            { name: "Docker", icon: SiDocker },
            { name: "GitHub Actions", icon: FaCogs },
            { name: "Postman", icon: SiPostman },
            { name: "Vercel", icon: SiVercel },
            { name: "Netlify", icon: SiNetlify },
            { name: "Linux", icon: FaLinux },
            { name: "Red Hat", icon: SiRedhat },
            { name: "Bash", icon: SiGnubash },
            { name: "SSH", icon: FaTerminal },
            { name: "System Administration", icon: FaServer },
        ],
    },
    {
        title: "Workflow & Testing",
        icon: FaSyncAlt,
        skills: [
            { name: "Agile", icon: FaSyncAlt },
            { name: "Scrum", icon: FaUserFriends },
            { name: "CI/CD", icon: FaCogs },
            { name: "API Integration", icon: FaGlobe },
            { name: "Testing (Jest, Mocha)", icon: SiJest },
        ],
    },
    {
        title: "Soft Skills",
        icon: FaHandshake,
        skills: [
            { name: "Communication", icon: FaComments },
            { name: "Teamwork", icon: FaUserFriends },
            { name: "Problem Solving", icon: FaLightbulb },
            { name: "Adaptability", icon: FaSyncAlt },
            { name: "Time Management", icon: FaClock },
            { name: "Leadership", icon: FaUserTie },
            { name: "Critical Thinking", icon: FaBullseye },
            { name: "Creativity", icon: FaLightbulb },
            { name: "Attention to Detail", icon: FaSearch },
            { name: "Continuous Learning", icon: FaBookOpen },
        ],
    },
];

// Cards alternate between a blue and a yellow accent
const themes = [
    {
        bar: "bg-blue-600",
        tile: "bg-blue-100 text-blue-700",
        chip: "hover:border-blue-400 hover:bg-blue-50 hover:text-blue-700",
    },
    {
        bar: "bg-yellow-400",
        tile: "bg-yellow-100 text-amber-700",
        chip: "hover:border-yellow-400 hover:bg-yellow-50 hover:text-amber-800",
    },
];

const stats = [
    { end: 3, suffix: "+", label: "Years of experience" },
    { end: 10, suffix: "+", label: "Projects delivered" },
    { end: 35, suffix: "%", label: "Faster API performance" },
    { end: 40, suffix: "%", label: "Lower load time" },
];

const details = [
    { label: "Age", value: "21 years old", icon: FaBirthdayCake },
    { label: "Location", value: "Egypt", icon: FaMapMarkerAlt },
    { label: "Phone", value: "+20 1123434175", icon: FaPhoneAlt, href: "tel:+201123434175" },
    { label: "Email", value: "aliyasserakila@gmail.com", icon: FaEnvelope, href: "mailto:aliyasserakila@gmail.com" },
];

const education = [
    {
        title: "Egyptian E-Learning University (EELU)",
        subtitle: "B.Sc. Information Technology",
        period: "2023 – 2027",
        note: "GPA: 3.3",
    },
    {
        title: "Information Technology Institute (ITI)",
        subtitle: "Full-Stack Web Development (.NET Track)",
        period: "Aug – Sep 2025",
        note: "MySQL, C#, ASP.NET, Entity Framework (120 hours)",
    },
    {
        title: "National Telecommunication Institute (NTI)",
        subtitle: "Red Hat System Administration I (RH124) and (RH134)",
        period: "Jun – Jul 2026",
        note: "Linux System Administration – Red Hat (120 hours)",
    },
];

const certificates = [
    "Frontend Web Development – Meta",
    "Responsive Design – Coursera",
    "Java Programming – Udemy",
    "Spring Boot API – Code Academy",
];

const achievements = [
    "Built a full-stack e-commerce system with admin panel and Stripe integration.",
    "Developed a medical booking app used by 500+ users with JWT & Firebase Auth.",
    "Created a responsive portfolio and dashboard, improving UX performance by 40%.",
    "Delivered 10+ projects with 100% on-time completion and high client satisfaction.",
];

const languages = [
    { name: "Arabic", level: "Native", percent: 100 },
    { name: "English", level: "Professional working proficiency", percent: 80 },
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

const inView = { once: true, amount: 0.2 };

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

/* --------------------------- Small components --------------------------- */

const CountUp = ({ end, suffix = "" }) => {
    const ref = useRef(null);
    const visible = useInView(ref, { once: true, amount: 0.6 });
    const reduce = useReducedMotion();
    const [value, setValue] = useState(0);

    useEffect(() => {
        if (!visible) return;
        if (reduce) {
            setValue(end);
            return;
        }
        const controls = animate(0, end, {
            duration: 1.4,
            ease: "easeOut",
            onUpdate: (v) => setValue(Math.round(v)),
        });
        return () => controls.stop();
    }, [visible, end, reduce]);

    return (
        <span ref={ref}>
            {value}
            {suffix}
        </span>
    );
};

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

const SectionTitle = ({ icon: Icon, title, subtitle }) => (
    <Reveal className="mb-8">
        <div className="flex items-center gap-3">
            <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-blue-600 text-white shadow-lg shadow-blue-600/30">
                <Icon aria-hidden="true" />
            </span>
            <h3 className="text-2xl font-bold text-gray-900 sm:text-3xl">
                <motion.span
                    className="box-decoration-clone px-1"
                    style={{
                        backgroundImage: "linear-gradient(transparent 64%, var(--highlight, #FACC15) 64%, var(--highlight, #FACC15) 90%, transparent 90%)",
                        backgroundRepeat: "no-repeat",
                    }}
                    initial={{ backgroundSize: "0% 100%" }}
                    whileInView={{ backgroundSize: "100% 100%" }}
                    viewport={inView}
                    transition={{ duration: 0.8, delay: 0.3, ease: "easeOut" }}
                >
                    {title}
                </motion.span>
            </h3>
        </div>
        {subtitle && <p className="mt-3 text-sm text-gray-500 sm:text-base">{subtitle}</p>}
    </Reveal>
);

const cardBase =
    "rounded-2xl border border-blue-100 bg-white shadow-sm shadow-blue-900/5 transition-shadow duration-300 hover:shadow-lg hover:shadow-blue-900/10";

/* ------------------------------- 3D photo ------------------------------- */

const PhotoCoin = () => {
    const reduce = useReducedMotion();
    const ref = useRef(null);
    const px = useMotionValue(0.5);
    const py = useMotionValue(0.5);
    const sx = useSpring(px, { stiffness: 120, damping: 15, mass: 0.7 });
    const sy = useSpring(py, { stiffness: 120, damping: 15, mass: 0.7 });
    const rotateY = useTransform(sx, [0, 1], [-22, 22]);
    const rotateX = useTransform(sy, [0, 1], [16, -16]);
    const gx = useTransform(sx, [0, 1], [10, 90]);
    const gy = useTransform(sy, [0, 1], [10, 90]);
    const glare = useMotionTemplate`radial-gradient(circle at ${gx}% ${gy}%, rgba(255,255,255,0.6), rgba(255,255,255,0) 50%)`;

    const move = (e) => {
        if (reduce || !ref.current) return;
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
            initial={{ opacity: 0, scale: 0.85 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={inView}
            transition={{ duration: 0.9, ease: EASE }}
            className="relative flex items-center justify-center px-6 py-10"
            style={{ perspective: 1000, touchAction: "pan-y" }}
        >
            <div aria-hidden="true" className="pointer-events-none absolute h-72 w-72 rounded-full bg-yellow-300/40 blur-3xl" />

            <motion.div
                animate={reduce ? undefined : { y: [0, -8, 0] }}
                transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
                style={{ transformStyle: "preserve-3d" }}
            >
                <motion.div
                    style={{
                        rotateX: reduce ? 0 : rotateX,
                        rotateY: reduce ? 0 : rotateY,
                        transformStyle: "preserve-3d",
                    }}
                    className="relative aspect-square w-60 sm:w-72"
                >
                    {/* Coin thickness */}
                    {Array.from({ length: 8 }).map((_, i) => (
                        <div
                            key={i}
                            aria-hidden="true"
                            className="absolute inset-0 rounded-full"
                            style={{
                                transform: `translateZ(${-(i + 1) * 4}px)`,
                                backgroundColor: `hsl(221 83% ${54 - i * 3.5}%)`,
                            }}
                        />
                    ))}

                    {/* Rotating yellow arc */}
                    <motion.div
                        aria-hidden="true"
                        className="absolute -inset-4 rounded-full"
                        style={{
                            z: -16,
                            background: "conic-gradient(from 0deg, #FACC15, rgba(250,204,21,0) 65%)",
                            WebkitMask: "radial-gradient(farthest-side, transparent calc(100% - 7px), #000 calc(100% - 6px))",
                            mask: "radial-gradient(farthest-side, transparent calc(100% - 7px), #000 calc(100% - 6px))",
                        }}
                        animate={reduce ? undefined : { rotate: 360 }}
                        transition={{ duration: 8, repeat: Infinity, ease: "linear" }}
                    />

                    {/* Dashed blue ring */}
                    <motion.div
                        aria-hidden="true"
                        className="absolute -inset-8 rounded-full border-2 border-dashed border-blue-300"
                        style={{ z: -32 }}
                        animate={reduce ? undefined : { rotate: -360 }}
                        transition={{ duration: 40, repeat: Infinity, ease: "linear" }}
                    />

                    {/* Photo */}
                    <div className="absolute inset-0" style={{ transform: "translateZ(0px)" }}>
                        <img
                            src={assets.profile_pic}
                            alt="Ali Yasser"
                            width="288"
                            height="288"
                            draggable={false}
                            className="h-full w-full select-none rounded-full bg-yellow-300 object-cover"
                        />
                        <motion.div
                            aria-hidden="true"
                            style={{ background: glare }}
                            className="pointer-events-none absolute inset-0 rounded-full mix-blend-soft-light"
                        />
                    </div>

                    {/* Floating badges at different depths */}
                    <div className="absolute -left-4 bottom-8 sm:-left-8" style={{ transform: "translateZ(70px)" }}>
                        <motion.div
                            animate={reduce ? undefined : { y: [0, -8, 0] }}
                            transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
                            className="flex items-center gap-2 rounded-full border border-blue-100 bg-white px-3.5 py-2 text-sm font-semibold text-gray-800 shadow-lg shadow-blue-900/10"
                        >
                            <FaMapMarkerAlt className="text-blue-600" aria-hidden="true" /> Egypt
                        </motion.div>
                    </div>
                    <div className="absolute -right-4 top-8 sm:-right-8" style={{ transform: "translateZ(100px)" }}>
                        <motion.div
                            animate={reduce ? undefined : { y: [0, -10, 0] }}
                            transition={{ duration: 5.5, repeat: Infinity, ease: "easeInOut", delay: 1 }}
                            className="rounded-full border-2 border-yellow-400 bg-yellow-300 px-3.5 py-2 text-sm font-bold text-gray-900 shadow-lg"
                        >
                            3+ years
                        </motion.div>
                    </div>
                </motion.div>
            </motion.div>
        </motion.div>
    );
};

/* ------------------------------- Component ------------------------------- */

const About = () => {
    return (
        <MotionConfig reducedMotion="user">
            <section id="about" className="relative overflow-hidden bg-white px-6 py-24 sm:px-12">
                {/* Same background language as the Hero */}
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
                <div aria-hidden="true" className="pointer-events-none absolute -top-40 -left-40 h-[28rem] w-[28rem] rounded-full bg-blue-500/15 blur-3xl" />
                <div aria-hidden="true" className="pointer-events-none absolute top-1/3 -right-40 h-[26rem] w-[26rem] rounded-full bg-yellow-300/30 blur-3xl" />
                <div aria-hidden="true" className="pointer-events-none absolute -bottom-40 -left-40 h-[26rem] w-[26rem] rounded-full bg-blue-500/10 blur-3xl" />

                <div className="relative mx-auto max-w-7xl">
                    {/* Page title */}
                    <Reveal className="mb-16 text-center">
                        <h2 className="text-4xl font-extrabold tracking-tight text-gray-900 sm:text-5xl">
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
                                About Me
                            </motion.span>
                        </h2>
                    </Reveal>

                    {/* ------------------------- Intro ------------------------- */}
                    <Reveal>
                        <div className="grid items-center gap-8 rounded-[2rem] border border-blue-100 bg-white/80 p-6 shadow-xl shadow-blue-900/5 backdrop-blur sm:p-10 lg:grid-cols-[auto_1fr] lg:gap-14">
                            <div className="flex justify-center">
                                <PhotoCoin />
                            </div>

                            <div className="min-w-0 text-center lg:text-left">
                                <p className="text-xl font-semibold text-blue-600">Full-Stack Developer</p>
                                <h3 className="mt-1 text-3xl font-extrabold tracking-tight text-gray-900 sm:text-4xl">
                                    Ali Yasser Ammar
                                </h3>

                                <p className="mx-auto mt-4 max-w-2xl text-base leading-relaxed text-gray-700 sm:text-lg lg:mx-0">
                                    A passionate Full-Stack Developer from Egypt with 3+ years of experience building,
                                    optimizing and deploying web applications. I specialize in{" "}
                                    <strong className="text-blue-600">React.js</strong>,{" "}
                                    <strong className="text-blue-600">Next.js</strong>,{" "}
                                    <span className="rounded bg-yellow-200 px-1 font-semibold text-gray-900">Node.js</span>,{" "}
                                    <span className="rounded bg-yellow-200 px-1 font-semibold text-gray-900">Spring Boot</span> and{" "}
                                    <span className="rounded bg-yellow-200 px-1 font-semibold text-gray-900">.NET</span>, delivering
                                    efficient, scalable and user-friendly systems.
                                </p>
                                <p className="mx-auto mt-3 max-w-2xl leading-relaxed text-gray-600 lg:mx-0">
                                    I care about clean code, performance and intuitive UX, and I keep learning new
                                    technologies to deliver the best experience.
                                </p>

                                {/* Details */}
                                <motion.ul
                                    variants={stagger(0.08)}
                                    initial="hidden"
                                    whileInView="show"
                                    viewport={inView}
                                    className="mt-6 grid gap-3 text-left sm:grid-cols-2"
                                >
                                    {details.map((item) => {
                                        const Icon = item.icon;
                                        const content = (
                                            <>
                                                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl  text-blue-700">
                                                    <Icon aria-hidden="true" />
                                                </span>
                                                <span className="min-w-0">
                                                    <span className="block text-xs text-gray-400">{item.label}</span>
                                                    <span className="block truncate text-sm font-medium text-gray-800">{item.value}</span>
                                                </span>
                                            </>
                                        );
                                        const tile =
                                            "flex items-center gap-3 rounded-xl border border-blue-100 bg-white px-3 py-2.5 transition duration-300";
                                        return (
                                            <motion.li key={item.label} variants={fadeUp}>
                                                {item.href ? (
                                                    <a
                                                        href={item.href}
                                                        className={`${tile} hover:-translate-y-0.5 hover:border-blue-400 hover:shadow-md focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-600`}
                                                    >
                                                        {content}
                                                    </a>
                                                ) : (
                                                    <div className={tile}>{content}</div>
                                                )}
                                            </motion.li>
                                        );
                                    })}
                                </motion.ul>

                                {/* Actions */}
                                <div className="mt-8 flex flex-wrap justify-center gap-3 lg:justify-start">
                                    <a
                                        href={cvFile}
                                        download
                                        className="inline-flex items-center gap-2 rounded-full border-2 border-yellow-400 bg-yellow-300 px-6 py-3 font-semibold text-gray-900 transition duration-300 hover:-translate-y-0.5 hover:bg-yellow-400 focus:outline-none focus-visible:ring-2 focus-visible:ring-yellow-500 focus-visible:ring-offset-2"
                                    >
                                        <FaDownload aria-hidden="true" /> Download CV
                                    </a>
                                    <a
                                        href="https://wa.me/201123434175"
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        className="inline-flex items-center gap-2 rounded-full bg-blue-600 px-6 py-3 font-medium text-white shadow-lg shadow-blue-600/30 transition duration-300 hover:-translate-y-0.5 hover:bg-blue-700 focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 focus-visible:ring-offset-2"
                                    >
                                        <FaWhatsapp aria-hidden="true" /> WhatsApp
                                    </a>
                                    <a
                                        href="mailto:yly741689@gmail.com"
                                        className="inline-flex items-center gap-2 rounded-full border border-blue-200 bg-white px-5 py-3 font-medium text-blue-700 transition duration-300 hover:-translate-y-0.5 hover:border-blue-600 hover:bg-blue-600 hover:text-white focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-600"
                                    >
                                        <FaEnvelope aria-hidden="true" /> Email
                                    </a>
                                    <a
                                        href="https://www.linkedin.com/in/ali-yasser-amer-aa06202a2/"
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        className="inline-flex items-center gap-2 rounded-full border border-blue-200 bg-white px-5 py-3 font-medium text-blue-700 transition duration-300 hover:-translate-y-0.5 hover:border-blue-600 hover:bg-blue-600 hover:text-white focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-600"
                                    >
                                        <FaLinkedin aria-hidden="true" /> LinkedIn
                                    </a>
                                </div>
                            </div>
                        </div>
                    </Reveal>

                    {/* ------------------------- Stats ------------------------- */}
                    <Reveal className="mt-14">
                        <div className="relative overflow-hidden rounded-[2rem] bg-blue-600 p-8 shadow-xl shadow-blue-600/25 sm:p-10">
                            <div aria-hidden="true" className="pointer-events-none absolute -right-16 -top-16 h-64 w-64 rounded-full bg-yellow-300/30 blur-2xl" />
                            <div aria-hidden="true" className="pointer-events-none absolute -bottom-24 -left-10 h-64 w-64 rounded-full border-[28px] border-yellow-300/20" />
                            <motion.dl
                                variants={stagger(0.12)}
                                initial="hidden"
                                whileInView="show"
                                viewport={inView}
                                className="relative grid grid-cols-2 gap-8 lg:grid-cols-4"
                            >
                                {stats.map((stat) => (
                                    <motion.div key={stat.label} variants={fadeUp} className="flex flex-col-reverse text-center">
                                        <dt className="mt-3 text-sm text-blue-100 sm:text-base">{stat.label}</dt>
                                        <dd>
                                            <span className="text-4xl font-extrabold text-white sm:text-5xl">
                                                <CountUp end={stat.end} suffix={stat.suffix} />
                                            </span>
                                            <span aria-hidden="true" className="mx-auto mt-2 block h-1 w-10 rounded-full bg-yellow-300" />
                                        </dd>
                                    </motion.div>
                                ))}
                            </motion.dl>
                        </div>
                    </Reveal>

                    {/* ------------------------- Skills ------------------------- */}
                    <div className="mt-24">
                        <SectionTitle
                            icon={FaCode}
                            title="Skills & Technologies"
                            subtitle="The tools I use to design, build and ship products."
                        />
                        <motion.div
                            variants={stagger(0.12)}
                            initial="hidden"
                            whileInView="show"
                            viewport={{ once: true, amount: 0.1 }}
                            className="grid gap-6 md:grid-cols-2 lg:grid-cols-3"
                        >
                            {skillGroups.map((group, i) => {
                                const GroupIcon = group.icon;
                                const theme = themes[i % 2];
                                return (
                                    <motion.div key={group.title} variants={fadeUp}>
                                        <TiltCard className="h-full">
                                            <div className={`h-full overflow-hidden ${cardBase}`}>
                                                <div className={`h-1.5 ${theme.bar}`} />
                                                <div className="p-5">
                                                    <div className="mb-4 flex items-center gap-3">
                                                        <span className={`flex h-10 w-10 items-center justify-center rounded-xl ${theme.tile}`}>
                                                            <GroupIcon aria-hidden="true" />
                                                        </span>
                                                        <h4 className="text-lg font-semibold text-gray-900">{group.title}</h4>
                                                    </div>
                                                    <motion.ul
                                                        variants={stagger(0.03, 0.15)}
                                                        className="flex flex-wrap gap-2"
                                                    >
                                                        {group.skills.map((skill) => {
                                                            const Icon = skill.icon;
                                                            return (
                                                                <motion.li
                                                                    key={skill.name}
                                                                    variants={{
                                                                        hidden: { opacity: 0, scale: 0.8 },
                                                                        show: { opacity: 1, scale: 1, transition: { duration: 0.35, ease: EASE } },
                                                                    }}
                                                                    className={`inline-flex items-center gap-2 rounded-full border border-gray-200 bg-gray-50 px-3 py-1.5 text-sm text-gray-600 transition-colors duration-200 ${theme.chip}`}
                                                                >
                                                                    <Icon className="text-base" aria-hidden="true" />
                                                                    {skill.name}
                                                                </motion.li>
                                                            );
                                                        })}
                                                    </motion.ul>
                                                </div>
                                            </div>
                                        </TiltCard>
                                    </motion.div>
                                );
                            })}
                        </motion.div>
                    </div>

                    {/* ------------------- Education + Certificates ------------------- */}
                    <div className="mt-24 grid gap-14 lg:grid-cols-2">
                        {/* Education timeline */}
                        <div>
                            <SectionTitle icon={FaGraduationCap} title="Education" />
                            <ol className="relative ml-4 space-y-8">
                                {/* Line that draws itself */}
                                <div aria-hidden="true" className="absolute bottom-0 left-0 top-0 w-0.5 bg-blue-100" />
                                <motion.div
                                    aria-hidden="true"
                                    className="absolute bottom-0 left-0 top-0 w-0.5 origin-top bg-blue-600"
                                    initial={{ scaleY: 0 }}
                                    whileInView={{ scaleY: 1 }}
                                    viewport={{ once: true, amount: 0.3 }}
                                    transition={{ duration: 1.6, ease: "easeInOut" }}
                                />
                                {education.map((item, idx) => (
                                    <motion.li
                                        key={item.title}
                                        className="relative pl-8"
                                        initial={{ opacity: 0, x: -28 }}
                                        whileInView={{ opacity: 1, x: 0 }}
                                        viewport={inView}
                                        transition={{ duration: 0.7, delay: idx * 0.12, ease: EASE }}
                                    >
                                        <span className="absolute -left-[7px] top-6 h-4 w-4 rounded-full border-[3px] border-blue-600 bg-yellow-300 shadow" />
                                        <div className={`${cardBase} p-5`}>
                                            <span className="inline-block rounded-full bg-yellow-200 px-3 py-1 text-xs font-semibold text-gray-900">
                                                {item.period}
                                            </span>
                                            <h4 className="mt-2 font-semibold text-gray-900">{item.title}</h4>
                                            <p className="text-gray-700">{item.subtitle}</p>
                                            <p className="mt-1 text-sm text-gray-500">{item.note}</p>
                                        </div>
                                    </motion.li>
                                ))}
                            </ol>
                        </div>

                        {/* Certificates */}
                        <div>
                            <SectionTitle icon={FaCertificate} title="Certificates" />
                            <motion.ul
                                variants={stagger(0.12)}
                                initial="hidden"
                                whileInView="show"
                                viewport={inView}
                                className="space-y-3"
                            >
                                {certificates.map((cert) => (
                                    <motion.li
                                        key={cert}
                                        variants={{
                                            hidden: { opacity: 0, x: 28 },
                                            show: { opacity: 1, x: 0, transition: { duration: 0.6, ease: EASE } },
                                        }}
                                        whileHover={{ x: 6 }}
                                        className={`flex items-center gap-4 p-4 ${cardBase}`}
                                    >
                                        <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl  text-amber-500">
                                            <FaCertificate aria-hidden="true" />
                                        </span>
                                        <span className="font-medium text-gray-800">{cert}</span>
                                    </motion.li>
                                ))}
                            </motion.ul>
                        </div>
                    </div>

                    {/* ------------------------- Achievements ------------------------- */}
                    <div className="mt-24">
                        <SectionTitle icon={FaTrophy} title="Achievements" />
                        <motion.ul
                            variants={stagger(0.12)}
                            initial="hidden"
                            whileInView="show"
                            viewport={inView}
                            className="grid gap-4 md:grid-cols-2"
                        >
                            {achievements.map((item) => (
                                <motion.li key={item} variants={fadeUp}>
                                    <TiltCard max={4} className="h-full">
                                        <div className={`flex h-full items-start gap-4 p-5 ${cardBase}`}>
                                            <span className="mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-full  text-blue-700">
                                                <FaCheckCircle aria-hidden="true" />
                                            </span>
                                            <span className="leading-relaxed text-gray-700">{item}</span>
                                        </div>
                                    </TiltCard>
                                </motion.li>
                            ))}
                        </motion.ul>
                    </div>

                    {/* ------------------------- Languages ------------------------- */}
                    <div className="mt-24">
                        <SectionTitle icon={FaLanguage} title="Languages" />
                        <motion.div
                            variants={stagger(0.15)}
                            initial="hidden"
                            whileInView="show"
                            viewport={inView}
                            className="grid gap-4 md:grid-cols-2"
                        >
                            {languages.map((lang) => (
                                <motion.div key={lang.name} variants={fadeUp} className={`p-5 ${cardBase}`}>
                                    <div className="flex items-baseline justify-between gap-4">
                                        <span className="font-semibold text-gray-900">{lang.name}</span>
                                        <span className="text-sm text-gray-500">{lang.level}</span>
                                    </div>
                                    <div
                                        className="mt-3 h-2.5 overflow-hidden rounded-full bg-blue-50"
                                        role="img"
                                        aria-label={`${lang.name}: ${lang.level}`}
                                    >
                                        <motion.div
                                            className="h-full rounded-full bg-gradient-to-r from-blue-600 to-blue-500"
                                            initial={{ width: 0 }}
                                            whileInView={{ width: `${lang.percent}%` }}
                                            viewport={{ once: true }}
                                            transition={{ duration: 1.3, delay: 0.3, ease: "easeOut" }}
                                        >
                                            <span className="block h-full w-full rounded-full border-r-4 border-yellow-300" />
                                        </motion.div>
                                    </div>
                                </motion.div>
                            ))}
                        </motion.div>
                    </div>
                </div>
            </section>
        </MotionConfig>
    );
};

export default About;