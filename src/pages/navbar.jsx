import { useState } from 'react';
import { Link,useLocation } from 'react-router-dom';
import { useTheme } from '../context/ThemeContext';

function Navbar() {
    const { isDark, toggleTheme } = useTheme();
    const location = useLocation();
    const [menuOpen, setMenuOpen] = useState(false);

    const closeMenu = () => setMenuOpen(false);
    const isActive = (path) => location.pathname === path;
    const navLinkClass = "text-sm font-semibold text-slate-600 dark:text-slate-300 no-underline transition-colors hover:text-blue-600 dark:hover:text-blue-400";

    return (
        <nav className="w-full sticky top-0 z-50 border-b border-slate-200/80 bg-white/95 dark:border-slate-800 dark:bg-slate-900/95 backdrop-blur-md">
            <div className="max-w-6xl mx-auto h-16 px-5 flex items-center justify-between">
                <Link to="/" onClick={closeMenu} className="flex items-center gap-2 text-xl font-bold text-slate-900 dark:text-white no-underline">
                    <span className="w-9 h-9 rounded-lg bg-blue-600 text-white flex items-center justify-center text-sm">
                        <i className="fa-solid fa-city"></i>
                    </span>
                    Civico
                </Link>

                <div className="hidden md:flex items-center gap-7">
                    <Link to="/home" className={`${navLinkClass} ${isActive('/home') || isActive('/') ? 'text-blue-600 dark:text-blue-400' : ''}`}>Home</Link>
                    <Link to="/register" className={`${navLinkClass} ${isActive('/register') ? 'text-blue-600 dark:text-blue-400' : ''}`}>Report an issue</Link>
                    <Link to="/track" className={`${navLinkClass} ${isActive('/track') ? 'text-blue-600 dark:text-blue-400' : ''}`}>Track complaint</Link>
                    <button
                        onClick={toggleTheme}
                        className="w-9 h-9 rounded-lg border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-slate-600 dark:text-slate-300"
                        aria-label="Toggle theme"
                    >
                        <i className={isDark ? 'fa-solid fa-sun' : 'fa-solid fa-moon'}></i>
                    </button>
                    {location.pathname !== '/login' && (
                        <Link to="/login" className="rounded-lg border border-slate-300 dark:border-slate-700 px-4 py-2 text-sm font-semibold text-slate-700 dark:text-slate-200 no-underline hover:border-blue-600 hover:text-blue-600 dark:hover:text-blue-400">Admin login</Link>
                    )}
                </div>

                <div className="flex md:hidden items-center gap-2">
                    <button onClick={toggleTheme} className="w-9 h-9 rounded-lg border border-slate-200 dark:border-slate-700 text-slate-600 dark:text-slate-300" aria-label="Toggle theme">
                        <i className={isDark ? 'fa-solid fa-sun' : 'fa-solid fa-moon'}></i>
                    </button>
                    <button onClick={() => setMenuOpen((open) => !open)} className="w-9 h-9 rounded-lg border border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-200" aria-label="Toggle menu" aria-expanded={menuOpen}>
                        <i className={menuOpen ? 'fas fa-times' : 'fas fa-bars'}></i>
                    </button>
                </div>
            </div>

            {menuOpen && (
                <div className="md:hidden border-t border-slate-100 dark:border-slate-800 bg-white dark:bg-slate-900 px-5 py-4">
                    <div className="max-w-6xl mx-auto flex flex-col gap-4">
                        <Link onClick={closeMenu} to="/home" className={navLinkClass}>Home</Link>
                        <Link onClick={closeMenu} to="/register" className={navLinkClass}>Report an issue</Link>
                        <Link onClick={closeMenu} to="/track" className={navLinkClass}>Track complaint</Link>
                        <Link onClick={closeMenu} to="/login" className={navLinkClass}>Admin login</Link>
                    </div>
                </div>
            )}
        </nav>
    )
}

export default Navbar