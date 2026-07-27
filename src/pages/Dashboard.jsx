import React from 'react'
import {
  Card,
  CardHeader,
  CardTitle,
  CardDescription,
} from "@/components/ui/card"
import { Briefcase, MapPin, Calendar } from 'lucide-react'

const Dashboard = () => {
  const stats = [
    { label: "Total Trips", value: 12, icon: Briefcase },
    { label: "Ongoing Trips", value: 2, icon: MapPin },
    { label: "Future Trips", value: 5, icon: Calendar },
  ]

  return (
    <div className="p-6 mt-20">
      <div className="flex flex-row gap-4">
        {stats.map((stat) => {
          const Icon = stat.icon
          return (
            <Card key={stat.label} className="flex flex-row items-center gap-4 p-4 flex-1">
              <div className="rounded-full bg-primary/10 p-3">
                <Icon className="w-6 h-6 text-primary" />
              </div>
              <CardHeader className="p-0">
                <CardTitle className="text-2xl">{stat.value}</CardTitle>
                <CardDescription>{stat.label}</CardDescription>
              </CardHeader>
            </Card>
          )
        })}
      </div>
    </div>
  )
}

export default Dashboard