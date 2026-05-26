import { useState ,useEffect} from 'react';
import { useNavigate } from 'react-router-dom';
import { useToast } from '../context/ToastContext';
import axios from 'axios';

function Login() {
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [loading, setLoading] = useState(false);
    const navigate = useNavigate();
    const { addToast } = useToast();

    useEffect(() => {
    const checkAuth = async () => {
        try {
            await axios.get(
                import.meta.env.VITE_API + "/" + 
                import.meta.env.VITE_API_KEY + "/v1/login/auth",
                { withCredentials: true }
            ).then((res)=>{
                if (res.status === 200) {
                    navigate('/admin');
                }
            }).catch((error)=>{
                console.log("Auth error:", error);
            })

            

        } catch (error) {
            console.log("Auth error:", error);
        }
    };

    checkAuth();
}, []);

    const handleLogin = async (e) => {
        e.preventDefault();
        setLoading(true);

        try {
            const res = await axios.post(import.meta.env.VITE_API+"/"+ import.meta.env.VITE_API_KEY +"/v1/auth/loginadmin", new URLSearchParams({ userName: email, password: password }), {
                    withCredentials: true,
                    headers: {
                      "Content-Type": "application/x-www-form-urlencoded",
                    },
            }
                                        )
            console.log(
             `${import.meta.env.VITE_API}/${import.meta.env.VITE_API_KEY}/v1/auth/loginadmin`
            );
            if(res.status == 200){
                addToast('Login Successful!', 'success');
            navigate('/admin'); 
              return; 
             }
        } catch (error) {
            // console.log("Login Error:", error);
            let errorMessage = "Failed to login. Please check your credentials.";
            addToast(errorMessage, 'error');
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="min-h-screen flex items-center justify-center p-6 bg-slate-50 dark:bg-slate-900 transition-colors duration-300">
            <div className="w-full max-w-md relative group">
                {/* Decorative Blobs */}
                <div className="absolute -top-12 -left-12 w-24 h-24 bg-blue-600/10 dark:bg-blue-500/5 blur-3xl rounded-full group-hover:scale-150 transition-transform duration-1000"></div>
                <div className="absolute -bottom-12 -right-12 w-24 h-24 bg-cyan-400/10 dark:bg-cyan-400/5 blur-3xl rounded-full group-hover:scale-150 transition-transform duration-1000"></div>

                <div className="bg-white/80 dark:bg-slate-800/80 backdrop-blur-xl border border-white/20 dark:border-slate-700/50 p-8 sm:p-12 rounded-[40px] shadow-2xl dark:shadow-2xl dark:shadow-slate-900/50 relative overflow-hidden transition-colors duration-300">
                    {/* Top Accent Bar */}
                    <div className="absolute top-0 left-0 w-full h-1.5 bg-white dark:bg-slate-700"></div>

                    <div className="text-center mb-10">
                        <div className="inline-flex items-center justify-center w-20 h-20  bg-blue-700 dark:bg-blue-600 rounded-3xl shadow-xl shadow-blue-200 dark:shadow-blue-900/50 text-white text-3xl mb-6 transform hover:rotate-12 transition-transform duration-500">
                            <i className="fas fa-shield-alt"></i>
                        </div>
                        <h2 className="text-3xl font-black text-slate-800 dark:text-white tracking-tight transition-colors duration-300">Admin Portal</h2>
                        <p className="text-slate-500 dark:text-slate-400 font-medium mt-2 transition-colors duration-300">Secure access for officials only</p>
                    </div>

                    <form method="POST" onSubmit={handleLogin} className="space-y-6">
                        <div className="space-y-4">
                            <div className="relative group/input">
                                <label className="text-[10px] font-black text-slate-400 dark:text-slate-400 uppercase tracking-widest ml-4 mb-2 block transition-colors duration-300">Email Address</label>
                                <div className="relative">
                                    <div className="absolute inset-y-0 left-4 flex items-center pointer-events-none group-focus-within/input:text-blue-600 dark:group-focus-within/input:text-blue-400 text-slate-400 dark:text-slate-500 transition-colors duration-300">
                                        <i className="fas fa-envelope"></i>
                                    </div>
                                    <input
                                        type="email"
                                        className="w-full pl-12 pr-6 py-4 bg-slate-50 dark:bg-slate-700 border-0 focus:ring-2 focus:ring-blue-500 dark:focus:ring-blue-400 rounded-2xl text-slate-700 dark:text-white font-bold outline-none transition-all placeholder:text-slate-300 dark:placeholder:text-slate-500"
                                        placeholder="admin@civico.gov"
                                        value={email}
                                        onChange={(e) => setEmail(e.target.value)}
                                        required
                                    />
                                </div>
                            </div>

                            <div className="relative group/input">
                                <label className="text-[10px] font-black text-slate-400 dark:text-slate-400 uppercase tracking-widest ml-4 mb-2 block transition-colors duration-300">Secret Key</label>
                                <div className="relative">
                                    <div className="absolute inset-y-0 left-4 flex items-center pointer-events-none group-focus-within/input:text-blue-600 dark:group-focus-within/input:text-blue-400 text-slate-400 dark:text-slate-500 transition-colors duration-300">
                                        <i className="fas fa-key"></i>
                                    </div>
                                    <input
                                        type="password"
                                        className="w-full pl-12 pr-6 py-4 bg-slate-50 dark:bg-slate-700 border-0 focus:ring-2 focus:ring-blue-500 dark:focus:ring-blue-400 rounded-2xl text-slate-700 dark:text-white font-bold outline-none transition-all placeholder:text-slate-300 dark:placeholder:text-slate-500"
                                        placeholder="••••••••"
                                        value={password}
                                        onChange={(e) => setPassword(e.target.value)}
                                        required
                                    />
                                </div>
                            </div>
                        </div>

                        <div className="pt-2">
                            <button
                                type="submit"
                                className="w-full bg-slate-900 dark:bg-blue-600 hover:bg-black dark:hover:bg-blue-700 text-white py-4 rounded-2xl font-black uppercase text-xs tracking-widest shadow-xl shadow-slate-200 dark:shadow-blue-900/30 active:scale-[0.98] transition-all flex items-center justify-center gap-3"
                                disabled={loading}
                            >
                                {loading ? (
                                    <i className="fas fa-circle-notch animate-spin"></i>
                                ) : (
                                    <i className="fas fa-sign-in-alt"></i>
                                )}
                                {loading ? 'Authorizing...' : 'Authorize Access'}
                            </button>
                        </div>

                        <div className="relative py-4">
                            <div className="absolute inset-0 flex items-center"><div className="w-full border-t border-slate-100 dark:border-slate-700"></div></div>
                            <div className="relative flex justify-center"><span className="bg-white/80 dark:bg-slate-800/80 px-4 text-xs font-black text-slate-300 dark:text-slate-600 uppercase tracking-widest transition-colors duration-300">Or</span></div>
                        </div>

                        <button
                            type="button"
                            className="w-full bg-white dark:bg-slate-700 border-2 border-slate-100 dark:border-slate-600 text-slate-600 dark:text-slate-300 py-4 rounded-2xl font-black uppercase text-xs tracking-widest hover:bg-slate-50 dark:hover:bg-slate-600 hover:border-slate-200 dark:hover:border-slate-500 transition-all flex items-center justify-center gap-3"
                            onClick={() => navigate('/')}
                        >
                            <i className="fas fa-home"></i>
                            Back to Home
                        </button>

                        <div className="text-center pt-4">
                            <button
                                type="button"
                                className="text-xs font-bold text-slate-400 dark:text-slate-500 hover:text-blue-600 dark:hover:text-blue-400 transition-colors uppercase tracking-widest"
                                onClick={() => addToast('Contact IT Support to reset your credentials.', 'info')}
                            >
                                Forgot Credentials?
                            </button>
                        </div>
                    </form>
                </div>

                <p className="text-center mt-8 text-xs font-bold text-slate-400 dark:text-slate-600 uppercase tracking-[0.2em] transition-colors duration-300">
                    Civico Secure Infrastructure v4.0
                </p>
            </div>
        </div>
    );
}

export default Login;
