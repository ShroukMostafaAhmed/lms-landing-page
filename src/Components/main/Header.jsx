import React, { useState, useEffect } from 'react';
import { GoArrowUpLeft } from "react-icons/go";
import { FiMenu, FiX } from "react-icons/fi";
import { motion, AnimatePresence } from "framer-motion";

const Header = () => {
    const [isMenuOpen, setIsMenuOpen] = useState(false);
    const [activeSection, setActiveSection] = useState(null);

    const sectionIds = ["hero", "whyUs", "education", "subs"];

    const toggleMenu = () => {
        setIsMenuOpen(!isMenuOpen);
    };

    const handleScroll = (id) => {
        document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
        setIsMenuOpen(false);
    };

    useEffect(() => {
        const handleScroll = () => {
            const offset = 200;
            let currentSection = null;

            for (const id of sectionIds) {
                const el = document.getElementById(id);
                if (el) {
                    const rect = el.getBoundingClientRect();
                    if (rect.top <= offset && rect.bottom >= offset) {
                        currentSection = id;
                        break;
                    }
                }
            }

            setActiveSection(currentSection);
        };

        window.addEventListener("scroll", handleScroll);
        handleScroll();

        return () => window.removeEventListener("scroll", handleScroll);
    }, []);

    return (
        <header className="flex items-center justify-between px-4 lg:px-12 bg-white relative min-h-[100px]">
            <div dir="rtl" className="flex items-center justify-between w-full px-4 lg:px-20 py-4 rounded-full shadow-sm">
                {/* Logo */}
                <div className="order-2 lg:order-1" onClick={() => handleScroll("hero")}>
                    <img
                        src="/logo.png"
                        alt="Adrees Logo"
                        className="h-12 w-12 lg:h-20 lg:w-20 cursor-pointer"
                    />
                </div>

                {/* Mobile menu toggle */}
                <div className="order-1 lg:hidden">
                    <button onClick={toggleMenu} className="text-gray-700 focus:outline-none">
                        {isMenuOpen ? <FiX className="h-6 w-6" /> : <FiMenu className="h-6 w-6" />}
                    </button>
                </div>

                {/* Desktop navigation */}
                <nav dir="rtl" className="order-2 hidden lg:flex items-center space-x-15 pr-25 text-gray-800">
                    {sectionIds.map((id) => {
                        const labelMap = {
                            hero: "الرئيسية",
                            whyUs: "لماذا نحن",
                            education: "المراحل",
                            subs: "الباقات",
                        };

                        return (
                            <button
                                key={id}
                                onClick={() => handleScroll(id)}
                                className={`text-[20px] cursor-pointer transition-all ${
                                    activeSection === id
                                        ? "text-blue-600 "
                                        : "text-[#001F3F] hover:text-blue-600 "
                                }`}
                            >
                                {labelMap[id]}
                            </button>
                        );
                    })}
                </nav>

                {/* Buttons */}
                <div dir="rtl" className="order-3 lg:order-3 flex items-center space-x-2 lg:space-x-8">
                    <button className="py-1 px-2 lg:py-2 lg:px-4 text-xs lg:text-base bg-white hover:bg-blue-500 text-blue-500 hover:text-white border border-[#1E78EB] rounded-full flex items-center cursor-pointer transition-colors">
                        <span>تسجيل دخول</span>
                        <GoArrowUpLeft className="ml-1 h-3 w-3 lg:h-4 lg:w-4" />
                    </button>

                    <button className="py-1 px-2 lg:py-2 lg:px-4 text-xs lg:text-base bg-blue-500 hover:bg-white hover:text-blue-500 border border-[#1E78EB] text-white rounded-full flex items-center cursor-pointer transition-colors">
                        <span>إنشاء حساب</span>
                        <GoArrowUpLeft className="ml-1 h-3 w-3 lg:h-4 lg:w-4" />
                    </button>
                </div>
            </div>

            {/* Mobile Navigation Menu */}
            <AnimatePresence>
                {isMenuOpen && (
                    <motion.div
                        initial={{ opacity: 0, y: -20 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -20 }}
                        transition={{ duration: 0.3 }}
                        className="absolute top-full left-0 right-0 bg-white shadow-md z-50 lg:hidden"
                    >
                        <nav dir="rtl" className="flex flex-col items-start p-4">
                            {sectionIds.map((id) => {
                                const labelMap = {
                                    hero: "الرئيسية",
                                    whyUs: "لماذا نحن",
                                    education: "المراحل",
                                    subs: "الباقات",
                                };

                                return (
                                    <button
                                        key={id}
                                        onClick={() => handleScroll(id)}
                                        className={`py-2 w-full text-right transition-all ${
                                            activeSection === id
                                                ? "text-blue-600"
                                                : "text-gray-700 hover:text-blue-600 "
                                        }`}
                                    >
                                        {labelMap[id]}
                                    </button>
                                );
                            })}
                        </nav>
                    </motion.div>
                )}
            </AnimatePresence>
        </header>
    );
};

export default Header;
