import card_1 from '../assets/card-1.webp'
import card_2 from '../assets/card-2.webp'
import card_3 from '../assets/card-3.webp'
import card_4 from '../assets/card-4.webp'

const Experience = () => {
    return (
        <section id='experience' className='py-20 px-5'>
            <div className='container mx-auto max-w-6xl'>
                <h2 className='text-5xl text-center font-bold mb-12'>
                    Work Experience
                </h2>

                <div className='grid grid-cols-1 md:grid-cols-2 gap-6'>

                    {/* Card 1 */}
                    <div className='bg-linear-to-r from-slate-950 via-purple-950 to-slate-950 backdrop-blur-sm rounded-xl p-6 border-t-3 border-purple-700 hover:shadow-2xl hover:shadow-purple-900 flex items-center gap-4'>
                        <div className="mb-4">
                            <img src={card_1} alt="WebHR" />
                        </div>
                        <div>
                            <h3 className="text-xl font-semibold text-white mb-2">
                                WebHR – Enterprise HR Management Platform
                            </h3>
                            <p className="text-white/70 text-sm mb-4">
                                A comprehensive HR management system built to streamline recruitment,
                                payroll, attendance, performance, and employee lifecycle management.
                                Contributed as a Senior Web Developer using Laravel and React to build
                                scalable modules, optimize performance, and enhance UX.
                            </p>
                            <a
                                rel="noopener noreferrer"
                                className="text-purple-400 hover:text-purple-300 font-medium text-sm transition-colors inline-block"
                                href="#"
                            >
                                LEARN MORE →
                            </a>
                        </div>
                    </div>

                    {/* Card 2 */}
                    <div className='bg-linear-to-r from-slate-950 via-purple-950 to-slate-950 backdrop-blur-sm rounded-xl p-6 border-t-3 border-purple-700 hover:shadow-2xl hover:shadow-purple-900 flex items-center gap-4'>
                        <div className="mb-4">
                            <img src={card_2} alt="WebHR Kiosk" />
                        </div>
                        <div>
                            <h3 className='text-xl font-semibold text-white mb-2'>
                                WebHR Kiosk – Time & Attendance System
                            </h3>
                            <p className='text-white/70 text-sm mb-4'>
                                A real-time attendance and time-tracking kiosk solution designed for
                                enterprise environments. Developed responsive interfaces with React
                                and Tailwind CSS while integrating secure Laravel APIs for accurate
                                data synchronization.
                            </p>
                            <a
                                className='text-purple-400 hover:text-purple-300 font-medium text-sm transition-colors inline-block'
                                href="#"
                            >
                                LEARN MORE →
                            </a>
                        </div>
                    </div>

                    {/* Card 3 */}
                    <div className='bg-linear-to-r from-slate-950 via-purple-950 to-slate-950 backdrop-blur-sm rounded-xl p-6 border-t-3 border-purple-700 hover:shadow-2xl hover:shadow-purple-900 flex items-center gap-4'>
                        <div className="mb-4">
                            <img src={card_3} alt="Somezing AI" />
                        </div>
                        <div>
                            <h3 className='text-xl font-bold text-white mb-2'>
                                Somezing – AI-Powered Workflow Automation
                            </h3>
                            <p className='text-white/70 text-sm mb-4'>
                                An AI-driven platform designed to automate business workflows using
                                intelligent agents. Worked on full-stack development, building
                                performant Laravel APIs and dynamic React dashboards to manage
                                automation pipelines efficiently.
                            </p>
                            <a
                                className='text-purple-400 hover:text-purple-300 text-sm font-medium transition-colors inline-block'
                                href="#"
                            >
                                LEARN MORE →
                            </a>
                        </div>
                    </div>

                    {/* Card 4 */}
                    <div className='bg-linear-to-r from-slate-950 via-purple-950 to-slate-950 backdrop-blur-sm rounded-xl p-6 border-t-3 border-purple-700 hover:shadow-2xl hover:shadow-purple-900 flex items-center gap-4'>
                        <div className="mb-4">
                            <img src={card_4} alt="FileIT" />
                        </div>
                        <div>
                            <h3 className='text-xl font-bold text-white mb-2'>
                                FileIT – Secure File Sharing Platform
                            </h3>
                            <p className='text-white/70 text-sm mb-4'>
                                A secure file-sharing application focused on speed, accessibility,
                                and data protection. Built scalable backend services with Laravel
                                and crafted a clean, intuitive user experience using React and
                                Tailwind CSS.
                            </p>
                            <a
                                className='text-purple-400 hover:text-purple-300 text-sm font-medium transition-colors inline-block'
                                href="#"
                            >
                                LEARN MORE →
                            </a>
                        </div>
                    </div>

                </div>
            </div>
        </section>
    )
}

export default Experience
