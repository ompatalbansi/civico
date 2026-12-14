import React from 'react';
import { Link } from 'react-router-dom';

function Footer() {
    return (
        <footer className="border-t border-slate-200 bg-white text-slate-600 dark:border-slate-800 dark:bg-slate-950 dark:text-slate-400">
            <div className="max-w-6xl mx-auto px-5 py-8">
                <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-6">
                    <Link to="/" className="flex items-center gap-2 font-bold text-slate-900 dark:text-white no-underline">
                        <span className="w-8 h-8 rounded-lg bg-blue-600 text-white flex items-center justify-center text-xs"><i className="fas fa-city"></i></span>
                        Civico
                    </Link>
                    <nav className="flex flex-wrap gap-x-6 gap-y-3 text-sm">
                        <Link to="/home" className="no-underline hover:text-blue-600 dark:hover:text-blue-400">Home</Link>
                        <Link to="/register" className="no-underline hover:text-blue-600 dark:hover:text-blue-400">Report issue</Link>
                        <Link to="/track" className="no-underline hover:text-blue-600 dark:hover:text-blue-400">Track complaint</Link>
                        <Link to="/info" className="no-underline hover:text-blue-600 dark:hover:text-blue-400">About</Link>
                    </nav>
                </div>
                <div className="mt-6 border-t border-slate-100 pt-5 text-sm dark:border-slate-800">
                    &copy; {new Date().getFullYear()} Civico. All rights reserved.
                </div>
            </div>
        </footer>
    );
}

export default Footer;
