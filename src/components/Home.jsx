import me from '../assets/me.webp'
import glow from '../assets/me-glow.webp'
import textCover from '../assets/circle.webp'
import arrowPointer from '../assets/arrow.webp'
import webhr from '../assets/webhr.webp'
import { Typewriter } from "react-simple-typewriter";

const Home = () => {
    return (
        <div id='home' className='min-h-screen pt-20 px-10 flex justify-center items-center'>
            <div className='container mx-auto max-w-6xl'>
                <div className='flex flex-col lg:flex-row'>

                    {/* Image Section */}
                    <div className='relative'>
                        <img className='max-w-md absolute' src={me} alt="Profile" />
                        <img src={glow} alt="Glow Effect" />
                    </div>

                    {/* Content Section */}
                    <div className="flex-1 space-y-6 text-center lg:text-left">
                        <div className="inline-block relative">
                            <img
                                className='absolute'
                                width={100}
                                height={100}
                                style={{
                                    left: "-100px",
                                    top: "-50px",
                                    width: "auto",
                                    height: "auto"
                                }}
                                src={arrowPointer}
                                alt="Arrow"
                            />
                            <div style={{ bottom: "40px", position: "relative" }}>
                                <p className="text-white text-lg">
                                    Hello! I Am <span className="text-purple-400">Saqib Sajjad</span>
                                </p>
                            </div>
                            <div className="absolute -bottom-2 left-8 w-0 h-0 border-l-8 border-l-transparent border-r-8 border-r-transparent border-t-8 border-t-white/10"></div>
                        </div>

                        <p className='text-2xl'>A Senior Web Developer Who</p>

                        <h1 className='text-5xl xl:text-7xl font-semibold tracking-tight leading-tight'>
                            Builds scalable
                            <br />
                            & modern
                            <span className='relative inline-block ml-5'>
                                <img className='absolute mt-2' src={textCover} alt="" />
                                <span className='bg-linear-to-r from-violet-600 via-violet-400 to-violet-600 bg-clip-text text-transparent'>
                                    web apps
                                </span>
                            </span>
                        </h1>

                        <p className='text-md text-white/80'>
                            Using Laravel, React.js, and Tailwind CSS to deliver high-performance digital experiences.
                        </p>
                    </div>
                </div>

                {/* Bottom Section */}
                <div className="space-y-3 pt-15 text-center lg:text-left">
                    <p className="text-5xl text-white font-bold">
                        I'm a{" "}
                        <span className="text-purple-400">
                            <Typewriter
                                words={[
                                    "Senior Web Developer",
                                    "Laravel & React.js Expert",
                                    "Full-Stack Developer"
                                ]}
                                loop
                                cursor
                                cursorStyle="|"
                                typeSpeed={70}
                                deleteSpeed={50}
                                delaySpeed={1500}
                            />
                        </span>
                    </p>

                    <p className="text-lg lg:text-xl text-white/90 tracking-wide flex flex-wrap items-center justify-center lg:justify-start gap-2">
                        <span>Currently working as a Senior Web Developer at</span>
                        <span className="flex items-center gap-2">
                            <img
                                src={webhr}
                                alt="Company"
                                loading="lazy"
                                width="20"
                                height="20"
                                className="w-5 h-5"
                                style={{ width: "auto", height: "auto" }}
                            />
                            <span className="text-blue-400 font-semibold">EZGlobal</span>
                        </span>
                    </p>

                    <p className='text-lg text-white/80 max-w-2xl mt-15 mx-auto lg:mx-0'>
                        A Senior Web Developer with years of experience building secure, scalable, and user-focused applications.
                        I specialize in Laravel for backend architecture and React.js with Tailwind CSS for clean, responsive
                        interfaces. Passionate about performance optimization, clean code, and delivering products that align
                        user needs with business goals.
                    </p>
                </div>
            </div>
        </div>
    )
}

export default Home
