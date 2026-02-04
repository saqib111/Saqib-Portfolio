import skill from '../assets/illustration.webp'

const About = () => {
    return (
        <section id='about' className='py-20 px-6'>
            <div className='container mx-auto max-w-6xl'>
                <div className='text-center mb-20'>
                    <p className='text-2xl max-w-6xl mx-auto'>I'm currently looking to join a
                        <span className='text-purple-400'> cross-functional team</span>
                        <br />
                        <span className='text-sm'> that values improving people's lives through accessible design</span>
                    </p>
                </div>
                <img className='mx-auto' width={800} height={800} src={skill} alt="" />
            </div>
        </section>
    )
}

export default About
