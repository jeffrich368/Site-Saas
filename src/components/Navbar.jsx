import React, { useState } from "react";
import { Menu, X } from "lucide-react";
import { motion as Motion, AnimatePresence } from "framer-motion"; 
import { fadeIn } from "../utils/motion";

const Navbar = () => {
    const [isMenuOpen, setIsMenuOpen] = useState(false);
    const [activeLink, setActiveLink] = useState('#home');

    const navLinks = [
        { href: "#home", label: "Home" },
        { href: "#about", label: "About Us" },
        { href: "#services", label: "Our Services" },
        { href: "#testimonials", label: "Testimonials" },
    ];

    const handleScroll = (e, href) => {
        e.preventDefault();
        setActiveLink(href);
        setIsMenuOpen(false);

        const targetId = href.replace('#', '');
        const element = document.getElementById(targetId);

        if (element) {
            const offset = 80; 
            const elementPosition = element.getBoundingClientRect().top;
            const offsetPosition = elementPosition + window.pageYOffset - offset;

            window.scrollTo({
                top: offsetPosition,
                behavior: "smooth"
            });
        }
    };

    return (
        <Motion.nav
            variants={fadeIn("down", 0.1)} 
            initial="hidden"
            animate="show"
            className="fixed top-0 left-0 right-0 bg-white/70 backdrop-blur-md z-50 border-b border-gray-200"
        >
            <div className="max-w-7xl mx-auto flex items-center justify-between px-4 sm:px-6 lg:px-8 md:h-20 h-16">
                
                {/* Logo */}
                <div 
                    className="flex items-center gap-1 cursor-pointer" 
                    onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
                >
                    <div className="w-4 h-4 bg-blue-600 rounded-full opacity-75"></div>
                    <div className="w-4 h-4 bg-red-500 rounded-full -ml-2"></div>
                    <span className="ml-2 font-bold text-xl tracking-tight text-gray-800">Silver Studios</span>
                </div>

                {/* Desktop Nav Items */}
                <div className="hidden md:flex items-center gap-8">
                    {navLinks.map((link) => (
                        <a 
                            key={link.href} 
                            href={link.href}
                            onClick={(e) => handleScroll(e, link.href)}
                            className={`text-sm font-medium transition-colors relative pb-1
                                after:absolute after:bottom-0 after:left-0 after:h-0.5 after:bg-blue-600 after:transition-all
                                ${activeLink === link.href 
                                    ? "text-blue-600 after:w-full" 
                                    : "text-gray-600 hover:text-blue-600 after:w-0 hover:after:w-full"}`}
                        >
                            {link.label}
                        </a>
                    ))}
                </div>

                {/* Get in Touch Button (Desktop) */}
                <div className="hidden md:block">
                    <button 
                        onClick={(e) => handleScroll(e, "#newsletter")}
                        className="bg-blue-600 text-white px-5 py-2.5 rounded-full text-sm font-medium hover:bg-blue-700 transition-all shadow-sm active:scale-95"
                    >
                        Get in Touch
                    </button>
                </div>

                {/* Mobile Menu Button */}
                <div className="md:hidden flex items-center">
                    <button 
                        onClick={() => setIsMenuOpen(!isMenuOpen)}
                        className="text-gray-600 hover:text-gray-900 focus:outline-none"
                    >
                        {isMenuOpen ? <X size={28} /> : <Menu size={28} />}
                    </button>
                </div>
            </div>

            {/* Mobile Dropdown Menu - FIXED TAGS HERE */}
            <AnimatePresence>
                {isMenuOpen && (
                    <Motion.div 
                        initial={{ opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: "auto" }}
                        exit={{ opacity: 0, height: 0 }}
                        transition={{ duration: 0.3 }}
                        // Added 'left-0 right-0' and 'bg-white' for stability
                        className="md:hidden absolute top-full left-0 right-0 bg-white border-b border-gray-200 overflow-hidden shadow-lg"
                    >
                        <div className="px-4 pt-2 pb-6 space-y-1">
                            {navLinks.map((link) => (
                                <a
                                    key={link.href}
                                    href={link.href}
                                    onClick={(e) => handleScroll(e, link.href)}
                                    className={`block px-3 py-3 rounded-md text-base font-medium ${activeLink === link.href ? "bg-blue-50 text-blue-600" : "text-gray-600 hover:bg-gray-50"}`}
                                >
                                    {link.label}
                                </a>
                            ))}
                            <div className="pt-4">
                                <button 
                                    onClick={(e) => handleScroll(e, "#newsletter")}
                                    className="w-full bg-blue-600 text-white px-5 py-3 rounded-lg font-medium"
                                >
                                    Get in Touch
                                </button>
                            </div>
                        </div>
                    </Motion.div>
                )}
            </AnimatePresence>
        </Motion.nav>
    );
};

export default Navbar;