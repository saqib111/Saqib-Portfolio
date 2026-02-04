import project_1 from '../assets/project-1.webp'
import project_2 from '../assets/project-2.webp'

const Lab = () => {
    return (
        <section id='lab' className='py-20 px-6'>
            <div className='container mx-auto max-w-7xl'>

                {/* Project 1 */}
                <div className='mb-20'>
                    <div className='relative grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12 items-center'>
                        <div>
                            <p className='text-purple-400 text-lg lg:text-xl font-medium mb-2'>
                                Featured Project
                            </p>

                            <h3 className='text-3xl lg:text-4xl font-bold text-white mb-6'>
                                NeuraWeb – AI-Powered SaaS Platform
                            </h3>

                            <div className='relative z-10 mb-6'>
                                <div className='bg-linear-to-br from-white/5 to-white/10 backdrop-blur-md rounded-2xl p-6 lg:p-8 border border-white/10 shadow-lg lg:w-[calc(100%+20%)]'>
                                    <p className='text-white/90 text-base lg:text-lg leading-relaxed'>
                                        NeuraWeb is a modern AI-driven SaaS platform designed and developed
                                        with scalability and performance in mind. Built using React for
                                        dynamic user interfaces and Laravel for robust backend services,
                                        the platform delivers real-time interactions, secure APIs, and
                                        a clean, futuristic user experience styled with Tailwind CSS.
                                    </p>
                                </div>
                            </div>

                            <div className="flex gap-4">
                                <a
                                    href="#"
                                    rel="noopener noreferrer"
                                    className="text-white hover:text-purple-400 transition-colors duration-200"
                                >
                                    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="w-6 h-6">
                                        <circle cx="12" cy="12" r="10"></circle>
                                        <line x1="2" y1="12" x2="22" y2="12"></line>
                                        <path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z"></path>
                                    </svg>
                                </a>
                            </div>
                        </div>

                        <div>
                            <div className='relative w-full aspect-4/3 rounded-2xl overflow-hidden bg-slate-950 p-2 lg:p-3 shadow-2xl'>
                                <div className='relative w-full h-full rounded-lg overflow-hidden'>
                                    <img
                                        src={project_1}
                                        alt="NeuraWeb AI Platform"
                                        style={{
                                            position: "absolute",
                                            height: "100%",
                                            width: "100%",
                                            inset: 0,
                                            color: "transparent"
                                        }}
                                    />
                                </div>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Project 2 */}
                <div className="mb-20 last:mb-0">
                    <div className="relative grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12 items-center lg:grid-flow-dense">

                        <div className="lg:col-start-2">
                            <p className="text-purple-400 text-lg lg:text-xl mb-2 font-medium">
                                Featured Project
                            </p>

                            <h3 className="text-3xl lg:text-4xl font-bold text-white mb-6">
                                Immersive HR System – Enterprise Workforce Platform
                            </h3>

                            <div className="relative z-10 mb-6">
                                <div className="bg-linear-to-br from-white/5 to-white/10 backdrop-blur-md rounded-2xl p-6 lg:p-8 border border-white/10 shadow-lg lg:ml-[-20%]">
                                    <p className="text-white/90 text-base lg:text-lg leading-relaxed">
                                        An enterprise-grade HR management system reimagined with immersive
                                        interfaces and modern workflows. Designed for next-generation
                                        devices, this platform focuses on attendance tracking, leave
                                        management, and employee analytics. Powered by Laravel APIs and
                                        React-based interfaces, it emphasizes performance, accessibility,
                                        and scalability.
                                    </p>
                                </div>
                            </div>

                            <div className="flex gap-4">
                                <a
                                    href="#"
                                    className="text-white hover:text-purple-400 transition-colors duration-200"
                                >
                                    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="w-6 h-6">
                                        <circle cx="12" cy="12" r="10"></circle>
                                        <line x1="2" y1="12" x2="22" y2="12"></line>
                                        <path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z"></path>
                                    </svg>
                                </a>
                            </div>
                        </div>

                        <div className="lg:col-start-1 lg:row-start-1">
                            <div className="relative w-full aspect-4/3 rounded-2xl overflow-hidden bg-slate-950 p-2 lg:p-3 shadow-2xl">
                                <div className="relative w-full h-full rounded-lg overflow-hidden">
                                    <img
                                        src={project_2}
                                        alt="Enterprise HR Platform"
                                        loading="lazy"
                                        className="object-cover"
                                        style={{
                                            position: "absolute",
                                            height: "100%",
                                            width: "100%",
                                            inset: 0,
                                            color: "transparent"
                                        }}
                                    />
                                </div>
                            </div>
                        </div>

                    </div>
                </div>

            </div>
        </section>
    )
}

export default Lab
