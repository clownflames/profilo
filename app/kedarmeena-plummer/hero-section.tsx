// components/hero-section.tsx
"use client"

import { Button } from "@/components/ui/button"
import { Phone, Wrench, Zap } from "lucide-react"
import Link from "next/link"

export function HeroSection() {
  return (
    <section className="relative overflow-hidden bg-gradient-to-br from-primary/10 via-background to-secondary/10 py-20 md:py-32">
      <div className="container px-4 md:px-6">
        <div className="grid gap-8 lg:grid-cols-2 lg:gap-12 items-center">
          <div className="space-y-6 text-center lg:text-left">
            <div className="inline-flex items-center gap-2 rounded-full bg-primary/10 px-3 py-1 text-sm font-medium text-primary mx-auto lg:mx-0">
              <Wrench className="h-4 w-4" />
              <span>Professional & Reliable</span>
            </div>
            <h1 className="text-4xl font-bold tracking-tight sm:text-5xl md:text-6xl lg:text-7xl">
              Kedar Meena
              <span className="block text-primary">Plumber & Electrician</span>
              <span className="block text-muted-foreground text-2xl md:text-3xl mt-2">Services</span>
            </h1>
            <p className="max-w-[600px] text-muted-foreground text-lg md:text-xl mx-auto lg:mx-0">
              Fast, reliable, and affordable plumbing and electrical services for your home and business. Available 24/7 for emergencies.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start">
              <Button size="lg" className="gap-2" asChild>
                <Link href="tel:+919876543210">
                  <Phone className="h-5 w-5" />
                  Call Now: +91 98765 43210
                </Link>
              </Button>
              <Button size="lg" variant="outline" asChild>
                <Link href="#contact">Get Free Quote</Link>
              </Button>
            </div>
            <div className="flex flex-wrap gap-6 justify-center lg:justify-start pt-4">
              <div className="flex items-center gap-2">
                <div className="rounded-full bg-green-100 p-1.5 dark:bg-green-900/30">
                  <svg className="h-4 w-4 text-green-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                  </svg>
                </div>
                <span className="text-sm">Licensed & Insured</span>
              </div>
              <div className="flex items-center gap-2">
                <div className="rounded-full bg-green-100 p-1.5 dark:bg-green-900/30">
                  <svg className="h-4 w-4 text-green-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                  </svg>
                </div>
                <span className="text-sm">10+ Years Experience</span>
              </div>
              <div className="flex items-center gap-2">
                <div className="rounded-full bg-green-100 p-1.5 dark:bg-green-900/30">
                  <svg className="h-4 w-4 text-green-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                  </svg>
                </div>
                <span className="text-sm">1000+ Happy Customers</span>
              </div>
            </div>
          </div>
          <div className="relative lg:block">
            <div className="relative mx-auto max-w-md lg:max-w-full">
              <div className="absolute -inset-4 rounded-2xl bg-gradient-to-r from-primary/20 to-secondary/20 blur-2xl" />
              <div className="relative rounded-2xl bg-background p-4 shadow-xl">
                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-4">
                    <div className="rounded-lg bg-primary/10 p-4 text-center">
                      <Wrench className="mx-auto h-8 w-8 text-primary" />
                      <p className="mt-2 text-sm font-medium">Plumbing</p>
                    </div>
                    <div className="rounded-lg bg-secondary/10 p-4 text-center">
                      <Zap className="mx-auto h-8 w-8 text-secondary-foreground" />
                      <p className="mt-2 text-sm font-medium">Electrical</p>
                    </div>
                  </div>
                  <div className="space-y-4 pt-8">
                    <div className="rounded-lg bg-muted p-4 text-center">
                      <svg className="mx-auto h-8 w-8 text-muted-foreground" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                      </svg>
                      <p className="mt-2 text-sm font-medium">24/7 Emergency</p>
                    </div>
                    <div className="rounded-lg bg-muted p-4 text-center">
                      <svg className="mx-auto h-8 w-8 text-muted-foreground" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
                      </svg>
                      <p className="mt-2 text-sm font-medium">Best Price Guarantee</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}