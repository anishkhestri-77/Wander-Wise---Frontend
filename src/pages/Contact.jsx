import React from 'react'
import { Mail, Phone, MapPin } from 'lucide-react'

export default function Contact() {
  const contactInfo = [
    { icon: Phone, label: 'Phone', value: '9829309841', href: 'tel:9829309841' },
    { icon: Mail, label: 'Email', value: 'anishKhestri@gmail.com', href: 'mailto:anishKhestri@gmail.com' },
    { icon: MapPin, label: 'Address', value: 'Hanumandas Road, Biratnagar', href: '#' },
  ]

  return (
    <main className="min-h-screen bg-gray-50 py-8 sm:py-12 md:py-16 lg:py-20">
      <div className="mx-auto w-full max-w-3xl px-4 sm:px-6 lg:px-8">
        {/* Header Section */}
        <div className="mb-12 text-center sm:mb-14 md:mb-16 lg:mb-20">
          <h1 className="text-3xl font-bold sm:text-4xl md:text-5xl lg:text-6xl text-gray-900 mb-4 sm:mb-6">
            Get in Touch
          </h1>
          <p className="text-base sm:text-lg md:text-xl text-gray-600 max-w-2xl mx-auto px-2 sm:px-0">
            Feel free to reach out to me. I'm always open to discussing new projects, creative ideas, or opportunities.
          </p>
        </div>

        {/* Contact Information */}
        <div className="space-y-6 sm:space-y-8">
          {/* Profile Section */}
          <div className="bg-white border border-gray-200 rounded-lg p-6 sm:p-8">
            <div className="mb-4 sm:mb-6">
              <h2 className="text-2xl sm:text-3xl font-bold text-gray-900 mb-2">Anish Chhetri</h2>
              <p className="text-sm sm:text-base text-gray-600">Developer & Designer</p>
            </div>
            <p className="text-sm sm:text-base leading-relaxed text-gray-600">
              Passionate about creating beautiful and functional digital experiences. Always eager to collaborate on innovative projects and explore new technologies.
            </p>
          </div>

          {/* Contact Details */}
          <div className="space-y-4">
            {contactInfo.map((info, index) => {
              const Icon = info.icon
              return (
                <a
                  key={index}
                  href={info.href}
                  className="flex items-start sm:items-center gap-4 sm:gap-5 p-4 sm:p-5 bg-white border border-gray-200 rounded-lg hover:bg-gray-50 transition-colors duration-200 group"
                >
                  <div className="flex-shrink-0 mt-1 sm:mt-0">
                    <div className="flex h-10 w-10 sm:h-12 sm:w-12 items-center justify-center rounded-lg bg-blue-50 group-hover:bg-blue-100 transition-colors">
                      <Icon className="h-5 w-5 sm:h-6 sm:w-6 text-blue-600" />
                    </div>
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="text-xs sm:text-sm font-semibold text-gray-500 uppercase tracking-wide">
                      {info.label}
                    </p>
                    <p className="text-sm sm:text-base font-medium text-gray-900 mt-1 break-all sm:break-normal">
                      {info.value}
                    </p>
                  </div>
                </a>
              )
            })}
          </div>
        </div>

        {/* Additional Info */}
        <div className="mt-12 sm:mt-16 md:mt-20 grid grid-cols-1 sm:grid-cols-3 gap-6 sm:gap-8">
          <div className="text-center">
            <div className="text-3xl sm:text-4xl font-bold text-blue-600 mb-2">24/7</div>
            <p className="text-sm sm:text-base text-gray-600">Available for inquiries</p>
          </div>
          <div className="text-center">
            <div className="text-3xl sm:text-4xl font-bold text-blue-600 mb-2">Fast</div>
            <p className="text-sm sm:text-base text-gray-600">Quick response time</p>
          </div>
          <div className="text-center">
            <div className="text-3xl sm:text-4xl font-bold text-blue-600 mb-2">Open</div>
            <p className="text-sm sm:text-base text-gray-600">To new opportunities</p>
          </div>
        </div>
      </div>
    </main>
  )
}