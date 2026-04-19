// components/emergency-section.tsx
"use client"

import { Button } from "@/components/ui/button"
import { Phone, Clock, AlertTriangle } from "lucide-react"
import Link from "next/link"

export function EmergencySection() {
  return (
    <section className="relative overflow-hidden bg-primary py-20">
      <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1581091226033-d5c48150dbaa?q=80&w=2070')] bg-cover bg-center opacity-10" />
      <div className="container relative px-4 md:px-6">
        <div className="max-w-3xl mx-auto text-center space-y-6">
          <div className="inline-flex items-center gap-2 rounded-full bg-white/20 px-4 py-1.5 text-sm font-medium text-white backdrop-blur-sm">
            <AlertTriangle className="h-4 w-4" />
            <span>Emergency Service Available 24/7</span>
          </div>
          <h2 className="text-3xl font-bold tracking-tight text-white sm:text-4xl md:text-5xl">
            Need Immediate Help?
          </h2>
          <p className="text-white/90 text-lg max-w-2xl mx-auto">
            Don't wait! Our emergency team is ready to respond to your plumbing or electrical issues anytime, day or night.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button size="lg" variant="secondary" className="gap-2 text-lg" asChild>
              <Link href="tel:+919929341847">
                <Phone className="h-5 w-5" />
                Call Emergency: +91 99293 41847
              </Link>
            </Button>
            <Button size="lg" variant="outline" className="bg-transparent text-white border-white hover:bg-white/10" asChild>
              <Link href="#contact">
                Request Callback
              </Link>
            </Button>
          </div>
          <div className="flex items-center justify-center gap-2 text-white/80 text-sm">
            <Clock className="h-4 w-4" />
            <span>Average response time: 30 minutes</span>
          </div>
        </div>
      </div>
    </section>
  )
}