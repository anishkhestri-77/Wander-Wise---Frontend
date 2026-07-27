import React from 'react'
import CustomButton from '../shared/CustomButton'

const Hero = () => {
    return (
        <section className="relative w-full">
            {/* Hero Image Container */}
            <div className="relative h-screen sm:h-[90vh] md:h-[85vh] lg:h-[90vh] overflow-hidden flex items-center">
                <img 
                    src="/heroImage.jpg" 
                    alt="wanderwise hero" 
                    className="w-full h-full object-cover"
                />
            </div>

            {/* Dark Overlay */}
            <div className="absolute top-0 left-0 w-full h-screen sm:h-[90vh] md:h-[85vh] lg:h-[90vh] bg-black opacity-60"></div>

            {/* Content Container */}
            <div className="absolute top-0 left-0 w-full h-screen sm:h-[90vh] md:h-[85vh] lg:h-[90vh] flex items-center justify-center px-4 sm:px-6 md:px-8">
                <div className="w-full max-w-2xl mx-auto text-center">
                    {/* Heading */}
                    <h1 className='text-3xl sm:text-4xl md:text-5xl lg:text-6xl text-white font-bold leading-tight mb-6 sm:mb-8 md:mb-10'>
                        Plan your trip with Wanderwise
                    </h1>

                    {/* Description */}
                    <p className='text-base sm:text-lg md:text-xl lg:text-2xl text-white leading-relaxed mb-8 sm:mb-10 md:mb-12 font-light'>
                        "Every great journey begins with a single spark of curiosity. Wander Wise helps you turn that spark into real adventures — with handpicked destinations, effortless planning, and everything you need to explore the world your way."
                    </p>

                    {/* CTA Button */}
                    <div className="flex justify-center ">
                        
                        <CustomButton text="Get Started" link="/login" />
                        
                    </div>
                </div>
            </div>
        </section>
    )
}

export default Hero
