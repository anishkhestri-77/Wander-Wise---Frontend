import React from 'react'
import { Home, Info, Phone, HelpCircle } from 'lucide-react'

const Footer = () => {
  return (
    <footer className="px-4 md:px-8 lg:px-20 py-10 md:py-24 bg-blue-900 text-white">
        {/* top div  */}
        <div className='grid grid-cols-1 md:grid-cols-2'>
            {/* first part  */}
            <div>
                <h2 className='text-5xl font-bold'>WanderWise</h2>
                <p className='mt-4 text-lg font-medium'>Contact</p>
                <p>+977 9829309841</p>
                <p>+977 9800000000</p>

                <p  className='mt-4 text-lg font-medium'>Address</p>
                <p>Hanumandas Road, Biratnagar</p>
            </div>

            {/* second part */}
            <div className="flex gap-24 mt-8 md:mt-0">
                <nav className=" flex flex-col gap-4 [&>a]:text-xl [&>a]:hover:underline">
                    <a href="/trips">Trips</a>
                    <a href="/baggage">Baggage</a>
                    <a href="/itineraries">Itineraries</a>
                    <a href='/login'>Login</a>
                </nav>

                <nav className="flex flex-col gap-4 [&>a]:text-xl [&>a]:hover:underline">
                    <a href="/" className="flex items-center gap-2 hover:underline">
                        <Home size={20} /> Home
                    </a>
                    <a href="/about" className="flex items-center gap-2 hover:underline">
                        <Info size={20} /> About
                    </a>
                    <a href="/contact" className="flex items-center gap-2 hover:underline">
                        <Phone size={20} /> Contact
                    </a>
                    <a href="/help" className="flex items-center gap-2 hover:underline">
                        <HelpCircle size={20} /> Help
                    </a>
                </nav>
            </div>

        </div>
    </footer>
  )
}

export default Footer