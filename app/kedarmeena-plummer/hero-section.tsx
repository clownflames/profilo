// components/hero-section.tsx
"use client"

import { Button } from "@/components/ui/button"
import { Phone, Wrench, Zap } from "lucide-react"
import Link from "next/link"
import { motion } from "framer-motion"
import { useEffect, useState } from "react"

export function HeroSection() {
  const [dimensions, setDimensions] = useState({ width: 0, height: 0 })
  const [isMounted, setIsMounted] = useState(false)

  useEffect(() => {
    setDimensions({
      width: window.innerWidth,
      height: window.innerHeight
    })
    setIsMounted(true)
  }, [])

  // Don't render animated particles on server
  if (!isMounted) {
    return <HeroSectionContent />
  }

  return <HeroSectionContent withParticles dimensions={dimensions} />
}

// Separate component for the main content
function HeroSectionContent({ withParticles = false, dimensions = { width: 0, height: 0 } }) {
  return (
    <section className="relative overflow-hidden py-20 md:py-32">
      {/* Background Image with Overlay */}
      <div className="absolute inset-0 z-0">
        <div 
          className="absolute inset-0 bg-cover bg-center bg-no-repeat"
          style={{
            backgroundImage: "url('https://images.unsplash.com/photo-1621905251189-08b45d6a269e?q=80&w=2069&auto=format&fit=crop')",
          }}
        />
        <div className="absolute inset-0 bg-gradient-to-br from-primary/90 via-background/95 to-secondary/90" />
           

           


      </div>

      <div className="container relative z-10 px-4 md:px-6">
        <div className="grid gap-8 lg:grid-cols-2 lg:gap-12 items-center">
          <motion.div 
            className="space-y-6 text-center lg:text-left"
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, ease: "easeOut" }}
          >
            {/* Rest of your existing content - same as before */}
            <div className="inline-flex items-center gap-2 rounded-full bg-primary/20 backdrop-blur-sm px-3 py-1 text-sm font-medium text-primary-foreground mx-auto lg:mx-0">
              <Wrench className="h-4 w-4" />
              <span>Professional & Reliable</span>
            </div>
            
            <h1 className="text-4xl font-bold tracking-tight sm:text-5xl md:text-6xl lg:text-7xl text-foreground">
              Kedar Meena
              <span className="block text-primary">Plumber & Electrician</span>
              <span className="block text-muted-foreground text-2xl md:text-3xl mt-2">Services</span>
            </h1>
            
            <p className="max-w-[600px] text-muted-foreground text-lg md:text-xl mx-auto lg:mx-0">
              Fast, reliable, and affordable plumbing and electrical services for your home and business. Available 24/7 for emergencies.
            </p>
            
            <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start">
              <Button size="lg" className="gap-2 shadow-lg hover:shadow-xl transition-shadow" asChild>
                <Link href="tel:+919876543210">
                  <Phone className="h-5 w-5" />
                  Call Now: +91 98765 43210
                </Link>
              </Button>
              <Button size="lg" variant="outline" className="bg-background/80 backdrop-blur-sm" asChild>
                <Link href="#contact">Get Free Quote</Link>
              </Button>
            </div>
            
            <div className="flex flex-wrap gap-6 justify-center lg:justify-start pt-4">
              {[
                { text: "Licensed & Insured", delay: 0 },
                { text: "10+ Years Experience", delay: 0.1 },
                { text: "1000+ Happy Customers", delay: 0.2 }
              ].map((item, index) => (
                <div 
                  key={item.text}
                  className="flex items-center gap-2 bg-background/20 backdrop-blur-sm rounded-full px-3 py-1.5"
                >
                  <div className="rounded-full bg-green-500/20 p-1">
                    <svg className="h-4 w-4 text-green-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                    </svg>
                  </div>
                  <span className="text-sm font-medium">{item.text}</span>
                </div>
              ))}
            </div>
          </motion.div>
          
          <motion.div 
            className="relative lg:block"
            initial={{ opacity: 0, x: 50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, delay: 0.3, ease: "easeOut" }}
          >
            <div className="relative mx-auto max-w-md lg:max-w-full">
              <div className="absolute -inset-4 rounded-2xl bg-gradient-to-r from-primary/30 to-secondary/30 blur-2xl" />
              <div className="relative rounded-2xl bg-background/90 backdrop-blur-md p-4 shadow-xl border border-white/20">
                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-4">
                    <div className="rounded-lg bg-primary/20 p-4 text-center backdrop-blur-sm">
                      <Wrench className="mx-auto h-8 w-8 text-primary" />
                      <p className="mt-2 text-sm font-medium">Plumbing</p>
                    </div>
                    <div className="rounded-lg bg-secondary/20 p-4 text-center backdrop-blur-sm">
                      <Zap className="mx-auto h-8 w-8 text-secondary-foreground" />
                      <p className="mt-2 text-sm font-medium">Electrical</p>
                    </div>
                  </div>
                  <div className="space-y-4 pt-8">
                    <div className="rounded-lg bg-muted/80 p-4 text-center backdrop-blur-sm">
                      <svg className="mx-auto h-8 w-8 text-muted-foreground" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                      </svg>
                      <p className="mt-2 text-sm font-medium">24/7 Emergency</p>
                    </div>
                    <div className="rounded-lg bg-muted/80 p-4 text-center backdrop-blur-sm">
                      <svg className="mx-auto h-8 w-8 text-muted-foreground" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
                      </svg>
                      <p className="mt-2 text-sm font-medium">Best Price Guarantee</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>

      {/* Bottom Wave */}
      <div className="absolute bottom-0 left-0 right-0 z-10">
        <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1440 320" className="w-full">
          <path 
            fill="currentColor" 
            fillOpacity="0.1" 
            d="M0,96L48,112C96,128,192,160,288,160C384,160,480,128,576,122.7C672,117,768,139,864,154.7C960,171,1056,181,1152,165.3C1248,149,1344,107,1392,85.3L1440,64L1440,320L1392,320C1344,320,1248,320,1152,320C1056,320,960,320,864,320C768,320,672,320,576,320C480,320,384,320,288,320C192,320,96,320,48,320L0,320Z"
            className="text-primary/20"
          />
          <path 
            fill="currentColor" 
            fillOpacity="0.2" 
            d="M0,192L48,176C96,160,192,128,288,128C384,128,480,160,576,176C672,192,768,192,864,176C960,160,1056,128,1152,138.7C1248,149,1344,203,1392,229.3L1440,256L1440,320L1392,320C1344,320,1248,320,1152,320C1056,320,960,320,864,320C768,320,672,320,576,320C480,320,384,320,288,320C192,320,96,320,48,320L0,320Z"
            className="text-primary/30"
          />
        </svg>
      </div>

      {/* Animated Particles - Only render on client side */}
      {withParticles && dimensions.width > 0 && (
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          {[...Array(20)].map((_, i) => (
            <motion.div
              key={i}
              className="absolute w-1 h-1 bg-primary/30 rounded-full"
              initial={{
                x: Math.random() * dimensions.width,
                y: Math.random() * dimensions.height,
                opacity: 0
              }}
              animate={{
                y: [null, -100],
                opacity: [0, 1, 0],
                x: Math.random() * dimensions.width
              }}
              transition={{
                duration: Math.random() * 5 + 3,
                repeat: Infinity,
                delay: Math.random() * 5
              }}
            />
          ))}
        </div>
      )}
    </section>
  )
}