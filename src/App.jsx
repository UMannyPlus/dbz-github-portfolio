import React, { useRef } from 'react';
import { Briefcase, FolderGit2, Coffee, Server, Gamepad2, Cpu, Printer, Zap, ChevronRight, ArrowLeft, ArrowRight, GitCommit, Lock, Terminal, Video } from 'lucide-react';
import { GitHubCalendar } from 'react-github-calendar';

const App = () => {
    const scrollContainerRef = useRef(null);

    const scroll = (direction) => {
        if (scrollContainerRef.current) {
            const { current } = scrollContainerRef;
            const scrollAmount = direction === 'left' ? -current.offsetWidth : current.offsetWidth;
            current.scrollBy({ left: scrollAmount, behavior: 'smooth' });
        }
    };

    const metrics = [
        { value: "200+", label: "Devices Automated", color: "text-purple-400" },
        { value: "24/7", label: "Self-Healing Test Ops", color: "text-cyan-400" },
        { value: "AI", label: "Driven Log Analytics", color: "text-fuchsia-400" },
    ];

    const techStack = [
        { name: "C", url: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/c/c-original.svg" },
        { name: "C++", url: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/cplusplus/cplusplus-original.svg" },
        { name: "C#", url: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/csharp/csharp-original.svg" },
        { name: "Python", url: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/python/python-original.svg" },
        { name: "Bash", url: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/bash/bash-original.svg" },
        { name: "Docker", url: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/docker/docker-original.svg" },
        { name: "Ansible", url: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/ansible/ansible-original.svg" },
        { name: "Linux", url: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/linux/linux-original.svg" },
        { name: "Selenium", url: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/selenium/selenium-original.svg" },
        { name: "Unity", url: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/unity/unity-original.svg" }
    ];

    const carouselItems = [...techStack, ...techStack];

    const experiences = [
        {
            role: "Software Development Engineer",
            company: "ATR (Contracted to NAVSEA) — Clearance: Secret",
            date: "Aug 2026 - Current",
            points: [
                "Serve as the sole Software Engineer within an electrical engineering division, bridging proprietary hardware and software via custom Python GUIs for real-time data acquisition and serial device integration.",
                "Refactored and optimized legacy System Health diagnostic software to improve the reliability and monitoring of offshore system runs.",
                "Spearheading the modernization of proprietary hardware platforms by migrating core control codebases from LabVIEW to Python for next-generation iterations."
            ],
            tech: ["Python", "LabVIEW", "GUI Development", "Serial Comm", "Hardware Integration"]
        },
        {
            role: "Software Engineer",
            company: "MagicLeap",
            date: "Feb 2023 - Mar 2026",
            points: [
                "Built and maintained Ansible-driven automation supporting 200+ devices executing smoke, CTS, and presubmit tests in CI/CD pipelines.",
                "Designed automated recovery and self-healing workflows for Android and proprietary hardware to support 24/7 test operations.",
                "Implemented AI-assisted automation solutions to collect device health metrics, generate lab-wide statistics, and summarize test logs.",
                "Supported hardware-dependent automation through robotic systems, physical button manipulators, and virtual peripheral mocking."
            ],
            tech: ["Python", "Ansible", "Docker", "Linux", "CI/CD"]
        },
        {
            role: "QA Automation Engineer Summer Fellowship",
            company: "MagicLeap",
            date: "Jun 2022 - Aug 2022",
            points: [
                "Refactored automated test suites from C# to Python to improve pipeline integration.",
                "Developed automated test coverage for Unity-based applications, ensuring stability across releases.",
                "Operated under strict SCRUM and Agile lifecycle conditions within a fast-paced hardware development team."
            ],
            tech: ["C#", "Python", "Unity", "Agile"]
        },
        {
            role: "Application Development Intern",
            company: "iTouch Orlando",
            date: "Feb 2020 - May 2021",
            points: [
                "Manufactured interactive kiosks and developed applications using C#, Unity, and .NET framework.",
                "Built Unity-based promotional applications including Spin-to-Win reward systems for client engagement.",
                "Led and mentored a team of 15 interns as a SCRUM project manager, focusing on time management and documentation."
            ],
            tech: ["C#", "Unity", ".NET", "Management"]
        }
    ];

    const hobbies = [
        { title: "Homelab Networking", desc: "Building and managing personal server racks, routing, and custom network architectures.", icon: <Server size={20} /> },
        { title: "Game Development", desc: "Prototyping mechanics and shaders in modern engines outside of professional hours.", icon: <Gamepad2 size={20} /> },
        { title: "Server Clusters", desc: "Orchestrating Raspberry Pi and Mini-PC clusters for distributed computing experiments.", icon: <Cpu size={20} /> },
        { title: "3D & Resin Printing", desc: "CAD design and physical manufacturing for custom tech enclosures and miniatures.", icon: <Printer size={20} /> },
        { title: "Emerging Tech", desc: "Continuously researching and integrating AI tooling, LLMs, and decentralized networks.", icon: <Zap size={20} /> }
    ];

    return (
        <div className="min-h-screen bg-[#0f111a] text-slate-300 selection:bg-purple-500/30 font-sans pb-20 overflow-x-hidden">
            <style>{`
                .hide-scrollbar::-webkit-scrollbar { display: none; }
                .hide-scrollbar { -ms-overflow-style: none; scrollbar-width: none; }
                @keyframes scroll { 0% { transform: translateX(0); } 100% { transform: translateX(-50%); } }
                .animate-scroll { animation: scroll 30s linear infinite; }
            `}</style>

            <nav className="fixed top-0 w-full z-50 bg-[#0f111a]/80 backdrop-blur-md border-b border-purple-500/20 px-6 py-4 flex justify-between items-center">
                <div className="text-xl font-bold tracking-tighter text-white">
                    DBZ<span className="text-purple-500">.</span>
                </div>
                <div className="flex gap-6 text-sm font-medium">
                    <a href="#experience" className="hover:text-purple-400 transition-colors">Experience</a>
                    <a href="#projects" className="hover:text-purple-400 transition-colors">Personal Projects</a>
                    <a href="#hobbies" className="hover:text-purple-400 transition-colors">Off-The-Clock</a>
                </div>
            </nav>

            <header className="pt-32 px-6 max-w-6xl mx-auto flex flex-col md:flex-row gap-12 items-center">
                <div className="flex-1 space-y-6">
                    <div className="flex flex-col md:flex-row md:items-center gap-6">
                        <div className="relative group w-24 h-24 shrink-0">
                            <div className="absolute inset-0 bg-gradient-to-r from-purple-500 to-cyan-500 rounded-full blur opacity-40 group-hover:opacity-75 transition-opacity duration-300"></div>
                            <img 
                                src="https://media.licdn.com/dms/image/v2/D4E03AQHDaSCp9gWYgg/profile-displayphoto-shrink_400_400/B4EZPkiUM9GwAg-/0/1734706022178?e=1798070400&v=beta&t=PeUy_tYCngt_fhBC2JFw4kZjq-M4lO2-bNduJ4h1UxA" 
                                alt="Daniel Ben-Zaken" 
                                className="relative w-full h-full object-cover rounded-full border-2 border-purple-500/50"
                            />
                        </div>
                        <div>
                            <div className="inline-flex items-center gap-2 px-3 py-1 mb-4 rounded-full bg-purple-500/10 border border-purple-500/30 text-purple-400 text-sm">
                                <span className="w-2 h-2 rounded-full bg-purple-500 animate-pulse"></span>
                                Available for new opportunities
                            </div>
                            <h1 className="text-5xl md:text-7xl font-bold text-white tracking-tight leading-tight">
                                Daniel Ben-Zaken
                            </h1>
                        </div>
                    </div>
                    
                    <p className="text-xl md:text-2xl text-slate-400 max-w-2xl">
                        Software Engineer specializing in <span className="text-purple-400">Systems Automation</span>, CI/CD Pipelines, and <span className="text-cyan-400">Immersive Technology</span>.
                    </p>
                    <div className="flex gap-4 pt-4">
                        <a href="https://www.linkedin.com/in/daniel-ben-zaken/" target="_blank" rel="noreferrer" className="flex items-center gap-2 px-6 py-3 bg-purple-600 hover:bg-purple-700 text-white rounded-lg transition-all font-medium">
                            <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z"></path><rect x="2" y="9" width="4" height="12"></rect><circle cx="4" cy="4" r="2"></circle></svg>
                            LinkedIn
                        </a>
                    </div>
                </div>

                <div className="w-full md:w-auto bg-slate-900/50 p-6 rounded-2xl border border-slate-800 backdrop-blur-sm overflow-hidden">
                    <div className="flex items-center justify-between mb-4">
                        <h3 className="text-sm font-medium text-slate-400">Recent Activity</h3>
                        <GitCommit size={16} className="text-emerald-500" />
                    </div>
                    <GitHubCalendar 
                        username="dbenzaken98" 
                        blockSize={12}
                        blockMargin={4}
                        blockRadius={2}
                        colorScheme="dark"
                        theme={{
                            dark: ['#1e293b', '#064e3b', '#047857', '#10b981', '#34d399']
                        }}
                        transformData={(data) => data.slice(-119)}
                        hideColorLegend
                        hideTotalCount
                    />
                    <div className="mt-4 text-xs text-slate-500 flex justify-end">
                        <span>Live from GitHub</span>
                    </div>
                </div>
            </header>

            <section className="px-6 max-w-6xl mx-auto mt-20">
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                    {metrics.map((m, i) => (
                        <div key={i} className="bg-slate-900/30 border border-slate-800/50 p-6 rounded-2xl flex flex-col items-center justify-center text-center hover:bg-slate-800/50 transition-colors">
                            <div className={`text-4xl md:text-5xl font-bold ${m.color} mb-2`}>{m.value}</div>
                            <div className="text-slate-400 text-sm tracking-wide uppercase">{m.label}</div>
                        </div>
                    ))}
                </div>
            </section>

            <section className="mt-20 border-y border-purple-500/10 bg-purple-500/5 py-10 overflow-hidden relative">
                <div className="absolute left-0 top-0 bottom-0 w-24 bg-gradient-to-r from-[#0f111a] to-transparent z-10"></div>
                <div className="absolute right-0 top-0 bottom-0 w-24 bg-gradient-to-l from-[#0f111a] to-transparent z-10"></div>
                <h2 className="text-center text-slate-500 text-sm font-medium tracking-widest uppercase mb-8">Core Technologies</h2>
                <div className="flex w-[200%]">
                    <div className="flex animate-scroll items-center gap-16 px-8">
                        {carouselItems.map((tech, i) => (
                            <div key={i} className="flex flex-col items-center gap-3 opacity-70 hover:opacity-100 transition-opacity grayscale hover:grayscale-0 cursor-pointer min-w-[80px]">
                                <img src={tech.url} alt={tech.name} className="w-12 h-12" />
                                <span className="text-xs font-medium text-slate-400">{tech.name}</span>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            <section id="experience" className="px-6 max-w-6xl mx-auto mt-32 relative">
                <div className="flex justify-between items-end mb-10">
                    <div className="flex items-center gap-4">
                        <Briefcase className="text-purple-500" size={28} />
                        <h2 className="text-3xl font-bold text-white">Professional Experience</h2>
                    </div>
                    <div className="hidden md:flex gap-3">
                        <button onClick={() => scroll('left')} className="p-3 bg-slate-900 hover:bg-purple-600 text-slate-400 hover:text-white rounded-full border border-slate-800 hover:border-purple-500 transition-all">
                            <ArrowLeft size={18} />
                        </button>
                        <button onClick={() => scroll('right')} className="p-3 bg-slate-900 hover:bg-purple-600 text-slate-400 hover:text-white rounded-full border border-slate-800 hover:border-purple-500 transition-all">
                            <ArrowRight size={18} />
                        </button>
                    </div>
                </div>

                <div ref={scrollContainerRef} className="flex overflow-x-auto hide-scrollbar gap-6 snap-x snap-mandatory pb-8 -mx-6 px-6 md:mx-0 md:px-0">
                    {experiences.map((exp, i) => (
                        <div 
                            key={i} 
                            onClick={(e) => e.currentTarget.scrollIntoView({ behavior: 'smooth', inline: 'center', block: 'nearest' })}
                            className="cursor-pointer min-w-[85vw] md:min-w-[500px] snap-center bg-slate-900/40 border border-slate-800 p-8 rounded-3xl hover:border-purple-500/30 transition-colors flex flex-col"
                        >
                            <div className="flex justify-between items-start mb-6">
                                <div>
                                    <h3 className="text-2xl font-bold text-white mb-1">{exp.role}</h3>
                                    <p className="text-purple-400 font-medium">{exp.company}</p>
                                </div>
                                <div className="text-sm text-slate-500 bg-slate-900 px-3 py-1 rounded-full border border-slate-800">
                                    {exp.date}
                                </div>
                            </div>
                            <ul className="space-y-3 mb-8 flex-1">
                                {exp.points.map((point, j) => (
                                    <li key={j} className="flex gap-3 text-slate-300">
                                        <ChevronRight size={18} className="text-cyan-500 shrink-0 mt-0.5" />
                                        <span className="text-sm leading-relaxed">{point}</span>
                                    </li>
                                ))}
                            </ul>
                            <div className="flex flex-wrap gap-2 mt-auto pt-6 border-t border-slate-800">
                                {exp.tech.map((t, j) => (
                                    <span key={j} className="px-3 py-1 bg-purple-500/10 text-purple-300 text-xs rounded-md border border-purple-500/20">
                                        {t}
                                    </span>
                                ))}
                            </div>
                        </div>
                    ))}
                </div>
            </section>

            <section id="projects" className="px-6 max-w-6xl mx-auto mt-32">
                <div className="flex items-center gap-4 mb-10">
                    <FolderGit2 className="text-cyan-500" size={28} />
                    <h2 className="text-3xl font-bold text-white">Personal Projects & Explorations</h2>
                </div>
                
                <div className="grid md:grid-cols-2 gap-8">
                    <div className="group relative bg-slate-900/40 border border-slate-800 rounded-3xl p-1 overflow-hidden hover:border-cyan-500/50 transition-colors flex flex-col">
                        <div className="absolute inset-0 bg-gradient-to-br from-cyan-500/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity"></div>
                        <div className="relative h-64 bg-slate-950 rounded-t-[22px] flex flex-col items-center justify-center border-b border-slate-800">
                            <Terminal size={48} className="text-slate-700 group-hover:text-cyan-500/50 transition-colors mb-4" />
                            <div className="flex items-center gap-2 bg-slate-900 px-3 py-1.5 rounded-full border border-slate-800">
                                <Lock size={14} className="text-slate-500" />
                                <span className="text-xs font-medium text-slate-400 tracking-wide uppercase">Private Code / Public Showcase</span>
                            </div>
                        </div>
                        <div className="p-8 flex-1 flex flex-col">
                            <h3 className="text-xl font-bold text-white mb-2">Agent Conductor — Multi-Agent Orchestration & Eval Harness</h3>
                            <p className="text-slate-400 text-sm mb-6 flex-1">
                                Zero-dependency Python orchestration engine that drives CLI-based AI agents (Claude Code, agy) through a strict 5-gate workflow—plan, implement, checks, review, and merge. Includes an automated grading and fault-injection benchmark suite to empirically measure prompt, rule, and model changes before adoption.
                            </p>
                            <div className="flex flex-wrap gap-2 mt-auto">
                                <span className="text-xs px-2 py-1 bg-slate-800 text-slate-300 rounded">Python 3.13</span>
                                <span className="text-xs px-2 py-1 bg-slate-800 text-slate-300 rounded">AI Agents</span>
                                <span className="text-xs px-2 py-1 bg-slate-800 text-slate-300 rounded">Git</span>
                                <span className="text-xs px-2 py-1 bg-slate-800 text-slate-300 rounded">Pytest</span>
                                <span className="text-xs px-2 py-1 bg-slate-800 text-slate-300 rounded">CI/CD</span>
                            </div>
                        </div>
                    </div>

                    <div className="group relative bg-slate-900/40 border border-slate-800 rounded-3xl p-1 overflow-hidden hover:border-cyan-500/50 transition-colors flex flex-col">
                        <div className="absolute inset-0 bg-gradient-to-br from-cyan-500/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity"></div>
                        <div className="relative h-64 bg-slate-950 rounded-t-[22px] flex flex-col items-center justify-center border-b border-slate-800">
                            <Video size={48} className="text-slate-700 group-hover:text-cyan-500/50 transition-colors mb-4" />
                            <div className="flex items-center gap-2 bg-slate-900 px-3 py-1.5 rounded-full border border-slate-800">
                                <Lock size={14} className="text-slate-500" />
                                <span className="text-xs font-medium text-slate-400 tracking-wide uppercase">Private Code / Public Showcase</span>
                            </div>
                        </div>
                        <div className="p-8 flex-1 flex flex-col">
                            <h3 className="text-xl font-bold text-white mb-2">Real-Time AR Stream Filter Engine</h3>
                            <p className="text-slate-400 text-sm mb-6 flex-1">
                                Live-streaming video pipeline that intercepts webcam feeds to apply real-time, AR-stylized visual filters and effects with low latency.
                            </p>
                            <div className="flex flex-wrap gap-2 mt-auto">
                                <span className="text-xs px-2 py-1 bg-slate-800 text-slate-300 rounded">C#</span>
                                <span className="text-xs px-2 py-1 bg-slate-800 text-slate-300 rounded">Unity</span>
                                <span className="text-xs px-2 py-1 bg-slate-800 text-slate-300 rounded">AR</span>
                                <span className="text-xs px-2 py-1 bg-slate-800 text-slate-300 rounded">Video Processing</span>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            <section id="hobbies" className="px-6 max-w-6xl mx-auto mt-32 mb-20">
                <div className="flex items-center gap-4 mb-10">
                    <Coffee className="text-fuchsia-500" size={28} />
                    <h2 className="text-3xl font-bold text-white">Off-The-Clock</h2>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                    {hobbies.map((hobby, i) => (
                        <div key={i} className="bg-slate-900/20 border border-slate-800/50 p-6 rounded-2xl hover:bg-slate-800/40 transition-colors group">
                            <div className="flex items-center gap-3 mb-3">
                                <span className="text-slate-500 group-hover:text-fuchsia-400 transition-colors">
                                    {hobby.icon}
                                </span>
                                <h3 className="text-white font-medium">{hobby.title}</h3>
                            </div>
                            <p className="text-sm text-slate-400 leading-relaxed">{hobby.desc}</p>
                        </div>
                    ))}
                </div>
            </section>
        </div>
    );
};

export default App;