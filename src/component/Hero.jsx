// import React, { useRef } from "react";
// import { Link } from "react-router-dom";
// import {
//     motion,
//     useMotionValue,
//     useSpring,
//     useTransform,
//     useMotionTemplate,
//     useReducedMotion,
// } from "framer-motion";
// import { assets } from "../assets/assets";
// import {
//     FaGithub,
//     FaLinkedin,
//     FaInstagram,
//     FaFacebook,
//     FaReact,
//     FaNodeJs,
// } from "react-icons/fa6";
// import { SiNextdotjs, SiDotnet } from "react-icons/si";

// /* ------------------------------ Data ------------------------------ */

// const stats = [
//     { value: "3+", label: "Years of experience" },
//     { value: "10+", label: "Projects delivered" },
//     { value: "500+", label: "Users reached" },
// ];

// const socials = [
//     { name: "GitHub", href: "https://github.com/ALI-YAASER", icon: FaGithub, color: "hover:text-black" },
//     { name: "LinkedIn", href: "https://www.linkedin.com/in/ali-yasser-amer-aa06202a2/", icon: FaLinkedin, color: "hover:text-blue-600" },
//     { name: "Instagram", href: "https://www.instagram.com/ali_akila_16/?hl=ar", icon: FaInstagram, color: "hover:text-pink-500" },
//     { name: "Facebook", href: "https://www.facebook.com/profile.php?id=100035505964639", icon: FaFacebook, color: "hover:text-blue-600" },
// ];

// // z = depth (px) in front of the photo, so each chip floats at its own layer in 3D
// const techChips = [
//     { name: "React.js", icon: FaReact, color: "text-blue-500", pos: "top-6 -left-10 lg:-left-16", z: 90, delay: 0 },
//     { name: "Next.js", icon: SiNextdotjs, color: "text-gray-900", pos: "top-1/3 -right-10 lg:-right-16", z: 120, delay: 0.8 },
//     { name: "Node.js", icon: FaNodeJs, color: "text-pink-500", pos: "bottom-28 -left-12 lg:-left-20", z: 130, delay: 1.6 },
//     { name: ".NET", icon: SiDotnet, color: "text-pink-500", pos: "bottom-10 -right-6 lg:-right-10", z: 80, delay: 2.4 },
// ];

// /* --------------------------- Text animation --------------------------- */

// const container = {
//     hidden: {},
//     show: { transition: { staggerChildren: 0.09, delayChildren: 0.1 } },
// };

// const item = {
//     hidden: { opacity: 0, y: 24 },
//     show: { opacity: 1, y: 0, transition: { duration: 0.7, ease: [0.22, 1, 0.36, 1] } },
// };

// /* ------------------------------ 3D Photo ------------------------------ */

// const Photo3D = () => {
//     const reduce = useReducedMotion();
//     const ref = useRef(null);

//     // pointer position inside the card, 0..1
//     const px = useMotionValue(0.5);
//     const py = useMotionValue(0.5);
//     const sx = useSpring(px, { stiffness: 140, damping: 16, mass: 0.6 });
//     const sy = useSpring(py, { stiffness: 140, damping: 16, mass: 0.6 });

//     const rotateY = useTransform(sx, [0, 1], [-20, 20]);
//     const rotateX = useTransform(sy, [0, 1], [18, -18]);

//     // moving light reflection on the photo
//     const glareX = useTransform(sx, [0, 1], [0, 100]);
//     const glareY = useTransform(sy, [0, 1], [0, 100]);
//     const glare = useMotionTemplate`radial-gradient(circle at ${glareX}% ${glareY}%, rgba(255,255,255,0.55), rgba(255,255,255,0) 55%)`;

//     // the glow and shadow shift opposite to the tilt for extra depth
//     const shadowX = useTransform(sx, [0, 1], [24, -24]);

//     const handleMove = (e) => {
//         if (reduce || !ref.current) return;
//         const r = ref.current.getBoundingClientRect();
//         px.set((e.clientX - r.left) / r.width);
//         py.set((e.clientY - r.top) / r.height);
//     };

//     const handleLeave = () => {
//         px.set(0.5);
//         py.set(0.5);
//     };

//     return (
//         <motion.div
//             initial={{ opacity: 0, scale: 0.85, rotateY: -35 }}
//             animate={{ opacity: 1, scale: 1, rotateY: 0 }}
//             transition={{ duration: 1.1, ease: [0.22, 1, 0.36, 1], delay: 0.2 }}
//             className="relative flex justify-center"
//             style={{ perspective: 1200 }}
//         >
//             {/* Ground shadow */}
//             <motion.div
//                 aria-hidden="true"
//                 style={{ x: shadowX }}
//                 className="absolute -bottom-10 left-1/2 h-8 w-48 -translate-x-1/2 rounded-full bg-gray-900/15 blur-xl sm:w-56 lg:w-64"
//             />

//             {/* Idle sway (keeps it alive even without a pointer, e.g. on phones) */}
//             <motion.div
//                 animate={reduce ? undefined : { rotateY: [-6, 6, -6], rotateX: [2, -2, 2], y: [0, -8, 0] }}
//                 transition={{ duration: 9, repeat: Infinity, ease: "easeInOut" }}
//                 style={{ transformStyle: "preserve-3d" }}
//             >
//                 {/* Pointer tilt */}
//                 <motion.div
//                     ref={ref}
//                     onPointerMove={handleMove}
//                     onPointerLeave={handleLeave}
//                     style={{
//                         rotateX: reduce ? 0 : rotateX,
//                         rotateY: reduce ? 0 : rotateY,
//                         transformStyle: "preserve-3d",
//                         touchAction: "pan-y",
//                     }}
//                     className="relative w-56 cursor-grab sm:w-64 md:w-72 lg:w-80"
//                 >
//                     {/* Layer -80: soft glow */}
//                     <div
//                         aria-hidden="true"
//                         className="absolute -inset-8 rounded-[2.5rem] bg-gradient-to-br from-blue-500/30 to-pink-500/30 blur-3xl"
//                         style={{ transform: "translateZ(-80px)" }}
//                     />

//                     {/* Layer -40: gradient plate behind the photo */}
//                     <div
//                         aria-hidden="true"
//                         className="absolute inset-0 rounded-3xl bg-gradient-to-br from-blue-500 to-pink-500 opacity-90"
//                         style={{ transform: "translateZ(-40px) translate(22px, 22px)" }}
//                     />

//                     {/* Layer -20: outline frame */}
//                     <div
//                         aria-hidden="true"
//                         className="absolute inset-0 rounded-3xl border-2 border-gray-300 bg-white/50"
//                         style={{ transform: "translateZ(-20px) translate(11px, 11px)" }}
//                     />

//                     {/* Layer 0: the photo */}
//                     <div className="relative" style={{ transform: "translateZ(0px)" }}>
//                         <img
//                             src={assets.profile_pic}
//                             alt="Ali Yasser"
//                             draggable={false}
//                             className="relative block w-full select-none rounded-3xl border-4 border-white shadow-2xl"
//                         />
//                         {/* Light reflection that follows the pointer */}
//                         <motion.div
//                             aria-hidden="true"
//                             style={{ background: glare }}
//                             className="pointer-events-none absolute inset-0 rounded-3xl mix-blend-soft-light"
//                         />
//                     </div>

//                     {/* Layer +80..130: floating tech chips */}
//                     {techChips.map((chip) => {
//                         const Icon = chip.icon;
//                         return (
//                             <div
//                                 key={chip.name}
//                                 className={`absolute ${chip.pos} hidden sm:block`}
//                                 style={{ transform: `translateZ(${chip.z}px)` }}
//                             >
//                                 <motion.div
//                                     animate={reduce ? undefined : { y: [0, -10, 0] }}
//                                     transition={{ duration: 5, repeat: Infinity, ease: "easeInOut", delay: chip.delay }}
//                                     className="flex items-center gap-2 rounded-full border border-gray-200 bg-white/90 px-3.5 py-2 text-sm font-semibold text-gray-700 shadow-xl backdrop-blur"
//                                 >
//                                     <Icon className={`text-lg ${chip.color}`} aria-hidden="true" />
//                                     {chip.name}
//                                 </motion.div>
//                             </div>
//                         );
//                     })}
//                 </motion.div>
//             </motion.div>
//         </motion.div>
//     );
// };

// /* -------------------------------- Hero -------------------------------- */

// const Hero = () => {
//     return (
//         <section className="relative flex min-h-screen items-center justify-center overflow-hidden bg-gradient-to-b from-white to-gray-50 px-6 py-20 md:py-24">
//             {/* Dot grid, faded toward the edges */}
//             <div
//                 aria-hidden="true"
//                 className="pointer-events-none absolute inset-0 opacity-60"
//                 style={{
//                     backgroundImage: "radial-gradient(#d1d5db 1px, transparent 1px)",
//                     backgroundSize: "26px 26px",
//                     maskImage: "radial-gradient(ellipse at center, black 30%, transparent 75%)",
//                     WebkitMaskImage: "radial-gradient(ellipse at center, black 30%, transparent 75%)",
//                 }}
//             />
//             {/* Background glows */}
//             <div aria-hidden="true" className="pointer-events-none absolute -top-32 -left-32 h-96 w-96 rounded-full bg-blue-500/15 blur-3xl" />
//             <div aria-hidden="true" className="pointer-events-none absolute -bottom-32 -right-32 h-96 w-96 rounded-full bg-pink-500/15 blur-3xl" />

//             <div className="relative mx-auto grid w-full max-w-7xl grid-cols-1 items-center gap-20 md:grid-cols-2 md:gap-12">
//                 {/* ------------------------ Left: Text ------------------------ */}
//                 <motion.div
//                     variants={container}
//                     initial="hidden"
//                     animate="show"
//                     className="space-y-6 text-center md:text-left"
//                 >
//                     <motion.div variants={item}>
//                         <span className="inline-flex items-center gap-2 rounded-full border border-gray-200 bg-white px-4 py-1.5 text-sm font-medium text-gray-700 shadow-sm">
//                             <span className="relative flex h-2.5 w-2.5">
//                                 <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-blue-500 opacity-60 motion-reduce:animate-none" />
//                                 <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-blue-500" />
//                             </span>
//                             Full-Stack Developer
//                         </span>
//                     </motion.div>

//                     <h1 className="text-4xl font-extrabold leading-[1.1] tracking-tight text-gray-900 sm:text-5xl lg:text-6xl">
//                         <motion.span variants={item} className="block">I’m Ali Yasser.</motion.span>
//                         <motion.span variants={item} className="block">I live in Egypt,</motion.span>
//                         <motion.span
//                             variants={item}
//                             className="block bg-gradient-to-r from-blue-500 to-pink-500 bg-clip-text text-transparent"
//                         >
//                             where I build the future.
//                         </motion.span>
//                     </h1>

//                     <motion.p
//                         variants={item}
//                         className="mx-auto max-w-xl text-base leading-relaxed text-gray-700 sm:text-lg md:mx-0"
//                     >
//                         I'm a full-stack developer who crafts modern, responsive front-end experiences using{" "}
//                         <span className="font-semibold text-blue-500">React.js</span> and{" "}
//                         <span className="font-semibold text-blue-500">Next.js</span>, and builds robust backends with{" "}
//                         <span className="font-semibold text-pink-500">Node.js</span> and{" "}
//                         <span className="font-semibold text-pink-500">.Net</span>.
//                     </motion.p>

//                     <motion.p variants={item} className="mx-auto max-w-xl text-gray-600 md:mx-0">
//                         Currently pursuing a degree in Information Technology at <strong>EELU</strong> with a GPA
//                         of <strong>3.3</strong>, combining academic knowledge with real-world projects to deliver
//                         clean, scalable, and high-performing applications.
//                     </motion.p>

//                     {/* Buttons */}
//                     <motion.div
//                         variants={item}
//                         className="flex flex-col justify-center gap-4 pt-2 sm:flex-row md:justify-start"
//                     >
//                         <Link
//                             to="/contact"
//                             className="group flex items-center justify-center gap-2 rounded-full bg-gray-900 px-8 py-3 font-medium text-white shadow-lg transition duration-300 hover:-translate-y-0.5 hover:bg-black hover:shadow-xl focus:outline-none focus-visible:ring-2 focus-visible:ring-gray-700 focus-visible:ring-offset-2"
//                         >
//                             Connect with me
//                             <img
//                                 src={assets.right_arrow_white}
//                                 alt=""
//                                 aria-hidden="true"
//                                 className="w-5 transition-transform duration-300 group-hover:translate-x-1"
//                             />
//                         </Link>

//                         <a
//                             href="/Ali Yasser Akila.pdf"
//                             download
//                             className="group flex items-center justify-center gap-2 rounded-full border border-gray-300 bg-white px-8 py-3 font-medium text-gray-900 transition duration-300 hover:-translate-y-0.5 hover:border-gray-900 focus:outline-none focus-visible:ring-2 focus-visible:ring-gray-700 focus-visible:ring-offset-2"
//                         >
//                             My Resume
//                             <img
//                                 src={assets.download_icon}
//                                 alt=""
//                                 aria-hidden="true"
//                                 className="w-5 transition-transform duration-300 group-hover:translate-y-0.5"
//                             />
//                         </a>
//                     </motion.div>

//                     {/* Social icons */}
//                     <motion.div variants={item} className="flex justify-center gap-3 md:justify-start">
//                         {socials.map((social) => {
//                             const Icon = social.icon;
//                             return (
//                                 <a
//                                     key={social.name}
//                                     href={social.href}
//                                     target="_blank"
//                                     rel="noopener noreferrer"
//                                     aria-label={social.name}
//                                     title={social.name}
//                                     className={`flex h-11 w-11 items-center justify-center rounded-full border border-gray-200 bg-white text-xl text-gray-600 shadow-sm transition duration-300 hover:-translate-y-0.5 hover:shadow-md focus:outline-none focus-visible:ring-2 focus-visible:ring-gray-700 ${social.color}`}
//                                 >
//                                     <Icon aria-hidden="true" />
//                                 </a>
//                             );
//                         })}
//                     </motion.div>

//                     {/* Stats */}
//                     <motion.dl
//                         variants={item}
//                         className="mx-auto grid max-w-md grid-cols-3 divide-x divide-gray-200 border-t border-gray-200 pt-6 md:mx-0"
//                     >
//                         {stats.map((stat) => (
//                             <div key={stat.label} className="flex flex-col-reverse px-2 first:pl-0 sm:px-4">
//                                 <dt className="mt-0.5 text-xs text-gray-500 sm:text-sm">{stat.label}</dt>
//                                 <dd className="text-2xl font-extrabold text-gray-900 sm:text-3xl">{stat.value}</dd>
//                             </div>
//                         ))}
//                     </motion.dl>
//                 </motion.div>

//                 {/* ------------------------ Right: 3D Photo ------------------------ */}
//                 <Photo3D />
//             </div>
//         </section>
//     );
// };

// export default Hero;

import React, { useRef } from "react";
import { Link } from "react-router-dom";
import {
    motion,
    useMotionValue,
    useSpring,
    useTransform,
    useMotionTemplate,
    useReducedMotion,
} from "framer-motion";
import { assets } from "../assets/assets";
import {
    FaGithub,
    FaLinkedin,
    FaInstagram,
    FaFacebook,
    FaReact,
    FaNodeJs,
} from "react-icons/fa6";
import { SiNextdotjs, SiDotnet } from "react-icons/si";

/* ------------------------------ Data ------------------------------ */

const stats = [
    { value: "3+", label: "Years of experience" },
    { value: "10+", label: "Projects delivered" },
    { value: "500+", label: "Users reached" },
];

const socials = [
    { name: "GitHub", href: "https://github.com/ALI-YAASER", icon: FaGithub },
    { name: "LinkedIn", href: "https://www.linkedin.com/in/ali-yasser-amer-aa06202a2/", icon: FaLinkedin },
    { name: "Instagram", href: "https://www.instagram.com/ali_akila_16/?hl=ar", icon: FaInstagram },
    { name: "Facebook", href: "https://www.facebook.com/profile.php?id=100035505964639", icon: FaFacebook },
];

// Chips orbit around the photo in real 3D. `angle` is the starting position on the orbit.
const orbitChips = [
    { name: "React.js", icon: FaReact, color: "text-blue-600", angle: 0 },
    { name: "Next.js", icon: SiNextdotjs, color: "text-gray-900", angle: 90 },
    { name: "Node.js", icon: FaNodeJs, color: "text-amber-500", angle: 180 },
    { name: ".NET", icon: SiDotnet, color: "text-blue-800", angle: 270 },
];

const ORBIT_SECONDS = 22;
const COIN_LAYERS = 9; // stacked discs that fake the thickness of a 3D coin

/* --------------------------- Text animation --------------------------- */

const container = {
    hidden: {},
    show: { transition: { staggerChildren: 0.09, delayChildren: 0.1 } },
};

const item = {
    hidden: { opacity: 0, y: 24 },
    show: { opacity: 1, y: 0, transition: { duration: 0.7, ease: [0.22, 1, 0.36, 1] } },
};

/* ------------------------------ 3D Scene ------------------------------ */

const Scene3D = () => {
    const reduce = useReducedMotion();
    const ref = useRef(null);

    const px = useMotionValue(0.5);
    const py = useMotionValue(0.5);
    const sx = useSpring(px, { stiffness: 120, damping: 15, mass: 0.7 });
    const sy = useSpring(py, { stiffness: 120, damping: 15, mass: 0.7 });

    const rotateY = useTransform(sx, [0, 1], [-24, 24]);
    const rotateX = useTransform(sy, [0, 1], [18, -18]);

    const glareX = useTransform(sx, [0, 1], [10, 90]);
    const glareY = useTransform(sy, [0, 1], [10, 90]);
    const glare = useMotionTemplate`radial-gradient(circle at ${glareX}% ${glareY}%, rgba(255,255,255,0.6), rgba(255,255,255,0) 50%)`;

    const shadowX = useTransform(sx, [0, 1], [30, -30]);

    const handleMove = (e) => {
        if (reduce || !ref.current) return;
        const r = ref.current.getBoundingClientRect();
        px.set((e.clientX - r.left) / r.width);
        py.set((e.clientY - r.top) / r.height);
    };
    const handleLeave = () => {
        px.set(0.5);
        py.set(0.5);
    };

    return (
        <motion.div
            ref={ref}
            onPointerMove={handleMove}
            onPointerLeave={handleLeave}
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1, ease: [0.22, 1, 0.36, 1], delay: 0.2 }}
            className="relative flex items-center justify-center py-10 [--r:128px] sm:[--r:190px] lg:[--r:240px]"
            style={{ perspective: 1100, touchAction: "pan-y" }}
        >
            {/* Big soft yellow blob behind everything */}
            <div
                aria-hidden="true"
                className="pointer-events-none absolute h-[22rem] w-[22rem] rounded-full bg-yellow-300/40 blur-3xl sm:h-[28rem] sm:w-[28rem]"
            />

            {/* Ground shadow */}
            <motion.div
                aria-hidden="true"
                style={{ x: shadowX }}
                className="pointer-events-none absolute bottom-0 h-8 w-56 rounded-full bg-blue-900/20 blur-xl sm:w-72"
            />

            {/* Idle float */}
            <motion.div
                animate={reduce ? undefined : { y: [0, -10, 0] }}
                transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
                style={{ transformStyle: "preserve-3d" }}
            >
                {/* Pointer tilt */}
                <motion.div
                    style={{
                        rotateX: reduce ? 0 : rotateX,
                        rotateY: reduce ? 0 : rotateY,
                        transformStyle: "preserve-3d",
                    }}
                    className="relative aspect-square w-60 sm:w-72 lg:w-[22rem]"
                >
                    {/* Coin thickness: stacked blue discs behind the photo */}
                    {Array.from({ length: COIN_LAYERS }).map((_, i) => (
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

                    {/* Back disc with a soft shadow */}
                    <div
                        aria-hidden="true"
                        className="absolute inset-0 rounded-full bg-blue-900/40 blur-2xl"
                        style={{ transform: "translateZ(-70px) scale(0.95)" }}
                    />

                    {/* Rotating yellow arc ring */}
                    <motion.div
                        aria-hidden="true"
                        className="absolute -inset-5 rounded-full"
                        style={{
                            z: -20,
                            background: "conic-gradient(from 0deg, #FACC15, rgba(250,204,21,0) 65%)",
                            WebkitMask: "radial-gradient(farthest-side, transparent calc(100% - 7px), #000 calc(100% - 6px))",
                            mask: "radial-gradient(farthest-side, transparent calc(100% - 7px), #000 calc(100% - 6px))",
                        }}
                        animate={reduce ? undefined : { rotate: 360 }}
                        transition={{ duration: 8, repeat: Infinity, ease: "linear" }}
                    />

                    {/* Dashed blue ring, rotating the other way */}
                    <motion.div
                        aria-hidden="true"
                        className="absolute -inset-10 rounded-full border-2 border-dashed border-blue-300"
                        style={{ z: -40 }}
                        animate={reduce ? undefined : { rotate: -360 }}
                        transition={{ duration: 40, repeat: Infinity, ease: "linear" }}
                    />

                    {/* The photo */}
                    <div className="absolute inset-0" style={{ transform: "translateZ(0px)" }}>
                        <img
                            src={assets.profile_pic}
                            alt="Ali Yasser"
                            draggable={false}
                            className="h-full w-full select-none rounded-full object-cover"
                        />
                        <motion.div
                            aria-hidden="true"
                            style={{ background: glare }}
                            className="pointer-events-none absolute inset-0 rounded-full mix-blend-soft-light"
                        />
                    </div>

                    {/* Orbit: chips circle around the photo, passing in front of and behind it */}
                    <div
                        aria-hidden="false"
                        className="pointer-events-none absolute inset-0"
                        style={{ transform: "rotateX(-16deg)", transformStyle: "preserve-3d" }}
                    >
                        <motion.div
                            className="absolute inset-0"
                            style={{ transformStyle: "preserve-3d" }}
                            animate={reduce ? undefined : { rotateY: 360 }}
                            transition={{ duration: ORBIT_SECONDS, repeat: Infinity, ease: "linear" }}
                        >
                            {orbitChips.map((chip) => {
                                const Icon = chip.icon;
                                return (
                                    <div
                                        key={chip.name}
                                        className="absolute left-1/2 top-1/2"
                                        style={{
                                            transform: `rotateY(${chip.angle}deg) translateZ(var(--r))`,
                                            transformStyle: "preserve-3d",
                                        }}
                                    >
                                        {/* Counter-rotation so the chip always faces the viewer */}
                                        <motion.div
                                            className="absolute"
                                            style={{ rotateY: -chip.angle, rotateX: 16, transformStyle: "preserve-3d" }}
                                            animate={reduce ? undefined : { rotateY: [-chip.angle, -chip.angle - 360] }}
                                            transition={{ duration: ORBIT_SECONDS, repeat: Infinity, ease: "linear" }}
                                        >
                                            <div className="-translate-x-1/2 -translate-y-1/2 whitespace-nowrap">
                                                <div className="flex items-center gap-2 rounded-full border border-blue-100 bg-white px-2.5 py-2 text-sm font-semibold text-gray-800 shadow-lg shadow-blue-900/10 sm:px-3.5">
                                                    <Icon className={`text-xl ${chip.color}`} aria-hidden="true" />
                                                    <span className="hidden sm:inline">{chip.name}</span>
                                                    <span className="sr-only sm:hidden">{chip.name}</span>
                                                </div>
                                            </div>
                                        </motion.div>
                                    </div>
                                );
                            })}
                        </motion.div>
                    </div>
                </motion.div>
            </motion.div>
        </motion.div>
    );
};

/* -------------------------------- Hero -------------------------------- */

const Hero = () => {
    const reduce = useReducedMotion();

    return (
        <section className="relative flex min-h-screen items-center justify-center overflow-hidden bg-white px-6 py-20 md:py-24">
            {/* Faint dot grid */}
            <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0"
                style={{
                    backgroundImage: "radial-gradient(var(--dot-grid, #dbeafe) 1.2px, transparent 1.2px)",
                    backgroundSize: "28px 28px",
                    maskImage: "radial-gradient(ellipse at center, black 25%, transparent 75%)",
                    WebkitMaskImage: "radial-gradient(ellipse at center, black 25%, transparent 75%)",
                }}
            />
            {/* Corner glows */}
            <div aria-hidden="true" className="pointer-events-none absolute -top-40 -left-40 h-[28rem] w-[28rem] rounded-full bg-blue-500/15 blur-3xl" />
            <div aria-hidden="true" className="pointer-events-none absolute -bottom-40 -right-40 h-[28rem] w-[28rem] rounded-full bg-yellow-300/30 blur-3xl" />

            <div className="relative mx-auto grid w-full max-w-7xl grid-cols-1 items-center gap-16 lg:grid-cols-[1.1fr_1fr] lg:gap-8">
                {/* ------------------------ Left: Text ------------------------ */}
                <motion.div
                    variants={container}
                    initial="hidden"
                    animate="show"
                    className="space-y-6 text-center lg:text-left"
                >
                    <motion.div variants={item}>
                        <span className="inline-flex items-center gap-2 rounded-full border border-blue-100 bg-white px-4 py-1.5 text-sm font-medium text-gray-700 shadow-sm">
                            <span className="relative flex h-2.5 w-2.5">
                                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-yellow-400 opacity-70 motion-reduce:animate-none" />
                                <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-yellow-400" />
                            </span>
                            Full-Stack Developer
                        </span>
                    </motion.div>

                    <h1 className="text-4xl font-extrabold leading-[1.12] tracking-tight text-gray-900 sm:text-5xl xl:text-[3.5rem]">
                        <motion.span variants={item} className="block">I’m Ali Yasser.</motion.span>
                        <motion.span variants={item} className="block">I live in Egypt,</motion.span>
                        <motion.span variants={item} className="block text-blue-600">
                            <motion.span
                                className="box-decoration-clone px-1"
                                style={{
                                    backgroundImage: "linear-gradient(transparent 62%, var(--highlight, #FACC15) 62%, var(--highlight, #FACC15) 90%, transparent 90%)",
                                    backgroundRepeat: "no-repeat",
                                }}
                                initial={{ backgroundSize: reduce ? "100% 100%" : "0% 100%" }}
                                animate={{ backgroundSize: "100% 100%" }}
                                transition={{ duration: 0.9, delay: 0.9, ease: "easeOut" }}
                            >
                                where I build the future.
                            </motion.span>
                        </motion.span>
                    </h1>

                    <motion.p
                        variants={item}
                        className="mx-auto max-w-xl text-base leading-relaxed text-gray-700 sm:text-lg lg:mx-0"
                    >
                        I'm a full-stack developer who crafts modern, responsive front-end experiences using{" "}
                        <span className="font-semibold text-blue-600">React.js</span> and{" "}
                        <span className="font-semibold text-blue-600">Next.js</span>, and builds robust backends with{" "}
                        <span className="rounded bg-yellow-200 px-1 font-semibold text-gray-900">Node.js</span> and{" "}
                        <span className="rounded bg-yellow-200 px-1 font-semibold text-gray-900">.Net</span>.
                    </motion.p>

                    <motion.p variants={item} className="mx-auto max-w-xl text-gray-600 lg:mx-0">
                        Currently pursuing a degree in Information Technology at <strong>EELU</strong> with a GPA
                        of <strong>3.3</strong>, combining academic knowledge with real-world projects to deliver
                        clean, scalable, and high-performing applications.
                    </motion.p>

                    {/* Buttons */}
                    <motion.div
                        variants={item}
                        className="flex flex-col justify-center gap-4 pt-2 sm:flex-row lg:justify-start"
                    >
                        <Link
                            to="/contact"
                            className="group flex items-center justify-center gap-2 rounded-full bg-blue-600 px-8 py-3 font-medium text-white shadow-lg shadow-blue-600/30 transition duration-300 hover:-translate-y-0.5 hover:bg-blue-700 focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 focus-visible:ring-offset-2"
                        >
                            Connect with me
                            <img
                                src={assets.right_arrow_white}
                                alt=""
                                aria-hidden="true"
                                className="w-5 transition-transform duration-300 group-hover:translate-x-1"
                            />
                        </Link>

                        <a
                            href="/Ali Yasser Akila.pdf"
                            download
                            className="group flex items-center justify-center gap-2 rounded-full border-2 border-yellow-400 bg-yellow-300 px-8 py-3 font-medium text-gray-900 transition duration-300 hover:-translate-y-0.5 hover:bg-yellow-400 focus:outline-none focus-visible:ring-2 focus-visible:ring-yellow-500 focus-visible:ring-offset-2"
                        >
                            My Resume
                            <img
                                src={assets.download_icon}
                                alt=""
                                aria-hidden="true"
                                className="w-5 transition-transform duration-300 group-hover:translate-y-0.5"
                            />
                        </a>
                    </motion.div>

                    {/* Social icons */}
                    <motion.div variants={item} className="flex justify-center gap-3 lg:justify-start">
                        {socials.map((social) => {
                            const Icon = social.icon;
                            return (
                                <a
                                    key={social.name}
                                    href={social.href}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    aria-label={social.name}
                                    title={social.name}
                                    className="flex h-11 w-11 items-center justify-center rounded-full border border-blue-100 bg-white text-xl text-blue-700 shadow-sm transition duration-300 hover:-translate-y-0.5 hover:border-blue-600 hover:bg-blue-600 hover:text-white focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-600"
                                >
                                    <Icon aria-hidden="true" />
                                </a>
                            );
                        })}
                    </motion.div>

                   
                </motion.div>

                {/* ------------------------ Right: 3D Scene ------------------------ */}
                <Scene3D />
            </div>
        </section>
    );
};

export default Hero;