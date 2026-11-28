// import React, { useEffect } from "react";
// import AOS from "aos";
// import {assets} from "../assets/assets.js";
// import "aos/dist/aos.css";

// const projects = [
//     {
//         title: "Alsultan Center Management System",
//         description: "A full-stack Website Management system with patient/doctor/pharmacy portals and real-time appointments.",
//         github: "https://github.com/ALI-YAASER/",
//         live: "https://center-alsultan.vercel.app/",
//         skills: ["React", "Next.js",  "Tailwind CSS", "Redux", "Node.js", "Express", "MongoDB", "JWT", "Multer"],
//         images: [
//             assets.Alsultan_hero,
//             assets.Alsultan_product,
//             assets.Alsultan_service,
//             assets.Alsultan_pharmacy,
//             assets.Alsultan_pharmacymang,
//             assets.Alsultan_doctor,
//             assets.Alsultan_doctormang,
//             assets.Alsultan_roshate,
//             assets.Alsultan_roshatemange
//         ],  
//     },
//     {
//         title: "Appointment Doctor App",
//         description: "A full-stack medical booking system with patient/doctor portals and real-time appointments.",
//         github: "https://github.com/ALI-YAASER/Appointment-doctor",
//         live: "https://appointment-doctor-5be8.vercel.app/",
//         skills: ["React", "Node.js", "Express", "MongoDB", "JWT", "Multer"],
//         images: [
//             assets.appoinment1,
//             assets.appoinment2,
//             assets.appoinment3,
//             assets.appoinment,
//         ],
//     },
//     {
//         title: "Loliat E-Commerce Website",
//         description: "An online shopping platform with product listings, cart, user auth, and order management.",
//         github: "https://github.com/ALI-YAASER/",
//         live: "https://lolita-store.vercel.app/",
//         skills: ["React", "Next.js",  "Tailwind CSS", "Redux", "Node.js", "Express", "MongoDB", "JWT", "Multer"],
//         images: [
//             assets.Loliat_home,
//             assets.Loliat_about,
//             assets.Loliat_login,    
//             assets.Loliat_card,
//             assets.Loliat_check,
//             assets.Loliat_list,
//             assets.Loliat_product,
//             assets.Loliat_order,
//         ],  
//     },
//      {
//     title: "E-Commerce Full Stack",
//     description:
//         "A modern full-stack e-commerce platform featuring secure authentication, product management, shopping cart, online payments, order tracking, and a responsive user-friendly interface.",
//     github: "https://github.com/ALI-YAASER/Almadina.git",
//     live: "https://almadinahalmunawarah1.vercel.app",
//     skills: [
//         "React",
//         "Redux",
//         "Tailwind CSS",
//         "Node.js",
//         "Express",
//         "MongoDB",
//         "Stripe"
//     ],
//     images: [
//         assets.home1,
//         assets.home2,
//         assets.placeorder,
//         assets.home3,
//         assets.product,
//         assets.about,
//         assets.cart,
//         assets.list,
//         assets.add,
//         assets.orders,
//         assets.chargering
//     ],
// },
//     {
//         title: "E-Commerce Full Stack",
//         description: "An online shopping platform with product listings, cart, user auth, and order management.",
//         github: "https://github.com/ALI-YAASER/e-commerce-fullStack",
//         live: "https://e-commerce-frontend-gamma-eight.vercel.app",
//         skills: ["React", "Redux","Tailwind CSS", "Node.js", "Express", "MongoDB", "Stripe"],
//         images: [
//             assets.ecommerce1,
//             assets.eco4,
//             assets.eco2,
//             assets.ecommerce2,
//             assets.eco3,
//             assets.ecommerce3,
//             assets.eco1,
            
//         ],
//     },

 
    
//     {
//         title: "Landing Page  Cool Star Smart Water Dispenser",
//         description: "A single-product landing page showcasing the Cool Star Smart Water Dispenser, highlighting its design, discounted pricing, customer reviews, and an easy “Order Now” option to drive quick purchasing decisions.",
//         github: "https://github.com/ALI-YAASER/cool-star",
//         live: "https://cool-star.vercel.app/",
//         skills: ["HTML", "CSS", "JavaScript"],
//         images: [
//             assets.cool_start,
//             assets.landing,
//             assets.landing1
            
//         ],
//     },

//     {
//         title: "Education Website",
//         description: "A responsive education-themed site with landing page, course listings, and contact section.",
//         github: "https://github.com/ALI-YAASER/Eduction-website",
//         live: "https://eduction-website-beta.vercel.app/",
//         skills: ["HTML", "CSS", "JavaScript"],
//         images: [
//             assets.eduction1,
//             assets.eduction2,
//         ],
//     },
//     {
//         title: "HTML/CSS Static Design",
//         description: "A clean and modern design built using just HTML5 and CSS3. Great for portfolios or landing pages.",
//         github: "https://github.com/ALI-YAASER/Project-HTML-CSS",
//         live: "https://project-html-css-nu.vercel.app/",
//         skills: ["HTML", "CSS"],
//         images: [
//             assets.html_css
//         ],
//     },
//     {
//         title: "Simple Store",
//         description: "A clean and simple e-commerce store with product listing, cart, and responsive layout.",
//         github: "https://github.com/ALI-YAASER/Simple-Store",
//         live: "https://simple-store-eight.vercel.app/",
//         skills: ["HTML", "CSS", "JavaScript"],
//         images: [assets.soter1, assets.soter2],
//     },
//     {
//         title: "XO Game",
//         description: "A fun, browser-based XO (Tic Tac Toe) game using HTML, CSS, and JavaScript.",
//         github: "https://github.com/ALI-YAASER/XO-Game",
//         live: "https://xo-game-omega.vercel.app/",
//         skills: ["JavaScript", "HTML", "CSS"],
//         images: [
//             assets.ox
//         ],
//     },
// ];

// const Projects = () => {
//     useEffect(() => {
//         AOS.init({ duration: 1000 });
//     }, []);

//     return (
//         <section id="projects" className="py-20 px-6 md:px-12 bg-gradient-to-b from-gray-50 to-white">
//             <div className="text-center mb-12">
//                 <h2 className="text-4xl sm:text-5xl font-bold inline-flex text-gray-800"><img src={assets.web_icon} alt='..' className='w-8 h-8 md:w-10 md:h-10 mx-3 my-3'/> My Projects</h2>
//                 <p className="text-gray-600 mt-3">Some of the best work I've built across full stack, UI, and backend.</p>
//                 <div className="mt-3 mx-auto w-24 h-1 bg-blue-500 rounded-full"></div>
//             </div>

//             <div className="space-y-16 max-w-6xl mx-auto">
//                 {projects.map((project, index) => (
//                     <div
//                         key={index}
//                         className="relative bg-white border border-blue-100 rounded-2xl shadow-md hover:shadow-xl transition-all duration-500 p-6 md:p-10 group"
//                         data-aos="fade-up"
//                     >
//                         {/* Gradient Line */}
//                         <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-blue-500 to-purple-500 rounded-t-2xl" />

//                         {/* Title */}
//                         <h3 className="text-2xl font-semibold text-gray-800 mb-2 group-hover:text-blue-600 transition">
//                             {project.title}
//                         </h3>
//                         <p className="text-gray-600 mb-4">{project.description}</p>

//                         {/* Project Images */}
//                         <div className="flex gap-4 overflow-x-auto pb-2 scrollbar-thin scrollbar-thumb-gray-300">
//                             {project.images.map((img, i) => (
//                                 <img
//                                     key={i}
//                                     src={img}
//                                     alt={`${project.title} image ${i + 1}`}
//                                     className="h-48 w-auto rounded-xl border shadow-sm hover:scale-105 transition"
//                                 />
//                             ))}
//                         </div>

//                         {/* Skills */}
//                         <div className="flex flex-wrap gap-2 text-sm mt-5 mb-6">
//                             {project.skills.map((skill, i) => (
//                                 <span
//                                     key={i}
//                                     className="bg-gray-100 text-gray-700 px-3 py-1 rounded-full hover:bg-blue-100 transition"
//                                 >
//               {skill}
//             </span>
//                             ))}
//                         </div>

//                         {/* Project Links */}
//                         <div className="flex flex-wrap gap-4 mt-auto">
//                             <a
//                                 href={project.github}
//                                 target="_blank"
//                                 rel="noopener noreferrer"
//                                 className="bg-gray-200 text-gray-800 px-4 py-2 rounded-lg font-medium hover:bg-blue-600 hover:text-white transition"
//                             >
//                                 🔗 GitHub
//                             </a>
//                             <a
//                                 href={project.live}
//                                 target="_blank"
//                                 rel="noopener noreferrer"
//                                 className="bg-green-100 text-green-800 px-4 py-2 rounded-lg font-medium hover:bg-green-600 hover:text-white transition"
//                             >
//                                 🌐 Live Demo
//                             </a>
//                         </div>
//                     </div>
//                 ))}
//             </div>
//         </section>

//     );
// };

// export default Projects;



import React, { useEffect, useMemo, useRef, useState } from "react";
import {
    AnimatePresence,
    motion,
    MotionConfig,
    useMotionValue,
    useReducedMotion,
    useSpring,
    useTransform,
} from "framer-motion";
import { assets } from "../assets/assets.js";
import {
    FaGithub,
    FaExternalLinkAlt,
    FaExpand,
    FaTimes,
    FaChevronLeft,
    FaChevronRight,
    FaFolderOpen,
} from "react-icons/fa";

/* ------------------------------ Data ------------------------------ */

const projects = [
    {
        title: "Alsultan Center Management System",
        category: "Full-Stack",
        description:
            "A full-stack medical center management platform with patient, doctor, and pharmacy portals, electronic prescriptions, and real-time appointments.",
        github: "https://github.com/ALI-YAASER/",
        live: "https://center-alsultan.vercel.app/",
        skills: ["React", "Next.js", "Tailwind CSS", "Redux", "Node.js", "Express", "MongoDB", "JWT", "Multer"],
        images: [
            assets.Alsultan_hero,
            assets.Alsultan_product,
            assets.Alsultan_service,
            assets.Alsultan_pharmacy,
            assets.Alsultan_pharmacymang,
            assets.Alsultan_doctor,
            assets.Alsultan_doctormang,
            assets.Alsultan_roshate,
            assets.Alsultan_roshatemange,
        ],
    },
    {
        title: "Appointment Doctor App",
        category: "Full-Stack",
        description:
            "A full-stack medical booking system with patient and doctor portals, role-based access, and real-time appointment scheduling.",
        github: "https://github.com/ALI-YAASER/Appointment-doctor",
        live: "https://appointment-doctor-5be8.vercel.app/",
        skills: ["React", "Node.js", "Express", "MongoDB", "JWT", "Multer"],
        images: [
            assets.appoinment1,
            assets.appoinment2,
            assets.appoinment3,
            assets.appoinment,
        ],
    },
    {
        title: "Loliat E-Commerce Website",
        category: "Full-Stack",
        description:
            "An online shopping platform with product catalogs, cart state management, authentication, checkout, and order tracking.",
        github: "https://github.com/ALI-YAASER/",
        live: "https://lolita-store.vercel.app/",
        skills: ["React", "Next.js", "Tailwind CSS", "Redux", "Node.js", "Express", "MongoDB", "JWT", "Multer"],
        images: [
            assets.Loliat_home,
            assets.Loliat_about,
            assets.Loliat_login,
            assets.Loliat_card,
            assets.Loliat_check,
            assets.Loliat_list,
            assets.Loliat_product,
            assets.Loliat_order,
        ],
    },
    {
        title: "Almadina E-Commerce Full Stack",
        category: "Full-Stack",
        description:
            "A modern full-stack e-commerce platform featuring secure authentication, product management, shopping cart, Stripe payments, order tracking, and admin controls.",
        github: "https://github.com/ALI-YAASER/Almadina.git",
        live: "https://almadinahalmunawarah1.vercel.app",
        skills: ["React", "Redux", "Tailwind CSS", "Node.js", "Express", "MongoDB", "Stripe"],
        images: [
            assets.home1,
            assets.home2,
            assets.placeorder,
            assets.home3,
            assets.product,
            assets.about,
            assets.cart,
            assets.list,
            assets.add,
            assets.orders,
            assets.chargering,
        ],
    },
    {
        title: "E-Commerce Full Stack Platform",
        category: "Full-Stack",
        description:
            "An online shopping platform with product listings, shopping cart, user authentication, Stripe checkout, and order management.",
        github: "https://github.com/ALI-YAASER/e-commerce-fullStack",
        live: "https://e-commerce-frontend-gamma-eight.vercel.app",
        skills: ["React", "Redux", "Tailwind CSS", "Node.js", "Express", "MongoDB", "Stripe"],
        images: [
            assets.ecommerce1,
            assets.eco4,
            assets.eco2,
            assets.ecommerce2,
            assets.eco3,
            assets.ecommerce3,
            assets.eco1,
        ],
    },
    {
        title: "Cool Star Smart Water Dispenser Landing Page",
        category: "HTML / CSS / JS",
        description:
            "A single-product landing page showcasing the Cool Star Smart Water Dispenser with product highlights, discounted pricing, customer reviews, and quick ordering.",
        github: "https://github.com/ALI-YAASER/cool-star",
        live: "https://cool-star.vercel.app/",
        skills: ["HTML", "CSS", "JavaScript"],
        images: [assets.cool_start, assets.landing, assets.landing1],
    },
    {
        title: "Education Website",
        category: "HTML / CSS / JS",
        description:
            "A responsive education-themed website featuring a hero landing section, structured course listings, and a contact section.",
        github: "https://github.com/ALI-YAASER/Eduction-website",
        live: "https://eduction-website-beta.vercel.app/",
        skills: ["HTML", "CSS", "JavaScript"],
        images: [assets.eduction1, assets.eduction2],
    },
    {
        title: "HTML/CSS Static Design",
        category: "HTML / CSS / JS",
        description:
            "A clean, modern layout crafted with semantic HTML5 and CSS3—ideal for landing pages and showcase templates.",
        github: "https://github.com/ALI-YAASER/Project-HTML-CSS",
        live: "https://project-html-css-nu.vercel.app/",
        skills: ["HTML", "CSS"],
        images: [assets.html_css],
    },
    {
        title: "Simple Store",
        category: "HTML / CSS / JS",
        description:
            "A clean and responsive storefront interface with product cards, cart interaction, and straightforward navigation.",
        github: "https://github.com/ALI-YAASER/Simple-Store",
        live: "https://simple-store-eight.vercel.app/",
        skills: ["HTML", "CSS", "JavaScript"],
        images: [assets.soter1, assets.soter2],
    },
    {
        title: "XO Game",
        category: "HTML / CSS / JS",
        description:
            "An interactive browser-based Tic-Tac-Toe (XO) game built with vanilla JavaScript, HTML5, and CSS3.",
        github: "https://github.com/ALI-YAASER/XO-Game",
        live: "https://xo-game-omega.vercel.app/",
        skills: ["JavaScript", "HTML", "CSS"],
        images: [assets.ox],
    },
];

const filters = ["All", "Full-Stack", "Frontend"];

// Alternating blue and yellow accents matching About & Services (Light Mode)
const themes = [
    {
        bar: "bg-blue-600",
        badge: "bg-blue-50 text-blue-700 ring-1 ring-blue-200/70",
        chip: "hover:border-blue-400 hover:bg-blue-50 hover:text-blue-700",
    },
    {
        bar: "bg-yellow-400",
        badge: "bg-yellow-100 text-amber-800 ring-1 ring-yellow-300/70",
        chip: "hover:border-yellow-400 hover:bg-yellow-50 hover:text-amber-800",
    },
];

/* --------------------------- Animation helpers --------------------------- */

const EASE = [0.22, 1, 0.36, 1];

const fadeUp = {
    hidden: { opacity: 0, y: 24 },
    show: { opacity: 1, y: 0, transition: { duration: 0.6, ease: EASE } },
};

const stagger = (gap = 0.1, delay = 0) => ({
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
const TiltCard = ({ children, className = "", max = 3 }) => {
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
            style={{ rotateX, rotateY, transformPerspective: 1100 }}
            className={className}
        >
            {children}
        </motion.div>
    );
};

/* ------------------------------- Component ------------------------------- */

const Projects = () => {
    const [activeFilter, setActiveFilter] = useState("All");
    const [lightbox, setLightbox] = useState(null); // { title, images, index }

    const filteredProjects = useMemo(() => {
        if (activeFilter === "All") return projects;
        return projects.filter((p) => p.category === activeFilter);
    }, [activeFilter]);

    useEffect(() => {
        if (!lightbox) return;
        const onKeyDown = (e) => {
            if (e.key === "Escape") setLightbox(null);
            if (e.key === "ArrowRight") {
                setLightbox((prev) =>
                    prev ? { ...prev, index: (prev.index + 1) % prev.images.length } : null
                );
            }
            if (e.key === "ArrowLeft") {
                setLightbox((prev) =>
                    prev
                        ? { ...prev, index: (prev.index - 1 + prev.images.length) % prev.images.length }
                        : null
                );
            }
        };
        window.addEventListener("keydown", onKeyDown);
        return () => window.removeEventListener("keydown", onKeyDown);
    }, [lightbox]);

    return (
        <MotionConfig reducedMotion="user">
            <section id="projects" className="relative overflow-hidden bg-white px-6 py-24 sm:px-12">
                {/* Same light background language as Hero, About & Services */}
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
                <div aria-hidden="true" className="pointer-events-none absolute top-1/2 -right-40 h-[26rem] w-[26rem] rounded-full bg-yellow-300/30 blur-3xl" />
                <div aria-hidden="true" className="pointer-events-none absolute -bottom-40 -left-40 h-[26rem] w-[26rem] rounded-full bg-blue-500/10 blur-3xl" />

                <div className="relative mx-auto max-w-6xl">
                    {/* Section Header */}
                    <Reveal className="mb-12 text-center">
                        <p className="text-sm font-semibold uppercase tracking-widest text-blue-600">
                            Selected Work
                        </p>
                        <h2 className="mt-2 inline-flex items-center justify-center gap-3 text-4xl font-extrabold tracking-tight text-gray-900 sm:text-5xl">
                            <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-blue-600 text-white shadow-lg shadow-blue-600/30">
                                <FaFolderOpen className="h-5 w-5" aria-hidden="true" />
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
                                    My Projects
                                </motion.span>
                            </span>
                        </h2>
                        <p className="mx-auto mt-4 max-w-2xl text-sm text-gray-600 sm:text-base">
                            Some of the work I've built across full-stack applications, responsive UIs, and interactive web experiences.
                        </p>

                        {/* Filter Pills */}
                        <div className="mt-8 flex flex-wrap items-center justify-center gap-2.5" role="group" aria-label="Filter projects by category">
                            {filters.map((filter) => {
                                const isActive = activeFilter === filter;
                                return (
                                    <button
                                        key={filter}
                                        type="button"
                                        onClick={() => setActiveFilter(filter)}
                                        className={`rounded-full px-5 py-2 text-sm font-semibold transition duration-200 focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 ${
                                            isActive
                                                ? "bg-blue-600 text-white shadow-md shadow-blue-600/25"
                                                : "border border-blue-100 bg-white text-gray-700 hover:border-blue-300 hover:bg-blue-50/60 hover:text-blue-700"
                                        }`}
                                    >
                                        {filter}
                                    </button>
                                );
                            })}
                        </div>
                    </Reveal>

                    {/* Projects List */}
                    <motion.div
                        key={activeFilter}
                        variants={stagger(0.1)}
                        initial="hidden"
                        whileInView="show"
                        viewport={inView}
                        className="space-y-10"
                    >
                        {filteredProjects.map((project, index) => {
                            const theme = themes[index % 2];
                            const validImages = (project.images || []).filter(Boolean);

                            return (
                                <motion.article key={`${project.title}-${index}`} variants={fadeUp}>
                                    <TiltCard>
                                        <div className="group overflow-hidden rounded-2xl border border-blue-100 bg-white shadow-sm shadow-blue-900/5 transition-shadow duration-300 hover:shadow-xl hover:shadow-blue-900/10">
                                            {/* Top Accent Bar */}
                                            <div className={`h-1.5 ${theme.bar}`} />

                                            <div className="p-6 sm:p-8 md:p-10">
                                                {/* Top Meta & Title */}
                                                <div className="flex flex-wrap items-center justify-between gap-3">
                                                    <span className={`rounded-full px-3 py-1 text-xs font-semibold ${theme.badge}`}>
                                                        {project.category}
                                                    </span>
                                                    <span className="text-xs font-bold tracking-wider text-gray-400">
                                                        PROJECT #{String(index + 1).padStart(2, "0")}
                                                    </span>
                                                </div>

                                                <h3 className="mt-3 text-2xl font-bold text-gray-900 transition-colors group-hover:text-blue-600 sm:text-3xl">
                                                    {project.title}
                                                </h3>
                                                <p className="mt-2.5 max-w-3xl text-sm leading-relaxed text-gray-600 sm:text-base">
                                                    {project.description}
                                                </p>

                                                {/* Project Screenshots Strip */}
                                                {validImages.length > 0 && (
                                                    <div className="mt-6 flex gap-4 overflow-x-auto pb-3">
                                                        {validImages.map((img, i) => (
                                                            <button
                                                                key={i}
                                                                type="button"
                                                                onClick={() =>
                                                                    setLightbox({
                                                                        title: project.title,
                                                                        images: validImages,
                                                                        index: i,
                                                                    })
                                                                }
                                                                className="group/img relative shrink-0 overflow-hidden rounded-xl border border-blue-100 bg-gray-50 shadow-sm transition duration-300 hover:-translate-y-0.5 hover:border-blue-300 hover:shadow-md focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-600"
                                                                aria-label={`Preview ${project.title} screenshot ${i + 1}`}
                                                            >
                                                                <img
                                                                    src={img}
                                                                    alt={`${project.title} screenshot ${i + 1}`}
                                                                    loading="lazy"
                                                                    className="h-44 w-auto object-cover transition duration-300 group-hover/img:scale-105 sm:h-52"
                                                                />
                                                                <span className="pointer-events-none absolute right-2.5 bottom-2.5 inline-flex h-8 w-8 items-center justify-center rounded-lg bg-gray-900/75 text-white opacity-0 backdrop-blur-sm transition-opacity duration-200 group-hover/img:opacity-100">
                                                                    <FaExpand className="h-3.5 w-3.5" aria-hidden="true" />
                                                                </span>
                                                            </button>
                                                        ))}
                                                    </div>
                                                )}

                                                {/* Tech Stack Chips */}
                                                <ul className="mt-6 flex flex-wrap gap-2">
                                                    {project.skills.map((skill) => (
                                                        <li
                                                            key={skill}
                                                            className={`rounded-lg border border-gray-200 bg-gray-50/80 px-3 py-1 text-xs font-medium text-gray-700 transition duration-200 ${theme.chip}`}
                                                        >
                                                            {skill}
                                                        </li>
                                                    ))}
                                                </ul>

                                                {/* Action Links */}
                                                <div className="mt-7 flex flex-wrap items-center gap-3 border-t border-gray-100 pt-5">
                                                    <a
                                                        href={project.github}
                                                        target="_blank"
                                                        rel="noopener noreferrer"
                                                        className="inline-flex items-center gap-2 rounded-full border border-blue-200 bg-white px-5 py-2.5 text-sm font-semibold text-gray-800 transition duration-200 hover:-translate-y-0.5 hover:border-blue-600 hover:bg-blue-600 hover:text-white focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-600"
                                                    >
                                                        <FaGithub className="h-4 w-4" aria-hidden="true" />
                                                        <span>GitHub</span>
                                                    </a>
                                                    <a
                                                        href={project.live}
                                                        target="_blank"
                                                        rel="noopener noreferrer"
                                                        className="inline-flex items-center gap-2 rounded-full border-2 border-yellow-400 bg-yellow-300 px-5 py-2.5 text-sm font-semibold text-gray-900 shadow-sm transition duration-200 hover:-translate-y-0.5 hover:bg-yellow-400 focus:outline-none focus-visible:ring-2 focus-visible:ring-yellow-500"
                                                    >
                                                        <FaExternalLinkAlt className="h-3.5 w-3.5" aria-hidden="true" />
                                                        <span>Live Demo</span>
                                                    </a>
                                                </div>
                                            </div>
                                        </div>
                                    </TiltCard>
                                </motion.article>
                            );
                        })}
                    </motion.div>
                </div>

                {/* Image Preview Lightbox */}
                <AnimatePresence>
                    {lightbox && (
                        <motion.div
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            exit={{ opacity: 0 }}
                            onClick={() => setLightbox(null)}
                            className="fixed inset-0 z-50 flex items-center justify-center bg-gray-950/80 p-4 backdrop-blur-sm sm:p-6"
                            role="dialog"
                            aria-modal="true"
                            aria-label={`${lightbox.title} image preview`}
                        >
                            <motion.div
                                initial={{ scale: 0.95, opacity: 0 }}
                                animate={{ scale: 1, opacity: 1 }}
                                exit={{ scale: 0.95, opacity: 0 }}
                                transition={{ duration: 0.2 }}
                                onClick={(e) => e.stopPropagation()}
                                className="relative w-full max-w-5xl overflow-hidden rounded-2xl border border-white/15 bg-white shadow-2xl"
                            >
                                <div className="flex items-center justify-between border-b border-gray-100 px-5 py-3.5">
                                    <div>
                                        <h4 className="text-sm font-bold text-gray-900 sm:text-base">{lightbox.title}</h4>
                                        <p className="text-xs text-gray-500">
                                            Screenshot {lightbox.index + 1} of {lightbox.images.length}
                                        </p>
                                    </div>
                                    <button
                                        type="button"
                                        onClick={() => setLightbox(null)}
                                        className="flex h-9 w-9 items-center justify-center rounded-xl bg-gray-100 text-gray-700 transition hover:bg-gray-200 focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-600"
                                        aria-label="Close preview"
                                    >
                                        <FaTimes aria-hidden="true" />
                                    </button>
                                </div>

                                <div className="relative flex max-h-[75vh] items-center justify-center bg-gray-50 p-4">
                                    <img
                                        src={lightbox.images[lightbox.index]}
                                        alt={`${lightbox.title} preview ${lightbox.index + 1}`}
                                        className="max-h-[68vh] w-auto rounded-xl object-contain shadow-sm"
                                    />

                                    {lightbox.images.length > 1 && (
                                        <>
                                            <button
                                                type="button"
                                                onClick={() =>
                                                    setLightbox((prev) => ({
                                                        ...prev,
                                                        index: (prev.index - 1 + prev.images.length) % prev.images.length,
                                                    }))
                                                }
                                                className="absolute left-3 flex h-10 w-10 items-center justify-center rounded-full border border-gray-200 bg-white/95 text-gray-800 shadow-md transition hover:bg-blue-600 hover:text-white focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-600"
                                                aria-label="Previous screenshot"
                                            >
                                                <FaChevronLeft aria-hidden="true" />
                                            </button>
                                            <button
                                                type="button"
                                                onClick={() =>
                                                    setLightbox((prev) => ({
                                                        ...prev,
                                                        index: (prev.index + 1) % prev.images.length,
                                                    }))
                                                }
                                                className="absolute right-3 flex h-10 w-10 items-center justify-center rounded-full border border-gray-200 bg-white/95 text-gray-800 shadow-md transition hover:bg-blue-600 hover:text-white focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-600"
                                                aria-label="Next screenshot"
                                            >
                                                <FaChevronRight aria-hidden="true" />
                                            </button>
                                        </>
                                    )}
                                </div>
                            </motion.div>
                        </motion.div>
                    )}
                </AnimatePresence>
            </section>
        </MotionConfig>
    );
};

export default Projects;