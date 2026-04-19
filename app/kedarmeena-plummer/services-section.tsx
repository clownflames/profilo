// components/services-section.tsx
"use client"

import { Wrench, Droplets, Zap, Settings, Home, Thermometer, Bath, Lightbulb, Fan, Tv, Shield, Clock } from "lucide-react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"

const plumbingServices = [
  { icon: Droplets, title: "Pipe Repair & Installation", description: "Fix leaks, install new pipes, and repair burst pipes quickly." },
  { icon: Bath, title: "Bathroom Fittings", description: "Installation and repair of taps, showers, toilets, and geysers." },
  { icon: Thermometer, title: "Water Heaters", description: "Installation, repair, and maintenance of all water heaters." },
  { icon: Home, title: "Drain Cleaning", description: "Unclog drains, sewers, and toilet blocks efficiently." },
]

const electricalServices = [
  { icon: Zap, title: "Wiring & Rewiring", description: "Complete home and office wiring, and rewiring services." },
  { icon: Lightbulb, title: "Lighting Installation", description: "Install LED lights, fans, and all lighting fixtures." },
  { icon: Fan, title: "Fan & Appliance", description: "Ceiling fan, exhaust fan, and appliance installation." },
  { icon: Tv, title: "Switch & Socket", description: "Repair and replace switches, sockets, and circuit breakers." },
]

export function ServicesSection() {
  return (
    <section id="services" className="py-20 bg-muted/30">
      <div className="container px-4 md:px-6">
        <div className="text-center max-w-3xl mx-auto mb-12">
          <h2 className="text-3xl font-bold tracking-tight sm:text-4xl md:text-5xl">
            Our <span className="text-primary">Services</span>
          </h2>
          <p className="mt-4 text-muted-foreground text-lg">
            Comprehensive plumbing and electrical solutions for residential and commercial properties.
          </p>
        </div>

        <div className="grid gap-8 lg:grid-cols-2">
          {/* Plumbing Services */}
          <div>
            <div className="flex items-center gap-3 mb-6">
              <div className="rounded-full bg-blue-100 p-2 dark:bg-blue-900/30">
                <Droplets className="h-6 w-6 text-blue-600" />
              </div>
              <h3 className="text-2xl font-semibold">Plumbing Services</h3>
            </div>
            <div className="grid gap-5 sm:grid-cols-2">
              {plumbingServices.map((service, index) => (
                <Card key={index} className="border-0 shadow-sm hover:shadow-md transition-shadow">
                  <CardHeader className="pb-2">
                    <service.icon className="h-8 w-8 text-primary" />
                    <CardTitle className="text-lg mt-2">{service.title}</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <CardDescription className="text-sm">{service.description}</CardDescription>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>

          {/* Electrical Services */}
          <div>
            <div className="flex items-center gap-3 mb-6">
              <div className="rounded-full bg-yellow-100 p-2 dark:bg-yellow-900/30">
                <Zap className="h-6 w-6 text-yellow-600" />
              </div>
              <h3 className="text-2xl font-semibold">Electrical Services</h3>
            </div>
            <div className="grid gap-5 sm:grid-cols-2">
              {electricalServices.map((service, index) => (
                <Card key={index} className="border-0 shadow-sm hover:shadow-md transition-shadow">
                  <CardHeader className="pb-2">
                    <service.icon className="h-8 w-8 text-primary" />
                    <CardTitle className="text-lg mt-2">{service.title}</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <CardDescription className="text-sm">{service.description}</CardDescription>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </div>

        <div className="mt-12 text-center">
          <div className="inline-flex flex-wrap justify-center gap-4">
            <div className="flex items-center gap-2 rounded-full bg-background px-4 py-2 shadow-sm">
              <Shield className="h-4 w-4 text-primary" />
              <span className="text-sm">Quality Workmanship</span>
            </div>
            <div className="flex items-center gap-2 rounded-full bg-background px-4 py-2 shadow-sm">
              <Clock className="h-4 w-4 text-primary" />
              <span className="text-sm">On-Time Service</span>
            </div>
            <div className="flex items-center gap-2 rounded-full bg-background px-4 py-2 shadow-sm">
              <Settings className="h-4 w-4 text-primary" />
              <span className="text-sm">Advanced Tools</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}