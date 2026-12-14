import { Link } from 'react-router-dom';
import LottieAnimation from "../lottie";
import home from "../aminations/Placement Assistance.json";
function Home() {
    return (
        <div className="bg-slate-50 dark:bg-slate-950 animate-fade-in">
            <main className="max-w-6xl mx-auto px-5">
                <section className="grid lg:grid-cols-[1.1fr_.9fr] gap-10 items-center min-h-[520px] py-14">
                    <div>
                        <p className="mb-4 inline-flex items-center gap-2 rounded-full border border-blue-200 bg-blue-50 px-3 py-1 text-sm font-semibold text-blue-700 dark:border-blue-900 dark:bg-blue-950/50 dark:text-blue-300">
                            <i className="fas fa-check-circle"></i>
                            Civic issue reporting
                        </p>
                        <h1 className="max-w-2xl text-4xl sm:text-5xl lg:text-6xl font-bold leading-[1.08] tracking-tight text-slate-950 dark:text-white">
                            Help improve your community.
                        </h1>
                        <p className="mt-5 max-w-xl text-lg leading-8 text-slate-600 dark:text-slate-300">
                            Report local problems, share their location, and follow every update in one simple place.
                        </p>
                        <div className="mt-8 flex flex-wrap gap-3">
                            <Link to="/register" className="inline-flex h-12 items-center gap-2 rounded-lg bg-blue-600 px-5 font-semibold text-white no-underline shadow-sm transition-colors hover:bg-blue-700">
                                <i className="fas fa-plus"></i> Report an issue
                            </Link>
                            <Link to="/track" className="inline-flex h-12 items-center gap-2 rounded-lg border border-slate-300 bg-white px-5 font-semibold text-slate-700 no-underline transition-colors hover:border-slate-400 hover:text-slate-950 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200 dark:hover:border-slate-600">
                                <i className="fas fa-search"></i> Track status
                            </Link>
                        </div>
                        <div className="mt-10 grid grid-cols-3 max-w-xl border-y border-slate-200 py-5 dark:border-slate-800">
                            <div><strong className="block text-xl text-slate-950 dark:text-white">50k+</strong><span className="text-sm text-slate-500 dark:text-slate-400">Issues solved</span></div>
                            <div className="border-l border-slate-200 pl-5 dark:border-slate-800"><strong className="block text-xl text-slate-950 dark:text-white">98%</strong><span className="text-sm text-slate-500 dark:text-slate-400">Resolution rate</span></div>
                            <div className="border-l border-slate-200 pl-5 dark:border-slate-800"><strong className="block text-xl text-slate-950 dark:text-white">24h</strong><span className="text-sm text-slate-500 dark:text-slate-400">Average response</span></div>
                        </div>
                    </div>
                    <div className="rounded-2xl border border-slate-200 bg-white p-6 dark:border-slate-800 dark:bg-slate-900 sm:p-10">
                        <div className="mx-auto max-w-sm">
                            <LottieAnimation lotti={home} height={300} width={300} />
                        </div>
                    </div>
                </section>

                <section className="py-12">
                    <div className="mb-8">
                        <p className="text-sm font-semibold text-blue-600 dark:text-blue-400">How it works</p>
                        <h2 className="mt-1 text-3xl font-bold text-slate-950 dark:text-white">One clear process</h2>
                    </div>
                    <div className="grid md:grid-cols-3 gap-4">
                        {[
                            { icon: 'fa-bolt', title: 'Report quickly', text: 'Add the details and location of the issue in a few minutes.' },
                            { icon: 'fa-location-dot', title: 'Get routed', text: 'Your complaint reaches the department responsible for the area.' },
                            { icon: 'fa-route', title: 'Track progress', text: 'Use your reference ID to check updates from submission to resolution.' }
                        ].map((item) => (
                            <article key={item.title} className="rounded-xl border border-slate-200 bg-white p-6 dark:border-slate-800 dark:bg-slate-900">
                                <div className="mb-5 flex h-10 w-10 items-center justify-center rounded-lg bg-blue-50 text-blue-600 dark:bg-blue-950/60 dark:text-blue-400">
                                    <i className={`fas ${item.icon}`}></i>
                                </div>
                                <h3 className="text-lg font-bold text-slate-950 dark:text-white">{item.title}</h3>
                                <p className="mt-2 leading-7 text-slate-600 dark:text-slate-400">{item.text}</p>
                            </article>
                        ))}
                    </div>
                </section>

                <section className="my-12 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-6 rounded-2xl border border-slate-200 bg-white p-7 dark:border-slate-800 dark:bg-slate-900">
                    <div>
                        <h2 className="text-2xl font-bold text-slate-950 dark:text-white">See an issue in your area?</h2>
                        <p className="mt-2 text-slate-600 dark:text-slate-400">Send it to the right civic team today.</p>
                    </div>
                    <Link to="/register" className="inline-flex h-12 shrink-0 items-center justify-center gap-2 rounded-lg bg-slate-950 px-5 font-semibold text-white no-underline hover:bg-slate-800 dark:bg-blue-600 dark:hover:bg-blue-700">
                        Submit complaint <i className="fas fa-arrow-right"></i>
                    </Link>
                </section>
            </main>
        </div>
    )
}

export default Home;
