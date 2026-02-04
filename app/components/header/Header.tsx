"use client";

import { Menu, X } from "lucide-react";
import { useState, useEffect } from "react";

export default function Header() {
    const [isOpen, setIsOpen] = useState(false);

    // メニュー開いている時スクロール禁止（おすすめ）
    useEffect(() => {
        document.body.style.overflow = isOpen ? "hidden" : "";
    }, [isOpen]);

    return (
        <header className="mt-7 lg:mt-15 relative z-50">
            <div className="container flex justify-between items-center lg:items-start">
                {/* Logo */}
                <h1 className="logo">
                    MISHIMA MOMOKA <br />
                    PORTFOLIO
                </h1>

                {/* PC Menu */}
                <nav className="hidden lg:block">
                    <ul className="flex gap-10 pt-2.5 header-menu-item">
                        
                        {[
                            { href: "#projects", label: "Projects" },
                            { href: "#about-me", label: "About Me" },
                            { href: "#contact", label: "Contact" },
                        ].map((item) => (
                        <li key={item.href} className="relative group">
                            <a
                            href={item.href}
                            className="
                                inline-block
                                transition-transform duration-300
                                group-hover:-translate-y-0.5
                            "
                            >
                            {item.label}
                            </a>

                            {/* underline */}
                            <span
                            className="
                                absolute left-0 -bottom-1 px-1
                                w-full h-px bg-current
                                scale-x-0 origin-left
                                transition-transform duration-300
                                group-hover:scale-x-100
                            "
                            />
                        </li>
                        ))}

                    </ul>
                </nav>

                {/* SP Hamburger */}
                <button
                    className="
                        relative w-12 h-12
                        flex items-center justify-center
                        lg:hidden
                        -mr-3
                    "
                    onClick={() => setIsOpen(!isOpen)}
                    aria-label="menu"
                    >
                    {/* Menu */}
                    <span
                        className={`
                        absolute transition-all duration-300
                        ${isOpen
                            ? "opacity-0 rotate-90 scale-75"
                            : "opacity-100 rotate-0 scale-100"}
                        `}
                    >
                        <Menu size={24} strokeWidth={1.25} />
                    </span>

                    {/* Close */}
                    <span
                        className={`
                        absolute transition-all duration-300 z-50
                        w-12 h-12 flex items-center justify-center
                        ${isOpen
                            ? "opacity-100 rotate-0 scale-100"
                            : "opacity-0 -rotate-90 scale-75"}
                        `}
                    >
                        <X size={24} strokeWidth={1.25} className="text-(--color-text-white)" />
                    </span>
                </button>
            </div>

            {/* SP Menu Overlay */}
            <div
                className={`
                fixed inset-0 z-40 section--sub
                flex flex-col
                transition-opacity duration-300
                ${isOpen ? "opacity-100 pointer-events-auto" : "opacity-0 pointer-events-none"}
                `}
            >
                <nav
                className={`
                    header-menu-item
                    flex flex-col gap-20
                    items-center justify-center h-full
                    transition-all duration-500
                    ${isOpen ? "translate-y-0 opacity-100" : "translate-y-8 opacity-0"}
                `}
                >
                    <a href="#projects" onClick={() => setIsOpen(false)}>Projects</a>
                    <a href="#about-me" onClick={() => setIsOpen(false)}>About Me</a>
                    <a href="#contact" onClick={() => setIsOpen(false)}>Contact</a>
                </nav>
            </div>
        </header>
    );
}
