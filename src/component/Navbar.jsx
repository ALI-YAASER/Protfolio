import React, { useEffect, useState } from "react";
import { Link, useLocation } from "react-router-dom";
import {
    AnimatePresence,
    motion,
    MotionConfig,
    useScroll,
    useSpring,
} from "framer-motion";
import {
    FaHome,
    FaUser,
    FaLayerGroup,
    FaFolderOpen,
    FaEnvelope,
    FaArrowRight,
    FaBars,
    FaTimes,
    FaWhatsapp,
    FaSun,
    FaMoon,
} from "react-icons/fa";
import useTheme from "../hooks/useTheme";

/* ------------------------------ Data ------------------------------ */

const navItems = [
    { label: "Home", href: "/", icon: FaHome },
    { label: "About me", href: "/about", icon: FaUser },
    { label: "Services", href: "/skills", icon: FaLayerGroup },
    { label: "My work", href: "/projects", icon: FaFolderOpen },
    { label: "Contact me", href: "/contact", icon: FaEnvelope },
];

const EASE = [0.22, 1, 0.36, 1];

/* --------------------------- Component --------------------------- */

const Navbar = () => {
    const { pathname } = useLocation();
    const { isDark, toggleTheme } = useTheme();
    const [isMenuOpen, setIsMenuOpen] = useState(false);
    const [isScrolled, setIsScrolled] = useState(false);

    const themeToggleLabel = isDark ? "Switch to light mode" : "Switch to dark mode";

    const { scrollYProgress } = useScroll();
    const progressScaleX = useSpring(scrollYProgress, {
        stiffness: 220,
        damping: 30,
        restDelta: 0.001,
    });

    const scrollPageTop = () => {
        window.scrollTo({ top: 0, left: 0, behavior: "instant" });
    };

    useEffect(() => {
        const handleScroll = () => {
            setIsScrolled(window.scrollY > 16);
        };
        handleScroll();
        window.addEventListener("scroll", handleScroll, { passive: true });
        return () => window.removeEventListener("scroll", handleScroll);
    }, []);

    // Close mobile menu and jump to top automatically when route changes
    useEffect(() => {
        setIsMenuOpen(false);
        document.body.style.overflow = "";
        scrollPageTop();
    }, [pathname]);

    // Lock body scroll & support Escape key when mobile drawer is open
    useEffect(() => {
        if (!isMenuOpen) return;
        document.body.style.overflow = "hidden";

        const onKeyDown = (e) => {
            if (e.key === "Escape") {
                setIsMenuOpen(false);
                document.body.style.overflow = "";
            }
        };
        window.addEventListener("keydown", onKeyDown);

        return () => {
            document.body.style.overflow = "";
            window.removeEventListener("keydown", onKeyDown);
        };
    }, [isMenuOpen]);

    const openMenu = () => setIsMenuOpen(true);
    const closeMenu = () => setIsMenuOpen(false);

    const handleMobileNavClick = () => {
        closeMenu();
        scrollPageTop();
    };

    const isItemActive = (href) => {
        if (href === "/") return pathname === "/";
        return pathname.startsWith(href);
    };

    return (
        <MotionConfig reducedMotion="user">
            {/* ==================== DESKTOP FLOATING ISLAND ==================== */}
            <header className="pointer-events-none fixed inset-x-0 top-0 z-50 hidden md:flex justify-center px-6 pt-4">
                <motion.div
                    initial={{ y: -24, opacity: 0 }}
                    animate={{ y: 0, opacity: 1 }}
                    transition={{ duration: 0.6, ease: EASE }}
                    className={`pointer-events-auto relative flex items-center gap-3 overflow-hidden rounded-full border transition-all duration-300 ${
                        isScrolled
                            ? "border-blue-200/90 bg-white/90 px-3 py-2 shadow-xl shadow-blue-900/10 backdrop-blur-xl"
                            : "border-blue-100/80 bg-white/75 px-3 py-2 shadow-lg shadow-blue-900/5 backdrop-blur-md"
                    }`}
                >
                    {/* Brand Mark */}
                    <Link
                        to="/"
                        onClick={scrollPageTop}
                        aria-label="Ali Yasser Home"
                        className="group flex items-center gap-2.5 rounded-full py-1 pl-2 pr-3 transition focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-600"
                    >
                        <span className="relative flex h-9 w-9 items-center justify-center rounded-full bg-blue-600 text-xs font-extrabold tracking-wider text-white shadow-sm shadow-blue-600/30 transition-transform duration-300 group-hover:scale-105">
                            AY
                            <span
                                aria-hidden="true"
                                className={`absolute -right-0.5 -top-0.5 h-2.5 w-2.5 rounded-full border-2 border-white transition-colors ${
                                    isScrolled ? "bg-yellow-400" : "bg-yellow-300"
                                }`}
                            />
                        </span>
                        <span className="hidden lg:inline text-sm font-bold tracking-tight text-gray-900">
                            Ali<span className="text-blue-600">.</span>
                        </span>
                    </Link>

                    <div aria-hidden="true" className="h-5 w-px bg-blue-100" />

                    {/* Floating Navigation Links */}
                    <nav aria-label="Main navigation">
                        <ul className="flex items-center gap-1">
                            {navItems.map((item) => {
                                const Icon = item.icon;
                                const active = isItemActive(item.href);

                                return (
                                    <li key={item.href} className="relative">
                                        <Link
                                            to={item.href}
                                            onClick={scrollPageTop}
                                            aria-current={active ? "page" : undefined}
                                            className={`relative z-10 flex items-center gap-2 rounded-full px-3.5 py-2 text-xs lg:text-sm font-semibold transition-colors duration-200 focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 ${
                                                active
                                                    ? "text-white"
                                                    : "text-gray-600 hover:text-blue-700"
                                            }`}
                                        >
                                            {active && (
                                                <motion.span
                                                    layoutId="activeNavPill"
                                                    transition={{
                                                        type: "spring",
                                                        stiffness: 380,
                                                        damping: 30,
                                                    }}
                                                    className="absolute inset-0 -z-10 rounded-full bg-blue-600 shadow-md shadow-blue-600/25"
                                                />
                                            )}
                                            <Icon
                                                className={`h-3.5 w-3.5 transition-colors ${
                                                    active ? "text-yellow-300" : "text-gray-400"
                                                }`}
                                                aria-hidden="true"
                                            />
                                            <span>{item.label}</span>
                                        </Link>
                                    </li>
                                );
                            })}
                        </ul>
                    </nav>

                    <div aria-hidden="true" className="h-5 w-px bg-blue-100" />

                    {/* Theme Toggle */}
                    <button
                        type="button"
                        onClick={toggleTheme}
                        aria-label={themeToggleLabel}
                        title={themeToggleLabel}
                        className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-blue-100 bg-white text-gray-600 shadow-sm shadow-blue-900/5 transition duration-300 hover:-translate-y-0.5 hover:border-blue-300 hover:bg-blue-50 hover:text-blue-600 focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-600"
                    >
                        {isDark ? (
                            <FaMoon className="h-3.5 w-3.5" aria-hidden="true" />
                        ) : (
                            <FaSun className="h-3.5 w-3.5 text-amber-500" aria-hidden="true" />
                        )}
                    </button>

                    {/* Signature Yellow CTA */}
                    <Link
                        to="/contact"
                        onClick={scrollPageTop}
                        className="group inline-flex items-center gap-2 rounded-full border-2 border-yellow-400 bg-yellow-300 px-4 py-2 text-xs lg:text-sm font-bold text-gray-900 shadow-sm transition duration-300 hover:-translate-y-0.5 hover:bg-yellow-400 focus:outline-none focus-visible:ring-2 focus-visible:ring-yellow-500"
                    >
                        <span>Hire Me</span>
                        <FaArrowRight
                            className="h-3 w-3 transition-transform duration-200 group-hover:translate-x-1"
                            aria-hidden="true"
                        />
                    </Link>

                    {/* Scroll Progress Strip at Bottom of Floating Dock */}
                    <motion.div
                        aria-hidden="true"
                        style={{ scaleX: progressScaleX, transformOrigin: "0% 50%" }}
                        className="pointer-events-none absolute inset-x-4 bottom-0 h-[2.5px] rounded-full bg-gradient-to-r from-blue-600 via-yellow-400 to-blue-600"
                    />
                </motion.div>
            </header>

            {/* ==================== MOBILE TOP BAR ==================== */}
            <header
                className={`fixed inset-x-0 top-0 z-40 flex items-center justify-between px-4 py-3 transition-all duration-300 md:hidden ${
                    isScrolled || isMenuOpen
                        ? "border-b border-blue-100 bg-white/95 shadow-sm backdrop-blur-lg"
                        : "bg-white/75 backdrop-blur-md"
                }`}
            >
                <Link
                    to="/"
                    onClick={handleMobileNavClick}
                    className="flex items-center gap-2.5 rounded-full py-1 pr-2 focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-600"
                >
                    <span className="relative flex h-9 w-9 items-center justify-center rounded-xl bg-blue-600 text-xs font-extrabold text-white shadow-md shadow-blue-600/25">
                        AY
                        <span
                            aria-hidden="true"
                            className="absolute -right-1 -top-1 h-2.5 w-2.5 rounded-full border-2 border-white bg-yellow-300"
                        />
                    </span>
                    <div className="leading-tight">
                        <span className="block text-sm font-extrabold text-gray-900">
                            Ali Yasser
                        </span>
                        <span className="block text-[10px] font-semibold uppercase tracking-wider text-blue-600">
                            Full-Stack Dev
                        </span>
                    </div>
                </Link>

                <div className="flex items-center gap-2">
                    <button
                        type="button"
                        onClick={toggleTheme}
                        aria-label={themeToggleLabel}
                        title={themeToggleLabel}
                        className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-blue-100 bg-white text-gray-600 shadow-xs transition hover:border-blue-300 hover:bg-blue-50 hover:text-blue-600 focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-600"
                    >
                        {isDark ? (
                            <FaMoon className="h-4 w-4" aria-hidden="true" />
                        ) : (
                            <FaSun className="h-4 w-4 text-amber-500" aria-hidden="true" />
                        )}
                    </button>

                    <Link
                        to="/contact"
                        onClick={handleMobileNavClick}
                        className="inline-flex items-center gap-1.5 rounded-full border border-yellow-400 bg-yellow-300 px-3.5 py-1.5 text-xs font-bold text-gray-900 shadow-xs transition active:scale-95"
                    >
                        <span>Contact</span>
                    </Link>

                    <button
                        type="button"
                        onClick={isMenuOpen ? closeMenu : openMenu}
                        aria-label={isMenuOpen ? "Close navigation menu" : "Open navigation menu"}
                        aria-expanded={isMenuOpen}
                        className="flex h-10 w-10 items-center justify-center rounded-xl border border-blue-100 bg-white text-gray-800 shadow-xs transition hover:border-blue-300 hover:bg-blue-50 hover:text-blue-600 focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-600"
                    >
                        {isMenuOpen ? (
                            <FaTimes className="h-4 w-4" aria-hidden="true" />
                        ) : (
                            <FaBars className="h-4 w-4" aria-hidden="true" />
                        )}
                    </button>
                </div>

                {/* Mobile Scroll Progress Bar */}
                <motion.div
                    aria-hidden="true"
                    style={{ scaleX: progressScaleX, transformOrigin: "0% 50%" }}
                    className="pointer-events-none absolute inset-x-0 bottom-0 h-[2.5px] bg-gradient-to-r from-blue-600 via-yellow-400 to-blue-600"
                />
            </header>

            {/* ==================== MOBILE ORGANIZED DRAWER ==================== */}
            <AnimatePresence>
                {isMenuOpen && (
                    <div className="fixed inset-0 z-50 md:hidden" role="dialog" aria-modal="true" aria-label="Mobile Navigation">
                        {/* Backdrop */}
                        <motion.div
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            exit={{ opacity: 0 }}
                            transition={{ duration: 0.25 }}
                            onClick={closeMenu}
                            className="fixed inset-0 bg-gray-950/45 backdrop-blur-xs"
                        />

                        {/* Drawer Panel */}
                        <motion.aside
                            initial={{ x: "100%" }}
                            animate={{ x: 0 }}
                            exit={{ x: "100%" }}
                            transition={{ duration: 0.35, ease: EASE }}
                            className="fixed inset-y-0 right-0 flex w-full max-w-xs flex-col justify-between border-l border-blue-100 bg-white p-6 shadow-2xl"
                        >
                            {/* Top Drawer Header */}
                            <div>
                                <div className="flex items-center justify-between border-b border-gray-100 pb-4">
                                    <div className="flex items-center gap-2.5">
                                        <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-blue-600 text-xs font-extrabold text-white">
                                            AY
                                        </span>
                                        <div>
                                            <p className="text-sm font-bold text-gray-900">Navigation</p>
                                            <p className="text-[11px] font-medium text-gray-400">
                                                Explore portfolio sections
                                            </p>
                                        </div>
                                    </div>

                                    <button
                                        type="button"
                                        onClick={closeMenu}
                                        aria-label="Close menu"
                                        className="flex h-9 w-9 items-center justify-center rounded-xl bg-gray-100 text-gray-700 transition hover:bg-gray-200 focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-600"
                                    >
                                        <FaTimes className="h-4 w-4" aria-hidden="true" />
                                    </button>
                                </div>

                                {/* Organized Nav List */}
                                <ul className="mt-6 space-y-2">
                                    {navItems.map((item, idx) => {
                                        const Icon = item.icon;
                                        const active = isItemActive(item.href);

                                        return (
                                            <li key={item.href}>
                                                <Link
                                                    to={item.href}
                                                    onClick={handleMobileNavClick}
                                                    aria-current={active ? "page" : undefined}
                                                    className={`group flex items-center justify-between rounded-xl px-3.5 py-3 text-sm font-semibold transition-all duration-200 ${
                                                        active
                                                            ? "bg-blue-600 text-white shadow-md shadow-blue-600/20"
                                                            : "text-gray-700 hover:bg-blue-50/80 hover:text-blue-700"
                                                    }`}
                                                >
                                                    <span className="flex items-center gap-3">
                                                        <span
                                                            className={`flex h-8 w-8 items-center justify-center rounded-lg transition-colors ${
                                                                active
                                                                    ? "bg-white/15 text-yellow-300"
                                                                    : "bg-blue-50 text-blue-600 group-hover:bg-blue-100"
                                                            }`}
                                                        >
                                                            <Icon className="h-3.5 w-3.5" aria-hidden="true" />
                                                        </span>
                                                        <span>{item.label}</span>
                                                    </span>

                                                    <span
                                                        className={`text-xs font-bold ${
                                                            active ? "text-yellow-300" : "text-gray-300"
                                                        }`}
                                                    >
                                                        {String(idx + 1).padStart(2, "0")}
                                                    </span>
                                                </Link>
                                            </li>
                                        );
                                    })}
                                </ul>
                            </div>

                            {/* Bottom Quick Actions in Mobile Drawer */}
                            <div className="space-y-2.5 border-t border-gray-100 pt-5">
                                <Link
                                    to="/contact"
                                    onClick={handleMobileNavClick}
                                    className="flex w-full items-center justify-center gap-2 rounded-full border-2 border-yellow-400 bg-yellow-300 px-5 py-3 text-sm font-bold text-gray-900 shadow-sm transition hover:bg-yellow-400"
                                >
                                    <span>Start a Project</span>
                                    <FaArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                                </Link>

                                <a
                                    href="https://wa.me/201123434175?text=Hi%20Ali%2C%20I%20would%20like%20to%20discuss%20a%20project."
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="flex w-full items-center justify-center gap-2 rounded-full border border-blue-200 bg-white px-5 py-2.5 text-xs font-semibold text-blue-700 transition hover:bg-blue-50"
                                >
                                    <FaWhatsapp className="h-4 w-4" aria-hidden="true" />
                                    <span>Chat on WhatsApp</span>
                                </a>
                            </div>
                        </motion.aside>
                    </div>
                )}
            </AnimatePresence>
        </MotionConfig>
    );
};

export default Navbar;