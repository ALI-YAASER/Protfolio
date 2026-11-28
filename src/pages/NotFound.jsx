import React from "react";
import { Link } from "react-router-dom";
import { motion, MotionConfig } from "framer-motion";
import { FaHome, FaFolderOpen, FaEnvelope, FaExclamationTriangle } from "react-icons/fa";

const EASE = [0.22, 1, 0.36, 1];

const scrollPageTop = () => {
    window.scrollTo({ top: 0, left: 0, behavior: "instant" });
};

const NotFound = () => {
    return (
        <MotionConfig reducedMotion="user">
            <section
                id="not-found"
                className="relative flex min-h-[85vh] items-center justify-center overflow-hidden bg-white px-6 py-28 sm:px-12"
            >
                {/* الخلفية النقطية والتوهجات اللونية بنفس هوية الموقع */}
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

                <div className="relative mx-auto w-full max-w-3xl">
                    <motion.div
                        initial={{ opacity: 0, y: 24 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.65, ease: EASE }}
                        className="overflow-hidden rounded-[2rem] border border-blue-100 bg-white/90 shadow-xl shadow-blue-900/5 backdrop-blur-md"
                    >
                        <div className="h-1.5 bg-blue-600" />

                        <div className="px-6 py-12 text-center sm:px-12 sm:py-14">
                            {/* شارة الحالة */}
                            <div className="inline-flex items-center gap-2 rounded-full border border-yellow-300 bg-yellow-100 px-4 py-1.5 text-xs font-bold uppercase tracking-wider text-amber-800">
                                <FaExclamationTriangle className="h-3.5 w-3.5" aria-hidden="true" />
                                <span>Error 404</span>
                            </div>

                            {/* رقم 404 بتظليل أصفر */}
                            <motion.h1
                                initial={{ scale: 0.92, opacity: 0 }}
                                animate={{ scale: 1, opacity: 1 }}
                                transition={{ duration: 0.7, delay: 0.1, ease: EASE }}
                                className="mt-6 text-6xl font-extrabold tracking-tight text-gray-900 sm:text-8xl"
                            >
                                <span
                                    className="box-decoration-clone px-3"
                                    style={{
                                        backgroundImage: "linear-gradient(transparent 62%, var(--highlight, #FACC15) 62%, var(--highlight, #FACC15) 90%, transparent 90%)",
                                        backgroundRepeat: "no-repeat",
                                    }}
                                >
                                    404
                                </span>
                            </motion.h1>

                            <h2 className="mt-4 text-2xl font-bold text-gray-900 sm:text-3xl">
                                Page Not Found
                            </h2>

                            <p className="mx-auto mt-3 max-w-lg text-sm leading-relaxed text-gray-600 sm:text-base">
                                The page you are looking for might have been moved, renamed, or doesn&apos;t exist. Head back to the homepage to continue exploring.
                            </p>

                            {/* الأزرار الرئيسية */}
                            <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
                                <Link
                                    to="/"
                                    onClick={scrollPageTop}
                                    className="inline-flex items-center gap-2 rounded-full border-2 border-yellow-400 bg-yellow-300 px-7 py-3.5 text-sm font-bold text-gray-900 shadow-md shadow-yellow-400/20 transition duration-300 hover:-translate-y-0.5 hover:bg-yellow-400 focus:outline-none focus-visible:ring-2 focus-visible:ring-yellow-500 focus-visible:ring-offset-2"
                                >
                                    <FaHome className="h-4 w-4" aria-hidden="true" />
                                    <span>Back to Home</span>
                                </Link>

                                <Link
                                    to="/projects"
                                    onClick={scrollPageTop}
                                    className="inline-flex items-center gap-2 rounded-full bg-blue-600 px-6 py-3.5 text-sm font-semibold text-white shadow-lg shadow-blue-600/25 transition duration-300 hover:-translate-y-0.5 hover:bg-blue-700 focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 focus-visible:ring-offset-2"
                                >
                                    <FaFolderOpen className="h-4 w-4" aria-hidden="true" />
                                    <span>My Work</span>
                                </Link>

                                <Link
                                    to="/contact"
                                    onClick={scrollPageTop}
                                    className="inline-flex items-center gap-2 rounded-full border border-blue-200 bg-white px-6 py-3.5 text-sm font-semibold text-blue-700 transition duration-300 hover:-translate-y-0.5 hover:border-blue-600 hover:bg-blue-600 hover:text-white focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-600"
                                >
                                    <FaEnvelope className="h-4 w-4" aria-hidden="true" />
                                    <span>Contact Me</span>
                                </Link>
                            </div>
                        </div>
                    </motion.div>
                </div>
            </section>
        </MotionConfig>
    );
};

export default NotFound;