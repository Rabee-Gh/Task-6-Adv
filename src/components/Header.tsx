import { useState } from "react";
import { NavLink } from "react-router-dom";
import { useTheme } from "../context/ThemeContext";

const Header = () => {
    const { theme, toggleTheme } = useTheme();
    const [isMenuOpen, setIsMenuOpen] = useState(false);

    const toggleMenu = () => setIsMenuOpen(!isMenuOpen);

    return (
        <header className="dark:bg-[#090D1F] bg-white px-4 sm:px-6 py-4 relative z-50">
            <div className="max-w-7xl mx-auto flex justify-between items-center">
                <div className="text-xl font-bold text-black dark:text-white">
                    Your Name
                </div>

                <nav className="hidden md:flex items-center gap-4 sm:gap-6">
                    <NavLink to="/" className="px-3 py-2 font-medium text-black dark:text-white hover:text-purple-500 dark:hover:text-purple-300 transition">
                        Blog
                    </NavLink>
                    <NavLink to="/projects" className="px-3 py-2 font-medium text-black dark:text-white hover:text-purple-500 dark:hover:text-purple-300 transition">
                        Projects
                    </NavLink>
                    <NavLink to="/about" className="px-3 py-2 font-medium text-black dark:text-white hover:text-purple-500 dark:hover:text-purple-300 transition">
                        About
                    </NavLink>
                    <NavLink to="/newsletter" className="px-3 py-2 font-medium text-black dark:text-white hover:text-purple-500 dark:hover:text-purple-300 transition">
                        Newsletter
                    </NavLink>

                
                    <button
                        onClick={toggleTheme}
                        className="ml-2 sm:ml-4  flex items-center justify-between bg-[#090D1F] dark:bg-white rounded-full px-4 transition relative h-8 w-24 "
                    
                    >
                
                        <div className="relative">
                            <img
                                src="/assets/sun.svg"
                                alt=""
                                className="w-5 h-5"
                            />
                            {theme === "dark" && (
                                <span className="absolute inset-0 rounded-full ring-2 bg-[#090D1F]"></span>
                            )}
                        </div>

                        
                        <div className="relative">
                            <img
                                src="/assets/moon.svg"
                                alt=""
                                className="w-5 h-5"
                            />
                            {theme === "light" && (
                                <span className="absolute inset-0 rounded-full ring-2 bg-white"></span>
                            )}
                        </div>
                    </button>
                </nav>

                
                <button onClick={toggleMenu} className="md:hidden">
                    <img
                        src={theme=== "light" ? "/assets/menu-dark.svg":"/assets/menu-light.svg"}
                        alt=""
                        className="w-6 h-6"
                    />
                </button>
            </div>

            {isMenuOpen && (
                <div className="fixed inset-0 bg-white dark:bg-[#090D1F] flex flex-col items-center justify-center space-y-6 z-40">
                    <div className="text-lg font-bold text-black dark:text-white">
                        Your Name
                    </div>
                    <NavLink
                        to="/"
                        className="px-3 py-2 font-medium text-black dark:text-white hover:text-purple-500 dark:hover:text-purple-300 transition"
                        onClick={toggleMenu}
                    >
                        Blog
                    </NavLink>
                    <NavLink
                        to="/projects"
                        className="px-3 py-2 font-medium text-black dark:text-white hover:text-purple-500 dark:hover:text-purple-300 transition"
                        onClick={toggleMenu}
                    >
                        Projects
                    </NavLink>
                    <NavLink
                        to="/about"
                        className="px-3 py-2 font-medium text-black dark:text-white hover:text-purple-500 dark:hover:text-purple-300 transition"
                        onClick={toggleMenu}
                    >
                        About
                    </NavLink>
                    <NavLink
                        to="/newsletter"
                        className="px-3 py-2 font-medium text-black dark:text-white hover:text-purple-500 dark:hover:text-purple-300 transition"
                        onClick={toggleMenu}
                    >
                        Newsletter
                    </NavLink>

                  
                    <button
                        onClick={toggleTheme}
                        className="w-24 h-8 flex items-center justify-between bg-[#090D1F] dark:bg-white rounded-full px-4 transition relative"
                    >
                        <div className="relative">
                            <img
                                src="/assets/sun.svg"
                                alt=""
                                className="w-5 h-5"
                            />
                            {theme === "dark" && (
                                <span className="absolute inset-0 rounded-full ring-2 bg-[#090D1F]"></span>
                            )}
                        </div>
                        <div className="relative">
                            <img
                                src="/assets/moon.svg"
                                alt=""
                                className="w-5 h-5"
                            />
                            {theme === "light" && (
                                <span className="absolute inset-0 rounded-full ring-2 bg-white"></span>
                            )}
                        </div>
                    </button>


                    <button onClick={toggleMenu} className="absolute bottom-6">
                        <img
                            src={theme=== "light" ? "/assets/close-dark.svg":"/assets/close-light.svg"}
                            alt=""
                            className="w-6 h-6"
                        />
                    </button>
                </div>
            )}
        </header>
    );
};

export default Header;
