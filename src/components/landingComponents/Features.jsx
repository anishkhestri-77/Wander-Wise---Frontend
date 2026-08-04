import { MapPinned, Plane, Users, Wallet } from 'lucide-react'
import React from 'react'
import { Button } from "@/components/ui/button"
import { Marquee } from "@/components/ui/marquee"

const Features = () => {
  const featuresData = [
    {
      icon: MapPinned,
      title: "Smart Itineraries",
      description: "Build organized travel plans with destinations, activities, schedules, and recommendations in one place."
    },
    {
      icon: Users,
      title: "Group Planning",
      description: "Coordinate trips with friends, share updates, assign tasks, and manage decisions collaboratively."
    },
    {
      icon: Wallet,
      title: "Expense Tracking",
      description: "Monitor travel budgets, record shared expenses, split costs fairly, and avoid overspending."
    },
    {
      icon: Plane,
      title: "Booking Manager",
      description: "Keep flights, accommodations, and reservations organized with quick access throughout your journey."
    }
  ]

  const firstRow = featuresData.slice(0, Math.ceil(featuresData.length / 2))
  const secondRow = featuresData.slice(Math.ceil(featuresData.length / 2))

  const FeatureCard = ({ icon: Icon, title, description }) => (
    <div className="min-w-max border border-gray-300 p-6 rounded-lg bg-blue-100 w-64 flex-shrink-0">
      <Icon className='h-10 w-10 text-blue-700 mb-3' />
      <h3 className="text-lg font-medium mb-2">{title}</h3>
      <p className="text-sm text-gray-700">{description}</p>
    </div>
  )

  return (
    <section className='py-32 overflow-hidden'>
      <div className='px-20 mb-12'>
        <h2 className='text-2xl md:text-3xl lg:text-5xl font-bold text-center'>
          Our Features
        </h2>
      </div>

      <div className='space-y-6'>
        <Marquee pauseOnHover className="[--duration:30s]">
          {firstRow.map((feature, index) => (
            <FeatureCard key={index} {...feature} />
          ))}
        </Marquee>
        
        <Marquee reverse pauseOnHover className="[--duration:30s]">
          {secondRow.map((feature, index) => (
            <FeatureCard key={index} {...feature} />
          ))}
        </Marquee>
      </div>

      <div className="from-background pointer-events-none absolute inset-y-0 left-0 w-1/4 bg-gradient-to-r opacity-60" style={{ top: 'auto', height: '300px' }}></div>
      <div className="from-background pointer-events-none absolute inset-y-0 right-0 w-1/4 bg-gradient-to-l opacity-60" style={{ top: 'auto', height: '300px' }}></div>
    </section>
  )
}

export default Features
