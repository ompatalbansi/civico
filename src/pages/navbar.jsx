import {useEffect} from 'react';
import { Link,useLocation } from 'react-router-dom';
import { useToast } from '../context/ToastContext';
import { useTheme } from '../context/ThemeContext';
// import { Cookies } from 'react-cookie';

function Navbar(props) {
    const { addToast } = useToast();
    const { isDark, toggleTheme } = useTheme();
    const location = useLocation();

    return (
        <nav className="w-full sticky top-0 z-100 py-4 bg-white/80 dark:bg-slate-900/80 backdrop-blur-md shadow-sm dark:shadow-lg dark:shadow-slate-800 transition-colors duration-300">
            <div className="max-w-[1200px] mx-auto flex justify-between items-center px-5">
                <div
                    className="text-2xl font-extrabold text-[#667eea] cursor-pointer transition-colors duration-300 hover:text-[#764ba2]"
                    onClick={() => window.location.href = '/'} 
                > <i className="fa-solid fa-city mr-2"></i>
                    Civico
                </div>
                <div className="flex items-center gap-8">
                   
                    <Link to="/home" className="no-underline text-gray-800 dark:text-gray-100 font-medium transition-colors duration-300 relative hover:text-[#667eea] group" aria-disabled="false" >
                        Home
                        { location.pathname=="/home"?<><span className="absolute -bottom-1 left-0 h-0.5 bg-[#667eea] w-full"></span></>:
                        <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-[#667eea] transition-all duration-300 group-hover:w-full"></span>
                         }
                    </Link>
                    
                    {
                        
                            <Link to="/register" className="no-underline text-gray-800 dark:text-gray-100 font-medium transition-colors duration-300 relative hover:text-[#667eea] group">
                                Register Complaint
                                {location.pathname=="/register"?<><span className="absolute -bottom-1 left-0 h-0.5 bg-[#667eea] w-full"></span></>:
                                <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-[#667eea] transition-all duration-300 group-hover:w-full"></span>
                                }
                            </Link>
                    }
                    <Link to="/track" className="no-underline text-gray-800 dark:text-gray-100 font-medium transition-colors duration-300 relative hover:text-[#667eea] group">
                        Track Complaint
                        <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-[#667eea] transition-all duration-300 group-hover:w-full"></span>
                    </Link>

                    <button
                        onClick={toggleTheme}
                        className="flex items-center justify-center w-10 h-10 rounded-full bg-gray-200 dark:bg-slate-700 text-gray-800 dark:text-yellow-300 transition-all duration-300 hover:shadow-md dark:hover:shadow-lg dark:hover:shadow-purple-500/50"
                        aria-label="Toggle theme"
                    >
                        {isDark ? (
                            <i className="fa-solid fa-sun text-lg"></i>
                        ) : (
                            <i className="fa-solid fa-moon text-lg"></i>
                        )}
                    </button>

                    {location.pathname=="/" ||location.pathname=="/login" ?<></>:<Link
                        to="/login"
                        className="bg-white dark:bg-slate-800 text-black dark:text-white no-underline text-center px-6 py-2 rounded-full font-semibold transition-all duration-300 ease-in-out shadow-md hover:-translate-y-0.5 hover:text-[#f7f7f8] dark:hover:text-white hover:bg-[#667eea] dark:hover:bg-[#667eea] hover:shadow-xl dark:shadow-slate-700"
                    >
                        Admin Login
                    </Link>
                    }
                </div>
            </div>
        </nav>
    )
}

export default Navbar