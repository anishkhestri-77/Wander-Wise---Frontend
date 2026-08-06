import React from 'react'
import Navbar from '../components/landingComponents/Navbar'
import { MapPin, Users, Heart, Zap, DollarSign, Backpack, Calendar, Share2 } from 'lucide-react'

const MissionCard = ({ icon: Icon, title, description }) => (
  <div className="bg-gradient-to-br from-blue-50 to-teal-50 p-6 sm:p-8 rounded-xl border border-blue-100 hover:shadow-lg transition-shadow">
    <Icon className="text-blue-600 mb-3 sm:mb-4" size={28} />
    <h3 className="text-lg sm:text-xl font-bold text-gray-800 mb-2">{title}</h3>
    <p className="text-sm sm:text-base text-gray-600">{description}</p>
  </div>
)

const FeatureCard = ({ icon: Icon, title, description }) => (
  <div className="bg-white p-5 sm:p-6 rounded-lg border border-gray-200 hover:border-blue-400 hover:shadow-md transition-all">
    <div className="bg-gradient-to-br from-blue-100 to-teal-100 w-10 h-10 sm:w-12 sm:h-12 rounded-lg flex items-center justify-center mb-3 sm:mb-4">
      <Icon className="text-blue-600" size={20} />
    </div>
    <h4 className="font-bold text-gray-800 mb-2 text-sm sm:text-base">{title}</h4>
    <p className="text-gray-600 text-xs sm:text-sm">{description}</p>
  </div>
)

const ValueItem = ({ icon: Icon, title, description }) => (
  <div className="flex gap-3 sm:gap-4 mb-6 sm:mb-8">
    <div className="flex-shrink-0">
      <div className="bg-gradient-to-br from-blue-500 to-teal-500 w-10 h-10 sm:w-12 sm:h-12 rounded-full flex items-center justify-center">
        <Icon className="text-white" size={20} />
      </div>
    </div>
    <div className="flex-1 min-w-0">
      <h4 className="font-bold text-gray-800 mb-1 text-sm sm:text-base">{title}</h4>
      <p className="text-gray-600 text-xs sm:text-sm">{description}</p>
    </div>
  </div>
)

export default function About() {
  return (
    <div className="min-h-screen bg-gradient-to-b from-white to-gray-50">
      <Navbar />

      <section className="bg-gradient-to-r from-blue-600 via-teal-500 to-green-500 text-white py-12 sm:py-16 lg:py-20 px-4">
        <div className="max-w-5xl mx-auto text-center">
          <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold mb-3 sm:mb-4 leading-tight">
            About Wander Wise
          </h1>
          <p className="text-base sm:text-lg md:text-xl lg:text-2xl opacity-90 mb-4 sm:mb-6 leading-relaxed">
            Plan smarter, travel better, explore together
          </p>
          <p className="text-sm sm:text-base md:text-lg opacity-85 max-w-3xl mx-auto leading-relaxed">
            The all-in-one platform for creating detailed itineraries, managing budgets, organizing baggage, and collaborating with friends to make your trips unforgettable.
          </p>
        </div>
      </section>

      <section className="w-full px-4 py-12 sm:py-16 lg:py-20">
        <div className="max-w-5xl mx-auto">
          <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-center mb-8 sm:mb-12 text-gray-800">
            Our Mission & Vision
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 sm:gap-8">
            <MissionCard
              icon={MapPin}
              title="Our Mission"
              description="To simplify trip planning by providing comprehensive tools for itinerary creation, budget management, baggage organization, and seamless friend collaboration. We make travel planning accessible, organized, and fun."
            />
            <MissionCard
              icon={Users}
              title="Our Vision"
              description="To become the ultimate trip planning companion where travelers can organize every detail of their journey while collaborating with friends in real-time. We envision stress-free, well-organized adventures."
            />
          </div>
        </div>
      </section>

      <section className="bg-gradient-to-b from-blue-50 to-teal-50 py-12 sm:py-16 lg:py-20 px-4">
        <div className="max-w-5xl mx-auto">
          <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-center mb-8 sm:mb-12 text-gray-800">
            Why Choose Wander Wise?
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6 lg:gap-8">
            <FeatureCard
              icon={Calendar}
              title="Smart Itineraries"
              description="Create detailed day-by-day itineraries with activities, timings, and locations organized effortlessly."
            />
            <FeatureCard
              icon={DollarSign}
              title="Budget Tracking"
              description="Track expenses in real-time, set budget limits, and divide costs fairly among trip members."
            />
            <FeatureCard
              icon={Backpack}
              title="Baggage Management"
              description="Organize what to pack with shared packing lists, weight tracking, and item categorization."
            />
            <FeatureCard
              icon={Share2}
              title="Collaborate with Friends"
              description="Invite friends, work together on planning, vote on activities, and stay synchronized in real-time."
            />
            <FeatureCard
              icon={Users}
              title="Group Coordination"
              description="Manage group members, assign tasks, share responsibilities, and keep everyone on the same page."
            />
            <FeatureCard
              icon={Zap}
              title="Quick & Easy Setup"
              description="Get started in minutes with our intuitive interface. No complex setup or learning curve required."
            />
          </div>
        </div>
      </section>

      <section className="bg-gradient-to-r from-blue-600 to-teal-600 text-white py-12 sm:py-16 lg:py-20 px-4">
        <div className="max-w-5xl mx-auto">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-6 sm:gap-8 text-center">
            <div>
              <div className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-bold mb-2">50K+</div>
              <p className="text-xs sm:text-sm md:text-base lg:text-lg opacity-90">Trips Planned</p>
            </div>
            <div>
              <div className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-bold mb-2">200K+</div>
              <p className="text-xs sm:text-sm md:text-base lg:text-lg opacity-90">Active Users</p>
            </div>
            <div>
              <div className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-bold mb-2">500M+</div>
              <p className="text-xs sm:text-sm md:text-base lg:text-lg opacity-90">Budget Tracked</p>
            </div>
            <div>
              <div className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-bold mb-2">1M+</div>
              <p className="text-xs sm:text-sm md:text-base lg:text-lg opacity-90">Collaborations</p>
            </div>
          </div>
        </div>
      </section>

      <section className="w-full px-4 py-12 sm:py-16 lg:py-20">
        <div className="max-w-5xl mx-auto">
          <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-center mb-8 sm:mb-12 text-gray-800">
            Our Core Values
          </h2>
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 sm:gap-8 lg:gap-12">
            <div>
              <ValueItem
                icon={Heart}
                title="Simplicity"
                description="We make complex trip planning simple and intuitive, so you can focus on the adventure, not the logistics."
              />
              <ValueItem
                icon={Share2}
                title="Collaboration"
                description="Travel is better with friends. We build tools that bring groups together and make planning fun and easy."
              />
              <ValueItem
                icon={DollarSign}
                title="Transparency"
                description="Clear budget tracking and fair expense splitting ensure everyone knows where the money goes."
              />
            </div>
            <div>
              <ValueItem
                icon={Zap}
                title="Efficiency"
                description="Save time with smart organization tools that keep every detail of your trip in one place."
              />
              <ValueItem
                icon={Users}
                title="Community"
                description="Connect travelers planning together, share tips, and build a community of adventure seekers."
              />
              <ValueItem
                icon={Calendar}
                title="Organization"
                description="From itineraries to packing lists, we help you stay organized before, during, and after your trip."
              />
            </div>
          </div>
        </div>
      </section>

      <section className="bg-gradient-to-r from-blue-600 to-teal-600 text-white py-12 sm:py-16 lg:py-20 px-4">
        <div className="max-w-3xl mx-auto text-center">
          <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold mb-3 sm:mb-4 leading-tight">
            Ready to Plan Your Next Adventure?
          </h2>
          <p className="text-sm sm:text-base md:text-lg lg:text-xl opacity-90 mb-6 sm:mb-8 leading-relaxed">
            Start organizing your trip, collaborate with friends, and create memories with Wander Wise.
          </p>
          <div className="flex flex-col sm:flex-row gap-3 sm:gap-4 justify-center">
            <a href="/dashboard" className="px-6 sm:px-8 py-2.5 sm:py-3 bg-white text-blue-600 font-semibold rounded-lg hover:bg-gray-100 transition text-sm sm:text-base text-center">
              Start Planning
            </a>
              
          </div>
        </div>
      </section>

      <footer className="bg-gray-800 text-white py-10 sm:py-12 lg:py-16 px-4">
        <div className="max-w-5xl mx-auto">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-6 sm:gap-8 mb-6 sm:mb-8">
            <div className="col-span-2 lg:col-span-1">
              <h3 className="font-bold text-base sm:text-lg mb-3 sm:mb-4">Wander Wise</h3>
              <p className="text-gray-400 text-xs sm:text-sm">Simplifying trip planning, one adventure at a time.</p>
            </div>
            <div>
              <h4 className="font-semibold text-sm sm:text-base mb-3 sm:mb-4">Platform</h4>
              <ul className="space-y-1.5 sm:space-y-2 text-gray-400 text-xs sm:text-sm">
                <li><a href="/dashboard" className="hover:text-white transition">Dashboard</a></li>
                <li><a href="/trips" className="hover:text-white transition">My Trips</a></li>
              </ul>
            </div>
            <div>
              <h4 className="font-semibold text-sm sm:text-base mb-3 sm:mb-4">Company</h4>
              <ul className="space-y-1.5 sm:space-y-2 text-gray-400 text-xs sm:text-sm">
                <li><a href="/about" className="hover:text-white transition">About Us</a></li>
              </ul>
            </div>
            <div>
              <h4 className="font-semibold text-sm sm:text-base mb-3 sm:mb-4">Support</h4>
              <ul className="space-y-1.5 sm:space-y-2 text-gray-400 text-xs sm:text-sm">
                <li><a href="/contact" className="hover:text-white transition">Contact</a></li>
              </ul>
            </div>
          </div>
          <div className="border-t border-gray-700 pt-6 sm:pt-8">
            <p className="text-center text-gray-400 text-xs sm:text-sm">
              © 2026 Wander Wise. All rights reserved. Making trip planning simple, organized, and social.
            </p>
          </div>
        </div>
      </footer>
    </div>
  )
}